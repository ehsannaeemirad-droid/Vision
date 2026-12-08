import type { ReactNode } from "react";
import {
  AnswerLine,
  AudioCard,
  Blank,
  Chapter,
  Check,
  Choice,
  Nw,
  PhotoCard,
  Prompt,
  SelectBlank,
} from "../components/Book";

/* ------------------------------------------------------------------ */
/* Opener                                                              */
/* ------------------------------------------------------------------ */

function OpenerThree() {
  return (
    <section id="overview" className="hero hero--blue" aria-labelledby="lesson-title">
      <div className="hero__top">
        <p className="hero__lesson">
          <span>LESSON</span>
          <span className="hero__badge">3</span>
        </p>
        <h1 id="lesson-title" className="sticker">
          Renewable Energy
        </h1>
      </div>

      <div className="hero__grid">
        <div className="hero__body">
          <div className="facts">
            <h2>Interesting Facts:</h2>
            <ul>
              <li>
                The first wind machine was used in ancient Persia around 300 BC.
              </li>
              <li>
                One wind turbine can produce enough electricity to power 300
                homes.
              </li>
              <li>
                Renewable energy sources create three times more jobs than
                fossil fuels.
              </li>
              <li>
                Albert Einstein won the Nobel Prize in 1921 for his experiments
                with solar power.
              </li>
            </ul>
          </div>
          <p className="hero__fa" dir="rtl" lang="fa">
            درس سوم · برای دانش‌آموزان فارسی‌زبان
          </p>
        </div>

        <div className="collage" aria-hidden="true">
          <img src="/images/l3-hero-1.jpg" alt="" />
          <img src="/images/l3-hero-2.jpg" alt="" />
          <img src="/images/l3-hero-3.jpg" alt="" />
          <img src="/images/l3-hero-4.jpg" alt="" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Get Ready                                                           */
/* ------------------------------------------------------------------ */

const energyPictures = [
  {
    src: "/images/l3-energy-1.jpg",
    alt: "Wind turbines turning in a field.",
  },
  {
    src: "/images/l3-energy-2.jpg",
    alt: "Solar panels collecting sunshine.",
  },
  {
    src: "/images/l3-energy-3.jpg",
    alt: "Green plants growing in pots.",
  },
  {
    src: "/images/l3-energy-4.jpg",
    alt: "Water falling over a dam.",
  },
];

const energyBlanks = [
  "Some scientists are working on producing electricity from ____.",
  "Hydropower or ____ power is produced as a result of falling or running water.",
  "Solar energy or the energy that comes from ____ can be used to heat, cool, and light our homes and schools.",
  "Wind turbines convert the kinetic energy in the ____ into mechanical power.",
];

const energySources = [
  "plants",
  "wind",
  "coal",
  "sunshine",
  "nuclear",
  "oil",
];

const saveEnergyWays = [
  "Close the door behind you so the cold or warm air doesn’t go out.",
  "If you’re the last person to leave the room, turn off the TV.",
  "Trees can lower the cooling costs of your home.",
  "Using a dishwasher saves much more water than hand washing.",
  "LED light bulbs use 75% less energy and last 10 times longer than string light bulbs.",
  "Let your computer monitor go to sleep or turn it off to save more energy.",
];

function GetReadyThree() {
  return (
    <Chapter
      id="l3-get-ready"
      kicker="Pages 73–74"
      title="Get Ready"
      tone="getready"
      page="73–74"
      lesson={3}
    >
      <Prompt label="A.">Match the pictures with energy sources.</Prompt>
      <div className="legendRow legendRow--four">
        <span>a. wind</span>
        <span>b. water</span>
        <span>c. sunshine</span>
        <span>d. plants</span>
      </div>

      <div className="energyGrid">
        {energyPictures.map((photo, index) => (
          <figure className="dictCard" key={photo.src}>
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            <figcaption>
              <span>Picture {index + 1}</span>
              <SelectBlank
                id={`l3-energy-source-${index + 1}`}
                label={`Energy source for picture ${index + 1}`}
                options={["a", "b", "c", "d"]}
              />
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="prose">
        Now fill in the blanks with the above words.
      </p>
      <div className="exerciseList">
        {energyBlanks.map((sentence, index) => (
          <div className="exerciseRow" key={sentence}>
            <span className="topicItem__num">{index + 1}.</span>
            <p>
              {sentence.split("____")[0]}
              <SelectBlank
                id={`l3-energy-blank-${index + 1}`}
                label={`Energy word for sentence ${index + 1}`}
                options={["wind", "water", "sunshine", "plants"]}
              />
              {sentence.split("____")[1]}
            </p>
          </div>
        ))}
      </div>

      <Prompt label="B.">
        Draw a circle around renewable energy sources.
      </Prompt>
      <figure className="saveFigure saveFigure--icons">
        <img
          src="/images/l3-energy-icons.jpg"
          alt="Six energy source icons: plants, wind, coal, sunshine, nuclear and oil."
          loading="lazy"
        />
      </figure>
      <div className="energySources">
        {energySources.map((source, index) => (
          <div className="energySource" key={source}>
            <Check
              id={`l3-renewable-${index + 1}`}
              label={`Mark ${source} as a renewable energy source`}
            />
            <span>{source}</span>
          </div>
        ))}
      </div>

      <Prompt label="C.">
        This picture shows six ways you can save energy. Place the letter next
        to the correct description.
      </Prompt>
      <figure className="saveFigure">
        <img
          src="/images/l3-save.jpg"
          alt="A house illustration showing six ways to save energy, labelled A to F."
          loading="lazy"
        />
      </figure>
      <div className="exerciseList">
        {saveEnergyWays.map((way, index) => (
          <div className="exerciseRow" key={way}>
            <span className="topicItem__num">{index + 1}.</span>
            <p>{way}</p>
            <SelectBlank
              id={`l3-save-letter-${index + 1}`}
              label={`Letter for energy-saving way ${index + 1}`}
              options={["A", "B", "C", "D", "E", "F"]}
            />
          </div>
        ))}
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Conversation                                                        */
/* ------------------------------------------------------------------ */

const wordBankThree = [
  "generate",
  "opposite",
  "blow",
  "remind",
  "air conditioner",
];

const conversationThree: [string, string][] = [
  ["Emad", "Daddy, look at those big fans!"],
  ["Father", "They are actually wind turbines."],
  ["Emad", "Wind turbines?"],
  [
    "Father",
    "Yes, wind turbines are used to produce electricity from wind power.",
  ],
  [
    "Emad",
    "I know electricity can be produced from water and sunlight. How might it be generated from wind?",
  ],
  [
    "Father",
    "Well, a wind turbine works the opposite of a fan. Instead of using electricity to make wind, a turbine uses wind to make electricity. It is a type of clean energy.",
  ],
  [
    "Emad",
    "These wind turbines remind me of what I read about using wind power in Yazd’s buildings.",
  ],
  ["Father", "You mean wind towers?"],
  [
    "Emad",
    "Yes, they are natural air cooling systems and can be used instead of electrical air conditioners.",
  ],
  ["Father", "This is another source of clean energy, isn’t it?"],
  ["Emad", "Yes, it is. An excellent type of clean energy!"],
  ["Emad", "Daddy, can we travel to Yazd this Norooz?"],
  ["Father", "That’s OK with me. Let’s check it with others."],
];

function ConversationThree() {
  return (
    <Chapter
      id="l3-conversation"
      kicker="Pages 75–76"
      title="Conversation"
      tone="conversation"
      page="75–76"
      lesson={3}
    >
      <div className="wbWrap">
        <div className="wbDiamond">
          <div className="wbDiamond__inner">
            <p>{wordBankThree.join(", ")}</p>
          </div>
          <span className="wbDiamond__tag">Word Bank</span>
        </div>
      </div>

      <p className="lead">
        Emad and his father are traveling to Guilan. On the way, in Manjeel,
        Emad sees huge wind turbines.
      </p>

      <div className="dialogue">
        {conversationThree.map(([who, line], index) => (
          <div className="dialogueRow" key={`${who}-${index}`}>
            <span
              className={
                who === "Emad" ? "dialogueWho is-majid" : "dialogueWho"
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
          id="l3-conv-question-1"
          question="1. Where are Emad and his father?"
          label="Where are Emad and his father?"
        />
        <AnswerLine
          id="l3-conv-question-2"
          question="2. Has Emad ever traveled to Yazd?"
          label="Has Emad ever traveled to Yazd?"
        />
        <AnswerLine
          id="l3-conv-question-3"
          question="3. What types of clean energy can you find in your city or village?"
          label="What types of clean energy can you find in your city or village?"
        />
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* New Words                                                           */
/* ------------------------------------------------------------------ */

const photoWordsThree: {
  src: string;
  alt: string;
  contain?: boolean;
  caption: ReactNode;
}[] = [
  {
    src: "/images/l3-word-1.jpg",
    alt: "Oil, coal and natural gas, the three common fossil fuels.",
    contain: true,
    caption: (
      <>
        Oil, coal and natural gas are three common <Nw>fossil fuels</Nw>.
      </>
    ),
  },
  {
    src: "/images/l3-word-2.jpg",
    alt: "A map showing the Persian Gulf beside Iran.",
    caption: <>Iran is rich in oil resources.</>,
  },
  {
    src: "/images/l3-word-3.jpg",
    alt: "A renewable landscape with a house, wind turbines, sunshine and water.",
    contain: true,
    caption: (
      <>
        The main sources of <Nw>renewable</Nw> energy are wind, water and sun.
      </>
    ),
  },
  {
    src: "/images/l3-word-4.jpg",
    alt: "A factory sending waste into a river.",
    caption: (
      <>
        The factory has <Nw>polluted</Nw> the river.
      </>
    ),
  },
  {
    src: "/images/l3-word-5.jpg",
    alt: "A new LED light bulb glowing in a lamp.",
    caption: (
      <>
        The new light bulbs <Nw>consume</Nw> less electricity.
      </>
    ),
  },
  {
    src: "/images/l3-word-6.jpg",
    alt: "A man sitting on a balcony with coffee and a book.",
    caption: (
      <>
        My uncle often sits in the <Nw>balcony</Nw>, has a cup of coffee and
        reads a book.
      </>
    ),
  },
];

const vocabularyThree = [
  {
    word: "variety",
    definition: "many different types of things or people",
    example: (
      <>
        They do a <Nw>variety</Nw> of fitness activities.
      </>
    ),
  },
  {
    word: "tide",
    definition: "the rise and fall of the sea",
    example: (
      <>
        Here you can see two high and two low <Nw>tides</Nw> each day.
      </>
    ),
  },
  {
    word: "replace",
    definition:
      "1. to take the place of somebody or something; 2. to put something back in the right place",
    example: (
      <>
        The factory <Nw>replaced</Nw> most of its workers with robots. She
        carefully <Nw>replaced</Nw> the china plate on the shelf.
      </>
    ),
  },
  {
    word: "use up",
    definition: "to finish something",
    example: (
      <>
        Don’t <Nw>use up</Nw> all the milk — we need some for breakfast.
      </>
    ),
  },
  {
    word: "forever",
    definition: "for all time",
    example: (
      <>
        No one can live <Nw>forever</Nw>.
      </>
    ),
  },
  {
    word: "demand",
    definition: "the amount of a product or service that people want",
    example: (
      <>
        <Nw>Demand</Nw> for organic food is increasing.
      </>
    ),
  },
  {
    word: "convert",
    definition: "to change in form or character",
    example: (
      <>
        The sofa <Nw>converts</Nw> into a bed.
      </>
    ),
  },
  {
    word: "absorb",
    definition: "to take something in, especially gradually",
    example: (
      <>
        Plants <Nw>absorb</Nw> carbon dioxide.
      </>
    ),
  },
];

function NewWordsThree() {
  return (
    <Chapter
      id="l3-new-words"
      kicker="Pages 77–79"
      title="New Words and Expressions"
      tone="words"
      page="77–79"
      lesson={3}
    >
      <Prompt label="A.">Look, Read and Practice.</Prompt>
      <div className="wordGrid wordGrid--even">
        {photoWordsThree.map((item) => (
          <PhotoCard
            key={item.src}
            className={item.contain ? "wordCard wordCard--contain" : "wordCard"}
            src={item.src}
            alt={item.alt}
          >
            {item.caption}
          </PhotoCard>
        ))}
      </div>

      <Prompt label="B.">Read and Practice.</Prompt>
      <div className="vocabList">
        {vocabularyThree.map((entry) => (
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
          Workbook and do A and B.
        </span>
      </p>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Reading                                                             */
/* ------------------------------------------------------------------ */

const earthParagraphs = [
  "Energy is the ability to do work. It can take a variety of forms: mechanical, electrical, chemical, and nuclear. To produce any type of energy, the resources of the earth are used. The main resources of the earth are fossil fuels such as natural gas, oil, and coal.",
  "We get most of our energy from these fossil fuels, but this is harmful to the environment. Fossil fuels are nonrenewable and cannot be replaced easily. Once we use them up, they’re gone forever. They are not clean as they pollute water or air.",
  "In recent years, scientists try to use other types of energy resources. They call them clean energy resources because they do not pollute the earth. Clean energy is renewable. It is made from resources that can be replaced, like wind, water, sunshine, tides, and plants. When renewable energy resources are used, the demand for fossil fuels is reduced.",
  "The most common type of clean energy is the solar power. Solar energy is produced by the radiation that reaches the earth. People have used the sun as a heat source for thousands of years. Iranians, for instance, use special designs and arrangements of windows, balconies and yards to get the most sunshine. Different types of materials might also be used in building the houses. This keeps people warm during cold seasons and cool during hot days of the year.",
  "Nowadays, solar energy can be converted into other forms of energy, such as heat and electricity. Solar energy might be used for heating water and air in homes, buildings, or swimming pools. Maybe you’ve seen buildings or houses with big shiny panels on the roof. These are solar collectors that collect heat by absorbing sunlight and producing solar power. Also, solar energy can be used in generating electricity to provide power for watches, highway signs, houses and even space stations.",
  "Clean energy resources are widely used in many countries to keep cities and villages clean. As a result, fewer fossil fuels are consumed each year and they are saved for the future generations.",
];

const noteSections = [
  "Forms of energy",
  "Fossil fuels and their problems",
  "Clean and renewable energy",
  "Solar energy and Iranian buildings",
  "Solar collectors and electricity",
  "Clean energy for the future",
];

const earthReferents = [
  { word: "it", where: "paragraph 1, line 1" },
  { word: "them", where: "paragraph 2, line 3" },
  { word: "them", where: "paragraph 3, line 2" },
  { word: "these", where: "paragraph 5, line 5" },
  { word: "they", where: "paragraph 6, line 3" },
];

function ReadingThree() {
  return (
    <Chapter
      id="l3-reading"
      kicker="Pages 80–82"
      title="Reading"
      tone="reading"
      page="80–82"
      lesson={3}
    >
      <h3 className="readingTitle">Earth for our Children</h3>

      <div className="readingText">
        {earthParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="strategyCard">
        <h3>Note taking</h3>
        <p>
          Learning to take good notes is very important. Good notes can help you
          remember and review a text you have read. There is no magic formula to
          taking notes when reading. You have to find out what works best for
          you. However, the following guidelines are suggested:
        </p>
        <ul>
          <li>Be sure to include all the important ideas and examples.</li>
          <li>Write only important words, not complete sentences.</li>
          <li>Use abbreviations and symbols.</li>
        </ul>
        <p>
          You can write your notes in the margins or on a separate page. For
          example, the notes of the following paragraph were taken as follows:
        </p>
        <div className="noteExample">
          <p>
            To have a healthier lifestyle, people need to do certain things.
            First they should check their general health. Measuring blood
            pressure and heartbeat is the most important thing to do. They also
            need to check their family health history. In this way, they
            understand if anyone in the family has had a special illness.
          </p>
          <p className="noteExample__notes">
            check general health: blood pressure &amp; heartbeat; family health
            history
          </p>
        </div>
      </div>

      <Prompt label="A.">
        Use the information in the ‘Reading’ to complete the notes. Then compare
        your notes with your classmates’ notes.
      </Prompt>
      <div className="notesTable">
        {noteSections.map((section, index) => (
          <div className="notesRow" key={section}>
            <span>{section}</span>
            <Blank
              id={`l3-note-${index + 1}`}
              label={`Notes about ${section}`}
              grow
            />
          </div>
        ))}
      </div>

      <Prompt label="B.">
        Go back to the ‘Reading’ and try to take notes on the basis of the
        guidelines.
      </Prompt>
      <Blank id="l3-reading-notes" label="Notes on the Reading" multiline rows={4} />

      <Prompt label="C.">
        Read the ‘Reading’. Find what these words refer to.
      </Prompt>
      <ul className="refList">
        {earthReferents.map((referent, index) => (
          <li key={`${referent.word}-${index}`}>
            <span className="refList__word">{referent.word}</span>
            <span className="refList__where">({referent.where})</span>
            <Blank
              id={`l3-referent-${index + 1}`}
              label={`What does "${referent.word}" refer to in ${referent.where}?`}
              grow
            />
          </li>
        ))}
      </ul>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Proverbs                                                            */
/* ------------------------------------------------------------------ */

const proverbs = [
  "Birds of a feather flock together",
  "Actions speak louder than words",
  "Practice makes perfect",
  "Too many cooks spoil the broth",
  "Easy come, easy go",
  "Two heads are better than one",
  "Don’t count your chickens before they hatch",
  "Out of sight, out of mind",
];

const proverbMeanings = [
  "When two people cooperate with each other, they come up with better ideas.",
  "When you get money quickly, like by winning it, it’s easy to spend it or lose it quickly as well.",
  "When there are too many people trying to lead and give their opinions, it’s confusing and leads to bad results. Jobs and projects should have one or two strong leaders.",
  "You soon forget people or things that are no longer visible or present.",
  "People like to spend time with others who are similar to them.",
  "Just saying that you’ll do something doesn’t mean much. Actually doing it is harder and more meaningful.",
  "You have to practice a skill a lot to become good at it.",
  "Your plans might not work out, so don’t start thinking about what you’ll do after you succeed. Wait until you’ve already succeeded, and then you can think about what to do next.",
];

const persianProverbs = [
  "Cut your coat according to your cloth.",
  "A burnt child dreads the fire.",
  "Kill two birds with one stone.",
  "Don’t look a gift horse in the mouth.",
];

function ProverbsThree() {
  return (
    <Chapter
      id="l3-proverbs"
      kicker="Pages 83–85"
      title="Proverbs"
      tone="collocations"
      page="83–85"
      lesson={3}
    >
      <div className="definition">
        <p>
          A <b>proverb</b> is a short well-known sentence that gives practical
          advice about life. Proverbs surround us every day. Whether at home,
          work, school, or during a conversation with a friend, the likelihood of
          hearing a proverb is high. For example, the following common proverbs
          in English have common equivalents in Persian.
        </p>
      </div>

      <div className="tableScroll">
        <table className="proverbTable">
          <thead>
            <tr>
              <th scope="col">English Proverb</th>
              <th scope="col">Meaning</th>
              <th scope="col">Persian Proverb</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>God helps those who help themselves</td>
              <td>
                Don’t just wait for good things to happen to you. Work hard to
                achieve your goals.
              </td>
              <td>
                <Blank
                  id="l3-proverb-example-1"
                  label="Persian equivalent for God helps those who help themselves"
                  grow
                />
              </td>
            </tr>
            <tr>
              <td>The early bird catches the worm</td>
              <td>
                You should wake up and start work early if you want to succeed.
              </td>
              <td>
                <Blank
                  id="l3-proverb-example-2"
                  label="Persian equivalent for The early bird catches the worm"
                  grow
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <Prompt label="A.">
        Match the following proverbs with their meanings and then write their
        equivalents in Persian.
      </Prompt>
      <div className="tableScroll">
        <table className="proverbTable proverbTable--match">
          <thead>
            <tr>
              <th scope="col">English Proverb</th>
              <th scope="col">Meaning letter</th>
              <th scope="col">Persian Proverb</th>
            </tr>
          </thead>
          <tbody>
            {proverbs.map((proverb, index) => (
              <tr key={proverb}>
                <td>{proverb}</td>
                <td>
                  <SelectBlank
                    id={`l3-proverb-match-${index + 1}`}
                    label={`Meaning letter for ${proverb}`}
                    options={["a", "b", "c", "d", "e", "f", "g", "h"]}
                  />
                </td>
                <td>
                  <Blank
                    id={`l3-proverb-persian-${index + 1}`}
                    label={`Persian equivalent for ${proverb}`}
                    grow
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="meaningBank">
        <h3>Meanings</h3>
        <ol>
          {proverbMeanings.map((meaning, index) => (
            <li key={meaning}>
              <b>{String.fromCharCode(97 + index)})</b> {meaning}
            </li>
          ))}
        </ol>
      </div>

      <Prompt label="B.">
        Write the Persian equivalents for the following English proverbs.
      </Prompt>
      <div className="exerciseList">
        {persianProverbs.map((proverb, index) => (
          <div className="exerciseRow" key={proverb}>
            <span className="topicItem__num">{index + 1}.</span>
            <p>{proverb}</p>
            <Blank
              id={`l3-persian-proverb-${index + 1}`}
              label={`Persian equivalent for ${proverb}`}
              grow
            />
          </div>
        ))}
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Passive with Modals                                                 */
/* ------------------------------------------------------------------ */

const modalPassiveExamples = [
  {
    active: "The principal should call the parents.",
    passive: "The parents should be called (by the principal).",
  },
  {
    active: "The cook may make a fish salad for dinner.",
    passive: "A fish salad may be made for dinner (by the cook).",
  },
  {
    active: "People must obey the traffic rules.",
    passive: "The traffic rules must be obeyed (by everyone).",
  },
];

const modalPassiveItems = [
  {
    before: "Something",
    hint: "should/do",
    after: "about global warming, or some types of animals will die out.",
  },
  {
    before: "The bill",
    hint: "must/pay",
    after: "before leaving the restaurant.",
  },
  {
    before: "Some dangerous gases",
    hint: "may/produce",
    after: "when garbage is burned.",
  },
  {
    before: "Wind",
    hint: "can/change",
    after: "into electricity.",
  },
];

function PassiveModalsThree() {
  return (
    <Chapter
      id="l3-passive-modals"
      kicker="Pages 86–87"
      title="Grammar"
      subtitle="Passive Voice with Modals"
      tone="grammar"
      page="86–87"
      lesson={3}
    >
      <Prompt label="A.">Read the following text.</Prompt>
      <div className="readingText">
        <p>
          Did you know that the things nobody needs can be used to produce
          electricity, heat or fuel? Changing waste to energy can be considered
          one of the most helpful ways to save the resources of the earth.
          Because garbage can be changed directly into a liquid fuel, it can be
          used in cars, trucks, buses and airplanes. To do that, garbage should
          be collected and taken to a landfill by workers. People may be paid
          for voluntary garbage delivery as well. It is important to know that
          not all types of waste can be used to produce fuel. Some materials may
          give off harmful gases in the process. Therefore, people should be
          informed of this danger and warned about the possible harms.
        </p>
      </div>

      <Prompt label="B.">Read the following example sentences.</Prompt>
      <div className="tableScroll">
        <table className="grammarTable">
          <thead>
            <tr>
              <th scope="col">Active</th>
              <th scope="col">Passive</th>
            </tr>
          </thead>
          <tbody>
            {modalPassiveExamples.map((example) => (
              <tr key={example.active}>
                <td>{example.active}</td>
                <td>{example.passive}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Prompt label="C.">
        Tell your teacher how ‘passive voice’ is made using ‘modals’.
      </Prompt>
      <Prompt label="D.">
        Read the Conversation and underline all ‘passive voices with modals’.
      </Prompt>

      <Prompt label="E.">
        Read the following sentences and use passive voice with the given verbs
        in the parentheses.
      </Prompt>
      <div className="exerciseList">
        {modalPassiveItems.map((item, index) => (
          <div className="exerciseRow" key={item.before}>
            <span className="topicItem__num">{index + 1}.</span>
            <p>
              {item.before} <span className="verbHint">({item.hint})</span>{" "}
              {item.after}
            </p>
            <Blank
              id={`l3-modal-passive-${index + 1}`}
              label={`Passive sentence ${index + 1}`}
              grow
            />
          </div>
        ))}
      </div>

      <Prompt label="F.">
        Pair up and talk about the things that can/may/should/must be done
        without mentioning the doer. Example: Water can be converted into ice in
        cold weather.
      </Prompt>
      <div className="exerciseList">
        {[1, 2, 3, 4, 5].map((number) => (
          <div className="exerciseRow" key={number}>
            <span className="topicItem__num">{number}.</span>
            <Blank
              id={`l3-modal-line-${number}`}
              label={`Passive sentence ${number}`}
              grow
            />
          </div>
        ))}
      </div>

      <p className="workbookNote">
        <span>
          <b className="promptLabel">G.</b> Go to Part ‘Grammar’ of your Workbook
          and do A and B.
        </span>
      </p>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Past Perfect                                                        */
/* ------------------------------------------------------------------ */

const pastPerfectExamples = [
  "Joe had studied Chinese before he moved to China.",
  "She had never seen a bear before she went to the zoo.",
  "I knew I had seen that man somewhere before.",
  "The woman told me that she had worked in Isfahan before.",
  "Everything in the garden was brown because it hadn’t rained.",
  "They gave me some money back because I had paid too much.",
  "When I arrived at the party, my grandparents had already gone home.",
  "When I sent the book to her, she had already bought it.",
];

function PastPerfectThree() {
  return (
    <Chapter
      id="l3-past-perfect"
      kicker="Page 88"
      title="Grammar"
      subtitle="Past Perfect Tense"
      tone="tags"
      page="88"
      lesson={3}
    >
      <Prompt label="A.">Read the following example sentences.</Prompt>
      <div className="exampleList">
        {pastPerfectExamples.map((sentence) => (
          <p key={sentence}>{sentence}</p>
        ))}
      </div>

      <p className="workbookNote">
        <span>
          <b className="promptLabel">B.</b> Go to Part ‘Grammar’ of your Workbook
          and do D.
        </span>
      </p>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Speaking & Listening                                                */
/* ------------------------------------------------------------------ */

const picnicDialogue = [
  "OK, tell me about the picnic. What did you do?",
  "That was great, dad. We played volleyball and had a barbecue.",
  "Oh, come on! Did you do anything fun?",
  "Yeah, it was all fun. Before we played volleyball, we had taken some photographs.",
  "Great! Did you do anything in the afternoon?",
  "Oh, something interesting! After we had eaten lunch, we flew our kites. That was fantastic because we had made the kites ourselves!",
];

function SpeakingThree() {
  return (
    <Chapter
      id="l3-speaking"
      kicker="Pages 89–90"
      title="Listening & Speaking"
      tone="speaking"
      page="89–90"
      lesson={3}
    >
      <div className="strategyHead">
        <p>Speaking Strategy</p>
        <h3>Talking about an Activity before another Activity in the Past</h3>
      </div>

      <Prompt label="A.">
        We use the ‘past perfect tense’ to talk about an event that happened
        before another event in the past.
      </Prompt>

      <div className="speechList">
        {picnicDialogue.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <p className="prose">
        You may use the following structures to talk about two activities in the
        past.
      </p>
      <div className="structureLines">
        <p>
          Before I{" "}
          <Blank id="l3-before-clause" label="Before I..." width={22} />, I had{" "}
          <Blank id="l3-before-main" label="...I had..." width={22} />.
        </p>
        <p>
          After I had{" "}
          <Blank id="l3-after-clause" label="After I had..." width={22} />, I{" "}
          <Blank id="l3-after-main" label="...I..." width={22} />.
        </p>
      </div>

      <Prompt label="B.">
        Listen to the following conversations and answer the questions.
      </Prompt>

      <div className="listeningCard">
        <p className="listeningCard__label">Conversation 1</p>
        <AudioCard title="Conversation 1" />
        <AnswerLine
          id="l3-listen-1-sauce"
          question="1. Had Rasool tried the restaurant sauce before?"
          label="Had Rasool tried the restaurant sauce before?"
        />
        <AnswerLine
          id="l3-listen-1-alone"
          question="2. Did Rasool go to the new restaurant alone?"
          label="Did Rasool go to the new restaurant alone?"
        />
        <div className="taskBox">
          <p>
            Pair up and ask your friends about what they had done before going
            to a restaurant. You may use the clues in the box.
          </p>
          <span className="taskBox__topics">
            travel to Mashhad, borrow a book, spend money, catch cold, go home,
            leave Tehran
          </span>
        </div>
      </div>

      <div className="listeningCard">
        <p className="listeningCard__label">Conversation 2</p>
        <AudioCard title="Conversation 2" />
        <AnswerLine
          id="l3-listen-2-museum"
          question="1. When had Samira and her friends gone to the museum?"
          label="When had Samira and her friends gone to the museum?"
        />
        <AnswerLine
          id="l3-listen-2-guests"
          question="2. When did Samira’s guests leave her home?"
          label="When did Samira's guests leave her home?"
        />
        <div className="taskBox">
          <p>
            Pair up and ask your friends about what they had done before. You
            may use the clues in the box.
          </p>
          <span className="taskBox__topics">
            climb Damavand, apply for a job, pay a check, sing a song, go
            abroad, play futsal
          </span>
        </div>
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Writing                                                             */
/* ------------------------------------------------------------------ */

const supportingParagraphs = [
  "Ants are strange insects. Like all insects, they have six legs. Each leg has three joints. Yesterday, I saw an ant. The legs of ants are very strong, which help ants run very quickly. I can run quickly too. If a man could run as fast for his size as an ant can, he could run as fast as a racehorse.",
  "The new century has brought big changes in communication. Cell phones are small enough to carry in your pocket. Students should not use cell phones in schools. Videophones let you see the person you are talking to on the phone. But some people do not have such phones. Tiny hand-size computers know your favorite subjects. The Internet is everywhere.",
];

const concludingParagraphs = [
  "Horses are farm animals. They are usually black, grey, white and brown in color. They carry people and goods from one place to another. They have long legs, which are very strong. They can easily run long distances. Horses usually move in herds. They live in a stable. They are very useful farm animals.",
  "Energy is important. Without it, we would have a harder time because most of our activities like cooking a dinner, heating a house, lighting a street, keeping a hospital open, running a factory all require energy. It is thus at the heart of everybody’s life.",
  "Elephant is the largest animal to walk the Earth. An elephant can carry a load of 1200 pounds. They eat 300 pounds of food a day. An elephant baby can weigh 200 pounds at birth. Elephants can live up to 70 years.",
];

const scrambledSentences = [
  "In order of distance from the Sun, the planets are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune and Pluto.",
  "The Solar System consists of the Sun, Moon and Planets.",
  "The Sun is at the centre of the Solar System and these planets revolve around it.",
  "The Sun is the largest member of the Solar System.",
];

const paragraphSentences = [
  { letter: "a", text: "Trees are very valuable." },
  { letter: "b", text: "They also cause rain." },
  {
    letter: "c",
    text: "They take carbon dioxide from the atmosphere and fill it with oxygen.",
  },
  { letter: "d", text: "In short, the trees are the best friends of man." },
  {
    letter: "e",
    text: "They supply us with many necessary things of everyday life.",
  },
];

function WritingThree() {
  return (
    <Chapter
      id="l3-writing"
      kicker="Pages 91–97"
      title="Writing"
      subtitle="Supporting and Concluding Sentences"
      tone="writing"
      page="91–97"
      lesson={3}
    >
      <div className="definition">
        <p>
          In Lesson Two you got familiar with the paragraph format as well as
          the structure of a topic sentence. Now, two other components of a
          paragraph, namely supporting sentences and concluding sentence are
          introduced.
        </p>
        <p>
          <b>Supporting sentences</b> come after the topic sentence. These
          sentences can: explain the idea in the topic sentence, give reasons,
          give examples, or tell a short story.
        </p>
      </div>

      <Prompt label="A.">
        Read the following paragraphs. Cross out any sentences that do not
        support the topic sentences.
      </Prompt>
      <div className="exerciseList">
        {supportingParagraphs.map((paragraph, index) => (
          <div className="topicParagraph" key={paragraph}>
            <p>{paragraph}</p>
            <Blank
              id={`l3-unsupporting-${index + 1}`}
              label={`Sentences to cross out in paragraph ${index + 1}`}
              grow
            />
          </div>
        ))}
      </div>

      <div className="strategyCard">
        <h3>The concluding sentence</h3>
        <p>
          The last sentence in a paragraph is often a concluding sentence. This
          sentence repeats the idea of the topic sentence.
        </p>
        <p>
          <b>Remember:</b> Not all paragraphs have concluding sentences.
        </p>
      </div>

      <Prompt label="B.">
        Read the following paragraphs. Which one has a concluding sentence?
      </Prompt>
      <div className="paraChoiceRow">
        <span>My choice:</span>
        <Choice
          id="l3-concluding-choice"
          options={["A", "B", "C"]}
          label="Which paragraph has a concluding sentence?"
        />
      </div>
      <div className="paraGrid">
        {concludingParagraphs.map((paragraph, index) => (
          <div className="paraOption" key={paragraph}>
            <span className="paraOption__label">
              {String.fromCharCode(65 + index)}
            </span>
            <p>{paragraph}</p>
          </div>
        ))}
      </div>

      <Prompt label="C.">
        Unscramble the following sentences. Then write them in correct order to
        form a paragraph.
      </Prompt>
      <div className="exerciseList">
        {scrambledSentences.map((sentence, index) => (
          <div className="exerciseRow" key={sentence}>
            <span className="topicItem__num">{index + 1})</span>
            <p>{sentence}</p>
            <SelectBlank
              id={`l3-sentence-order-${index + 1}`}
              label={`Order for sentence ${index + 1}`}
              options={["1", "2", "3", "4"]}
            />
          </div>
        ))}
      </div>

      <Prompt label="D.">
        Below are sentences from a paragraph in the wrong order. Decide if the
        sentences are topic sentences (T), supporting sentences (S), or
        concluding sentence (C).
      </Prompt>
      <div className="exerciseList">
        {paragraphSentences.map((sentence) => (
          <div className="exerciseRow" key={sentence.letter}>
            <span className="topicItem__num">{sentence.letter})</span>
            <p>{sentence.text}</p>
            <Choice
              id={`l3-sentence-type-${sentence.letter}`}
              options={["T", "S", "C"]}
              label={`Type of sentence ${sentence.letter}`}
            />
          </div>
        ))}
      </div>

      <Prompt label="E.">
        Now you are going to write a paragraph about ‘Learning a New Language’.
        Follow the steps:
      </Prompt>
      <ol className="plainList">
        <li>Try to write a good topic sentence.</li>
        <li>Generate at least three supporting sentences.</li>
        <li>Write a good concluding sentence.</li>
        <li>Now organize them to form a paragraph.</li>
      </ol>
      <div className="exerciseList">
        {["Topic sentence", "Supporting sentence 1", "Supporting sentence 2", "Supporting sentence 3", "Concluding sentence"].map(
          (label, index) => (
            <div className="exerciseRow" key={label}>
              <p className="exerciseRow__word">{label}</p>
              <Blank
                id={`l3-language-paragraph-${index + 1}`}
                label={label}
                grow
              />
            </div>
          ),
        )}
      </div>
      <p className="prose">Now write the full paragraph.</p>
      <Blank
        id="l3-language-paragraph-final"
        label="Paragraph about learning a new language"
        multiline
        rows={5}
      />

      <Prompt label="F.">
        Using the following pictures, write a paragraph about ‘Sport’.
      </Prompt>
      <div className="sportGrid" role="group" aria-label="Pictures of different sports">
        <img
          src="/images/l3-sport-1.jpg"
          alt="A bodybuilder posing."
          loading="lazy"
        />
        <img
          src="/images/l3-sport-2.jpg"
          alt="A table tennis player serving."
          loading="lazy"
        />
        <img
          src="/images/l3-sport-3.jpg"
          alt="A soccer player on the field."
          loading="lazy"
        />
        <img
          src="/images/l3-sport-4.jpg"
          alt="A model of a human heart."
          loading="lazy"
        />
      </div>
      <Blank id="l3-sport-paragraph" label="Paragraph about sport" multiline rows={5} />

      <Prompt label="G.">
        Look at the following picture and then write a paragraph to describe it.
      </Prompt>
      <figure className="wideFigure wideFigure--map">
        <img
          src="/images/l3-iran-map.jpg"
          alt="A map of Iran and its neighbouring countries."
          loading="lazy"
        />
      </figure>
      <Blank id="l3-map-paragraph" label="Paragraph describing the map" multiline rows={5} />
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* What You Learned                                                    */
/* ------------------------------------------------------------------ */

const clientStory = [
  "He was one of our clients. He had come to our office two or three times before. The last time he was there, he was so upset. He was worried because he had lost his documents. Everyone in the office tried to help him. They started to look for his suitcase. Finally, he remembered that he had left his suitcase in his car! He apologized for his anger and left. I haven’t seen him since then.",
];

function WhatYouLearnedThree() {
  return (
    <Chapter
      id="l3-what-you-learned"
      kicker="Pages 98–99"
      title="What You Learned"
      tone="listen"
      page="98–99"
      lesson={3}
    >
      <Prompt label="A.">Listen to the first part of a story.</Prompt>
      <AudioCard title="Story" />
      <p className="prose">
        1. Answer the following questions based on what you’ve just heard.
      </p>
      <AnswerLine
        id="l3-story-street"
        question="a. How was the street at night?"
        label="How was the street at night?"
      />
      <AnswerLine
        id="l3-story-before"
        question="b. Had the man experienced such a thing before?"
        label="Had the man experienced such a thing before?"
      />
      <p className="prose">
        2. Listen again and take note of ‘past perfect tenses’.
      </p>
      <div className="exerciseList">
        {[1, 2, 3].map((number) => (
          <div className="exerciseRow" key={number}>
            <span className="topicItem__num">{number}.</span>
            <Blank
              id={`l3-story-perfect-${number}`}
              label={`Past perfect tense ${number}`}
              grow
            />
          </div>
        ))}
      </div>

      <Prompt label="B.">Now read the rest.</Prompt>
      <div className="readingText">
        {clientStory.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className="prose">3. Scan the text and list ‘past perfect tenses’.</p>
      <Blank
        id="l3-story-perfect-list"
        label="Past perfect tenses in the story"
        multiline
        rows={3}
      />

      <Prompt label="C.">Work in pairs. Ask and answer.</Prompt>
      <div className="chipRow">
        <span className="chip">Had the man lost his suitcase in the office?</span>
        <span className="chip">Did the man apologize?</span>
        <span className="chip">Have you ever forgotten doing something?</span>
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */

export function LessonThree() {
  return (
    <>
      <OpenerThree />
      <GetReadyThree />
      <ConversationThree />
      <NewWordsThree />
      <ReadingThree />
      <ProverbsThree />
      <PassiveModalsThree />
      <PastPerfectThree />
      <SpeakingThree />
      <WritingThree />
      <WhatYouLearnedThree />
    </>
  );
}
