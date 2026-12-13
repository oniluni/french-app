import Foundation

/// The lessons bundled with the app: `content.json`, written by `tools/import-vault.mjs`.
public struct Content: Decodable, Sendable {
    public let lessons: [Lesson]
    /// Reading rules, item by item, that explain how a word is read.
    public let readingRules: [ReadingRule]
    /// Remarks on the conjugation of a verb, by lowercased infinitive.
    public let verbNotes: [String: String]

    public init(lessons: [Lesson], readingRules: [ReadingRule] = [], verbNotes: [String: String] = [:]) {
        self.lessons = lessons
        self.readingRules = readingRules
        self.verbNotes = verbNotes
    }

    public static func decode(_ data: Data) throws -> Content {
        try JSONDecoder().decode(Content.self, from: data)
    }

    /// Vocabulary of lessons `first...last`, in lesson order.
    public func entries(in lessons: ClosedRange<Int>) -> [Entry] {
        self.lessons.filter { lessons.contains($0.id) }.flatMap(\.entries)
    }

    public var entries: [Entry] { lessons.flatMap(\.entries) }

    public func rule(id: String) -> Rule? {
        lessons.lazy.flatMap(\.rules).first { $0.id == id }
    }

    private static let articles = ["le ", "la ", "les ", "un ", "une ", "l'", "l’"]

    /// A word or phrase compared without case, surrounding punctuation or a leading article:
    /// "La famille." and "famille" are the same entry.
    public static func bare(_ text: String) -> String {
        var word = text.lowercased().trimmingCharacters(in: CharacterSet.punctuationCharacters.union(.whitespaces))
        if let article = articles.first(where: { word.hasPrefix($0) }) { word.removeFirst(article.count) }
        return word
    }

    /// The vocabulary entry for a word of a text.
    public func entry(for text: String) -> Entry? {
        let wanted = Content.bare(text)
        guard !wanted.isEmpty else { return nil }
        return entries.first { Content.bare($0.word.fr) == wanted }
    }

    /// Cards for words from outside a lesson (favourites, the reference): a word the lessons teach
    /// keeps its lesson card and progress,
    /// any other word is a card of its own (lesson 0).
    public func entries(forWords words: [Word]) -> [Entry] {
        words.map { entry(for: $0.fr) ?? Entry(lesson: 0, word: $0) }
    }

    /// The translation of a form, as the vocabulary gives it.
    ///
    /// The form itself when the lessons teach it ("je vais" → «я иду»; an entry "a, b" counts as
    /// both), otherwise the lemma's translation, marked as such. Russian verbs are not conjugated
    /// by rule: aspect makes that unreliable.
    public func translation(ofForm form: String, lemma: String) -> Translation? {
        let wanted = Content.bare(form)
        for entry in entries where entry.word.fr.split(separator: ",").contains(where: { Content.bare(String($0)) == wanted }) {
            return .form(entry.word.ru)
        }
        return entry(for: lemma).map { .lemma($0.word.ru) }
    }

    public enum Translation: Equatable, Sendable {
        /// Translates exactly this form: «я иду».
        case form(String)
        /// Translates the dictionary form only: «идти, ехать».
        case lemma(String)
    }
}

public struct Lesson: Decodable, Identifiable, Sendable {
    public let id: Int
    public let topic: String
    public let words: [Word]
    public let rules: [Rule]

    public var entries: [Entry] { words.map { Entry(lesson: id, word: $0) } }
}

public struct Word: Codable, Hashable, Sendable {
    /// As written, without pronunciation marks.
    public let fr: String
    /// With pronunciation marks. Absent when the entry could not be aligned with its sound.
    public let m: String?
    public let ipa: String
    public let ru: String
    public let pos: String

    public init(fr: String, m: String? = nil, ipa: String, ru: String, pos: String = "") {
        self.fr = fr
        self.m = m
        self.ipa = ipa
        self.ru = ru
        self.pos = pos
    }

    /// The groups a lesson lists its words under, in this order.
    public static let groups = ["Существительные", "Глаголы", "Прилагательные", "Наречия", "Выражения", "Другие слова", "Имена собственные"]

    /// Articles that are listed as vocabulary in the lessons but are not words to learn.
    private static let standaloneArticles: Set<String> = [
        "le", "la", "les", "un", "une", "des", "du", "au", "aux", "l'",
    ]

    /// Whether the word deserves a vocabulary card. Proper names (people, cities, countries) and
    /// articles on their own stay in the lesson text and lists but are not cards.
    public var isCardWord: Bool {
        guard !ru.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty,
              group != "Имена собственные" else { return false }
        return !Self.standaloneArticles.contains(fr.trimmingCharacters(in: .whitespacesAndNewlines).lowercased())
    }

    /// Hide pronunciation flags, Russian labels and noun articles. Keep fixed expressions intact.
    public var frenchPrompt: String {
        let plain = fr.replacingOccurrences(of: #"\s*\([^)]*[А-Яа-яЁё][^)]*\)|\*"#, with: "", options: .regularExpression)
            .trimmingCharacters(in: .whitespacesAndNewlines)
        guard group == "Существительные" else { return plain }
        let article = #"(^|, |\()(?:(?:le|la|les|un|une|des) (?:\((?:le|la|un|une)\) )?|l['’])"#
        return plain.replacingOccurrences(of: article, with: "$1", options: [.regularExpression, .caseInsensitive])
    }

    /// Only the meaning belongs on the reverse prompt. Examples and usage notes stay on the back.
    public var russianPrompt: String? {
        let meaning = ru
            .replacingOccurrences(of: #"\s*\([^)]*\)|^\s*1\)\s*|(?:qn,? |qch )+"#, with: "", options: .regularExpression)
            .prefix { $0 != ":" && $0 != ";" && $0 != "[" && $0 != "—" &&
                (!$0.isLetter || ("А"..."я").contains($0) || $0 == "ё" || $0 == "Ё") }
            .trimmingCharacters(in: .whitespacesAndNewlines.union(CharacterSet(charactersIn: ",;—-/")))
        guard meaning.contains(where: \.isLetter), meaning != "сокращение от", meaning != "сокр. от" else { return nil }
        return meaning
    }

    /// Which of `groups` the word goes under, read from the vault's free-form part of speech
    /// («существительное, ж. р.», «местоимённый глагол I группы», «безличный оборот»).
    public var group: String {
        let pos = pos.lowercased()
        if pos.hasPrefix("имя собственное") || pos.hasSuffix(" имя") || pos == "фамилия" { return "Имена собственные" }
        if pos.hasPrefix("существительн") { return "Существительные" }
        if pos.contains("оборот") || pos.contains("выражение") || pos.contains("словосочетани") || pos.contains("предложение") { return "Выражения" }
        if pos.contains("глагол") { return "Глаголы" }
        if pos.hasPrefix("прилагательное") { return "Прилагательные" }
        if pos.hasPrefix("наречие") { return "Наречия" }
        return "Другие слова"
    }
}

/// A word as a card: the same spelling taught in two lessons is two cards.
public struct Entry: Identifiable, Hashable, Sendable {
    /// 0 for a word the learner added from a text or the reader.
    public let lesson: Int
    public let word: Word

    public init(lesson: Int, word: Word) {
        self.lesson = lesson
        self.word = word
    }

    public var id: String { "\(lesson):\(word.fr)" }
}

public struct Rule: Decodable, Identifiable, Hashable, Sendable {
    public let id: String
    /// «Произношение», «Чтение», «Грамматика» or «Примечания».
    public let kind: String
    public let title: String
    public let summary: String
    public let blocks: [Block]
    /// When the rule applies to a phrase in the reader; nil for notes.
    public let trigger: RuleTrigger?

    public var lesson: Int { Int(id.prefix { $0 != "-" }) ?? 0 }
}

public struct ReadingRule: Decodable, Hashable, Sendable {
    /// Id of the «Правила чтения» page that explains it.
    public let rule: String
    public let label: String
    public let pattern: ReadingPattern
}

/// What a reading rule says, as written by `tools/import-vault.mjs` (`patternFor`).
public enum ReadingPattern: Decodable, Hashable, Sendable {
    /// "un ami": n heard after a nasal vowel.
    case nasalLink
    /// A silent final consonant heard before the next word.
    case liaison
    case nasal
    /// Letters read as a sound: "ch" as [ʃ].
    case sound(letters: String, sound: String)
    /// A silent h.
    case h
    /// A final letter that is not pronounced.
    case silentFinal(String)
    /// A final letter that is pronounced.
    case heardFinal(String)
    /// A pronounced final consonant carried over to the next word.
    case tie

    /// When several rules explain a word, the lowest rank is the one shown.
    public var rank: Int {
        switch self {
        case .nasalLink: 0
        case .liaison: 1
        case .nasal: 2
        case .sound, .h: 3
        case .silentFinal: 4
        case .heardFinal: 5
        case .tie: 6
        }
    }

    private enum CodingKeys: String, CodingKey { case kind, letters, sound, letter }

    public init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        let kind = try container.decode(String.self, forKey: .kind)
        switch kind {
        case "nasal-link": self = .nasalLink
        case "liaison": self = .liaison
        case "nasal": self = .nasal
        case "sound": self = .sound(letters: try container.decode(String.self, forKey: .letters), sound: try container.decode(String.self, forKey: .sound))
        case "h": self = .h
        case "silent-final": self = .silentFinal(try container.decode(String.self, forKey: .letter))
        case "heard-final": self = .heardFinal(try container.decode(String.self, forKey: .letter))
        case "tie": self = .tie
        default:
            throw DecodingError.dataCorruptedError(forKey: .kind, in: container, debugDescription: "Unknown reading rule kind \"\(kind)\"")
        }
    }
}

/// A piece of formatted rule text. Inline markup inside `md` strings is Markdown.
public indirect enum Block: Decodable, Hashable, Sendable {
    case heading(level: Int, md: String)
    case paragraph(md: String)
    case list(ordered: Bool, items: [ListItem])
    case table(head: [String], rows: [[String]])
    case callout(kind: String, title: String, blocks: [Block])
    case divider

    private enum CodingKeys: String, CodingKey { case t, level, md, ordered, items, head, rows, kind, title, blocks }

    public init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        let type = try container.decode(String.self, forKey: .t)
        switch type {
        case "h":
            self = .heading(level: try container.decode(Int.self, forKey: .level), md: try container.decode(String.self, forKey: .md))
        case "p":
            self = .paragraph(md: try container.decode(String.self, forKey: .md))
        case "list":
            self = .list(ordered: try container.decode(Bool.self, forKey: .ordered), items: try container.decode([ListItem].self, forKey: .items))
        case "table":
            self = .table(head: try container.decode([String].self, forKey: .head), rows: try container.decode([[String]].self, forKey: .rows))
        case "callout":
            self = .callout(
                kind: try container.decode(String.self, forKey: .kind),
                title: try container.decode(String.self, forKey: .title),
                blocks: try container.decode([Block].self, forKey: .blocks))
        case "hr":
            self = .divider
        default:
            throw DecodingError.dataCorruptedError(forKey: .t, in: container, debugDescription: "Unknown block type \"\(type)\"")
        }
    }
}

public struct ListItem: Decodable, Hashable, Sendable {
    public let md: String
    public let blocks: [Block]
}
