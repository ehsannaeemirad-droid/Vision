import {
  AnswerLine,
  AudioCard,
  Blank,
  NumberedLines,
  Page,
  Prompt,
} from "../components/Book";

export function WhatYouLearned() {
  return (
    <section
      id="what-you-learned"
      className="chapter chapter--stack"
      aria-labelledby="what-you-learned-title"
    >
      <div className="chalk">
        <p className="chalk__kicker">Pages 40–41</p>
        <h2 id="what-you-learned-title" className="chalk__title">
          What you learned
        </h2>
      </div>

      <Page tone="listen" page="41">
        <Prompt label="A.">Listen to the first part of an interview.</Prompt>
        <AudioCard title="An interview about our parents — part 1" />

        <p className="prompt" style={{ marginTop: "16px" }}>
          1. Answer the following questions based on what you just heard.
        </p>
        <AnswerLine
          id="interview-a"
          question={
            <>
              <b className="promptLabel">a.</b> Why is knowing about the
              experience of our parents important?
            </>
          }
          label="Why is knowing about the experience of our parents important?"
        />
        <AnswerLine
          id="interview-b"
          question={
            <>
              <b className="promptLabel">b.</b> Why are our parents our first
              teachers?
            </>
          }
          label="Why are our parents our first teachers?"
        />

        <p className="prompt" style={{ marginTop: "20px" }}>
          2. Listen again and write down three important points mentioned.
        </p>
        <NumberedLines
          idPrefix="interview-point"
          count={3}
          label="Important point from the interview"
        />

        <Prompt label="B.">Now read the rest.</Prompt>
        <div className="prose">
          <p>
            Yet another important thing is our heritage and culture. We have
            much to learn from our parents regarding our heritage, to be proud
            of our past. This heritage and history brings a sense of belonging.
            Most importantly, it brings us a sense of identity of our past and
            the responsibility to protect it for our future generations. What I
            can add at the end is the role of our parents’ morals, values, and
            principles in our lives. Our elders have either learned, created or
            have been brought up with a set of morals, values and principles in
            their lives. Our elders want the best for us and they are willing to
            tell us what set of rules and guidelines have made them successful,
            and hopefully, peaceful.
          </p>
        </div>

        <p className="prompt" style={{ marginTop: "22px" }}>
          3. Underline all ‘passive tenses’. Make three questions about the
          important points. Then answer them.
        </p>
        <div className="qaLines">
          {[1, 2, 3].map((number) => (
            <div className="qaRow" key={number}>
              <span className="qaRow__label">Q{number}</span>
              <Blank
                id={`interview-question-${number}`}
                label={`Question ${number}`}
                grow
              />
              <span className="qaRow__label">A{number}</span>
              <Blank
                id={`interview-answer-${number}`}
                label={`Answer ${number}`}
                grow
              />
            </div>
          ))}
        </div>

        <Prompt label="C.">Work in pairs. Ask and answer.</Prompt>
        <div className="bubbles">
          <div className="bubble bubble--green">
            How can we learn from our parents in our lives?
          </div>
          <div className="bubble bubble--right">
            How important is it to protect our culture for our next generation?
          </div>
          <div className="bubble bubble--pink bubble--right">
            Why are our parents our blessing?
          </div>
        </div>
      </Page>
    </section>
  );
}
