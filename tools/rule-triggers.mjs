// When a rule of the lessons applies to a phrase in the reader: one trigger per rule, by rule id,
// with the title the rule must have, so that a changed vault fails the import instead of
// linking the wrong rule.
//
// Rules of the «Правила чтения» pages are linked row by row through `readingRules` and need no
// trigger here; «Примечания» (remarks on words and common mistakes) are not rules of their own.
//
// Trigger language (evaluated by FrenchCore/RuleTriggers.swift):
//   { any: [t…] } { all: [t…] }                  combinators
//   { ipa: ['ɔ̃'] }                               a word has one of these sounds
//   { finalSound: ['z'] }                        a word ends in one of these sounds
//   { doubled: true }                            a word ends in the consonant the next one begins with
//   { droppedSchwa: true }                       a word has an e that is not pronounced inside it
//   { spelling: { letters: 'qu', sound: 'k' } }  a word spells these letters and has this sound
//   { letters: ['â', 'ê'] }                      a word has one of these letters
//   { text: ['il y a'] }                         the phrase contains these words, in this order
//   { question: true } { minWords: 3 }           the phrase is a question / has that many words
//   { properName: true }                         a capitalised word inside the sentence
//   { elision: true } { inversion: true }        l', j'… / a pronoun joined by a hyphen: "dit-il"
//   { token: pred } { sequence: [pred, pred…] }  one word / adjacent words matching predicates
//   pred: { words, suffix, lemma, pos, tags, excludingTags (tag prefixes), number: 'p', group: 1 | 2 | 3, first, afterPunctuation }

const BE = { lemma: ['être'] };
const VERB = { pos: ['VER'] };
const INFINITIVE = { tags: ['inf'] };
const PARTICIPLE = { tags: ['par:pas'] };
const AUXILIARY = { words: ['ai', 'as', 'a', 'avons', 'avez', 'ont', 'suis', 'es', 'est', 'sommes', 'êtes', 'sont'] };
const OBJECT = { words: ['me', "m'", 'te', "t'", 'le', 'la', 'les', "l'", 'lui', 'leur'], pos: ['PRO:per'] };
const DE = { words: ['de', "d'"] };
const NE = { words: ['ne', "n'"] };
const NEGATIVE = { words: ['jamais', 'rien', 'plus'] };
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const COMPARISON = { words: ['plus', 'moins', 'aussi'] };
const EMPHASIS = { text: ["c'est", 'ce sont'] };
const ADJECTIVE_POSITION = { any: [{ sequence: [{ pos: ['NOM'] }, { pos: ['ADJ'] }] }, { sequence: [{ pos: ['ADJ'] }, { pos: ['NOM'] }] }] };
const NATIONALITIES = [
  'français', 'française', 'russe', 'anglais', 'anglaise', 'allemand', 'allemande', 'italien', 'italienne',
  'espagnol', 'espagnole', 'américain', 'américaine', 'polonais', 'polonaise', 'chinois', 'chinoise',
  'japonais', 'japonaise', 'belge', 'suisse', 'canadien', 'canadienne',
];

export const TRIGGERS = {
  // Произношение: the sounds of the lesson, how they are spelled, syllables and length
  '1-r1': { title: 'Звуки [a], [l], [ʁ], [f], [v], [k], [ɡ], [t], [d], [s], [z]', trigger: { ipa: ['a', 'l', 'ʁ', 'f', 'v', 'k', 'ɡ', 't', 'd', 's', 'z'] } },
  '2-r1': { title: 'Звуки [ɛ], [ʃ], [ʒ], [p], [b], [m], [n]', trigger: { ipa: ['ɛ', 'ʃ', 'ʒ', 'p', 'b', 'm', 'n'] } },
  '2-r2': { title: 'Как пишется [ɛ]', trigger: { ipa: ['ɛ'] } },
  // The quality of e, o and eu depends on whether the syllable is open or closed.
  '2-r3': { title: 'Открытый и закрытый слог', trigger: { ipa: ['e', 'ɛ', 'o', 'ɔ', 'ø', 'œ'] } },
  // Rhythmic length is not in the reader's sound; historical length is spelled with a circumflex.
  '2-r4': { title: 'Долгота гласных', trigger: { letters: ['â', 'ê', 'î', 'ô', 'û'] } },
  '3-r1': { title: 'Звук [e]', trigger: { ipa: ['e'] } },
  '3-r2': { title: 'Как пишется [e]', trigger: { ipa: ['e'] } },
  '4-r1': { title: 'Звуки [i], [j]', trigger: { ipa: ['i', 'j'] } },
  '4-r2': { title: 'Как пишутся [i] и [j]', trigger: { ipa: ['i', 'j'] } },
  // French keeps a final voiced consonant voiced, unlike Russian: rose [ʁoz].
  '4-r3': { title: 'Согласные на конце слова и на стыке слов', trigger: { any: [{ doubled: true }, { finalSound: ['b', 'd', 'ɡ', 'v', 'z', 'ʒ'] }] } },
  '5-r1': { title: 'Звуки [œ], [ə]', trigger: { ipa: ['œ', 'ə'] } },
  '5-r2': { title: 'Как пишутся [œ] и [ə]', trigger: { ipa: ['œ', 'ə'] } },
  '5-r3': { title: 'Когда беглое [ə] выпадает', trigger: { droppedSchwa: true } },
  '6-r1': { title: 'Звук [ø]', trigger: { ipa: ['ø'] } },
  '6-r2': { title: '[ø] или [œ]', trigger: { ipa: ['ø', 'œ'] } },
  '7-r1': { title: 'Звук [y]', trigger: { ipa: ['y'] } },
  '8-r1': { title: 'Звук [ɔ]', trigger: { ipa: ['ɔ'] } },
  '9-r1': { title: 'Звук [o]', trigger: { ipa: ['o'] } },
  '9-r2': { title: '[o] или [ɔ]', trigger: { ipa: ['o', 'ɔ'] } },
  '10-r1': { title: 'Звуки [u], [ɲ]', trigger: { ipa: ['u', 'ɲ'] } },
  '11-r1': { title: 'Звук [ɔ̃]', trigger: { ipa: ['ɔ̃'] } },
  '12-r1': { title: 'Звук [ɛ̃]', trigger: { ipa: ['ɛ̃'] } },
  '13-r1': { title: 'Звук [œ̃]', trigger: { ipa: ['œ̃'] } },
  '14-r1': { title: 'Звуки [ɑ], [ɑ̃]', trigger: { ipa: ['ɑ', 'ɑ̃'] } },
  '15-r1': { title: 'Звук [w]', trigger: { ipa: ['w'] } },
  '16-r1': { title: 'Звук [ɥ]', trigger: { ipa: ['ɥ'] } },

  // Чтение: pages whose rows give no reading rule, or that say more than their rows
  '1-r3': { title: 'Речевой поток', trigger: { minWords: 3 } },
  '8-r2': { title: 'Правила чтения', trigger: { spelling: { letters: 'ti', sound: 'sj' } } },

  // Грамматика
  '1-r4': { title: 'Порядок слов', trigger: { token: { pos: ['VER'] } } },
  '1-r5': { title: 'Знаменательные и служебные слова', trigger: { minWords: 3 } },
  '1-r6': { title: 'Артикль la', trigger: { token: { words: ['la'], pos: ['ART:def'] } } },
  '2-r6': { title: 'Местоимённые прилагательные: ma, ta, sa, cette', trigger: { token: { pos: ['ADJ:pos', 'ADJ:dem'] } } },
  '2-r7': { title: 'Глагол-связка être', trigger: { token: BE } },
  '2-r8': { title: "Оборот c'est и вопрос est-ce…?", trigger: { text: ["c'est", 'est-ce'] } },
  '3-r4': { title: 'Глаголы I группы', trigger: { token: { group: 1 } } },
  '3-r5': { title: 'Множественное число существительных', trigger: { token: { pos: ['NOM'], number: 'p' } } },
  '4-r6': { title: 'Порядок слов', trigger: { token: { pos: ['VER'] } } },
  '4-r7': { title: 'Названия городов без артикля', trigger: { properName: true } },
  '4-r8': { title: 'Глаголы III группы: 3-е лицо', trigger: { token: { group: 3, tags: ['ind:pre:3s', 'ind:pre:3p'] } } },
  '4-r9': { title: 'Вопрос к подлежащему: qui', trigger: { all: [{ question: true }, { token: { words: ['qui'] } }] } },
  '5-r5': { title: 'Притяжательные прилагательные и русское «свой»', trigger: { token: { pos: ['ADJ:pos'] } } },
  '5-r6': { title: 'Выпадение гласных (элизия)', trigger: { elision: true } },
  '5-r7': { title: 'Определённый артикль', trigger: { token: { pos: ['ART:def'] } } },
  '5-r8': { title: 'Профессия без артикля', trigger: { sequence: [BE, { pos: ['NOM'] }] } },
  '5-r9': { title: '1-е лицо единственного числа', trigger: { sequence: [{ words: ['je', "j'"] }, { pos: ['VER'], tags: ['ind:pre:1s'] }] } },
  '5-r10': { title: 'Отрицание ne… pas', trigger: { any: [
    { sequence: [{ words: ['ne', "n'"] }, { pos: ['VER'] }, { words: ['pas', 'jamais', 'plus', 'rien'] }] },
    { sequence: [{ words: ['ne', "n'"] }, { pos: ['PRO:per'] }, { pos: ['VER'] }, { words: ['pas', 'jamais', 'plus', 'rien'] }] },
  ] } },
  '5-r11': { title: 'Предлог de', trigger: { token: { words: ['de', "d'"] } } },
  '5-r12': { title: 'Предлог à', trigger: { token: { words: ['à'] } } },
  '6-r4': { title: 'Время: il est', trigger: { text: ['il est', 'est-il'] } },
  '6-r5': { title: 'Прилагательные: род и число', trigger: { token: { pos: ['ADJ'] } } },
  '6-r6': { title: 'Место прилагательного', trigger: ADJECTIVE_POSITION },
  '7-r2': { title: "Артикль после c'est", trigger: { any: [
    { sequence: [{ words: ["c'"] }, { words: ['est'] }, { pos: ['ART:def', 'ART:ind'] }] },
    { sequence: [{ words: ['ce'] }, { words: ['sont'] }, { pos: ['ART:def', 'ART:ind'] }] },
  ] } },
  '7-r3': { title: '2-е лицо единственного числа', trigger: { sequence: [{ words: ['tu'] }, { pos: ['VER'], tags: ['ind:pre:2s'] }] } },
  '7-r4': { title: 'Национальность без артикля', trigger: { sequence: [BE, { words: NATIONALITIES }] } },
  '7-r5': { title: 'Вопрос', trigger: { question: true } },
  '7-r6': { title: 'Глаголы III группы в единственном числе', trigger: { token: { group: 3, tags: ['ind:pre:1s', 'ind:pre:2s', 'ind:pre:3s'] } } },
  '8-r3': { title: 'Вопрос «что?» к прямому дополнению', trigger: { all: [{ question: true }, { token: { words: ['que', "qu'"] } }] } },
  '8-r4': { title: 'Профессия с определением', trigger: { sequence: [BE, { pos: ['ART:def', 'ART:ind'] }, { pos: ['NOM'] }] } },
  '8-r5': { title: 'Слитный артикль du, des', trigger: { token: { words: ['du', 'des'] } } },
  '9-r4': { title: 'Слитный артикль au, aux', trigger: { token: { words: ['au', 'aux'] } } },
  '9-r5': { title: 'Безличные глаголы', trigger: { text: ['il faut', 'il fait', 'il pleut', 'il neige', 'faut-il'] } },
  '9-r6': { title: 'Местоимения le, la, les', trigger: { sequence: [{ words: ['le', 'la', 'les', "l'"], pos: ['PRO:per'] }, { pos: ['VER'] }] } },
  '9-r7': { title: 'Место наречия', trigger: { token: { pos: ['ADV'] } } },
  '9-r8': { title: 'Предлог jusque «до»', trigger: { token: { words: ['jusque', "jusqu'"] } } },
  '9-r9': { title: 'Инверсия после прямой речи', trigger: { token: { lemma: ['dire', 'demander', 'répondre', 'répliquer'], afterPunctuation: true } } },
  '10-r3': { title: '2-е лицо множественного числа', trigger: { any: [
    { sequence: [{ words: ['vous'] }, { pos: ['VER'], tags: ['ind:pre:2p'] }] },
    { token: { pos: ['VER'], tags: ['imp:pre:2p'], first: true } },
  ] } },
  '10-r4': { title: 'Вопрос с où «где, куда»', trigger: { token: { words: ['où'] } } },
  '10-r5': { title: 'Когда нужен определённый артикль', trigger: { token: { pos: ['ART:def'] } } },
  '10-r6': { title: 'tout «весь»', trigger: { token: { words: ['tout', 'toute', 'tous', 'toutes'] } } },
  '10-r7': { title: 'à — куда, de — откуда', trigger: { all: [{ token: { words: ['à', 'au', 'aux'] } }, { token: { words: ['de', "d'", 'du', 'des'] } }] } },
  '11-r3': { title: "c'est — ce sont", trigger: { text: ["c'est", 'ce sont'] } },
  '11-r4': { title: 'Местоимение on', trigger: { token: { words: ['on'] } } },
  '11-r5': { title: 'Глаголы I группы в настоящем времени', trigger: { token: { group: 1, tags: ['ind:pre'] } } },
  '11-r6': { title: 'Повелительное наклонение I группы', trigger: { token: { group: 1, tags: ['imp:pre'], first: true } } },
  '12-r2': { title: 'Притяжательные прилагательные', trigger: { token: { pos: ['ADJ:pos'] } } },
  '12-r3': { title: 'Указательные прилагательные', trigger: { token: { words: ['ce', 'cet', 'cette', 'ces'], pos: ['ADJ:dem'] } } },
  '12-r4': { title: 'Глаголы III группы: общие сведения', trigger: { token: { group: 3 } } },
  '12-r5': { title: 'lire и écrire', trigger: { token: { lemma: ['lire', 'écrire', 'relire', 'décrire'] } } },
  '12-r6': { title: 'Ближайшее будущее: aller + инфинитив', trigger: { sequence: [{ lemma: ['aller'], tags: ['ind:pre'] }, { pos: ['VER'], tags: ['inf'] }] } },
  '13-r2': { title: 'Неопределённый артикль', trigger: { token: { pos: ['ART:ind'] } } },
  '13-r3': { title: 'Оборот il y a', trigger: { text: ['il y a', "il n'y a", 'y a-t-il'] } },
  '13-r4': { title: 'être или il y a', trigger: { text: ['il y a', "il n'y a", 'y a-t-il'] } },
  '13-r5': { title: 'aller и глаголы типа venir', trigger: { token: { lemma: [
    'aller', 'venir', 'revenir', 'devenir', 'tenir', 'obtenir', 'retenir', 'prévenir', 'appartenir', 'soutenir', 'contenir',
  ] } } },
  '13-r6': { title: 'Вежливое желание: je voudrais', trigger: { text: ['je voudrais', 'voudriez-vous', 'nous voudrions'] } },
  '14-r3': { title: 'Наречия en «оттуда» и y «туда, там»', trigger: { sequence: [{ words: ['en', 'y'] }, { pos: ['VER'] }] } },
  '14-r4': { title: 'Вопросы с quand и comment', trigger: { token: { words: ['quand', 'comment'] } } },
  '14-r5': { title: 'Глагол faire', trigger: { token: { lemma: ['faire'] } } },
  '15-r2': { title: 'Местоимение cela', trigger: { token: { words: ['cela', 'ça'] } } },
  '15-r3': { title: 'de после отрицания', trigger: { sequence: [{ words: ['pas', 'jamais', 'plus'] }, { words: ['de', "d'"] }] } },
  '15-r4': { title: 'de после слов количества', trigger: { sequence: [{ words: ['beaucoup', 'peu', 'assez', 'trop', 'combien', 'tant', 'autant'] }, { words: ['de', "d'"] }] } },
  '15-r5': { title: 'Вопрос с combien', trigger: { token: { words: ['combien'] } } },
  '15-r6': { title: 'Глагол avoir', trigger: { token: { lemma: ['avoir'] } } },
  '15-r7': { title: "C'est… qui", trigger: { all: [EMPHASIS, { token: { words: ['qui'] } }] } },

  '16-r3': { title: 'Местоимение en', trigger: { any: [
    { sequence: [{ words: ['en'], pos: ['PRO:per'] }, VERB] },
    { sequence: [{ tags: ['imp:pre'] }, { words: ['en'] }] },
  ] } },
  '16-r4': { title: 'Числительные от 1 до 60', trigger: { token: { words: [
    'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze',
    'quinze', 'seize', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante',
  ] } } },
  '16-r5': { title: 'Глаголы être и mettre', trigger: { token: { lemma: ['être', 'mettre'] } } },

  '17-r1': { title: 'Месяцы и времена года', trigger: { any: [
    { token: { words: [...MONTHS, 'hiver', 'automne', 'printemps'] } },
    { text: ["l'été", 'en été', 'cet été'] },
  ] } },
  '17-r2': { title: 'Даты', trigger: { any: [
    { sequence: [{ pos: ['ADJ:num'] }, { words: MONTHS }] },
    { sequence: [{ words: ['premier'] }, { words: MONTHS }] },
    { text: ['quelle date', 'le combien', 'quel jour du mois'] },
  ] } },
  '17-r3': { title: 'Год', trigger: { text: ['en quelle année', "en l'an", 'en mil', 'en deux mille'] } },
  '17-r4': { title: 'Усилительные ci и là', trigger: { sequence: [{ words: ['ce', 'cet', 'cette', 'ces'] }, { pos: ['NOM'] }, { words: ['ci', 'là'] }] } },
  '17-r5': { title: 'on voit, on entend', trigger: { text: ['on voit', 'on entend'] } },
  '17-r6': { title: "c'est… qui, ce sont… qui", trigger: { all: [EMPHASIS, { token: { words: ['qui'] } }] } },
  '17-r7': { title: "Вопрос к подлежащему: qui, qu'est-ce qui", trigger: { all: [{ question: true }, { any: [
    { sequence: [{ words: ['qui'], first: true }, { tags: ['ind:pre:3s'] }] }, { text: ["qu'est-ce qui", 'qui est-ce qui'] },
  ] }] } },
  '17-r8': { title: 'Числительные от 70', trigger: { any: [
    { text: ['soixante-dix', 'soixante et onze', 'soixante-douze', 'soixante-treize', 'soixante-quatorze',
      'soixante-quinze', 'soixante-seize', 'quatre-vingt', 'quatre-vingts'] },
    { token: { words: ['cent', 'cents', 'mille'] } },
  ] } },
  '17-r9': { title: 'Глаголы на -endre, -ondre', trigger: { token: { lemma: [
    'attendre', 'entendre', 'répondre', 'vendre', 'rendre', 'descendre', 'défendre', 'tendre', 'confondre', 'fondre',
  ] } } },
  '17-r10': { title: 'Глагол voir', trigger: { token: { lemma: ['voir', 'revoir'] } } },

  '18-r1': { title: 'Приблизительное число: -aine', trigger: { token: { lemma: [
    'dizaine', 'douzaine', 'quinzaine', 'vingtaine', 'trentaine', 'quarantaine', 'cinquantaine', 'soixantaine', 'centaine',
  ] } } },
  '18-r2': { title: 'Предлог à при расстоянии', trigger: { sequence: [
    { words: ['à'] }, { pos: ['ADJ:num', 'ADJ:ind', 'ART:ind'] }, { lemma: ['kilomètre', 'mètre', 'pas', 'heure', 'minute'] }, DE,
  ] } },
  '18-r3': { title: 'en и à перед названиями стран', trigger: { sequence: [{ words: ['en', 'au', 'aux'] }, { words: [
    'france', 'russie', 'suisse', 'italie', 'espagne', 'belgique', 'angleterre', 'allemagne', 'crimée', 'europe', 'asie',
    'afrique', 'amérique', 'portugal', 'canada', 'mexique', 'chili', 'japon', 'brésil', 'sahara', 'irak', 'iran', 'afghanistan', 'angola', 'caucase',
  ] }] } },
  '18-r4': { title: '«В этом году» — без предлога', trigger: { text: ['cette année', 'cette semaine', 'cet hiver', 'cet été', 'ce printemps', 'cet automne'] } },
  '18-r5': { title: 'Неделя: huit jours, quinze jours', trigger: { text: ['huit jours', 'quinze jours', 'vingt jours'] } },
  '18-r6': { title: "midi, minuit, l'après-midi", trigger: { token: { words: ['midi', 'minuit'] } } },
  '18-r7': { title: 'Ближайшее будущее и ближайшее прошедшее', trigger: { any: [
    { sequence: [{ lemma: ['aller'], tags: ['ind:pre'] }, INFINITIVE] },
    { sequence: [{ lemma: ['aller'], tags: ['ind:pre'] }, OBJECT, INFINITIVE] },
    { sequence: [{ lemma: ['venir'], tags: ['ind:pre'] }, DE, INFINITIVE] },
    { sequence: [{ lemma: ['venir'], tags: ['ind:pre'] }, DE, OBJECT, INFINITIVE] },
  ] } },
  '18-r8': { title: 'Личные приглагольные местоимения', trigger: { sequence: [OBJECT, VERB] } },
  '18-r9': { title: 'de после слов количества', trigger: { sequence: [{ lemma: ['groupe', 'nombre', 'kilo', 'verre', 'litre', 'tasse', 'bouquet', 'dizaine', 'centaine', 'millier'] }, DE] } },
  '18-r10': { title: 'Порядковые числительные', trigger: { any: [
    { token: { words: ['premier', 'première', 'premiers', 'premières', 'second', 'seconde'] } },
    { token: { suffix: 'ième' } }, { token: { suffix: 'ièmes' } },
  ] } },
  '18-r11': { title: 'Глаголы II группы', trigger: { token: { group: 2 } } },
  '18-r12': { title: 'Глагол savoir', trigger: { token: { lemma: ['savoir'] } } },

  '19-r1': { title: 'Название предмета без артикля', trigger: { sequence: [
    { lemma: ['cours', 'leçon', 'manuel', 'devoir', 'professeur', 'examen'] }, DE,
    { words: ['français', 'russe', 'anglais', 'allemand', 'histoire', 'géographie', 'mathématiques', 'physique', 'chimie', 'grammaire'] },
  ] } },
  '19-r2': { title: 'parler français, écrire en français', trigger: { any: [
    { sequence: [{ lemma: ['parler'] }, { words: NATIONALITIES }] },
    { sequence: [{ lemma: ['écrire', 'lire', 'traduire', 'prononcer', 'dire'] }, { words: ['en'] }, { words: NATIONALITIES }] },
  ] } },
  '19-r3': { title: 'année — курс', trigger: { text: ['en quelle année êtes-vous', 'en première année', 'en deuxième année', 'en troisième année', 'en quatrième année'] } },
  '19-r4': { title: 'Nous sommes huit', trigger: { sequence: [{ words: ['sommes', 'êtes', 'sont'] }, { pos: ['ADJ:num'] }] } },
  '19-r5': { title: 'demander или interroger', trigger: { token: { lemma: ['demander', 'interroger'] } } },
  '19-r6': { title: 'plus — сравнительная степень', trigger: { sequence: [{ words: ['plus'] }, { pos: ['ADJ', 'ADV'] }] } },
  '19-r7': { title: '«Очень»: très или beaucoup', trigger: { token: { words: ['très', 'beaucoup'] } } },
  '19-r8': { title: 'Participe passé в роли определения', trigger: { sequence: [{ pos: ['NOM'] }, PARTICIPLE] } },
  '19-r9': { title: 'Местоимённые глаголы', trigger: { any: [
    { sequence: [{ words: ['se', "s'"] }, VERB] },
    { text: ['je me', 'tu te', 'nous nous', 'vous vous'] },
    { sequence: [{ words: ['je'] }, { words: ["m'"] }, VERB] },
    { sequence: [{ words: ['tu'] }, { words: ["t'"] }, VERB] },
  ] } },
  '19-r10': { title: 'Особенности глаголов I группы', trigger: { token: { lemma: [
    'prononcer', 'commencer', 'placer', 'corriger', 'manger', 'conjuguer', 'répéter', 'préférer', 'lever', 'promener', 'acheter', 'appeler', 'jeter',
  ] } } },
  '19-r11': { title: 'Глаголы типа prendre', trigger: { token: { lemma: ['prendre', 'apprendre', 'comprendre', 'reprendre', 'surprendre', 'entreprendre'] } } },

  '20-r1': { title: 'avec + отвлечённое существительное', trigger: { sequence: [
    { words: ['avec'] }, { words: ['attention', 'joie', 'plaisir', 'intérêt', 'soin', 'amour', 'patience', 'courage', 'curiosité', 'force', 'peine', 'difficulté'] },
  ] } },
  '20-r2': { title: 'Приставка re-', trigger: { token: { lemma: ['revoir', 'relire', 'refaire', 'redire', 'recommencer', 'revenir', 'reprendre', 'retourner', 'réécrire'] } } },
  '20-r3': { title: 'sur или dans: площадь, улица, остров', trigger: { text: ['sur la place', 'sur le boulevard', "sur l'avenue", 'dans la rue', "dans l'île"] } },
  '20-r4': { title: 'matin и soir без артикля', trigger: { sequence: [
    { words: ['hier', 'demain', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche', 'lendemain'] }, { words: ['matin', 'soir'] },
  ] } },
  '20-r5': { title: 'Наречия на -ment', trigger: { token: { pos: ['ADV'], suffix: 'ment' } } },
  '20-r6': { title: 'savoir или connaître', trigger: { token: { lemma: ['savoir', 'connaître'] } } },
  '20-r7': { title: 'place Pouchkine — без предлога', trigger: { all: [
    { token: { words: ['place', 'bibliothèque', 'rue', 'avenue', 'boulevard'] } }, { properName: true },
  ] } },
  '20-r8': { title: 'Passé composé', trigger: { any: [
    { sequence: [AUXILIARY, PARTICIPLE] }, { sequence: [AUXILIARY, { pos: ['ADV'] }, PARTICIPLE] },
  ] } },
  '20-r9': { title: 'Место наречия в сложных временах', trigger: { any: [
    { sequence: [AUXILIARY, { pos: ['ADV'] }, PARTICIPLE] }, { sequence: [AUXILIARY, PARTICIPLE, { pos: ['ADV'] }] },
  ] } },
  '20-r10': { title: 'Множественное число на -x', trigger: { token: { pos: ['NOM', 'ADJ'], number: 'p', suffix: 'x' } } },
  '20-r11': { title: 'Глагол connaître', trigger: { token: { lemma: ['connaître'] } } },

  '21-r1': { title: 'Место работы: à', trigger: { sequence: [
    { lemma: ['caissier', 'ouvrier', 'professeur', 'étudiant', 'employé', 'ingénieur', 'médecin', 'secrétaire'] }, { words: ['à', 'au', 'aux'] },
  ] } },
  '21-r2': { title: 'ne… jamais, ne… rien, ne… plus — без pas', trigger: { any: [
    { sequence: [NE, VERB, NEGATIVE] }, { sequence: [NE, OBJECT, VERB, NEGATIVE] },
  ] } },
  '21-r3': { title: 'quelque chose de, rien de + прилагательное', trigger: { any: [
    { sequence: [{ words: ['quelque'] }, { words: ['chose'] }, DE, { pos: ['ADJ'] }] },
    { sequence: [{ words: ['rien'] }, DE, { pos: ['ADJ'] }] },
  ] } },
  '21-r4': { title: 'si — «да» в ответ на отрицание', trigger: { text: ['si,', 'si !', 'si!', 'mais si', 'si.'] } },
  '21-r5': { title: 'Часы', trigger: { token: { lemma: ['montre', 'horloge', 'réveil', 'pendule'] } } },
  '21-r6': { title: 'Который час: il est…', trigger: { any: [
    { text: ['quelle heure', 'il est midi', 'il est minuit', "un quart d'heure", 'une demi-heure'] },
    { sequence: [{ words: ['est'] }, { pos: ['ADJ:num', 'ART:ind'] }, { lemma: ['heure'] }] },
  ] } },
  '21-r7': { title: 'Passé composé местоимённых глаголов', trigger: { any: [
    { sequence: [{ words: ['me', "m'", 'te', "t'", 'se', "s'"] }, { words: ['suis', 'es', 'est', 'sont'] }, PARTICIPLE] },
    { sequence: [{ words: ['nous', 'vous'] }, { words: ['nous', 'vous'] }, { words: ['sommes', 'êtes'] }, PARTICIPLE] },
  ] } },
  '21-r8': { title: 'même: «тот же» и «даже»', trigger: { token: { words: ['même', 'mêmes'] } } },
  '21-r9': { title: 'Место прилагательного-определения', trigger: ADJECTIVE_POSITION },
  '21-r10': { title: 'Вопрос к дополнению', trigger: { all: [{ question: true }, { any: [
    { token: { words: ['que', 'quoi'] } }, { sequence: [{ pos: ['PRE'] }, { words: ['qui'] }] },
    { all: [{ token: { words: ['qui'] } }, { inversion: true }] },
  ] }] } },
  '21-r11': { title: 'Глаголы типа partir', trigger: { token: { lemma: ['partir', 'repartir', 'sortir', 'dormir', 'sentir', 'servir', 'mentir'] } } },

  '22-r1': { title: "Выделение обстоятельства: c'est… que", trigger: { all: [{ text: ["c'est"] }, { token: { words: ['que', "qu'"] } }] } },
  '22-r2': { title: 'seul — «только» при подлежащем', trigger: { token: { words: ['seul', 'seule', 'seuls', 'seules'], first: true } } },
  '22-r3': { title: 'Отрицание при инфинитиве', trigger: { any: [
    { sequence: [NE, { words: ['pas', 'jamais', 'plus', 'rien'] }, INFINITIVE] },
    { sequence: [NE, { words: ['pas', 'jamais', 'plus', 'rien'] }, OBJECT, INFINITIVE] },
  ] } },
  '22-r4': { title: 'ne… que — «только»', trigger: { all: [{ token: NE }, { token: { words: ['que', "qu'"] } }] } },
  '22-r5': { title: 'Вынос дополнения вперёд (la reprise)', trigger: { sequence: [
    { pos: ['PRO:per'], afterPunctuation: true }, { words: ['le', 'la', 'les', "l'", 'en'] }, VERB,
  ] } },
  '22-r6': { title: 'avant или devant — «перед»', trigger: { token: { words: ['avant', 'devant'] } } },
  '22-r7': { title: 'pas, plus без ne', trigger: { any: [
    { token: { words: ['pas'], first: true } }, { text: ['mais pas', 'pas trop'] },
    { sequence: [{ words: ['plus'], first: true }, DE] },
  ] } },
  '22-r8': { title: 'Imparfait', trigger: { token: { tags: ['ind:imp'] } } },
  '22-r9': { title: 'Согласование причастия с avoir', trigger: { any: [
    { sequence: [{ words: ['le', 'la', 'les', "l'"] }, { lemma: ['avoir'] }, PARTICIPLE] },
    { sequence: [{ words: ['que', "qu'"] }, { pos: ['PRO:per'] }, { lemma: ['avoir'] }, PARTICIPLE] },
  ] } },
  '22-r10': { title: 'le в значении «это»', trigger: { sequence: [{ words: ['le', "l'"] }, { lemma: ['faire', 'dire', 'savoir', 'croire', 'penser', 'comprendre'] }] } },
  '22-r11': { title: 'comme, parce que, car', trigger: { text: ['comme', 'parce que', 'car'] } },
  '22-r12': { title: 'pourquoi', trigger: { token: { words: ['pourquoi'] } } },
  '22-r13': { title: 'pouvoir и vouloir', trigger: { token: { lemma: ['pouvoir', 'vouloir'] } } },

  '23-r1': { title: 'Futur simple', trigger: { token: { tags: ['ind:fut'] } } },
  '23-r2': { title: 'Условное придаточное с si', trigger: { all: [
    { any: [{ token: { words: ['si'] } }, { text: ["s'il", "s'ils"] }] }, { token: { tags: ['ind:fut', 'imp:pre'] } },
  ] } },
  '23-r3': { title: 'Отрицательный вопрос', trigger: { all: [{ question: true }, { token: NE }] } },
  '23-r4': { title: 'Неопределённое местоимение tout', trigger: { any: [
    { sequence: [{ words: ['tout', 'tous', 'toutes'] }, VERB] }, { sequence: [VERB, { words: ['tout', 'tous', 'toutes'] }] },
  ] } },
  '23-r5': { title: 'Dire и interdire', trigger: { token: { lemma: ['dire', 'interdire'] } } },

  '24-r1': { title: 'Самостоятельные личные местоимения', trigger: { any: [
    { token: { words: ['moi', 'toi', 'eux', 'soi'] } }, { sequence: [{ pos: ['PRE'] }, { words: ['lui', 'elle', 'nous', 'vous', 'elles'] }] },
  ] } },
  '24-r2': { title: 'Степени сравнения прилагательных', trigger: { any: [
    { sequence: [COMPARISON, { pos: ['ADJ'] }] }, { token: { lemma: ['meilleur', 'pire', 'moindre'] } },
  ] } },
  '24-r3': { title: 'De вместо des перед прилагательным', trigger: { sequence: [DE, { pos: ['ADJ'], number: 'p' }, { pos: ['NOM'], number: 'p' }] } },

  '25-r2': { title: 'Passé simple', trigger: { token: { tags: ['ind:pas'], excludingTags: ['ind:pre', 'par:pas'] } } },
  '25-r3': { title: 'Степени сравнения наречий', trigger: { any: [
    { sequence: [COMPARISON, { pos: ['ADV'] }] }, { token: { words: ['mieux'] } }, { text: ['plus de', 'moins de'] },
  ] } },
};

/**
 * Puts each trigger on its rule. Every rule of kind Произношение, Грамматика, or a «Чтение»
 * page without rows of its own, must have one with the right title: a vault that changed fails loudly.
 */
export function attachTriggers(lessons, readingRules, triggers = TRIGGERS) {
  const itemized = new Set(readingRules.map((entry) => entry.rule));
  const missing = [];
  for (const rule of lessons.flatMap((lesson) => lesson.rules)) {
    const known = triggers[rule.id];
    if (known && known.title !== rule.title) {
      throw new Error(`Rule ${rule.id} is now «${rule.title}», but its trigger is for «${known.title}». Update tools/rule-triggers.mjs.`);
    }
    if (known) rule.trigger = known.trigger;
    else if (rule.kind !== 'Примечания' && !(rule.kind === 'Чтение' && itemized.has(rule.id))) missing.push(`${rule.id} «${rule.title}»`);
  }
  if (missing.length > 0) throw new Error(`Rules without a trigger in tools/rule-triggers.mjs: ${missing.join(', ')}`);
}
