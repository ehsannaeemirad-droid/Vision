import {
  AnswerLine,
  AudioCard,
  Chapter,
  Prompt,
} from "../components/Book";

export function ListeningSpeaking() {
  return (
    <Chapter
      id="listening"
      kicker="Pages 32–33"
      title="Listening & Speaking"
      tone="speaking"
      page="32–33"
    >
      <div className="strategyHead">
        <p>Speaking Strategy</p>
        <h3>Eliciting Agreement and Signaling Uncertainty</h3>
      </div>

      <Prompt label="A.">
        We use ‘tag questions’ for two reasons: eliciting agreement (confirming
        facts) and signaling uncertainty.
      </Prompt>

      <div className="speechList">
        <p>Sam has not come to work. I’ve heard he’s sick, isn’t he?</p>
        <p>Oh, yes. He was not well yesterday.</p>
        <p>What’s wrong with him?</p>
        <p>The doctors are checking his health condition.</p>
        <p>It isn’t something serious, is it?</p>
        <p>I hope not.</p>
      </div>

      <p className="prose">
        <b>More examples:</b>
      </p>
      <div className="chipRow">
        <span className="chip">He’s really generous, isn’t he?</span>
        <span className="chip">They are going to leave here, aren’t they?</span>
        <span className="chip">This cannot be true, can it?</span>
      </div>

      <Prompt label="B.">
        Listen to the following conversations and answer the questions.
      </Prompt>

      <div className="listeningCard">
        <p className="listeningCard__label">Conversation 1</p>
        <img
          className="listeningCard__art"
          src="/images/listening-1.jpg"
          alt="A cartoon of a very busy man running with papers, a clock and a phone."
          loading="lazy"
        />
        <AudioCard title="Conversation 1" />
        <AnswerLine
          id="listen-1-amin"
          question="Why is Amin busy these days?"
          label="Why is Amin busy these days?"
        />
        <AnswerLine
          id="listen-1-health"
          question="What does Behzad think about health?"
          label="What does Behzad think about health?"
        />
        <div className="taskBox">
          <p>
            Pair up and ask your friends some questions that elicit agreement or
            confirm facts. You may use the topics in the box.
          </p>
          <span className="taskBox__topics">
            weather, future job, a place to live
          </span>
        </div>
      </div>

      <div className="listeningCard">
        <p className="listeningCard__label">Conversation 2</p>
        <img
          className="listeningCard__art listeningCard__art--photo"
          src="/images/listening-2.jpg"
          alt="Two friends talking and smiling outdoors."
          loading="lazy"
        />
        <AudioCard title="Conversation 2" />
        <AnswerLine
          id="listen-2-going"
          question="Where are they going?"
          label="Where are they going?"
        />
        <AnswerLine
          id="listen-2-chess"
          question="Why does Mina prefer chess?"
          label="Why does Mina prefer chess?"
        />
        <div className="taskBox">
          <p>
            Pair up and ask your friends some questions that signal uncertainty.
            You may use the topics in the box.
          </p>
          <span className="taskBox__topics">
            future plans, health condition, problems
          </span>
        </div>
      </div>
    </Chapter>
  );
}
