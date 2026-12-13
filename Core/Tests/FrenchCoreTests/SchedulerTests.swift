import XCTest
@testable import FrenchCore

final class SchedulerTests: XCTestCase {
    private let now = Date(timeIntervalSince1970: 1_800_000_000)
    private func entry(_ fr: String, lesson: Int = 1) -> Entry {
        Entry(lesson: lesson, word: Word(fr: fr, ipa: "", ru: "перевод"))
    }

    func testNewCardStepsThroughLearning() {
        XCTAssertEqual(Scheduler.delay(nil, grade: .again, now: now), 60)
        XCTAssertEqual(Scheduler.delay(nil, grade: .hard, now: now), 600)
        XCTAssertEqual(Scheduler.delay(nil, grade: .good, now: now), 86_400)
        XCTAssertEqual(Scheduler.delay(nil, grade: .easy, now: now), 4 * 86_400)
        XCTAssertEqual(Scheduler.next(nil, grade: .hard, now: now).interval, 0)
    }

    func testReviewGrowsByEase() {
        let card = CardState(interval: 10, ease: 2.5, due: now)
        XCTAssertEqual(Scheduler.next(card, grade: .good, now: now).interval, 25)
        XCTAssertEqual(Scheduler.next(card, grade: .hard, now: now), CardState(interval: 12, ease: 2.35, due: now.addingTimeInterval(12 * 86_400)))
        let easy = Scheduler.next(card, grade: .easy, now: now)
        XCTAssertEqual(easy.ease, 2.65, accuracy: 1e-9)
        XCTAssertEqual(easy.interval, 10 * 2.65 * 1.3, accuracy: 1e-9)
    }

    func testForgettingSendsTheCardBackAndLowersEase() {
        let lapsed = Scheduler.next(CardState(interval: 30, ease: 1.4, due: now), grade: .again, now: now)
        XCTAssertEqual(lapsed, CardState(interval: 0, ease: 1.3, due: now.addingTimeInterval(60), lapses: 1))
        // Failing a card that is still being learned is not a lapse.
        XCTAssertEqual(Scheduler.next(lapsed, grade: .again, now: now).lapses, 1)
    }

    func testStatus() {
        XCTAssertEqual(Scheduler.status(nil, now: now), .new)
        XCTAssertEqual(Scheduler.status(CardState(interval: 3, ease: 2.5, due: now.addingTimeInterval(1)), now: now), .learning)
        XCTAssertEqual(Scheduler.status(CardState(interval: 3, ease: 2.5, due: now), now: now), .due)
        XCTAssertEqual(Scheduler.status(CardState(interval: 21, ease: 2.5, due: now.addingTimeInterval(1)), now: now), .known)
    }

    func testQueueOrderAndLimit() {
        let later = now.addingTimeInterval(1000)
        let entries = ["known", "learning", "new", "due"].map { entry($0) }
        let cards = [
            "1:known": CardState(interval: 30, ease: 2.5, due: later),
            "1:learning": CardState(interval: 2, ease: 2.5, due: later),
            "1:due": CardState(interval: 2, ease: 2.5, due: now),
        ]
        XCTAssertEqual(Session.queue(from: entries, cards: cards, now: now).map(\.word.fr), ["due", "new", "learning", "known"])
        XCTAssertEqual(Session.queue(from: entries, cards: cards, now: now, limit: 2).map(\.word.fr), ["due", "new"])
        XCTAssertEqual(Session.due(in: entries, cards: cards, now: now).map(\.word.fr), ["due"])
        XCTAssertEqual(Session.progress(of: entries, cards: cards), 0.75)
        XCTAssertEqual(Session.progress(of: [], cards: cards), 0)
    }

    func testGrammarScoreMapsToSchedulerGrades() {
        XCTAssertEqual(GrammarReview.grade(correct: 6, total: 6), .easy)
        XCTAssertEqual(GrammarReview.grade(correct: 5, total: 6), .good)
        XCTAssertEqual(GrammarReview.grade(correct: 4, total: 6), .hard)
        XCTAssertEqual(GrammarReview.grade(correct: 3, total: 6), .again)
        XCTAssertEqual(GrammarReview.grade(correct: 0, total: 0), .again)
    }

    func testSameSpellingInTwoLessonsIsTwoCards() {
        XCTAssertNotEqual(entry("ce", lesson: 2).id, entry("ce", lesson: 5).id)
    }

    func testCardFacesKeepExamplesAndPronunciationOnTheBack() {
        let word = Word(fr: "*haut", ipa: "o", ru: "высокий (h придыхательное)")
        XCTAssertEqual(word.frenchPrompt, "haut")
        XCTAssertEqual(Word(fr: "une maison", ipa: "", ru: "дом", pos: "существительное").frenchPrompt, "maison")
        XCTAssertEqual(Word(fr: "un étudiant, une étudiante", ipa: "", ru: "студент, студентка",
                            pos: "существительное").frenchPrompt, "étudiant, étudiante")
        XCTAssertEqual(Word(fr: "le long de", ipa: "", ru: "вдоль").frenchPrompt, "le long de")
        XCTAssertEqual(word.russianPrompt, "высокий")
        XCTAssertEqual(Word(fr: "lui (ударное местоимение)", ipa: "", ru: "он").frenchPrompt, "lui")
        XCTAssertEqual(Word(fr: "mettre", ipa: "", ru: "надевать: Marcel met sa veste").russianPrompt, "надевать")
        XCTAssertEqual(Word(fr: "réussir", ipa: "", ru: "1) qch успешно сделать; 2) à faire qch удаваться").russianPrompt, "успешно сделать")
        XCTAssertEqual(Word(fr: "loin de", ipa: "", ru: "далеко от").russianPrompt, "далеко от")
        XCTAssertNil(Word(fr: "mot", ipa: "", ru: "mot").russianPrompt)
        XCTAssertNil(Word(fr: "mot", ipa: "", ru: "").russianPrompt)
    }

    func testCardsSkipProperNamesLooseArticlesAndMissingTranslations() {
        let words = [
            Word(fr: "inconnu", ipa: "", ru: "  "),
            Word(fr: "Paris", ipa: "", ru: "Париж", pos: "имя собственное, город"),
            Word(fr: "le", ipa: "", ru: "артикль", pos: "определённый артикль"),
            Word(fr: "la", ipa: "", ru: "артикль", pos: "определённый артикль"),
            Word(fr: "parler", ipa: "", ru: "говорить", pos: "глагол I группы"),
        ]
        let entries = words.map { Entry(lesson: 1, word: $0) }
        XCTAssertEqual(Session.queue(from: entries, cards: [:], now: now).map(\.word.fr), ["parler"])
        XCTAssertEqual(Session.due(in: entries, cards: [:], now: now).count, 0)
        XCTAssertEqual(Session.progress(of: entries, cards: ["1:parler": CardState(interval: 1, ease: 2.5, due: now)]), 1)
    }
}

final class UserDataTests: XCTestCase {
    func testBackupRoundTrip() throws {
        var data = UserData()
        let created = Date(timeIntervalSince1970: 1_800_000_000)
        data.cards["5:la sœur"] = CardState(interval: 4, ease: 2.5, due: created, lapses: 1)
        data.sets = [StudySet(first: 10, last: 5)]
        data.notes = [Note(target: "text-5", text: "проверить", fragment: .init(quote: "ils prennent", section: 1, item: 2, first: 3, last: 4), created: created)]
        data.favorites = [Word(fr: "matin", m: "mat[in]", ipa: "matɛ̃", ru: "")]
        data.lastLesson = 5
        data.grammar["questions"] = GrammarReview(
            state: CardState(interval: 6, ease: 2.5, due: created),
            correct: 5, total: 6, attempts: 2, lastStudied: created, lastMistakes: ["Какой вариант — вопрос с инверсией?"])

        XCTAssertEqual(try UserData.decode(data.encoded()), data)
        XCTAssertEqual(data.sets[0].lessons, 5...10)
        XCTAssertTrue(String(decoding: try data.encoded(), as: UTF8.self).contains(#""addedWords":[{"#), "the backup keeps the field name older versions read")
    }

    func testOlderBackupWithoutNewerFieldsStillLoads() throws {
        let loaded = try UserData.decode(Data(#"{"version":1,"cards":{}}"#.utf8))
        XCTAssertEqual(loaded, UserData())
    }

    func testRejectsForeignFilesAndNewerVersions() {
        XCTAssertThrowsError(try UserData.decode(Data("[1, 2]".utf8))) { XCTAssertEqual($0 as? UserData.Failure, .notABackup) }
        XCTAssertThrowsError(try UserData.decode(Data(#"{"version":99}"#.utf8))) { XCTAssertEqual($0 as? UserData.Failure, .newerVersion(99)) }
    }
}
