import {
  Chapter,
  NumberedLines,
  Prompt,
  SelectBlank,
} from "../components/Book";

const leftWords = [
  "feel",
  "take",
  "go",
  "spare",
  "not",
  "by",
  "burst into",
];

const rightWords = [
  "abroad",
  "well",
  "surprisingly",
  "temperature",
  "the way",
  "no pains",
  "tears",
];

export function Collocations() {
  return (
    <Chapter
      id="collocations"
      kicker="Pages 27–28"
      title="Collocations"
      tone="collocations"
      page="27–28"
    >
      <div className="prose">
        <p>
          A collocation is two or more words that often go together.
          Collocations tell us which words can come before or after other words.
          These combinations just sound ‘right’ to native speakers, who use them
          all the time. On the other hand, other combinations may be unnatural
          and just sound ‘wrong’.
        </p>
      </div>

      <div className="collocExamples">
        <p>
          <strong>fast food</strong> but <strong>quick meal</strong>. It would
          not be normal to say <em>quick food</em> or <em>fast meal</em>.
        </p>
        <p>
          <strong>strong wind</strong> but <strong>heavy rain</strong>. It would
          not be normal to say <em>heavy wind</em> or <em>strong rain</em>.
        </p>
        <p>
          <strong>make a mistake</strong> but <strong>do exercise</strong>. It
          would not be normal to say <em>do a mistake</em> or{" "}
          <em>make exercise</em>.
        </p>
      </div>

      <p className="prose" style={{ marginTop: "16px" }}>
        Or in the Reading, you can see the following collocations:
      </p>
      <div className="collocExamples">
        <p>
          read a <strong>newspaper</strong> (NOT <em>study a newspaper</em>)
        </p>
        <p>
          sit <strong>on the sofa</strong> (NOT <em>sit at the sofa</em>)
        </p>
        <p>
          <strong>hard of hearing</strong> (NOT <em>difficult of hearing</em>)
        </p>
      </div>

      <Prompt label="A.">
        Without looking back at the Conversation, make collocations by matching
        the words on the left with the ones on the right column.
      </Prompt>
      <div className="collocBoard">
        <ol className="collocList" aria-label="Words to match">
          {leftWords.map((word, index) => (
            <li key={word}>
              <span className="num">{index + 1}.</span>
              <span className="collocList__word">{word}</span>
              <SelectBlank
                id={`collocation-${index + 1}`}
                label={`Match "${word}" with a letter from the right column`}
                options={["a", "b", "c", "d", "e", "f", "g"]}
              />
            </li>
          ))}
        </ol>
        <ol className="collocList collocList--keyed" aria-label="Word options">
          {rightWords.map((word, index) => (
            <li key={word}>
              <span className="collocLetter" aria-hidden="true">
                {String.fromCharCode(97 + index)}
              </span>
              <span>{word}</span>
            </li>
          ))}
        </ol>
      </div>

      <Prompt label="B.">
        With a classmate, check the answers by looking for the collocations in
        the Conversation. Use each collocation in a new sentence.
      </Prompt>
      <NumberedLines
        idPrefix="collocation-sentence"
        count={5}
        label="New sentence with a collocation"
      />
    </Chapter>
  );
}
