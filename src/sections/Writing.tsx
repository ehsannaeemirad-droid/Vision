import type { ReactNode } from "react";
import {
  Blank,
  Chapter,
  Choice,
  Note,
  NumberedLines,
  Prompt,
} from "../components/Book";

const conjunctions: {
  key: string;
  desc: ReactNode;
  first: string;
  second: string;
  combined: ReactNode;
}[] = [
  {
    key: "and",
    desc: <>‘and’ shows similar activities or feelings</>,
    first: "I get up early in the morning.",
    second: "I make an omelet myself.",
    combined: (
      <>
        I get up early in the morning, <b>and</b> I make an omelet myself.
      </>
    ),
  },
  {
    key: "but",
    desc: <>‘but’ shows a contrast or difference</>,
    first: "The book was boring.",
    second: "Tom had to read the book.",
    combined: (
      <>
        The book was boring, <b>but</b> Tom had to read it.
      </>
    ),
  },
  {
    key: "or",
    desc: <>‘or’ shows two choices</>,
    first: "You should do your homework.",
    second: "You should wash the dishes.",
    combined: (
      <>
        You should do your homework, <b>or</b> you should wash the dishes.
      </>
    ),
  },
  {
    key: "so",
    desc: <>‘so’ shows that the second sentence is the result of the first one</>,
    first: "Saeed studied hard for the exam.",
    second: "Saeed passed the exam.",
    combined: (
      <>
        Saeed studied hard for the exam, <b>so</b> he passed it.
      </>
    ),
  },
];

const andBut = [
  {
    before: "We went to the park yesterday,",
    after: "we had a wonderful time.",
  },
  {
    before: "Behnam’s family went to the zoo last week,",
    after: "they did not enjoy it.",
  },
  {
    before: "Susan has a pink dress,",
    after: "she never wears it.",
  },
  {
    before: "Kate saw Sofia,",
    after: "she didn’t speak to her.",
  },
  {
    before: "My English class is really enjoyable,",
    after: "I have a lot of homework.",
  },
];

const orSo = [
  {
    before: "My mother doesn’t like fast food,",
    after: "she doesn’t eat any.",
  },
  {
    before: "I go out tonight,",
    after: "I take a rest.",
  },
  {
    before: "We can eat our lunch at the restaurant,",
    after: "we can have it at home.",
  },
  {
    before: "That dictionary is expensive,",
    after: "I can’t buy it.",
  },
  {
    before: "This dress is not comfortable,",
    after: "she rarely wears it.",
  },
];

const combineItems = [
  "Joseph is very busy today. He cannot watch TV.",
  "My brother has a lot of books. He never reads them.",
  "We should do a lot of homework. We don’t have enough time.",
  "Sepideh likes spaghetti. Her grandmother hates spaghetti.",
  "You can buy this coat. You can buy those shoes.",
];

const completeItems = [
  "I like learning Chinese, but",
  "These shoes are not comfortable, so",
  "You must study well, and",
  "I like swimming, but",
  "You can install a mobile dictionary, or",
];

export function Writing() {
  return (
    <Chapter
      id="writing"
      kicker="Pages 34–39"
      title="Writing"
      subtitle="Compound Sentences"
      tone="writing"
      page="34–39"
    >
      <div className="definition">
        <p>
          We have learned that every sentence must have at least one subject and
          one verb. Such a sentence is called a simple sentence.
        </p>
        <p>
          A sentence with more than one subject, more than one verb and a
          connecting word such as <b>and</b>, <b>or</b>, <b>but</b> or <b>so</b>{" "}
          is called a compound sentence.
        </p>
      </div>

      <div className="conjList">
        {conjunctions.map((item) => (
          <div className={`conjCard conjCard--${item.key}`} key={item.key}>
            <span className="conjCard__key">{item.key}</span>
            <div>
              <p className="conjCard__desc">{item.desc}</p>
              <div className="conjCard__pair">
                <span>{item.first}</span>
                <span>{item.second}</span>
              </div>
              <p className="conjCard__combined">{item.combined}</p>
            </div>
          </div>
        ))}
      </div>

      <Prompt label="A.">
        Complete the following sentences with ‘and’ or ‘but’.
      </Prompt>
      <ol className="gapList">
        {andBut.map((item, index) => (
          <li key={item.before}>
            <span className="num">{index + 1})</span>
            <span className="gapList__text">
              {item.before}{" "}
              <Choice
                id={`and-but-${index + 1}`}
                options={["and", "but"]}
                label={`Sentence ${index + 1}: choose and or but`}
              />{" "}
              {item.after}
            </span>
          </li>
        ))}
      </ol>

      <Prompt label="B.">
        Complete the following sentences with ‘or’ or ‘so’.
      </Prompt>
      <ol className="gapList">
        {orSo.map((item, index) => (
          <li key={item.before}>
            <span className="num">{index + 1})</span>
            <span className="gapList__text">
              {item.before}{" "}
              <Choice
                id={`or-so-${index + 1}`}
                options={["or", "so"]}
                label={`Sentence ${index + 1}: choose or or so`}
              />{" "}
              {item.after}
            </span>
          </li>
        ))}
      </ol>

      <Note>
        <ol>
          <li>
            Use a comma before <b>and</b>, <b>or</b>, <b>but</b> and <b>so</b>{" "}
            when you combine two sentences.
          </li>
          <li>
            You can replace the repeated nouns with suitable pronouns.
          </li>
        </ol>
      </Note>

      <Prompt label="C.">
        Combine the two sentences with ‘and’, ‘but’, ‘or’ or ‘so’.
      </Prompt>
      <ul className="combineList">
        {combineItems.map((item, index) => (
          <li className="combineItem" key={item}>
            <p className="combineItem__sentences">
              <span className="num">{index + 1})</span> {item}
            </p>
            <Blank
              id={`combine-${index + 1}`}
              label={`Combined sentence ${index + 1}`}
              grow
            />
          </li>
        ))}
      </ul>

      <Prompt label="D.">Complete the sentences.</Prompt>
      <ul className="completeList">
        {completeItems.map((item, index) => (
          <li key={item}>
            <span className="num">{index + 1}.</span>
            <span>{item}</span>
            <Blank
              id={`complete-${index + 1}`}
              label={`Complete sentence ${index + 1}`}
              grow
            />
          </li>
        ))}
      </ul>

      <Prompt label="E.">
        Write five real compound sentences about yourself, your family or
        friends.
      </Prompt>
      <NumberedLines idPrefix="write-compound" count={5} label="Compound sentence" />

      <Prompt label="F.">
        Go back to the Reading. Find three simple and three compound sentences.
        Underline the subjects and circle the verbs.
      </Prompt>
      <div className="twoCols">
        <div>
          <p className="miniLabel">Simple sentences</p>
          <NumberedLines
            idPrefix="simple-sentence"
            count={3}
            label="Simple sentence from the Reading"
          />
        </div>
        <div>
          <p className="miniLabel">Compound sentences</p>
          <NumberedLines
            idPrefix="compound-sentence"
            count={3}
            label="Compound sentence from the Reading"
          />
        </div>
      </div>
    </Chapter>
  );
}
