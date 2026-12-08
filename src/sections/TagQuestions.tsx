import { Chapter, Prompt } from "../components/Book";

const examples: { sentence: string; tag: string }[] = [
  { sentence: "Mina is happy,", tag: "isn’t she?" },
  { sentence: "He’s writing an email,", tag: "isn’t he?" },
  { sentence: "George wasn’t hungry,", tag: "was he?" },
  { sentence: "The girls were weaving a carpet,", tag: "weren’t they?" },
  { sentence: "They are going to Hamedan,", tag: "aren’t they?" },
  { sentence: "His father won’t buy a new car,", tag: "will he?" },
  { sentence: "The boys have broken the window,", tag: "haven’t they?" },
  { sentence: "Your sister has passed the exam,", tag: "hasn’t she?" },
];

export function TagQuestions() {
  return (
    <Chapter
      id="tag-questions"
      kicker="Page 31"
      title="Grammar"
      subtitle="Tag Questions"
      tone="tags"
      page="31"
    >
      <Prompt label="A.">Read the following example sentences.</Prompt>
      <div className="exampleList">
        {examples.map((example) => (
          <p key={example.tag}>
            {example.sentence} <span className="tagPart">{example.tag}</span>
          </p>
        ))}
      </div>

      <p className="workbookNote">
        <span>
          <b className="promptLabel">B.</b> Go to Part ‘Grammar’ of your Workbook
          and do C.
        </span>
      </p>
    </Chapter>
  );
}
