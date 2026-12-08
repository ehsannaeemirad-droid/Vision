import {
  AnswerLine,
  Blank,
  Chapter,
  Check,
  Prompt,
  SelectBlank,
} from "../components/Book";

const matchingPhotos = [
  {
    src: "/images/match-1.jpg",
    alt: "Two young men donating blood at a charity stand.",
  },
  {
    src: "/images/match-2.jpg",
    alt: "A family cooking and laughing together in a kitchen.",
  },
  {
    src: "/images/match-3.jpg",
    alt: "Two schoolgirls handing flowers to an older woman.",
  },
  {
    src: "/images/match-4.jpg",
    alt: "A young man standing beside an elderly man in a wheelchair.",
  },
];

const adjectives = [
  { article: "a", word: "polite" },
  { article: "a", word: "cruel" },
  { article: "some", word: "lazy" },
  { article: "two", word: "kind" },
  { article: "a", word: "loving" },
  { article: "some", word: "careful" },
];

export function GetReady() {
  return (
    <Chapter
      id="get-ready"
      kicker="Pages 17–18"
      title="Get Ready"
      tone="getready"
      page="17–18"
    >
      <Prompt label="A.">Match the pictures with the following sentences.</Prompt>

      <div className="matchGrid">
        {matchingPhotos.map((photo, index) => (
          <figure key={photo.src}>
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            <SelectBlank
              id={`match-picture-${index + 1}`}
              label={`Which sentence matches picture ${index + 1}?`}
              options={["1", "2", "3", "4"]}
            />
          </figure>
        ))}
      </div>

      <ol className="matchSentences">
        <li>Children should respect their parents.</li>
        <li>We have to take care of elderly people.</li>
        <li>Family members should listen to each other.</li>
        <li>We can help many people by donating what they need.</li>
      </ol>

      <Prompt label="B.">Why are these people famous?</Prompt>
      <AnswerLine id="famous-rizali" question="1. Rizali Khajavi" label="Why is Rizali Khajavi famous?" />
      <AnswerLine id="famous-hassan" question="2. Hassan Omidzadeh" label="Why is Hassan Omidzadeh famous?" />
      <AnswerLine id="famous-jabbar" question="3. Jabbar Baghcheban" label="Why is Jabbar Baghcheban famous?" />
      <AnswerLine id="famous-abbas" question="4. Abbas Babaei" label="Why is Abbas Babaei famous?" />

      <p className="prompt">
        How do you feel when you read about these people?
      </p>
      <Blank
        id="famous-feelings"
        label="How do you feel when you read about these people?"
        multiline
        rows={3}
      />

      <Prompt label="C.">
        Write appropriate nouns after the following adjectives. Then check (✓)
        the positive adjectives.
      </Prompt>
      <div className="adjGrid">
        {adjectives.map((adjective) => (
          <div className="adjItem" key={adjective.word}>
            <span className="adjItem__phrase">
              {adjective.article} <b>{adjective.word}</b>
            </span>
            <Blank
              id={`adjective-${adjective.word}`}
              label={`Noun after ${adjective.article} ${adjective.word}`}
              width={10}
            />
            <Check
              id={`adjective-positive-${adjective.word}`}
              label={`Mark ${adjective.word} as a positive adjective`}
            />
          </div>
        ))}
      </div>
    </Chapter>
  );
}
