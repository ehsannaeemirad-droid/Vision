import type { ReactNode } from "react";
import {
  AnswerLine,
  AudioCard,
  Blank,
  Chapter,
  Check,
  Choice,
  Highlight,
  HighlightNote,
  Nw,
  PhotoCard,
  Prompt,
  SelectBlank,
} from "../components/Book";

/* ------------------------------------------------------------------ */
/* Opener                                                              */
/* ------------------------------------------------------------------ */

function OpenerTwo() {
  return (
    <section id="overview" className="hero hero--orange" aria-labelledby="lesson-title">
      <div className="hero__top">
        <p className="hero__lesson">
          <span>LESSON</span>
          <span className="hero__badge">2</span>
        </p>
        <h1 id="lesson-title" className="sticker">
          Look it Up!
        </h1>
      </div>

      <div className="hero__grid">
        <div className="hero__body">
          <div className="facts">
            <h2>Interesting Facts:</h2>
            <ul>
              <li>The first Persian dictionary was compiled around 1000 years ago.</li>
              <li>
                The largest dictionary in the world took 134 years to complete
                (from 1864 to 1998).
              </li>
              <li>
                Around 4,000 new words are added to the English dictionary every
                year.
              </li>
              <li>
                The size of the smallest dictionary in the world is about 27×18
                mm, which needs to be read with a magnifying glass.
              </li>
            </ul>
          </div>
          <p className="hero__fa" dir="rtl" lang="fa">
            درس دوم · برای دانش‌آموزان فارسی‌زبان
          </p>
        </div>

        <div className="collage" aria-hidden="true">
          <img src="/images/l2-hero-1.jpg" alt="" />
          <img src="/images/l2-hero-2.jpg" alt="" />
          <img src="/images/l2-hero-3.jpg" alt="" />
          <img src="/images/l2-hero-4.jpg" alt="" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Get Ready                                                           */
/* ------------------------------------------------------------------ */

const dictionaryPictures = [
  {
    src: "/images/l2-dict-1.jpg",
    alt: "A French–Persian dictionary cover.",
  },
  {
    src: "/images/l2-dict-2.jpg",
    alt: "A monolingual Persian dictionary cover.",
  },
  {
    src: "/images/l2-dict-3.jpg",
    alt: "A Spanish dictionary cover.",
  },
  {
    src: "/images/l2-dict-4.jpg",
    alt: "A Persian–English dictionary cover.",
  },
];

const dictionarySituations = [
  "Translating an English poem",
  "Finding the meanings of ‘quit’",
  "Searching for the word ‘____’ in English",
  "Looking up the adjective of ‘destroy’",
  "Looking up the Persian meaning of “actions speak louder than words”",
];

const informationTypes = [
  "English meaning",
  "Persian meaning",
  "pronunciation",
  "stories and poems",
  "word types (verb, noun, adjective, etc.)",
  "synonyms and antonyms",
];

function GetReadyTwo() {
  return (
    <Chapter
      id="l2-get-ready"
      kicker="Pages 45–46"
      title="Get Ready"
      tone="getready"
      page="45–46"
      lesson={2}
    >
      <Prompt label="A.">Match the pictures with dictionary types.</Prompt>

      <div className="dictGrid">
        {dictionaryPictures.map((photo, index) => (
          <figure className="dictCard" key={photo.src}>
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            <figcaption>
              <span>Dictionary picture {index + 1}</span>
              <SelectBlank
                id={`l2-dictionary-type-${index + 1}`}
                label={`Dictionary type for picture ${index + 1}`}
                options={["I", "II"]}
              />
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="legendRow">
        <span>
          <b>I.</b> A monolingual dictionary
        </span>
        <span>
          <b>II.</b> A bilingual dictionary
        </span>
      </div>

      <Prompt label="B.">
        Check which type of dictionary you use in the following situations.
      </Prompt>

      <div className="tableScroll tableScroll--type">
        <table className="typeTable">
          <caption>Dictionary Types</caption>
          <thead>
            <tr>
              <th scope="col">Situation</th>
              <th scope="col">An English–Persian dictionary</th>
              <th scope="col">A Persian–English dictionary</th>
              <th scope="col">An English dictionary</th>
            </tr>
          </thead>
          <tbody>
            {dictionarySituations.map((situation, row) => (
              <tr key={situation}>
                <th scope="row">{situation}</th>
                {[0, 1, 2].map((column) => (
                  <td
                    key={column}
                    data-label={
                      ["English–Persian", "Persian–English", "English"][column]
                    }
                  >
                    <Check
                      id={`l2-dict-situation-${row + 1}-${column + 1}`}
                      label={`Situation ${row + 1}, dictionary type ${column + 1}`}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Prompt label="C.">
        Check what types of information you cannot find in an English
        dictionary.
      </Prompt>

      <div className="checkGrid">
        {informationTypes.map((type, index) => (
          <div className="checkGrid__item" key={type}>
            <Check id={`l2-info-type-${index + 1}`} label={type} />
            <span>{type}</span>
          </div>
        ))}
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Conversation                                                        */
/* ------------------------------------------------------------------ */

const wordBankTwo = [
  "recommend",
  "suppose",
  "elementary",
  "intermediate",
  "advanced",
  "app",
  "PC",
  "smart phone",
];

const conversationTwo: [string, string][] = [
  ["Majid", "Excuse me Mr. Iranmehr, I wonder if you could help me."],
  ["Mr. Iranmehr", "Sure. How can I help you?"],
  ["Majid", "I’d like some information about a good English dictionary."],
  ["Mr. Iranmehr", "Oh, well. Have you ever used a dictionary?"],
  [
    "Majid",
    "Actually, I haven’t. But I’ve heard that using a good dictionary can really help me learn English better.",
  ],
  ["Mr. Iranmehr", "That’s right. First, I recommend a learner’s dictionary."],
  ["Majid", "What is a learner’s dictionary?"],
  [
    "Mr. Iranmehr",
    "It is designed for foreign students. It also helps them learn English better.",
  ],
  ["Majid", "Is there only one type of it?"],
  [
    "Mr. Iranmehr",
    "No, in fact dictionaries have different types, levels, and sizes.",
  ],
  ["Majid", "What type do you suggest?"],
  [
    "Mr. Iranmehr",
    "I suppose a monolingual dictionary is more suitable for you, because you can find word information in English.",
  ],
  ["Majid", "And what about levels?"],
  [
    "Mr. Iranmehr",
    "Well, there are usually three levels: elementary, intermediate and advanced. For you as a high school student, an elementary one is OK.",
  ],
  ["Majid", "Do I need a small size one?"],
  [
    "Mr. Iranmehr",
    "Yes, a pocket dictionary. You can carry it wherever you go.",
  ],
  ["Majid", "Oh, it’s very good. And hmm..., is it expensive?"],
  [
    "Mr. Iranmehr",
    "No, such dictionaries are not expensive. By the way, you can use a free online dictionary, too. And also there are some free dictionaries for PCs and apps for smart phones.",
  ],
  [
    "Majid",
    "Thanks, that’s a good idea, but I’d like to use a pocket dictionary!",
  ],
];

function ConversationTwo() {
  return (
    <Chapter
      id="l2-conversation"
      kicker="Pages 47–48"
      title="Conversation"
      tone="conversation"
      page="47–48"
      lesson={2}
    >
      <div className="wbWrap">
        <div className="wbDiamond">
          <div className="wbDiamond__inner">
            <p>{wordBankTwo.join(", ")}</p>
          </div>
          <span className="wbDiamond__tag">Word Bank</span>
        </div>
      </div>

      <p className="lead">
        Majid is going to choose a suitable dictionary for his English class. He
        is talking to his English teacher during the break.
      </p>

      <div className="dialogue">
        {conversationTwo.map(([who, line], index) => (
          <div className="dialogueRow" key={`${who}-${index}`}>
            <span
              className={
                who === "Majid" ? "dialogueWho is-majid" : "dialogueWho"
              }
            >
              {who}:
            </span>
            <p>{line}</p>
          </div>
        ))}
      </div>

      <div className="questionCard">
        <h3>Questions</h3>
        <p>Answer the following questions orally.</p>
        <AnswerLine
          id="l2-conv-question-1"
          question="1. What type of dictionary does Mr. Iranmehr recommend?"
          label="What type of dictionary does Mr. Iranmehr recommend?"
        />
        <AnswerLine
          id="l2-conv-question-2"
          question="2. What factors do you consider when you want to choose a dictionary?"
          label="What factors do you consider when choosing a dictionary?"
        />
        <AnswerLine
          id="l2-conv-question-3"
          question="3. What type of dictionary do you often use?"
          label="What type of dictionary do you often use?"
        />
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* New Words                                                           */
/* ------------------------------------------------------------------ */

const photoWordsTwo: { src: string; alt: string; caption: ReactNode }[] = [
  {
    src: "/images/l2-word-1.jpg",
    alt: "A plate of food containing a lot of fat.",
    caption: (
      <>
        Try to avoid foods that <Nw>contain</Nw> a lot of fat.
      </>
    ),
  },
  {
    src: "/images/l2-word-2.jpg",
    alt: "A dictionary entry for the word purpose.",
    caption: (
      <>
        I circled the dictionary entry for the word ‘<Nw>purpose</Nw>’.
      </>
    ),
  },
  {
    src: "/images/l2-word-3.jpg",
    alt: "The chemical symbol C for carbon.",
    caption: (
      <>
        <Nw>C</Nw> is the symbol for carbon.
      </>
    ),
  },
  {
    src: "/images/l2-word-4.jpg",
    alt: "The flag of the Islamic Republic of Iran.",
    caption: (
      <>
        <Nw>I.R.</Nw> stands for Islamic Republic.
      </>
    ),
  },
  {
    src: "/images/l2-word-5.jpg",
    alt: "A student looking confused while the teacher is talking.",
    caption: (
      <>
        Mehran couldn’t <Nw>figure out</Nw> what the teacher was talking about.
      </>
    ),
  },
];

const vocabularyTwo = [
  {
    word: "combination",
    definition: "an arrangement in a particular order",
    example: (
      <>
        From the letters X and Y, we can get two <Nw>combinations</Nw>: XY and
        YX.
      </>
    ),
  },
  {
    word: "introduction",
    definition:
      "the part at the beginning of a book that gives a general idea of what it is about",
    example: (
      <>
        This book has only a two-page <Nw>introduction</Nw>.
      </>
    ),
  },
  {
    word: "effectively",
    definition: "in a way that is successful and achieves what you want",
    example: (
      <>
        If you know how to study more <Nw>effectively</Nw>, you’ll be able to
        learn more.
      </>
    ),
  },
  {
    word: "arrange",
    definition: "to put things in a neat, attractive, or useful order",
    example: (
      <>
        We’ll need to <Nw>arrange</Nw> the chairs around the table.
      </>
    ),
  },
  {
    word: "jump into",
    definition: "to suddenly decide to do something",
    example: (
      <>
        I did not read the introduction and <Nw>jumped into</Nw> the next part.
      </>
    ),
  },
];

function NewWordsTwo() {
  return (
    <Chapter
      id="l2-new-words"
      kicker="Pages 49–51"
      title="New Words and Expressions"
      tone="words"
      page="49–51"
      lesson={2}
    >
      <Prompt label="A.">Look, Read and Practice.</Prompt>
      <div className="wordGrid wordGrid--even">
        {photoWordsTwo.map((item) => (
          <PhotoCard
            key={item.src}
            className="wordCard"
            src={item.src}
            alt={item.alt}
          >
            {item.caption}
          </PhotoCard>
        ))}
      </div>

      <Prompt label="B.">Read and Practice.</Prompt>
      <div className="vocabList">
        {vocabularyTwo.map((entry) => (
          <div className="vocabItem" key={entry.word}>
            <p>
              <span className="vocabItem__word">{entry.word}</span>
              <span className="vocabItem__definition">{entry.definition}</span>
            </p>
            <p className="vocabItem__example">{entry.example}</p>
          </div>
        ))}
      </div>

      <p className="workbookNote">
        <span>
          <b className="promptLabel">C.</b> Go to Part ‘Vocabulary’ of your
          Workbook and do A and C.
        </span>
      </p>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Reading                                                             */
/* ------------------------------------------------------------------ */

const dictionaryTips = [
  {
    title: "1. Choose the Right Dictionary.",
    text: "There are many different types of dictionaries such as learner’s dictionaries, general dictionaries, picture dictionaries, etc. Therefore, first identify your needs. Without choosing the right one you cannot meet your language needs.",
  },
  {
    title: "2. Read the Introduction.",
    text: "The best way to learn how to use your dictionary effectively is to read its introduction. This section explains issues like how entries are arranged, what information is offered in entries and what abbreviations and pronunciation symbols are used throughout the entries.",
  },
  {
    title: "3. Learn the Abbreviations.",
    text: "Different types of abbreviations are often used in the definitions for a word. This can be confusing if you do not know what the abbreviations stand for.",
  },
  {
    title: "4. Learn the Guide to Pronunciation.",
    text: "If you immediately jump into using the dictionary without understanding the pronunciation guide, it can be difficult to figure it out.",
  },
  {
    title: "5. Read the Guide Words.",
    text: "These are the two words at the top of each page that show the first and last entries on the page. These words will help you find the word you are looking for in the right letter section.",
  },
  {
    title: "6. Read the Definitions.",
    text: "Once you find an entry, you can find the exact meaning of the word, its pronunciation, part of speech, synonyms, antonyms, and probably its origin.",
  },
  {
    title: "7. Look for Collocations.",
    text: "Learning the meaning of a single word is not usually enough. Through sentence examples, try to learn ‘words in combination’ to expand your vocabulary.",
  },
];

const sharkSentences = [
  "Sharks are not all the same.",
  "In fact, there are nearly 400 different kinds.",
  "Most sharks never attack people.",
  "Only a special group of sharks can be dangerous.",
  "They kill an average of forty people every year.",
  "Let’s compare sharks with snakes.",
  "Snakes kill about 60,000 people every year.",
  "And let’s not forget that people kill 25,000,000 sharks every year.",
];

const questionStarters = ["What", "How", "Where"];

function ReadingTwo() {
  return (
    <Chapter
      id="l2-reading"
      kicker="Pages 52–54"
      title="Reading"
      tone="reading"
      page="52–54"
      lesson={2}
    >
      <h3 className="readingTitle">How to Use a Dictionary</h3>

      <div className="readingText">
        <p>
          A good dictionary gives the user information about words such as
          spellings, pronunciations and definitions. It also gives examples of
          how to use the words in sentences correctly. Therefore, it is essential
          to know how to use a dictionary. In this lesson, we provide you with
          some helpful tips on how to use a dictionary effectively.
        </p>
        {dictionaryTips.map((tip) => (
          <p key={tip.title}>
            <b>{tip.title}</b> {tip.text}
          </p>
        ))}
      </div>

      <div className="strategyCard">
        <h3>Highlighting</h3>
        <p>
          One way to remember what you have read is to highlight important
          information. Use these guidelines for highlighting a text:
        </p>
        <ul>
          <li>Highlight the main ideas.</li>
          <li>
            Highlight the key points not minor details or less important
            information.
          </li>
          <li>
            Highlight phrases and parts of sentences instead of entire
            sentences.
          </li>
          <li>Do not highlight many sentences or too much of the text.</li>
        </ul>
      </div>

      <Prompt label="A.">
        Read the following paragraph and highlight the most important
        information.
      </Prompt>
      <HighlightNote />
      <p className="highlightText">
        {sharkSentences.map((sentence, index) => (
          <Highlight id={`l2-shark-${index + 1}`} key={sentence}>
            {sentence}{" "}
          </Highlight>
        ))}
      </p>

      <Prompt label="B.">
        Now go back to the ‘Reading’. It claims that you can be familiar with
        useful information to use a dictionary more effectively. Highlight parts
        of the passage that support this claim.
      </Prompt>
      <Blank
        id="l2-reading-support"
        label="Parts of the Reading that support the claim"
        multiline
        rows={3}
      />

      <Prompt label="C.">
        Read the ‘Reading’. Generate questions with the following question
        starters and then answer them.
      </Prompt>
      <div className="starterGrid">
        {questionStarters.map((starter) => (
          <div className="starterCard" key={starter}>
            <h4>{starter}</h4>
            {[1, 2].map((number) => (
              <div className="starterCard__pair" key={number}>
                <span className="starterCard__tag">Q{number}</span>
                <Blank
                  id={`l2-starter-${starter}-q${number}`}
                  label={`${starter} question ${number}`}
                  grow
                />
                <span className="starterCard__tag">A{number}</span>
                <Blank
                  id={`l2-starter-${starter}-a${number}`}
                  label={`Answer to ${starter} question ${number}`}
                  grow
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Word Part Families                                                  */
/* ------------------------------------------------------------------ */

const wordPartSentences = [
  "My job has become increasingly difficult.",
  "He wasn’t very communicative and kept to himself.",
  "The police believe the fire was started accidentally.",
  "The pollution is endangering the crops.",
  "We searched unsuccessfully for a map of Kerman.",
];

const wordPartWords = [
  "unsystematically",
  "incomprehensible",
  "unexpectedly",
  "international",
  "unchangeable",
];

function WordPartsTwo() {
  return (
    <Chapter
      id="l2-word-parts"
      kicker="Pages 55–56"
      title="Word Part Families"
      tone="collocations"
      page="55–56"
      lesson={2}
    >
      <div className="definition">
        <p>
          One way to figure out the meaning of an unknown word is to look for
          its relationship with other words in the same family. Even if you
          cannot figure out the exact meaning, your understanding can be enough
          to allow you to read on. For example, in this sentence:
        </p>
        <blockquote className="pullQuote">
          “We provide you with some helpful information on how to use a
          dictionary more effectively.”
        </blockquote>
        <p>
          You can get an idea of the meaning of the word <b>effectively</b> by
          recognizing that it is related to the word <b>effect</b>.
        </p>
        <p>
          In this technique which is also known as word attack, looking for word
          parts can help you read and understand the meaning of complicated
          words. When you recognize prefixes and suffixes and know what they
          mean, it will help you work out the meaning of many words you read.
        </p>
      </div>

      <Prompt label="A.">
        Look at the following sentences. Write down at least one other word you
        know that is related to the bold word.
      </Prompt>
      <div className="exerciseList">
        {wordPartSentences.map((sentence, index) => (
          <div className="exerciseRow" key={sentence}>
            <p>{sentence}</p>
            <Blank
              id={`l2-related-${index + 1}`}
              label={`Related word for sentence ${index + 1}`}
              grow
            />
          </div>
        ))}
      </div>

      <Prompt label="B.">
        Attack these words to figure out their meanings. Try to write down other
        words related to them. For example:
      </Prompt>
      <p className="exampleChip">disconnection: disconnect / connection / connect</p>
      <div className="exerciseList">
        {wordPartWords.map((word) => (
          <div className="exerciseRow" key={word}>
            <p className="exerciseRow__word">{word}</p>
            <Blank
              id={`l2-attack-${word}`}
              label={`Related words for ${word}`}
              grow
            />
          </div>
        ))}
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Relative Clauses                                                    */
/* ------------------------------------------------------------------ */

const relativePairs = [
  {
    two: "The man plays golf. He lives at No. 10.",
    one: "The man who plays golf lives at No. 10.",
  },
  {
    two: "The woman is coming to dinner. You met her yesterday.",
    one: "The woman who(m) you met yesterday is coming to dinner.",
  },
  {
    two: "The cat lives near us. It was drinking milk.",
    one: "The cat which lives near us was drinking milk.",
  },
  {
    two: "I found the keys. I lost the keys yesterday.",
    one: "I found the keys which I lost yesterday.",
  },
];

const relativeThat = [
  "The man that plays golf lives at No. 10.",
  "The woman that you met yesterday is coming to dinner.",
  "The cat that lives near us was drinking milk.",
  "I found the keys that I lost yesterday.",
];

const relativeChoices = [
  { before: "Mr. Sanders is a doctor", after: "lives in a city." },
  { before: "He works in a village", after: "is near the city." },
  { before: "Mr. Sanders usually catches the morning train", after: "enters the station at 7:30." },
  { before: "The train", after: "he catches is not very crowded." },
  { before: "There are some teachers and workers", after: "also work in the village." },
  { before: "He reads books or newspapers", after: "he borrows from the stand in the station." },
  { before: "He is the type of guy", after: "likes to spend his time wisely." },
];

function RelativeClausesTwo() {
  return (
    <Chapter
      id="l2-relative-clauses"
      kicker="Pages 57–59"
      title="Grammar"
      subtitle="Relative Clauses"
      tone="grammar"
      page="57–59"
      lesson={2}
    >
      <Prompt label="A.">Read the following text.</Prompt>
      <div className="readingText">
        <p>
          The first Persian dictionary which is still published was compiled
          more than 900 years ago. <b>Loghat-e Fors</b> was made by Asadi Tusi
          who was a famous poet in the 5th century. The list of entries has been
          arranged according to the final letters of the words. There are
          example sentences which were taken from poetry. The dictionary has
          synonyms and explanations that were used by young poets. This
          dictionary has been used widely by the poets who lived after Asadi
          Tusi. Many words have been added to the first dictionary which Asadi
          compiled. The dictionary has been published several times and is a
          valuable treasure of Persian language.
        </p>
      </div>

      <Prompt label="B.">Read the following example sentences.</Prompt>
      <div className="tableScroll">
        <table className="grammarTable relativeTable">
          <thead>
            <tr>
              <th scope="col">Two sentences</th>
              <th scope="col">Relative clause</th>
            </tr>
          </thead>
          <tbody>
            {relativePairs.map((pair) => (
              <tr key={pair.one}>
                <td>{pair.two}</td>
                <td>{pair.one}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="prose">
        <b>who</b> and <b>which</b> can also be replaced by <b>that</b>:
      </p>
      <ul className="plainList">
        {relativeThat.map((sentence) => (
          <li key={sentence}>{sentence}</li>
        ))}
      </ul>

      <Prompt label="C.">
        Tell your teacher how ‘relative clauses’ are made.
      </Prompt>

      <Prompt label="D.">
        Read the following paragraph and fill in the blanks with ‘who’ or
        ‘which’.
      </Prompt>
      <div className="gapParagraph">
        {relativeChoices.map((gap, index) => (
          <p key={gap.before}>
            {index === 0 ? (
              <>
                {gap.before}{" "}
                <Choice
                  id={`l2-relative-${index + 1}`}
                  options={["who", "which"]}
                  label={`Relative clause gap ${index + 1}`}
                />{" "}
                {gap.after}
              </>
            ) : (
              <>
                {gap.before}{" "}
                <Choice
                  id={`l2-relative-${index + 1}`}
                  options={["who", "which"]}
                  label={`Relative clause gap ${index + 1}`}
                />{" "}
                {gap.after}
              </>
            )}
          </p>
        ))}
      </div>

      <Prompt label="E.">
        Complete the following sentences. Then compare them with your friend.
      </Prompt>
      <p className="exampleChip">
        Example: Rudaki who lived in the 4th century is a famous Persian poet.
      </p>
      <div className="exerciseList">
        {[
          "Ostrich is a bird",
          "Our English teacher",
          "The notebook",
        ].map((starter, index) => (
          <div className="exerciseRow" key={starter}>
            <p>{starter}</p>
            <Blank
              id={`l2-relative-complete-${index + 1}`}
              label={`Complete relative clause sentence ${index + 1}`}
              grow
            />
          </div>
        ))}
      </div>

      <p className="workbookNote">
        <span>
          <b className="promptLabel">F.</b> Go to Part ‘Grammar’ of your Workbook
          and do A.
        </span>
      </p>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Conditionals + Speaking                                             */
/* ------------------------------------------------------------------ */

const conditionalExamples = [
  "If the old man had his glasses, he could read the paper.",
  "They would be healthier if they lived in a village.",
  "If it got warmer, they would travel to the north.",
  "John could fix the car if he were home.",
  "If my mother were here, I would ask her for help.",
  "I would buy a house if I were you.",
];

const imaginaryDialogue: [string, string][] = [
  ["A", "Oh look! It is raining so heavily."],
  ["B", "What would you do if it weren’t raining?"],
  ["A", "Hmm... if it were sunny, I would go to the park. I am really bored."],
  ["B", "We can play one of our thinking games, instead."],
  ["A", "We could play ‘Smart Kid’ if Sina were home."],
  ["B", "This one is also fun. Let’s try it."],
];

const imaginaryPrompts = [
  "What would you do if you were me?",
  "What would you do if you had wings?",
  "What would you do if you were a university student?",
];

const conditionalStems = [
  "If it weren’t so cold,",
  "If you did your homework sooner,",
  "If your father came home earlier,",
  "If I had enough money,",
];

function ConditionalsTwo() {
  return (
    <Chapter
      id="l2-conditionals"
      kicker="Page 60"
      title="Grammar"
      subtitle="Conditional Sentences (Type II)"
      tone="tags"
      page="60"
      lesson={2}
    >
      <Prompt label="A.">Read the following example sentences.</Prompt>
      <div className="exampleList">
        {conditionalExamples.map((sentence) => (
          <p key={sentence}>{sentence}</p>
        ))}
      </div>

      <p className="workbookNote">
        <span>
          <b className="promptLabel">B.</b> Go to Part ‘Grammar’ of your Workbook
          and do B and C.
        </span>
      </p>
    </Chapter>
  );
}

function SpeakingTwo() {
  return (
    <Chapter
      id="l2-speaking"
      kicker="Pages 61–62"
      title="Listening & Speaking"
      tone="speaking"
      page="61–62"
      lesson={2}
    >
      <div className="strategyHead">
        <p>Speaking Strategy</p>
        <h3>Talking about Imaginary Situations</h3>
      </div>

      <Prompt label="A.">
        We use ‘conditional type II’ to talk about imaginary situations.
      </Prompt>
      <div className="speechList">
        {imaginaryDialogue.map(([who, line]) => (
          <p key={line}>
            <b>{who}:</b> {line}
          </p>
        ))}
      </div>

      <p className="prose">
        You may use the following to talk about imaginations, hopes, and wishes.
      </p>
      <ul className="plainList">
        {imaginaryPrompts.map((prompt) => (
          <li key={prompt}>{prompt}</li>
        ))}
      </ul>

      <Prompt label="B.">
        Listen to the following conversations and answer the questions.
      </Prompt>

      <div className="listeningCard">
        <p className="listeningCard__label">Conversation 1</p>
        <AudioCard title="Conversation 1" />
        <AnswerLine
          id="l2-listen-1-where"
          question="Where does Mina live?"
          label="Where does Mina live?"
        />
        <AnswerLine
          id="l2-listen-1-invite"
          question="Why hasn’t Zohreh invited Mina yet?"
          label="Why hasn't Zohreh invited Mina yet?"
        />
        <div className="taskBox">
          <p>
            Pair up and ask your friends about the things they want to do today,
            but they cannot. You may use the clues in the box.
          </p>
          <div className="taskBox__lines">
            {conditionalStems.map((stem, index) => (
              <p key={stem}>
                {stem}{" "}
                <Blank
                  id={`l2-conditional-stem-${index + 1}`}
                  label={`Complete: ${stem}`}
                  grow
                />
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="listeningCard">
        <p className="listeningCard__label">Conversation 2</p>
        <AudioCard title="Conversation 2" />
        <AnswerLine
          id="l2-listen-2-buy"
          question="What did Bijan want to buy?"
          label="What did Bijan want to buy?"
        />
        <AnswerLine
          id="l2-listen-2-problem"
          question="Why didn’t Bijan tell Mehran about the problem?"
          label="Why didn't Bijan tell Mehran about the problem?"
        />
        <div className="taskBox">
          <p>
            Pair up and ask your friends what they would do if they were you.
            You may use the clues in the box.
          </p>
          <span className="taskBox__topics">
            study harder, do daily exercise, be more careful, learn French
          </span>
        </div>
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Writing                                                             */
/* ------------------------------------------------------------------ */

const oceansSentences = [
  "Oceans and lakes have much in common, but they are also quite different.",
  "Both are bodies of water, but oceans are very large bodies of salt water, while lakes are much smaller bodies of fresh water.",
  "Lakes are usually surrounded by land, while oceans are what surround continents.",
  "Both have plants and animals living in them.",
  "The ocean is home to the largest animals on the planet, whereas lakes support much smaller forms of life.",
];

const topicSentences = [
  "Language is a system of communication.",
  "About fifty percent of the world’s languages have fewer than 5000 speakers.",
  "Bad habits and addiction can be harmful to health.",
  "Art is what people create with imagination and skill.",
  "Handicrafts are good examples of the art and culture of a country.",
];

const topicParagraphs = [
  {
    title: "1. Ants are found everywhere in the world.",
    text: "They make their home in buildings, gardens, etc. They live in anthills. Ants are very hardworking insects. Throughout the summers they collect food for the winter season. Whenever they find a sweet on the floor, they stick to the sweet and carry it to their home. Thus, in this way, they clean the floor. Ants are generally red and black in colour. They have two eyes and six legs. They are social insects.",
  },
  {
    title: "2. The stars are tiny points of light in the space.",
    text: "On a clear night we can see around 2,000 to 3,000 stars without using a telescope. Stars look tiny in the sky because they are far away from the Earth. In ancient times the sky watchers found patterns of stars in the sky.",
  },
  {
    title: "3. An online dictionary is one that is available on the Internet or World Wide Web.",
    text: "It is accessed through a Web browser using a computer or a mobile device, primarily by typing a term into a search box on the site. Online dictionaries offer immediate, direct access through large databases to a word’s spelling and meanings, plus a host of information, including its spellings, pronunciation, and origin, etc.",
  },
  {
    title: "4. A hearing device is available for some people suffering from hearing loss.",
    text: "This device uses a magnet. Like other aids, it converts sounds into vibrations and transmits them directly to the magnet, and then to the inner ear, producing a clearer sound. The device helps those with a hearing loss caused by infection or other problems in the middle ear.",
  },
];

const topicItems = [
  "sport",
  "writing",
  "forest",
  "smoking",
  "firefighters",
  "Avicenna",
  "clean energy",
  "Persian Gulf",
];

function WritingTwo() {
  return (
    <Chapter
      id="l2-writing"
      kicker="Pages 63–67"
      title="Writing"
      subtitle="Paragraphs and Topic Sentences"
      tone="writing"
      page="63–67"
      lesson={2}
    >
      <div className="definition">
        <p>
          A <b>paragraph</b> is a group of sentences about one idea. A paragraph
          can (1) give us information, (2) tell us an opinion, (3) explain
          something to us, or (4) tell us a short story. Every sentence in a
          paragraph is about the same idea. When you want to write about a new
          idea, begin a new paragraph.
        </p>
        <p>
          Paragraphs have a special shape. In each paragraph, the sentences are
          grouped together. They come one after another. Remember that sentences
          in a paragraph start with a capital letter and end with a period (.),
          question mark (?) or exclamation point (!).
        </p>
      </div>

      <Prompt label="A.">
        Look at the examples below. Choose the one which has the right shape for
        a paragraph.
      </Prompt>

      <div className="paraChoiceRow">
        <span>My choice:</span>
        <Choice
          id="l2-paragraph-shape"
          options={["A", "B", "C"]}
          label="Which paragraph has the right shape?"
        />
      </div>

      <div className="paraGrid">
        <div className="paraOption">
          <span className="paraOption__label">A</span>
          {oceansSentences.map((sentence) => (
            <p className="paraLine" key={sentence}>
              {sentence}
            </p>
          ))}
        </div>
        <div className="paraOption">
          <span className="paraOption__label">B</span>
          <p>{oceansSentences.join(" ")}</p>
        </div>
        <div className="paraOption">
          <span className="paraOption__label">C</span>
          <p>{oceansSentences.slice(0, 2).join(" ")}</p>
          <p>{oceansSentences.slice(2).join(" ")}</p>
        </div>
      </div>

      <div className="strategyCard">
        <h3>The topic sentence</h3>
        <p>
          The most important sentence in a paragraph is the ‘topic sentence’. It
          is called the ‘topic sentence’ because it tells readers what they are
          going to read about. A topic sentence has two parts:
        </p>
        <ol>
          <li>
            A <b>topic</b>: what the paragraph is about.
          </li>
          <li>
            A <b>controlling idea</b>: what the writer is going to focus on in
            the paragraph.
          </li>
        </ol>
        <div className="topicExamples">
          <p>
            <b>My sister and I respect our parents all the time.</b>
            <span>topic · controlling idea</span>
          </p>
          <p>
            <b>A cheetah is a wild animal from the cat family.</b>
            <span>topic · controlling idea</span>
          </p>
        </div>
      </div>

      <Prompt label="B.">
        Look at the topic sentences from paragraphs you have seen in Vision 2.
        Find the topic and the controlling idea.
      </Prompt>
      <div className="topicRow topicRow--head" aria-hidden="true">
        <span>Topic sentence</span>
        <span>Topic</span>
        <span>Controlling idea</span>
      </div>
      <div className="topicList">
        {topicSentences.map((sentence, index) => (
          <div className="topicRow" key={sentence}>
            <p>{sentence}</p>
            <Blank
              id={`l2-topic-${index + 1}`}
              label={`Topic of sentence ${index + 1}`}
              grow
            />
            <Blank
              id={`l2-controlling-${index + 1}`}
              label={`Controlling idea of sentence ${index + 1}`}
              grow
            />
          </div>
        ))}
      </div>

      <div className="note">
        <span className="note__tab">Hint</span>
        <div className="note__body">
          <p>
            The topic sentence is usually the first or sometimes the last
            sentence, but it can be any sentence in the paragraph.
          </p>
        </div>
      </div>

      <p className="prose">
        Read the following paragraphs. First find the topic sentence, then
        circle the topic, and underline the controlling idea.
      </p>
      <div className="exerciseList">
        {topicParagraphs.map((paragraph, index) => (
          <div className="topicParagraph" key={paragraph.title}>
            <p>
              <b>{paragraph.title}</b> {paragraph.text}
            </p>
            <Blank
              id={`l2-topic-sentence-${index + 1}`}
              label={`Topic sentence of paragraph ${index + 1}`}
              grow
            />
          </div>
        ))}
      </div>

      <Prompt label="C.">
        Write a topic sentence for the following items.
      </Prompt>
      <div className="topicItems">
        {topicItems.map((item, index) => (
          <div className="topicItem" key={item}>
            <span className="topicItem__num">{index + 1})</span>
            <span>{item}</span>
            <Blank
              id={`l2-topic-item-${index + 1}`}
              label={`Topic sentence about ${item}`}
              grow
            />
          </div>
        ))}
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* What You Learned                                                    */
/* ------------------------------------------------------------------ */

const superhumanText = [
  "Have you ever thought of superhuman? What abilities would you like to have if you had superhuman powers?",
  "Some may say, “I would like to fly if I had superhuman powers.” Others may say, “I would like to be very strong to help people.” Some may say, “I would like to be invisible or read people’s minds.”",
  "What about you? Would you like to be able to do these? Think of being an astronaut; where would you like to go?",
];

function WhatYouLearnedTwo() {
  return (
    <Chapter
      id="l2-what-you-learned"
      kicker="Pages 68–69"
      title="What You Learned"
      tone="listen"
      page="68–69"
      lesson={2}
    >
      <Prompt label="A.">Listen to the first part of a report.</Prompt>
      <AudioCard title="Report" />
      <AnswerLine
        id="l2-report-time"
        question="1. a. What would you do if you had a time machine now?"
        label="What would you do if you had a time machine now?"
      />
      <AnswerLine
        id="l2-report-jungle"
        question="b. Would you live in a jungle if you were allowed to?"
        label="Would you live in a jungle if you were allowed to?"
      />
      <p className="prose">
        2. Listen again and take note of three questions you hear.
      </p>
      <div className="exerciseList">
        {[1, 2, 3].map((number) => (
          <div className="exerciseRow" key={number}>
            <span className="topicItem__num">{number}.</span>
            <Blank
              id={`l2-report-question-${number}`}
              label={`Question ${number} from the report`}
              grow
            />
          </div>
        ))}
      </div>

      <Prompt label="B.">Now read the rest.</Prompt>
      <div className="readingText">
        {superhumanText.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className="prose">3. Underline ‘if clauses’.</p>
      <Blank
        id="l2-if-clauses"
        label="If clauses in the report"
        multiline
        rows={3}
      />

      <Prompt label="C.">Work in pairs. Ask and answer.</Prompt>
      <div className="chipRow">
        <span className="chip">Would you like to fly?</span>
        <span className="chip">What would you do if you found some money?</span>
        <span className="chip">
          Where would you like to travel if you were an astronaut?
        </span>
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */

export function LessonTwo() {
  return (
    <>
      <OpenerTwo />
      <GetReadyTwo />
      <ConversationTwo />
      <NewWordsTwo />
      <ReadingTwo />
      <WordPartsTwo />
      <RelativeClausesTwo />
      <ConditionalsTwo />
      <SpeakingTwo />
      <WritingTwo />
      <WhatYouLearnedTwo />
    </>
  );
}
