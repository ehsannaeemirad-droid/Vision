import type { ReactNode } from "react";
import { Chapter, Nw, PhotoCard, Prompt } from "../components/Book";

const photoCaptions: { src: string; alt: string; caption: ReactNode }[] = [
  {
    src: "/images/look-1.jpg",
    alt: "A young man sitting on a cream sofa.",
    caption: (
      <>
        Hamid sits on the <Nw>sofa</Nw> and watches TV all the time.
      </>
    ),
  },
  {
    src: "/images/look-2.jpg",
    alt: "Several pigeons gathered on the ground in a park.",
    caption: (
      <>
        My grandfather feeds the <Nw>pigeons</Nw> in the park every morning.
      </>
    ),
  },
  {
    src: "/images/look-3.jpg",
    alt: "A father pointing at a child who is covering his ears.",
    caption: (
      <>
        Dad really <Nw>shouted</Nw> at me when I didn’t do my homework.
      </>
    ),
  },
  {
    src: "/images/look-4.jpg",
    alt: "An elderly woman wearing a headscarf and glasses, smiling.",
    caption: (
      <>
        We have to speak louder, because my grandmother is{" "}
        <Nw>hard of hearing</Nw>.
      </>
    ),
  },
  {
    src: "/images/look-5.jpg",
    alt: "The statue of Ferdowsi in front of his tomb near Toos.",
    caption: (
      <>
        Ferdowsi <Nw>was born</Nw> in a village near Toos.
      </>
    ),
  },
  {
    src: "/images/look-6.jpg",
    alt: "An older man and a younger man embracing.",
    caption: (
      <>
        My uncle went to his son and <Nw>hugged</Nw> him.
      </>
    ),
  },
  {
    src: "/images/look-7.jpg",
    alt: "A mother sitting on the sand with her little daughter on her lap.",
    caption: (
      <>
        My little sister sits on my mother’s <Nw>lap</Nw> all the time.
      </>
    ),
  },
];

const vocabulary: {
  word: string;
  definition: string;
  example: ReactNode;
}[] = [
  {
    word: "burst into tears",
    definition: "to cry suddenly",
    example: (
      <>
        Aida <Nw>burst into tears</Nw> when she saw her score.
      </>
    ),
  },
  {
    word: "repeatedly",
    definition: "many times",
    example: (
      <>
        I’ve told Mohsen <Nw>repeatedly</Nw> to talk politely to his teachers.
      </>
    ),
  },
  {
    word: "forgive",
    definition: "to stop being angry with someone",
    example: (
      <>
        Mom <Nw>forgave</Nw> me for breaking the vase.
      </>
    ),
  },
  {
    word: "calmly",
    definition: "in a quiet way",
    example: (
      <>
        He always speaks slowly and <Nw>calmly</Nw>.
      </>
    ),
  },
  {
    word: "diary",
    definition:
      "a book in which you record your thoughts or feelings or what has happened every day",
    example: (
      <>
        I have kept a <Nw>diary</Nw> for twelve years.
      </>
    ),
  },
];

export function NewWords() {
  return (
    <Chapter
      id="new-words"
      kicker="Pages 21–23"
      title="New Words and Expressions"
      tone="words"
      page="21–23"
    >
      <Prompt label="A.">Look, Read and Practice.</Prompt>
      <div className="wordGrid">
        {photoCaptions.map((item) => (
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
        {vocabulary.map((entry) => (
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
          Workbook and do B and C.
        </span>
      </p>
    </Chapter>
  );
}
