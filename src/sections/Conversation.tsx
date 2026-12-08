import type { ReactNode } from "react";
import { Chapter, Lead, Nw, PhotoCard } from "../components/Book";

const wordBank = [
  "take temperature",
  "physician",
  "regard",
  "dedicated",
  "spare no pains",
  "distinguished",
  "not surprisingly",
  "found",
];

const dialogue: { who: "Sara" | "Nurse"; text: ReactNode }[] = [
  {
    who: "Sara",
    text: "Excuse me, who is that man in the picture?",
  },
  {
    who: "Nurse",
    text: "Oh, don’t you know him? Have you ever heard of Dr. Mohammad Gharib?",
  },
  {
    who: "Sara",
    text: "I guess I have only seen his name in my English book, but I’m not sure about it.",
  },
  {
    who: "Nurse",
    text: <>Dr. Gharib was a famous <Nw>physician</Nw>.</>,
  },
  {
    who: "Sara",
    text: "Oh,... can you tell me a little about his life?",
  },
  {
    who: "Nurse",
    text: (
      <>
        Dr. Gharib was born in Tehran in 1288. After receiving his diploma, he
        went abroad to study medicine. In 1316 he became a physician and then
        came back to his homeland. In 1347 this center was <Nw>founded</Nw> by
        Dr. Gharib and one of his close friends.
      </>
    ),
  },
  {
    who: "Sara",
    text: "Really? I didn’t know that.",
  },
  {
    who: "Nurse",
    text: (
      <>
        Dr. Gharib was also a generous man. He <Nw>spared no pains</Nw> to cure
        sick children. He was very friendly and helpful to poor families.{" "}
        <Nw>Not surprisingly</Nw>, he was <Nw>regarded</Nw> as a{" "}
        <Nw>dedicated</Nw> physician.
      </>
    ),
  },
  {
    who: "Sara",
    text: "It’s a pity! I didn’t know such a great man.",
  },
  {
    who: "Nurse",
    text: (
      <>
        He was known as a <Nw>distinguished</Nw> university professor, too. The
        first Persian textbook on children’s diseases was written by him. He
        taught medicine to thousands of students.
      </>
    ),
  },
  {
    who: "Sara",
    text: "Oh, what a great man he was!",
  },
  {
    who: "Nurse",
    text: (
      <>
        By the way, it might be interesting to know that your physician was one
        of Dr. Gharib’s students!
      </>
    ),
  },
  {
    who: "Sara",
    text: "Really?! That’s interesting!",
  },
];

export function Conversation() {
  return (
    <Chapter
      id="conversation"
      kicker="Pages 19–20"
      title="Conversation"
      tone="conversation"
      page="19–20"
    >
      <div className="convTop">
        <aside className="wordbank" aria-label="Word bank">
          <span className="wordbank__diamond" aria-hidden="true" />
          <div className="wordbank__text">{wordBank.join(", ")}</div>
          <span className="wordbank__tag">Word Bank</span>
        </aside>
        <PhotoCard
          className="convPhoto"
          src="/images/dr-gharib.jpg"
          alt="A framed black-and-white portrait of Dr. Mohammad Gharib on a clinic wall, beside a green plant."
        />
      </div>

      <Lead>
        Sara has been in the Children’s Medical Center for a week. She has
        caught a terrible flu. The doctor told her to stay there to get better.
        There is a photograph of an old man on the wall. While the nurse is
        taking her <Nw>temperature</Nw>, they start talking.
      </Lead>

      <div className="dialogue">
        {dialogue.map((line, index) => (
          <div
            className={`dialogue__line dialogue__line--${line.who.toLowerCase()}`}
            key={`${line.who}-${index}`}
          >
            <span className="dialogue__who">{line.who}:</span>
            <p className="dialogue__text">{line.text}</p>
          </div>
        ))}
      </div>

      <img
        className="convBuilding"
        src="/images/medical-center.jpg"
        alt="The Children’s Medical Center building in Tehran, seen from the street."
        loading="lazy"
      />

      <div className="qbox">
        <span className="qbox__tag">Questions</span>
        <p className="qbox__title">
          Answer the following questions <b>orally</b>.
        </p>
        <ol>
          <li>When was Dr. Gharib born?</li>
          <li>Why was Dr. Gharib regarded as a kind physician?</li>
          <li>Have you seen Dr. Gharib TV series?</li>
        </ol>
      </div>
    </Chapter>
  );
}
