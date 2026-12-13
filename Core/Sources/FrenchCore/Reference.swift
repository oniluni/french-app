import Foundation

/// Translations and CEFR levels by lemma, from `dictionary.tsv` written by
/// `tools/build-dictionary.mjs` (WikDict for translations, FLELex for levels).
public struct Glossary: Sendable {
    private let lines: SortedLines

    public init(data: Data) {
        lines = SortedLines(bytes: data)
    }

    public struct Info: Equatable, Sendable {
        /// "A1" … "C2".
        public let level: String?
        public let translation: String?
    }

    public func info(of lemma: String) -> Info? {
        guard let line = lines.line(key: Lexicon.key(lemma)) else { return nil }
        let fields = line.split(separator: "\t", omittingEmptySubsequences: false).map(String.init)
        guard fields.count == 3 else { return nil }
        return Info(level: fields[1].isEmpty ? nil : fields[1], translation: fields[2].isEmpty ? nil : fields[2])
    }
}

/// The «Справочник» tab: function words by kind and kinds of expression, from `reference.json`
/// written by `tools/build-reference.mjs`.
public struct ReferenceBook: Decodable, Sendable {
    public let categories: [ReferenceCategory]

    public static func decode(_ data: Data) throws -> ReferenceBook {
        try JSONDecoder().decode(ReferenceBook.self, from: data)
    }

    /// The titles of the tab's sections, in the order of their first category.
    public var sections: [String] {
        var seen = Set<String>()
        return categories.map(\.section).filter { seen.insert($0).inserted }
    }

    /// What a function word is for, as the part of speech it is read as: "au" the article is «à + le».
    public func use(of form: String, pos: String) -> String? {
        let key = Lexicon.key(form)
        return categories.lazy.filter { $0.pos?.contains(pos) ?? false }
            .compactMap { $0.words.first { Lexicon.key($0.fr) == key }?.use }.first
    }
}

public struct ReferenceCategory: Decodable, Identifiable, Sendable {
    public let id: String
    public let title: String
    /// The section of the tab the kind is listed in: «Служебные слова», «Выражения».
    public let section: String
    /// Lexique parts of speech of a kind of function word; a kind of expression has none.
    public let pos: [String]?
    public let words: [ReferenceWord]
    /// Sentences to drill the kind with a gap; only prepositions and conjunctions have them.
    public let gaps: [Gap]?
}

public struct ReferenceWord: Decodable, Hashable, Sendable {
    public let fr: String
    public let m: String?
    /// Absent for a phrase the dictionary has no reading of as a whole ("à cause de"): the reader
    /// reads it word by word, and there is no analysis of it.
    public let ipa: String?
    public let ru: String
    public let level: String?
    /// What a function word is for: «слитный артикль перед существительным м. р.: aller au cinéma».
    public let use: String?

    /// The word as a card, read by the reader when the file has no reading of it.
    public func word(reader: Reader) -> Word {
        if let ipa { return Word(fr: fr, m: m, ipa: ipa, ru: ru) }
        let read = reader.read(fr)
        // A word the dictionary lacks, or has no sound for, leaves a gap: better no sound than half of one.
        guard read.allSatisfy({ $0.isKnown && !$0.ipa.isEmpty }) else { return Word(fr: fr, ipa: "", ru: ru) }
        return Word(fr: fr, m: read.marked, ipa: read.ipa, ru: ru)
    }
}

/// A sentence with one word taken out.
public struct Gap: Decodable, Equatable, Sendable {
    public let before: String
    public let answer: String
    public let after: String
    public let ru: String
    /// "T123" for Tatoeba sentence 123.
    public let src: String

    public init(before: String, answer: String, after: String, ru: String, src: String) {
        self.before = before
        self.answer = answer
        self.after = after
        self.ru = ru
        self.src = src
    }
}

public struct GapQuestion: Equatable, Sendable {
    public let gap: Gap
    public let second: Gap?
    /// Lowercase words of the same kind; the answer is one of them.
    public let options: [String]
    public let answer: Int
}

public enum GapFill {
    // Keep near-synonyms like quand/lorsque and pendant/durant out of the same question.
    private static let contrasts = [
        ["à", "de", "en", "pour", "par", "avec", "sans"],
        ["dans", "sur", "chez", "entre", "parmi", "vers"],
        ["devant", "derrière", "sous", "contre", "hors", "par-dessus"],
        ["avant", "après", "depuis", "pendant", "dès", "jusqu'à"],
        ["durant", "vers", "depuis", "jusque", "avant"],
        ["malgré", "selon", "sauf", "envers", "via"],
        ["concernant", "d'après", "hormis", "contre", "pour"],
        ["excepté", "parmi", "malgré", "selon"],
        ["et", "ou", "ni", "mais", "puis"],
        ["quand", "si", "puisque", "comme", "que"],
        ["lorsque", "car", "sinon", "quoique", "si"],
        ["pourquoi", "comment", "quand", "si"],
        ["donc", "néanmoins", "puis", "sinon", "car"],
        ["cependant", "puis", "donc", "c'est-à-dire"],
    ]

    /// Pair different sentences that need the same word. Ask each word once before repeating it.
    public static func questions<Generator: RandomNumberGenerator>(
        from category: ReferenceCategory, count: Int, using generator: inout Generator
    ) -> [GapQuestion] {
        let words = Set(category.words.map { $0.fr.lowercased() }.filter(isSingleWord))
        let groups = contrasts.map { $0.filter(words.contains) }
        // In the corpus «or» is gold, «soit» is a verb, and «suivant» is not a preposition.
        let gaps = (category.gaps ?? []).filter { gap in
            let key = gap.answer.lowercased()
            return !["or", "soit", "suivant", "outre", "voici", "voilà", "revoilà"].contains(key)
                && !(key == "quoique" && gap.after.hasPrefix(" ce soit"))
                && !(key == "jusque" && gap.after.hasPrefix(" huit"))
                && !(key == "si" && gap.after.hasPrefix(" vite"))
                && !(key == "en" && gap.after.hasPrefix(" prie"))
        }
        var remaining = Dictionary(grouping: gaps.shuffled(using: &generator)) { $0.answer.lowercased() }
        var questions: [GapQuestion] = []
        while questions.count < count && !remaining.isEmpty {
            for right in remaining.keys.sorted().shuffled(using: &generator) {
                guard questions.count < count else { break }
                guard let gap = remaining[right]?.popLast() else { continue }
                // Only consume the primary sentence so short decks still reach the requested count.
                let second = remaining[right]?.randomElement(using: &generator)
                if remaining[right]?.isEmpty == true { remaining[right] = nil }
                let matches = groups.filter { $0.count >= 4 && $0.contains(right) }
                let group = matches.randomElement(using: &generator) ?? words.sorted()
                let wrong = group.filter { $0 != right }.shuffled(using: &generator).prefix(3)
                guard wrong.count == 3 else { continue }
                let options = ([right] + wrong).shuffled(using: &generator)
                questions.append(GapQuestion(gap: gap, second: second, options: options,
                                             answer: options.firstIndex(of: right) ?? 0))
            }
        }
        return questions
    }

    static func isSingleWord(_ word: String) -> Bool {
        !word.contains(" ") && !word.hasSuffix("'")
    }
}
