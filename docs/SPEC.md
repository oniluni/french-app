# French learning app: product spec

Derived from the design mockups in `design/`. It tells whoever builds the real app
what the mockups show, what they leave to the app, what was decided (section 8) and where
the app departs from them (section 8a).

Interface text is Russian, study material is French. Screen and button names below are quoted
as they appear in the UI.

## 1. Source of truth

- `design/app.css` holds the tokens (`:root`) and every component, in the dark theme only.
- `design/*.dc.html` are the screen mockups, one file per state: `L*` lessons, `P*` practice,
  `A20*` reader and `A21*` word analysis, `R4*` reference, `D2*` dictionary, `S*` the shell.
  `Main`, `Base-*` and `Comp-*` are component references; `F*` flows are out of scope.
- The mockups open straight from disk; no server, no build, no dependencies.

Where this spec and the design disagree: the design wins on look and interaction,
this spec wins on what has to be real (section 6).

## 2. Navigation

A floating tab bar with three tabs and a separate round search button, as in iOS 26:

| Tab | Root screen | Pushed screens |
|---|---|---|
| «Уроки» | Lesson list | Grammar topics and lesson, lesson (`Правила · Слова`), rule, word analysis |
| «Практика» | `Слова · Формы` | Card session, drill session (both full screen, tab bar hidden) |
| «Разбор» | `Читалка · Слово` | Rule, word analysis |
| Search («Словарь») | Word list | Word analysis |

- Each tab keeps its own navigation stack. Tapping the active tab returns to its root.
- Opening search collapses the tab capsule to one round button (the tab you came from) and
  shows the search field in its place.

## 3. Screens

### 3.1 «Уроки»
- «Продолжить» card: the lesson in progress, its topic and progress.
- A row with the number of cards due today; opens «Практика».
- All lessons: number inside a progress ring, French title, Russian topic, word count.

### 3.1a Grammar track
A separate track of short grammar lessons, opened from the «Грамматика» tile above «Все уроки»:
«8 тем · теория и тесты» and, when something is due, a due chip.

- The track has eight topics: question sentences, the imperative, object pronouns, `en` and `y`,
  `il y a` and impersonal phrases, articles, `passé composé`, and `imparfait` versus `passé composé`.
- A topic opens a page with a short theory (headings, lists, tables and callouts, rendered like
  a rule), its level, the last test result and the next review date. «Пройти тест» opens a
  full-screen multiple-choice test; after a test the button says «Пройти тест снова».
- Each attempt shuffles both the questions and the choices. Picking an answer reveals the
  Russian translation, the verdict and the explanation. The summary shows the score and the
  questions answered wrong; «Ещё раз» retakes the test, «Готово» closes it.
- A finished test is scheduled with the same SM-2 states as cards: a perfect result is «легко»,
  at least 80% — «хорошо», at least 60% — «трудно», below that — «снова». The result, the date
  of the next review and the prompts of the mistakes are kept. Leaving before the last question
  does not change the schedule.
- The topic list shows «Новое», «Пройдено», «Пора повторить» or «Закреплено» from that schedule.
  The theory lives in `tools/grammar.mjs`; `tools/build-grammar.mjs` writes `grammar.json`.

### 3.2 Lesson
Segments `Текст · Правила · Слова`.

**Текст**
- French text in a serif face. «Прослушать текст» reads the whole text aloud.
- Tap a word, or select a phrase, to open the transcription popover (3.3).
  Phrase selection: press and drag with a mouse; on touch, hold about 280 ms and then drag,
  so that a plain vertical swipe still scrolls.
- The `[ə]` button in the navigation bar turns the pronunciation layer on and off (section 4).
  The setting is global, not per lesson.
- Fragments that have a note are underlined.
- A small round notes button sits in the bottom right corner with a count badge (3.5).

**Правила**: list of the lesson's rules (kind, title, one-line summary) leading to 3.4.

**Слова**: «Учить слова урока» starts a card session for this lesson; below it the word list
(French, translation, transcription, card status). A word opens its analysis (3.9).

### 3.3 Transcription popover
Appears under the selection, or above it when there is no room below. Closes on outside tap,
on scroll and on Escape.

- The word or phrase with pronunciation marks, its IPA, and a listen button.
- One word: its gloss and, when the word has several close Russian equivalents, a short note on
  which one to use. A phrase: the translation of every sentence the selection touches,
  labelled «Перевод предложения».
- One word that has a reading rule: a row «Почему так читается» linking to that rule.
- Actions, each shown only when it applies:
  - «В карточки» adds the word to the lesson's cards; «В словаре» (disabled) if it is already there.
  - «Разбор» if the form belongs to a known paradigm; opens word analysis with that form highlighted.
  - «Заметка» opens the notes sheet with the fragment quoted (lesson texts only).

### 3.4 Rule
Kind tag («Чтение» or «Грамматика»), title, prose, an optional table, examples. Tapping a
French example opens its miniature analysis, as in the reader; the listen button there speaks it.
Tables fit the page: columns share the width, cells wrap, and there is no horizontal scroll.
Table cells and examples use the pronunciation marks. Has the notes button.

### 3.5 Notes
A bottom sheet per lesson text and per rule.
- List of notes; a note may quote the text fragment it is attached to.
- Text field and «Сохранить», disabled while the field is empty.
- Saving updates the badge on the notes button and the underline in the text.
- Not designed yet: editing and deleting a note, one list of all notes across lessons.

### 3.6 «Практика» → «Слова»
- «Сегодня»: number of cards due and «Повторить» (disabled at zero).
- Direction: `FR → RU` shows the French word first; `RU → FR` shows the translation first;
  `Оба` draws the side for each card in the session. The choice applies to every card session.
- «Новый набор»: a grid of lesson numbers. The first tap sets the start, the second the end;
  a third tap starts over. The summary shows the range and its word count. «Начать» saves the
  range as a set and starts a session. One tap then «Начать» is a single-lesson set.
- «Темы»: short card sets by topic («Семья», «Движение», «Поход», «Город», «Дом», «Еда»,
  «Путешествия», «Учёба и работа», «Здоровье и тело», «Время и погода», «Чувства и общение»,
  «Покупки и деньги»). Each tile shows the number of words and how many are due; tapping it
  starts a session at once. The words are hand-written in `tools/themes.mjs`; a word that the
  lessons teach keeps its lesson card, a new one becomes a card of its own. The build rejects
  standalone articles and proper names (people, cities, countries) so cards stay common words.
- «Мои наборы»: saved ranges with a progress ring, learned count and due count. Tapping one
  starts a session. Saved sets are how the learner returns to a range.

**Card session** (full screen)
- Close button, set title, `done / total` counter, progress bar.
- The front shows only the French prompt or the Russian meaning without examples.
  Nouns in lessons and themes hide their leading article until the answer.
  Words without a translation stay out of practice. If no separate Russian prompt can be
  extracted, the word is available only in the French-first direction.
- Tap the card or «Показать ответ» to reveal the marked word, IPA, audio and full translation.
- The three grades «Снова», «Трудно» and «Хорошо» each show the next interval.
  «Снова» puts the card back at the end of the queue.
- On the answer side, swipe left for «Снова» or right for «Хорошо». The matching button
  highlights before release. Short drags and vertical scrolling keep the answer open.
- A session holds every card of the set, shuffled once when it starts. There is no per-session
  cap. Proper names (people, cities, countries) and articles on their own are not cards.
- End screen: counts per grade, when the next review is, «Готово».

### 3.7 «Практика» → «Формы»
- «Смешанная тренировка»: every form and every gender question of the lesson words; no cap.
- «Спряжения»: tense filter chips and a list of verbs. A verb starts a drill on that verb,
  limited to the chosen tense if one is selected.
- «Род и число»: adjectives and nouns; each starts a drill on that word.

**Drill session** (full screen, same frame as the card session)
- Verb questions show the infinitive, person and tense. Choices contrast the same person in
  different tenses and other persons in the requested tense.
- Noun or adjective question: the base word, the requested form in Russian («женский, мн. ч.»),
  and up to four full forms. Adjective agreement can leave the spelling unchanged.
- After an answer: the right option turns green and a wrong pick red, the verdict is also
  written out («Верно» or «Правильный ответ»), the full form is shown with marks, IPA and translation,
  then «Дальше».
- End screen: `right из total` and the number of mistakes.

### 3.8 «Разбор» → «Читалка»
- Text field and «Разобрать».
- Result: the phrase with the pronunciation layer always on, the full IPA line, translation,
  listen button. Words open the same popover as in lesson texts.
- Three counters: silent letters, liaisons, nasal vowels.
- A legend of the three marks, then example phrases.

### 3.9 «Разбор» → «Слово», and the pushed «Разбор слова» screen
The same view in both places.
- Input accepts any form of a word (`buvons`, `petites`, `l'enfant`, `nous buvons`).
- Senses: a word the lessons teach keeps the parts of speech its Russian label names. A verb's
  noun or adjective reading under 3% of its frequency is left out, so «parler» is only a verb, not
  a rare noun or adjective.
- Header: base form with marks, IPA, listen button, translation.
- Facts: part of speech, then by kind: verb group, past participle and auxiliary; gender for a
  noun; position for an adjective. Also silent letters, nasal vowels, lesson, card status.
- «Оттенки значения»: for a word with several close Russian equivalents (`aller`, `revenir`),
  the distinction between them, with short examples.
- Forms:
  - verb: tense switch (`Présent · Imparfait · Futur` in the sample data) and six rows
    (person in Russian, form with marks, IPA);
  - noun: 2×2 grid, definite and indefinite article by singular and plural;
  - adjective: 2×2 grid, masculine and feminine by singular and plural.
  - Each set has a one-line note on what to notice. The form the learner came from is highlighted.
    Tapping a form speaks it.
- «Тренировать формы» starts a drill on this word; «Открыть урок N» goes to the lesson.

### 3.10 «Словарь» (search)
- Every word grouped by lesson; a lesson filter as chips; the search field lives in the tab bar.
- Matches the French word without marks and the Russian translation, case-insensitive.
- Empty result: a message naming the query and how to widen the search.
- A word opens its analysis (3.9).

## 4. Pronunciation system

One visual language everywhere French is shown with marks: lesson texts, card backs, rules,
reader, word analysis, drills.

| Mark | Meaning | Shown as | Sample markup |
|---|---|---|---|
| silent | letters that are not pronounced | paler, lighter weight, dotted underline | `parl(ent)` |
| nasal | nasal vowel | soft ochre underlay | `mat[in]` |
| link | consonant heard only because of a liaison | accent colour, bold | `le{s}` |
| arc | liaison between two words | accent arc under the gap | `le{s}‿ami(s)` |

- Silence is never shown by colour alone: weight and underline carry it too.
- IPA sits under each word when the layer is on, and in brackets elsewhere.
- In a lesson text the liaison is a field on the following word, not a character in the string:
  the token carries the liaison consonant (`z`, `t`, `n`), and phrase IPA is written `il z‿ɔ̃`.
- IPA must be set in a font that holds a base letter and its combining tilde in one file.
  Subsetted web fonts split them and the nasal vowels render broken; the app uses
  system fonts for IPA for that reason.

## 5. Content model

Shapes as used by the mockups. Names are suggestions; the relationships are the point.

| Entity | Fields | Notes |
|---|---|---|
| Lesson | number, French title, Russian topic | Everything else hangs off the lesson number |
| Word | lesson, French with marks, IPA, translation | Words added from the reader have no lesson |
| Text | lesson, sentences | One text per lesson in the sample data |
| Sentence | translation, tokens | |
| Token | French with marks, IPA, gloss, liaison consonant, rule id; or punctuation | Last two are optional |
| Rule | id, lesson, kind, title, summary, paragraphs, table, examples | Table columns are typed: French, IPA, plain |
| Paradigm | lemma, kind (verb, noun, adjective), facts, sets | A set is a tense, or the gender and number grid |
| Form | lead (pronoun or article), body, IPA | Split so drills can hide the lead |
| Note | target (lesson text or rule), text, optional quoted fragment with word range | |
| Set | first lesson, last lesson | Progress is derived from card states |
| Card state | word, status (new, learning, due, known), scheduling data | Depends on the algorithm in 6.2 |
| Grammar workshop | id, title, subtitle, icon, level, theory blocks, questions | Hand-written in `tools/grammar.mjs` |
| Grammar question | prompt, optional Russian translation, options, answer, explanation | Four or more per workshop |
| Grammar review | card state, correct and total, attempts, last studied, last mistakes | One per workshop; same SM-2 states as cards |

## 6. What the mockups leave to the app

Each item below is shown in the mockups only on hand-written samples, or not at all.

### 6.1 Persistence
Notes, saved sets, card states, added words and grammar results live in memory and vanish on
reload. The app must store them on the device. Grammar results are additive: an older backup
without them loads with an empty grammar schedule. Syncing between devices is not designed.

### 6.2 Spaced repetition
The intervals on the grade buttons are fixed labels. The app needs a real scheduler: a pure
function from (card state, grade, current time) to the next state and due date, with tests.
Recommendation: SM-2 with four grades, as in classic Anki; it is small enough to own.
FSRS, which Anki uses now, is the heavier alternative. The daily limit of new cards is not
designed. Grammar tests use the same scheduler: the score maps to a grade (section 3.1a), so a
topic returns for review on the same kind of interval as a card.

### 6.3 Transcription of arbitrary text
All IPA and marks in `data.js` are typed by hand. The reader recognises three phrases.
A real engine has to produce, for any French text: IPA per word, the silent, nasal and liaison
marks, and the liaisons between words. This is the hardest part of the project:
- IPA per word can come from a pronunciation dictionary.
- Marks need an alignment of spelling against pronunciation, which no dictionary ships.
- Liaison depends on the pair of words and their grammar.

The hand-annotated lesson texts and reader samples are ready-made test fixtures for it.

### 6.4 Word forms
Eight paradigms are typed by hand (parler, boire, être, petit, cher, famille, enfant, pain).
The app needs forms for any word in the lessons at least: conjugation by tense and person,
gender and number for nouns and adjectives, and the reverse lookup from a form to its lemma.

### 6.5 Audio
The mockups assume speech synthesis, which depends on an installed French voice.
The app should use the system French voice on the device. Not designed: playback speed,
highlighting words while they are read.

### 6.6 Content
Twelve sample lessons; only lessons 5 and 7 have a text and rules. Translations and glosses
are Russian. Where real lesson content comes from is undecided (section 8).

## 7. Visual design

- Tokens are defined once in `design/app.css` under `:root` and implemented once in
  `App/Theme.swift`. Take colours, radii and type sizes from there instead of copying them here.
- Shared components live in `App/Views/Components.swift`: `Screen`, `Card`, `SectionHeader`,
  `NavSegments` (the glass segmented control in a navigation bar), `Chip`, `FilterChip`,
  `InlineSegments` (the opaque segmented control in content), the pill and icon button styles,
  `EmptyState`, `Callout` and the form rows. Screens compose these instead of restyling.
- Glass (blur, light edge) is only for the navigation layer: tab bar, navigation buttons,
  popover, sheets, the notes button. Content sits on opaque surfaces.
- One type family, Geist, with Geist Mono for counts, IPA and numeric detail. IPA is set in the
  system font (see section 4). No serif role.
- One accent (ultramarine) for interactive elements, selection and liaison. Ochre is reserved
  for nasal vowels. Red, amber and green appear only on grades, verdicts and card status.
- Corner radii are concentric: an inner element's radius is the outer radius minus the gap.
- Dark theme only; iPhone only. Motion is disabled under the reduced-motion setting.
- Touch targets are at least 44 pt.

## 8. Decisions

Taken by the owner on 2026-11-12.

1. **Stack: SwiftUI, iOS 26, sideloaded.** The owner has no Mac and no Apple developer account
   and installs IPAs with ESign and a third-party certificate. GitHub Actions (`macos-26`, Xcode 26)
   builds an unsigned IPA on every push and publishes it as the `latest` release. Consequences:
   - No entitlements, extensions or embedded frameworks, so any certificate can sign the app.
     No iCloud, sync, push or widgets.
   - An update installs over the old app only when signed by a certificate of the same team.
     Otherwise the app is deleted with its data, hence «Сохранить копию в Файлы» and
     «Восстановить из копии» on the lesson list (not in the mockups).
   - Nobody can run a simulator; UI tests attach screenshots of every screen instead.
2. **Content comes from the owner's lesson vault.** Lessons 1–25 include rules and vocabulary.
   The importer skips lessons 26–29 until their dashboards have `lesson: N` front matter.
3. **Engine: Lexique 3.83** (CC BY-SA 4.0), bundled. Gives IPA, lemma, part of speech, gender,
   number, tense and person for about 125 000 spellings. The pronunciation marks are derived by
   aligning spelling with IPA (`tools/align.mjs`, 99 % of Lexique forms align). A verb's noun or
   adjective reading under 3% of its frequency is not bundled as a separate part of speech.
   Lexique has no translations: the reader translates only words that the lessons teach.

## 8a. Where the app departs from the mockups

- Lessons have no French title in the vault: the list shows «Урок N» and the Russian topic.
- A lesson has no «Текст»: the vault keeps theory, words and exercises only (phrases, texts and
  dialogues of the textbook are left out on purpose). The lesson screen is `Правила · Слова` and
  opens on the rules; there is no `[ə]` switch, and the word popover, phrase selection and
  pronunciation layer live in the reader only.
- The vault's «Слова.md» lists the words in tables by part of speech; «Повторяющаяся лексика»
  (words of earlier lessons) is not imported, those words keep their cards in their own lessons.
- Rule ids are `<lesson>-r<n>`. The ids of the vault's earlier layout (`5-3`) are not reused, so a
  note kept under one never shows under another rule. Notes on lesson texts and on rules of the
  earlier layout stay in the backup file but are not shown.
- Rules are the vault's own Markdown (paragraphs, lists, tables, callouts), not a fixed card of
  paragraphs, table and examples. French in italics is marked up and plays when tapped.
- «Почему так читается» links to the lesson's «Правила чтения» page, chosen by matching the word's
  letters against each reading rule.
- Word analysis and form drills work for any verb, noun or adjective in the dictionary, with the
  tenses Présent, Imparfait, Futur.
- Notes are on rules only and can be deleted (swipe). Saved sets can be deleted (swipe).
- The reader lists «Правила в этой фразе»: every reading rule of the lessons that explains a
  word of the phrase, with those words; a tapped word links its rule too. The importer reads the
  rules from the rows of the «Правила чтения» tables («s на конце слова — обычно не читается») and
  stores them as data (`readingRules[].pattern`); the app applies them.
- The reader shows every rule of the lessons that applies to the phrase, in three groups:
  «Грамматика в этой фразе» (ne… pas, du, au, il y a, c'est, verb groups and persons…), «Чтение»
  (the rows of «Правила чтения», plus «Речевой поток» and «ti + гласный») and «Произношение» (the
  sounds of the phrase, how they are spelled). Each rule of kind Произношение, Грамматика or a
  reading page without rows of its own has a trigger in `tools/rule-triggers.mjs`; «Пояснения к
  словам», «Комментарии к словам» and «Исключения и частые ошибки» are notes, not rules, and are
  not shown. A lesson's «Произношение» is named after its sounds: «Звук [e]», «Звуки [u], [ɲ]». A word's reading is chosen from its neighbours (a verb after a subject
  pronoun, a noun after an article), so «la table» is not taken for a pronoun and a verb.
- Return in the reader analyses the phrase and closes the keyboard; a scroll closes it too.
  Keyboard suggestions are on; their language follows the active keyboard.
- A noun with forms of both genders (`ami`/`amie`, `acteur`/`actrice`) shows «Мужской род» and
  «Женский род», opening on the gender that was typed.
- Word analysis shows «Примеры»: up to three sentences from Tatoeba (CC BY 2.0 FR) with their
  Russian translation.
- Form drills show a translation under the question: the lesson's own translation of that form
  («je vais» → «я иду») when there is one, otherwise the person and the infinitive's translation
  («я · идти, ехать»). Russian verbs are not conjugated by rule.
- The reader makes a liaison after a subject pronoun (nous, vous, ils, elles, on) only into a
  verb or into y/en: "nous‿avons", "vous‿en", but "chez nous | à six heures".
- «Избранное»: a star on a word in the reader's popover and in word analysis. The starred
  words are a part of «Словарь» («Все слова · Избранное»): each with its translation, what kind of
  word it is («сущ., ж. р.», «глагол, от aller») and its CEFR level; a tap opens its analysis.
  They also form the practice set «Избранное», which replaced «Добавленные слова» (stored in the
  same field, so older backups load). A starred lesson word keeps its lesson card.
- Translations outside the lessons come from WikDict (Wiktionary, CC BY-SA); levels A1–C2 from
  FLELex (UCLouvain, CC BY-NC-SA 4.0): the first level at which the word occurs in FLE textbooks.
- A fourth tab, «Справочник», in three sections:
  - «Правила уроков»: one row per kind (Грамматика, Произношение, Чтение, Примечания), each listing
    the rules of that kind lesson by lesson.
  - «Служебные слова»: prepositions, conjunctions, articles, pronouns, determiners and numbers.
    The common ones come from Lexique by part of speech, then compound prepositions and
    conjunctions («à cause de», «dès que»). Every function word says what it is for under its
    translation («au — à + le: слитный артикль…»); word analysis shows the same as «Для чего».
  - «Выражения»: verbs with a preposition («penser à»), verbs with en and y («s'en aller»),
    expressions with a verb («avoir faim»), adverbial phrases, everyday formulas, idioms and
    proverbs. French has no phrasal verbs; the first two kinds are what comes nearest.
  Each word has its translation and level; cards for every kind, and «Вставь слово» for
  prepositions and conjunctions. The learner picks one word that fits two Tatoeba sentences
  from four related options. Translations and audio become available after the answer. A phrase the dictionary lacks as a whole is read by the reader for its marks and
  sound and has a speak button instead of a link to word analysis.
  Translations and uses of function words and every expression are hand-written in
  `tools/reference-own.mjs`; they win over the lessons and WikDict, which they replace where
  those translate the word as another part of speech.
- «Практика» has three parts, `Слова · Формы · Правила`, each started from the same lesson range
  grid or from a topic. «Формы» drops the per-word list (a single word is drilled from its
  analysis): «Смешанная тренировка», the lesson grid (forms of the words of those lessons, not
  saved as a set), «Спряжения» by tense, and «Род и число»: «Род существительных» (a noun with
  `un` / `une`; a noun Lexique gives both genders, «élève», «enfant», is never asked), «Артикль и
  число», «Прилагательные». Mixed and lesson drills include two gender questions.
- «Правила»: a Tatoeba sentence with a word of the chosen lessons, and four rule titles; the
  answer is a rule of the chosen lessons or kind that the sentence triggers (the reader's
  triggers). The other three do not apply. Closely related rules take priority.
  Once answered, the words it applies to are highlighted and its summary is shown. Notes are
  never asked: they have no trigger. Nor is a rule about the phrase as a whole («Речевой поток»,
  «Знаменательные и служебные слова»): it fits any phrase and has no words to highlight. A kind
  left with one rule to ask («Чтение») is not offered.
- Every question says what to do on top («Выберите форму глагола для этого лица и времени»,
  «Какое правило работает в этой фразе?»), and each practice section says it in its footer.
- Haptics: the hold that starts a phrase selection in the reader and each word it adds, card
  grades, drill answers (success or error), finished sessions, the lesson range grid, adding a
  card, saving a note, saving or restoring a backup.

## 9. Build order

Each step is usable on its own and ends with something to check on a phone.

1. App shell: tabs, per-tab stacks, tokens, both themes, sample content loaded from files.
2. Lesson list and lesson text: pronunciation layer, word and phrase selection, popover, audio.
3. Notes, stored on the device.
4. Cards: lesson-range sets, session, scheduler, stored card states.
5. Rules and the link from a word to its rule.
6. Word analysis and form drills on the eight sample paradigms.
7. Search.
8. Engines for arbitrary text and words, once decision 3 is made.

## 10. Not designed

Onboarding, settings, accounts and sync, notifications and reminders, statistics,
editing or deleting notes, a list of all notes, iPad layout, text sizes beyond the default.
