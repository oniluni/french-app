#!/usr/bin/env node
// The grammar track: short lessons with theory and a test, written by hand.
//
// Each workshop is one page in the app. `theory` is Markdown in the same subset as the lesson
// vault, so `build-grammar.mjs` can turn it into the blocks the app renders.

export const workshops = [
  {
    id: 'questions',
    title: 'Вопросительные предложения',
    subtitle: 'Интонация, est-ce que и инверсия',
    icon: 'questionmark.bubble.fill',
    level: 'A1–A2',
    theory: `
# Три способа задать вопрос

Один и тот же вопрос по-французски можно построить по-разному. Выбор зависит от ситуации: интонация — для друзей, est-ce que — в нейтральной речи, инверсия — в формальной.

| Способ | Пример | Когда уместен |
| --- | --- | --- |
| Интонация | *Tu parles français ?* | Разговорная речь, короткий вопрос |
| Est-ce que | *Est-ce que tu parles français ?* | Нейтрально, подходит почти везде |
| Инверсия | *Parles-tu français ?* | Книжно, формально, в письме |

## Вопросительные слова

Вопросительное слово ставят в начало фразы. Дальше порядок зависит от выбранного способа.

| Слово | Значение | Пример |
| --- | --- | --- |
| Qui | кто | *Qui parle ?* |
| Que / Qu'est-ce que | что | *Qu'est-ce que tu manges ?* |
| Où | где, куда | *Où est-ce que tu vas ?* |
| Quand | когда | *Quand arrives-tu ?* |
| Comment | как | *Comment tu t'appelles ?* |
| Pourquoi | почему | *Pourquoi est-ce que tu ris ?* |
| Combien | сколько | *Combien de frères as-tu ?* |

## Инверсия: три детали

1. Глагол и местоимение меняются местами, между ними ставится дефис: *Tu habites à Paris* → *Habites-tu à Paris ?*
2. Если форма глагола оканчивается на гласную, перед *il*, *elle* и *on* вставляют *-t-*. После *t* или *d* достаточно дефиса. Примеры — *Part-elle ?*, *Prend-on le train ?*, *Va-t-il au cinéma ?*
3. В сложном времени при инверсии местоимение ставят после вспомогательного глагола: *As-tu fini ?*

> [!warning] Не путайте
> *Est-ce que* — это не вопросительное слово «что». Это служебный оборот, который просто вводит вопрос. «Что» — это *que* или *qu'est-ce que*.

## Вопрос к подлежащему и к дополнению

- К подлежащему: *Qui parle ?* — «Кто говорит?» После qui глагол стоит в 3-м лице единственного числа.
- К дополнению: *Qui est-ce que tu vois ?* — «Кого ты видишь?» Здесь qui — дополнение, поэтому порядок слов сохраняется.
- О предмете спрашивают *qu’est-ce qui* для подлежащего и *qu’est-ce que* для дополнения. Сравните *Qu’est-ce qui tombe ?* и *Qu’est-ce que tu regardes ?*
`,
    questions: [
      {
        prompt: "— ___ a laissé ce sac ici ? — Le facteur.",
        translation: "Кто оставил здесь эту сумку? Почтальон.",
        options: ["Qui est-ce qui", "Qui est-ce que", "Qu’est-ce qui", "Qu’est-ce que"],
        answer: 0,
        explanation: "Почтальон сам оставил сумку. О человеке спрашиваем *qui*, а перед глаголом нужен второй *qui* в роли подлежащего.",
      },
      {
        prompt: "— ___ tu as invité au dîner ? — Mes voisins.",
        translation: "Кого ты пригласил на ужин? Соседей.",
        options: ["Qui est-ce que", "Qui est-ce qui", "Qu’est-ce que", "Qu’est-ce qui"],
        answer: 0,
        explanation: "Соседи — люди, поэтому вопрос начинается с *qui*. Подлежащее уже есть, *tu*, и перед ним ставим *que*.",
      },
      {
        prompt: "— ___ fait ce bruit ? — Le moteur.",
        translation: "Что так шумит? Мотор.",
        options: ["Qu’est-ce qui", "Qu’est-ce que", "Qui est-ce qui", "Qui est-ce que"],
        answer: 0,
        explanation: "Источник звука — предмет. Он сам производит шум, поэтому нужна форма *qu’est-ce qui*.",
      },
      {
        prompt: "À quelle heure ___ demain ? (elle, partir)",
        translation: "Во сколько она завтра уезжает?",
        options: ["part-elle", "part-t-elle", "pars-elle", "pars-t-elle"],
        answer: 0,
        explanation: "Форма *elle part* уже оканчивается на *t*. При инверсии достаточно дефиса.",
      },
      {
        prompt: "Pourquoi ___ si tôt hier ? (il, rentrer)",
        translation: "Почему он вчера так рано вернулся?",
        options: ["est-il rentré", "a-t-il rentré", "est-t-il rentré", "est rentré-il"],
        answer: 0,
        explanation: "Здесь *rentrer* означает «вернуться» и употребляется с *être*. Местоимение ставится сразу после *est*.",
      },
      {
        prompt: "— ___ places reste-t-il ? — Trois.",
        translation: "Сколько мест осталось? Три.",
        options: ["Combien de", "Combien des", "Combien les", "Combien"],
        answer: 0,
        explanation: "Перед существительным без указания на конкретный набор предметов количество спрашивают через *combien de*.",
      },
    ],
  },
  {
    id: 'imperative',
    title: 'Повелительное наклонение',
    subtitle: 'Impératif: просьбы и команды',
    icon: 'hand.point.right.fill',
    level: 'A1–A2',
    theory: `
# Impératif

Повелительное наклонение говорит собеседнику, что делать. Во французском у него три формы: *tu*, *nous* и *vous*. Подлежащее не называется.

| Глагол | tu | nous | vous |
| --- | --- | --- | --- |
| parler | *parle* | *parlons* | *parlez* |
| finir | *finis* | *finissons* | *finissez* |
| aller | *va* | *allons* | *allez* |
| être | *sois* | *soyons* | *soyez* |
| avoir | *aie* | *ayons* | *ayez* |
| faire | *fais* | *faisons* | *faites* |

## Главное правило для глаголов I группы

В форме *tu* глаголы на -er теряют конечную -s: *tu parles* → *parle*, *tu manges* → *mange*. У остальных групп -s обычно остаётся: *finis*, *prends*.

## Отрицание и местоимения

Отрицание окружает глагол: *Ne parle pas !* В утвердительной форме возвратное местоимение стоит после глагола: *Lève-toi !* В отрицании оно переходит перед глаголом: *Ne te lève pas !*

В утвердительной форме местоимения-дополнения ставятся после глагола через дефис: *Donne-le-moi !* В отрицательной — возвращаются перед глаголом: *Ne me le donne pas !*

> [!info] Вежливая просьба
> Повелительное наклонение может звучать резко. Для вежливости добавляют *s'il te plaît* или *s'il vous plaît*, а в инструкциях и меню часто используют инфинитив: *Ne pas fumer* — «Не курить».

## Запомните

- *Aller* в форме tu: **va**, а не *vas*.
- *Faire* в форме vous: **faites**, а не *faisez*.
- *Être* в форме tu: **sois**.
`,
    questions: [
      {
        prompt: "Léa, ___ ta veste et ___ vite ! (prendre, rentrer)",
        translation: "Леа, возьми куртку и скорее возвращайся!",
        options: ["prends / rentre", "prend / rentres", "prends / rentres", "prend / rentre"],
        answer: 0,
        explanation: "У *prendre* сохраняется *s*, а у глагола первой группы *rentrer* в повелительной форме оно исчезает.",
      },
      {
        prompt: "Tu es en retard. ___ et ___ ! (se lever, se dépêcher)",
        translation: "Ты опаздываешь. Вставай и поторопись!",
        options: ["Lève-toi / dépêche-toi", "Lèves-toi / dépêche-toi", "Lève-toi / dépêches-toi", "Lèves-toi / dépêches-toi"],
        answer: 0,
        explanation: "Оба глагола относятся к первой группе. Перед *toi* ни в одной из этих форм нет конечной *s*.",
      },
      {
        prompt: "Malo, ___ avant six heures ! (ne pas se réveiller)",
        translation: "Мало, не просыпайся до шести!",
        options: ["ne te réveille pas", "ne te réveilles pas", "ne réveille-toi pas", "ne toi réveille pas"],
        answer: 0,
        explanation: "При запрете *toi* меняется на *te* и встаёт перед глаголом. Форма *réveille* пишется без *s*.",
      },
      {
        prompt: "Tu as mes clés ? ___, s’il te plaît. (rendre, à moi)",
        translation: "У тебя мои ключи? Верни их мне, пожалуйста.",
        options: ["Rends-les-moi", "Rends-moi-les", "Rends-les-me", "Rends-me-les"],
        answer: 0,
        explanation: "В утвердительной просьбе сначала называем предметы *les*, затем получателя *moi*. Оба местоимения присоединяем дефисами.",
      },
      {
        prompt: "Cette lettre est pour Léa. ___ ! (ne pas montrer, à moi, tu)",
        translation: "Это письмо для Леа. Не показывай его мне!",
        options: ["Ne me la montre pas", "Ne la me montre pas", "Ne montre-la-moi pas", "Ne me le montre pas"],
        answer: 0,
        explanation: "В отрицании *me* стоит перед *la*. Женский род слова *lettre* требует *la*.",
      },
      {
        prompt: "Les enfants, ___ patients et ___ confiance ! (être, avoir)",
        translation: "Дети, будьте терпеливы и не теряйте уверенности!",
        options: ["soyez / ayez", "soyez / avez", "êtes / ayez", "êtes / avez"],
        answer: 0,
        explanation: "При обращении к нескольким людям используем повелительные формы *soyez* и *ayez*. Формы *êtes* и *avez* относятся к настоящему времени.",
      },
    ],
  },
  {
    id: 'pronouns',
    title: 'Местоимения-дополнения',
    subtitle: 'le, la, les, lui, leur',
    icon: 'person.2.fill',
    level: 'A2',
    theory: `
# Кого? Кому?

Французские местоимения-дополнения заменяют существительное и ставятся **перед** глаголом. Сначала нужно понять, какое это дополнение: прямое (кого? что?) или косвенное (кому?).

| Прямое дополнение | Значение | Косвенное дополнение | Значение |
| --- | --- | --- | --- |
| le | его, это (м. р.) | lui | ему, ей |
| la | её, это (ж. р.) | leur | им |
| les | их | — | — |

## Прямое дополнение

*Je lis le livre.* → *Je le lis.* — «Я его читаю». Местоимение *le* заменяет *le livre* и стоит перед *lis*.

*Elle regarde les photos.* → *Elle les regarde.* — «Она их смотрит».

## Косвенное дополнение

Если глагол требует предлога *à* (parler à, téléphoner à, donner à), существительное заменяют на *lui* или *leur*:

*Je parle à Marie.* → *Je lui parle.* — «Я с ней говорю».

*Elle téléphone à ses parents.* → *Elle leur téléphone.* — «Она им звонит».

## Порядок местоимений

Если получателя заменяют *lui* или *leur*, сначала идёт прямое дополнение:

*Il donne les fleurs à Marie.* → *Il les lui donne.* — «Он их ей даёт».

Порядок: **me / te / nous / vous** → **le / la / les** → **lui / leur**. Например: *Il me les donne.* — «Он мне их даёт».

## Отрицание

В отрицании местоимение остаётся перед глаголом, а *ne* и *pas* окружают всю конструкцию:

*Je ne le vois pas.* — «Я его не вижу».

> [!warning] Не переводите предлог отдельно
> В русском «ему» и «ей» — разные слова, а во французском *lui* обозначает и то и другое. Смотрите на глагол: если он требует *à*, используйте *lui / leur*.
`,
    questions: [
      {
        prompt: "Je vois Nina et je téléphone à Nina. → Je ___ vois et je ___ téléphone.",
        translation: "Я вижу Нину и звоню ей.",
        options: ["la / lui", "lui / la", "la / la", "lui / lui"],
        answer: 0,
        explanation: "После *voir* предлога нет, поэтому *la*. У глагола *téléphoner à* адресат заменяется на *lui*.",
      },
      {
        prompt: "Paul écoute ses amis et répond à ses amis. → Il ___ écoute et ___ répond.",
        translation: "Поль слушает друзей и отвечает им.",
        options: ["les / leur", "leur / les", "les / les", "leur / leur"],
        answer: 0,
        explanation: "*Écouter quelqu’un* требует прямого дополнения *les*. С *répondre à* для нескольких адресатов нужно *leur*.",
      },
      {
        prompt: "Tu prêtes ton vélo aux voisins ? — Oui, je ___ prête.",
        translation: "Ты одалживаешь велосипед соседям? Да, одалживаю.",
        options: ["le leur", "leur le", "le lui", "les leur"],
        answer: 0,
        explanation: "Один велосипед заменяем на *le*, нескольких соседей на *leur*. Сначала ставим *le*.",
      },
      {
        prompt: "Il montre les photos à sa sœur. → Il ___ montre.",
        translation: "Он показывает фотографии сестре.",
        options: ["les lui", "lui les", "les leur", "la lui"],
        answer: 0,
        explanation: "Фотографий несколько, поэтому *les*. Сестра одна, поэтому *lui*. В этой паре *les* стоит первым.",
      },
      {
        prompt: "Tu me passes la carte ? — Oui, je ___ passe.",
        translation: "Передашь мне карту? Да, передам тебе.",
        options: ["te la", "la te", "te le", "la lui"],
        answer: 0,
        explanation: "В ответе собеседник обращается к тебе, поэтому нужно *te*. Оно предшествует *la*, которое заменяет *la carte*.",
      },
      {
        prompt: "Nous ne donnons pas les clés à Paul. → Nous ___ donnons pas.",
        translation: "Мы не даём Полю ключи.",
        options: ["ne les lui", "ne lui les", "ne les leur", "les lui ne"],
        answer: 0,
        explanation: "После *ne* ставим сначала ключи (*les*), затем получателя (*lui*). Отрицание завершается после глагола.",
      },
    ],
  },
  {
    id: 'en-y',
    title: 'Местоимения en и y',
    subtitle: 'Заменяем места, вещи и количества',
    icon: 'arrow.left.arrow.right',
    level: 'A2',
    theory: `
# Два коротких местоимения

**Y** заменяет место или вещь с предлогом *à*: *à Paris*, *à la gare*, *à ce projet*. **En** заменяет место или количество с предлогом *de*: *de Paris*, *du café*, *des pommes*.

| Исходная фраза | С местоимением | Значение |
| --- | --- | --- |
| Je vais à Paris. | *J'y vais.* | Я туда иду. |
| Je reviens de Paris. | *J'en reviens.* | Я оттуда возвращаюсь. |
| Tu veux du café ? | *Tu en veux ?* | Ты хочешь кофе? |
| J'ai deux frères. | *J'en ai deux.* | У меня их два. |
| Nous pensons à ce voyage. | *Nous y pensons.* | Мы думаем об этом. |

## Y: куда и о чём

*Y* заменяет дополнение с *à*, когда речь о месте или предмете, а не о человеке:

- *Je vais à la gare.* → *J'y vais.*
- *Il pense à son travail.* → *Il y pense.*
- *Nous répondons à la question.* → *Nous y répondons.*

О людях чаще говорят *à lui / à elle*: *Je pense à Marie* → *Je pense à elle*, а не *Je lui pense*.

## En: откуда и сколько

*En* заменяет *de + существительное*:

- *Je reviens du travail.* → *J'en reviens.*
- *Elle mange des pommes.* → *Elle en mange.*
- *Tu as combien de frères ?* → *J'en ai deux.*

После *en* количество сохраняется: *J'en ai deux* — «У меня их два».

> [!warning] Место в предложении
> Оба местоимения стоят перед глаголом. В отрицании *ne* идёт перед местоимением, а *pas* — после глагола: *Je n'y vais pas.* *Je n'en ai pas.*

## Запомните

- *Y* → *à* + место или вещь.
- *En* → *de* + место, вещество или количество.
- *Il y a* — отдельный оборот, здесь *y* не заменяет ничего.
`,
    questions: [
      {
        prompt: "Tu vas à Lyon ou tu reviens de Lyon ? — J’___ vais ce soir et j’___ reviens lundi.",
        translation: "Ты едешь в Лион или возвращаешься оттуда? Еду вечером и возвращаюсь в понедельник.",
        options: ["y / en", "en / y", "y / y", "en / en"],
        answer: 0,
        explanation: "Направление *à Lyon* заменяется на *y*. Исходная точка *de Lyon* заменяется на *en*.",
      },
      {
        prompt: "Tu penses à ce voyage ? Tu parles de ce voyage ? → Tu ___ penses ? Tu ___ parles ?",
        translation: "Ты думаешь об этой поездке? Говоришь о ней?",
        options: ["y / en", "en / y", "en / en", "y / y"],
        answer: 0,
        explanation: "Выбор зависит от предлога глагола. *Penser à* даёт *y*, а *parler de* даёт *en*.",
      },
      {
        prompt: "Des croissants ? Paul ___ prend trois. (prendre trois croissants)",
        translation: "Круассаны? Поль возьмёт три.",
        options: ["en", "y", "les", "leur"],
        answer: 0,
        explanation: "Когда количество указано числом, существительное заменяется на *en*. Числительное *trois* остаётся.",
      },
      {
        prompt: "Le pain, tu ___ coupes ? Du pain, tu ___ veux encore ?",
        translation: "Ты нарежешь хлеб? Хочешь ещё хлеба?",
        options: ["le / en", "en / le", "le / le", "en / en"],
        answer: 0,
        explanation: "В первом вопросе речь о конкретном хлебе, *le pain*. Во втором просят неопределённое количество, *du pain*.",
      },
      {
        prompt: "Paul répond à Léa puis à ce message. → Il ___ répond, puis il ___ répond.",
        translation: "Поль отвечает Леа, затем отвечает на это сообщение.",
        options: ["lui / y", "y / lui", "lui / en", "la / y"],
        answer: 0,
        explanation: "Для человека с *répondre à* нужно *lui*. Для предмета с тем же предлогом используется *y*.",
      },
      {
        prompt: "Il reste des places ? — Non, il ___ a plus.",
        translation: "Остались места? Нет, мест больше нет.",
        options: ["n’y en", "n’en y", "n’y les", "n’en les"],
        answer: 0,
        explanation: "В обороте *il y a* сохраняется *y*, а *de places* заменяется на *en*. Порядок всегда *y en*.",
      },
    ],
  },
  {
    id: 'il-y-a',
    title: 'Il y a и безличные обороты',
    subtitle: '«Есть», «нужно» и «стоит»',
    icon: 'mappin.and.ellipse',
    level: 'A1',
    theory: `
# Il y a

*Il y a* значит «есть», «имеется», «находится». Оборот не меняется по числам: *il y a un parc*, *il y a des parcs*.

| Утверждение | Отрицание | Вопрос |
| --- | --- | --- |
| *Il y a une boulangerie.* | *Il n'y a pas de boulangerie.* | *Y a-t-il une boulangerie ?* |

После отрицания *un / une / des* обычно заменяются на *de*: *Il n'y a pas de problème.*

## Il faut

*Il faut* + инфинитив значит «нужно», «надо»:

- *Il faut étudier.* — Нужно учиться.
- *Il faut partir.* — Пора уходить.
- *Il ne faut pas fumer.* — Нельзя курить.

## Il est, il fait

- *Il est* + прилагательное + *de* + инфинитив: *Il est important de pratiquer.* — Важно практиковаться.
- *Il fait* + погода: *Il fait froid.* — Холодно. *Il fait beau.* — Хорошая погода.
- *Il est* + время: *Il est huit heures.*

> [!info] Чем отличается от il est?
> *Il y a* сообщает о наличии: *Il y a un livre sur la table.* *Il est* описывает или оценивает: *Il est intéressant.* Не переводите оба оборота одним русским «есть».

## Запомните

- С отрезком времени *il y a* означает «назад», а *dans* — «через».
- *Il y a* не согласуется с существительным: *il y a un / une / des*.
- В отрицании: *il n'y a pas de*.
- В вопросе: *Y a-t-il… ?* — с вставным *-t-*.
`,
    questions: [
      {
        prompt: "À midi, ___ très chaud, mais ___ du vent.",
        translation: "В полдень очень жарко, но дует ветер.",
        options: ["il fait / il y a", "il y a / il fait", "il est / il fait", "il fait / il est"],
        answer: 0,
        explanation: "Температуру описываем через *il fait* с прилагательным. Наличие ветра выражаем через *il y a du vent*.",
      },
      {
        prompt: "___ huit heures et ___ déjà beaucoup de monde devant la porte.",
        translation: "Восемь часов, а у двери уже много людей.",
        options: ["Il est / il y a", "Il y a / il est", "Il fait / il y a", "Il est / il fait"],
        answer: 0,
        explanation: "Время на часах вводится оборотом *il est*. Чтобы сказать, что где-то есть люди, употребляем *il y a*.",
      },
      {
        prompt: "___ partir maintenant. ___ encore trois kilomètres à faire.",
        translation: "Нужно выходить сейчас. Осталось пройти ещё три километра.",
        options: ["Il faut / Il y a", "Il y a / Il faut", "Il est / Il y a", "Il faut / Il fait"],
        answer: 0,
        explanation: "Необходимость перед инфинитивом выражает *il faut*. Оставшееся расстояние обозначает *il y a*.",
      },
      {
        prompt: "Dans la cour, il y a des arbres. → Dans la cour, ___ (négation)",
        translation: "Во дворе нет деревьев.",
        options: ["il n’y a pas d’arbres.", "il ne y a pas d’arbres.", "il n’y a pas des arbres.", "il n’a pas y d’arbres."],
        answer: 0,
        explanation: "В отрицании *ne* сокращается перед *y*. Вместо *des* ставим *de*, а перед гласной оно принимает форму *d’*.",
      },
      {
        prompt: "___ une pharmacie près d’ici ? (inversion)",
        translation: "Есть ли поблизости аптека?",
        options: ["Y a-t-il", "Y a-il", "A-t-il y", "Y-a-t-il"],
        answer: 0,
        explanation: "При инверсии *y* остаётся отдельным словом перед глаголом. Между *a* и *il* появляется *-t-*.",
      },
      {
        prompt: "Le train a quitté la gare ___ dix minutes. Le prochain partira ___ une heure.",
        translation: "Поезд покинул станцию десять минут назад. Следующий отправится через час.",
        options: ["il y a / dans", "depuis / dans", "dans / il y a", "il y a / depuis"],
        answer: 0,
        explanation: "*Il y a* отсчитывает время назад от настоящего момента. *Dans* указывает, через сколько времени случится следующее событие.",
      },
    ],
  },
  {
    id: 'articles',
    title: 'Артикли',
    subtitle: 'Определённый, неопределённый и частичный',
    icon: 'textformat.abc',
    level: 'A1–A2',
    theory: `
# Три вида артикля

Во французском артикль почти всегда стоит перед существительным. Он показывает, о конкретном предмете речь или о любом, а также выражает число и род.

| Артикль | Формы | Когда |
| --- | --- | --- |
| Определённый | le, la, l', les | Конкретный предмет или весь класс |
| Неопределённый | un, une, des | Один из многих, впервые упомянутый |
| Частичный | du, de la, de l', des | Вещество или неопределённое количество |

## Слияние с предлогами

*À* и *de* сливаются с определённым артиклем:

- *à + le* → **au**: *Je vais au cinéma.*
- *à + les* → **aux**: *Je parle aux enfants.*
- *de + le* → **du**: *Je parle du film.*
- *de + les* → **des**: *Il revient des vacances.*

## Отрицание

После *être* артикль сохраняется даже в отрицании (*Ce n’est pas une erreur*). С другими глаголами после *ne … pas* неопределённый и частичный артикль обычно заменяются на *de*:

- *J'ai un frère.* → *Je n'ai pas de frère.*
- *Elle boit du café.* → *Elle ne boit pas de café.*

Определённый артикль сохраняется: *Je n'aime pas le café.*

> [!warning] Не путайте du и des
> *Du* — единственное число мужского рода (*du pain*), *des* — множественное число (*des livres*) или часть от *de + les* (*des vacances*). Смотрите на существительное.

## Запомните

- *Le / la / l' / les* — конкретный предмет.
- *Un / une / des* — один из многих.
- *Du / de la / de l' / des* — вещество или количество.
`,
    questions: [
      {
        prompt: "Au brunch, je bois ___ café, mais je ne bois jamais ___ lait.",
        translation: "За поздним завтраком я пью кофе, но никогда не пью молоко.",
        options: ["du / de", "de / du", "du / du", "de / de"],
        answer: 0,
        explanation: "В утвердительной части нужна порция кофе, *du café*. После *ne … jamais* частичный артикль меняется на *de*.",
      },
      {
        prompt: "Je vais ___ cinéma et je reviens ___ cinéma. (le cinéma)",
        translation: "Я иду в кино и возвращаюсь из кино.",
        options: ["au / du", "du / au", "au / de", "à le / du"],
        answer: 0,
        explanation: "Направление требует *à*, исходная точка — *de*. С артиклем *le* они сливаются в *au* и *du*.",
      },
      {
        prompt: "Elle répond ___ élèves ___ professeur Martin. (les élèves, le professeur)",
        translation: "Она отвечает ученикам преподавателя Мартена.",
        options: ["aux / du", "aux / de le", "à les / du", "à les / de le"],
        answer: 0,
        explanation: "Перед *les* предлог *à* даёт *aux*. Перед *le* предлог *de* даёт *du*.",
      },
      {
        prompt: "Nous achetons beaucoup ___ pommes et un peu ___ sucre.",
        translation: "Мы покупаем много яблок и немного сахара.",
        options: ["de / de", "des / de", "de / du", "des / du"],
        answer: 0,
        explanation: "После обоих выражений количества, *beaucoup* и *un peu*, ставим *de*.",
      },
      {
        prompt: "Je n’ai pas ___ voiture, mais ce n’est pas ___ problème.",
        translation: "У меня нет машины, но это не проблема.",
        options: ["de / un", "une / de", "de / de", "une / un"],
        answer: 0,
        explanation: "После отрицания с *avoir* ставим *de*. После *être* сохраняем неопределённый артикль *un*.",
      },
      {
        prompt: "Sur la table, il y a ___ livre. C’est ___ seul livre de la pièce.",
        translation: "На столе лежит книга. Это единственная книга в комнате.",
        options: ["un / le", "le / un", "un / un", "le / le"],
        answer: 0,
        explanation: "Книгу впервые представляют через *un*. Затем *seul* выделяет единственную книгу в комнате, поэтому нужен *le*.",
      },
    ],
  },
  {
    id: 'passe-compose',
    title: 'Passé composé',
    subtitle: 'Прошедшее время с avoir и être',
    icon: 'clock.arrow.circlepath',
    level: 'A2',
    theory: `
# Как образуется passé composé

Passé composé = вспомогательный глагол (*avoir* или *être*) в настоящем времени + причастие прошедшего времени.

| Инфинитив | Причастие | Пример |
| --- | --- | --- |
| parler | parlé | *J'ai parlé.* |
| finir | fini | *J'ai fini.* |
| attendre | attendu | *J'ai attendu.* |
| aller | allé | *Je suis allé.* |
| venir | venu | *Je suis venu.* |
| faire | fait | *J'ai fait.* |

## Avoir или être?

Большинство глаголов спрягается с *avoir*. С *être* идут глаголы движения и изменения состояния (aller, venir, partir, arriver, entrer, sortir, naître, mourir) и все возвратные глаголы.

С *être* причастие согласуется с подлежащим:

- *Marie est arrivée.* — Мари приехала.
- *Ils sont partis.* — Они уехали.
- *Elles sont venues.* — Они пришли.

С *avoir* согласование с подлежащим не нужно: *Marie a mangé une pomme.*

## Отрицание и вопросы

Отрицание окружает вспомогательный глагол: *Je n'ai pas vu le film.* *Elle n'est pas venue.*

Вопрос с инверсией: *As-tu fini ?* *Est-elle partie ?*

> [!info] Слова-маркеры
> *Hier*, *avant-hier*, *la semaine dernière*, *déjà* часто подсказывают passé composé: действие завершено.

## Запомните

- *Avoir* + причастие — большинство глаголов.
- *Être* + причастие — движение и возвратные глаголы.
- С *être* причастие согласуется с подлежащим.
`,
    questions: [
      {
        prompt: "Hier, Anna ___ à huit heures et ___ le bus. (sortir, prendre)",
        translation: "Вчера Анна вышла в восемь и села на автобус.",
        options: ["est sortie / a pris", "est sorti / a pris", "a sorti / a pris", "est sortie / a prise"],
        answer: 0,
        explanation: "Без прямого дополнения *sortir* здесь образует прошедшее время с *être*. Согласуем *sortie* с Анной. После *a* пишем *pris*.",
      },
      {
        prompt: "Mes sœurs ___ tard, mais elles ___ à temps. (partir, arriver)",
        translation: "Мои сёстры вышли поздно, но прибыли вовремя.",
        options: ["sont parties / sont arrivées", "sont partis / sont arrivées", "sont parties / sont arrivés", "sont partis / sont arrivés"],
        answer: 0,
        explanation: "Оба глагола требуют *être*. Оба причастия согласуются с *mes sœurs* в женском роде и множественном числе.",
      },
      {
        prompt: "Luc et Paul ___ leurs billets et ___ le train. (acheter, prendre)",
        translation: "Люк и Поль купили билеты и сели на поезд.",
        options: ["ont acheté / ont pris", "ont achetés / ont pris", "ont acheté / sont pris", "sont achetés / ont pris"],
        answer: 0,
        explanation: "В обоих случаях нужен *avoir*. Дополнения стоят после глаголов, и причастия не согласуются с подлежащим.",
      },
      {
        prompt: "Hier, Léa ___ au bureau. (ne pas venir)",
        translation: "Вчера Леа не пришла в офис.",
        options: ["n’est pas venue", "n’est venue pas", "n’a pas venu", "n’est pas venu"],
        answer: 0,
        explanation: "*Venir* требует *être*. Отрицание окружает *est*, а причастие *venue* согласуется с Леа.",
      },
      {
        prompt: "Vous ___ ce film et vous ___ le livre ? (voir, lire)",
        translation: "Вы посмотрели этот фильм и прочитали книгу?",
        options: ["avez vu / avez lu", "avez vus / avez lu", "avez vu / avez lus", "avez vus / avez lus"],
        answer: 0,
        explanation: "У *voir* и *lire* причастия *vu* и *lu*. Оба прямых дополнения следуют за глаголом, поэтому *s* не добавляем.",
      },
      {
        prompt: "À quelle heure ___ hier ? (elles, revenir, inversion)",
        translation: "Во сколько они вчера вернулись?",
        options: ["sont-elles revenues", "ont-elles revenu", "sont-elles revenus", "sont-elles revenue"],
        answer: 0,
        explanation: "В вопросе с *revenir* ставим *elles* после *sont*. В причастии нужны и *e* женского рода, и *s* множественного числа.",
      },
    ],
  },
  {
    id: 'imparfait',
    title: 'Imparfait и passé composé',
    subtitle: 'Описание, привычка и завершённое действие',
    icon: 'hourglass',
    level: 'A2–B1',
    theory: `
# Два прошедших времени

Passé composé называет завершённое действие: *Hier, j'ai mangé une pomme.* Imparfait описывает фон, привычку или состояние: *Quand j'étais petit, je mangeais souvent des pommes.*

## Как образуется imparfait

Берём основу *nous* в настоящем времени, отбрасываем -ons и прибавляем окончания:

| Лицо | Окончание | Пример с parler |
| --- | --- | --- |
| je | -ais | *je parlais* |
| tu | -ais | *tu parlais* |
| il / elle | -ait | *il parlait* |
| nous | -ions | *nous parlions* |
| vous | -iez | *vous parliez* |
| ils / elles | -aient | *ils parlaient* |

У *être* основа особая: *ét-* → *j'étais*, *il était*, *nous étions*.

## Когда что выбирать

| Imparfait | Passé composé |
| --- | --- |
| Описание: *Il faisait beau.* | Завершённое действие: *Il a plu.* |
| Привычка: *Je me levais à sept heures.* | Один раз: *Je me suis levé à sept heures.* |
| Фон: *Nous dînions quand il a appelé.* | Событие: *Il a appelé.* |

## Сигналы

- *Souvent*, *toujours*, *chaque jour*, *quand j'étais petit* обычно требуют imparfait.
- *Hier*, *soudain*, *une fois*, *l'année dernière* часто требуют passé composé.
- В одном предложении могут встретиться оба: *Je lisais quand le téléphone a sonné.*

> [!warning] Не переводите механически
> Русское прошедшее время не различает эти оттенки. Смотрите, закончилось ли действие и есть ли у него граница: если да — passé composé, если это фон или привычка — imparfait.

## Запомните

- Imparfait: основа *nous* + -ais, -ait, -ions, -iez, -aient.
- Passé composé: avoir/être + причастие.
- Фон и привычка — imparfait; завершённое событие — passé composé.
`,
    questions: [
      {
        prompt: "Je ___ encore quand le réveil ___ soudain. (dormir, sonner)",
        translation: "Я ещё спал, когда вдруг зазвонил будильник.",
        options: ["dormais / a sonné", "ai dormi / sonnait", "dormais / sonnait", "ai dormi / a sonné"],
        answer: 0,
        explanation: "Сон уже длился в момент звонка. Это фон в *imparfait*. Внезапный звонок — отдельное событие в *passé composé*.",
      },
      {
        prompt: "D’habitude, elle ___ à pied. Hier, pour la première fois, elle ___ le bus. (rentrer, prendre)",
        translation: "Обычно она возвращалась пешком. Вчера она впервые села на автобус.",
        options: ["rentrait / a pris", "est rentrée / prenait", "rentrait / prenait", "est rentrée / a pris"],
        answer: 0,
        explanation: "*D’habitude* указывает на привычку. Во второй фразе речь об одной конкретной поездке.",
      },
      {
        prompt: "Quand nous ___ enfants, nous ___ ici tous les étés. (être, venir)",
        translation: "В детстве мы приезжали сюда каждое лето.",
        options: ["étions / venions", "avons été / venions", "étions / sommes venus", "avons été / sommes venus"],
        answer: 0,
        explanation: "Возраст описывает период жизни, а *tous les étés* — привычку в этот период. Обе формы стоят в *imparfait*.",
      },
      {
        prompt: "Hier à midi, Paul ___ la porte, puis il ___ la clé dans sa poche. (fermer, mettre)",
        translation: "Вчера в полдень Поль закрыл дверь и положил ключ в карман.",
        options: ["a fermé / a mis", "fermait / a mis", "a fermé / mettait", "fermait / mettait"],
        answer: 0,
        explanation: "Два завершённых действия произошли одно за другим. *Puis* связывает события рассказа.",
      },
      {
        prompt: "Paul, quand tu ___ hier, je ___ déjà depuis une heure. (arriver, attendre)",
        translation: "Поль, когда ты вчера пришёл, я ждал уже час.",
        options: ["es arrivé / attendais", "arrivais / ai attendu", "es arrivé / ai attendu", "arrivais / attendais"],
        answer: 0,
        explanation: "Приход Поля отмечает момент времени. Ожидание началось раньше и ещё продолжалось в этот момент.",
      },
      {
        prompt: "Il ___ nuit quand soudain les lumières ___ toutes en même temps. (faire, disparaître)",
        translation: "Была ночь, когда вдруг все огни одновременно погасли.",
        options: ["faisait / ont disparu", "a fait / disparaissaient", "faisait / disparaissaient", "a fait / ont disparu"],
        answer: 0,
        explanation: "*Il faisait nuit* описывает обстановку. Исчезновение света — резкое изменение, поэтому *ont disparu*.",
      },
    ],
  },
];
