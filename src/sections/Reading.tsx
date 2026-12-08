import {
  Blank,
  Chapter,
  NumberedLines,
  Prompt,
} from "../components/Book";

const referents = [
  { word: "her", where: "paragraph 1, line 2" },
  { word: "his", where: "paragraph 2, line 5" },
  { word: "you", where: "paragraph 3, line 2" },
  { word: "me", where: "paragraph 4, line 5" },
  { word: "them", where: "paragraph 5, line 6" },
];

export function Reading() {
  return (
    <Chapter
      id="reading"
      kicker="Pages 24–26"
      title="Reading"
      tone="reading"
      page="24–26"
    >
      <h3 className="readingTitle">Respect your Parents</h3>

      <div className="readingText">
        <p>
          On a spring morning, an old woman was sitting on the sofa in her
          house. Her young son was reading a newspaper. Suddenly a pigeon sat on
          the window.
        </p>
        <p>
          The mother asked her son quietly, “What is this?” The son replied:
          “It is a pigeon”. After a few minutes, she asked her son for the
          second time, “What is this?” The son said, “Mom, I have just told you,
          “It is a pigeon, a pigeon”. After a little while, the old mother asked
          her son for the third time, “What is this?” This time the son shouted
          at his mother, “Why do you keep asking me the same question again and
          again? Are you hard of hearing?”
        </p>
        <p>
          A little later, the mother went to her room and came back with an old
          diary. She said, “My dear son, I bought this diary when you were
          born”. Then, she opened a page and kindly asked her son to read that
          page. The son looked at the page, paused and started reading it aloud:
        </p>
      </div>

      <div className="diary" role="figure" aria-label="A page from the old diary">
        <div className="diary__pages">
          <p>
            Today my little son was sitting on my lap, when a pigeon sat on the
            window. My son asked me what it was 15 times, and I replied to him
            all 15 times that it was a pigeon. I hugged him lovingly each time
            when he asked me the same question again and again. I did not feel
            angry at all. I was actually feeling happy for my lovely child.
          </p>
        </div>
      </div>

      <div className="readingText">
        <p>
          Suddenly the son burst into tears, hugged his old mother and said
          repeatedly, “Mom, mom, forgive me; please forgive me.” The old woman
          hugged her son, kissed him and said calmly, “We must care for those
          who once cared for us. We all know how parents cared for their
          children for every little thing. Children must love them, respect
          them, and care for them”.
        </p>
      </div>

      <div className="strategyCard">
        <h3>Question generation</h3>
        <p>
          Question generation is a reading comprehension strategy whereby
          readers ask and answer meaningful questions about the important points
          or main ideas of a text. Using this strategy, students ask and answer
          their own questions rather than only answering questions provided by
          the book or the teacher.
        </p>
        <p>Follow these steps:</p>
        <ol>
          <li>Read the text.</li>
          <li>Find the important points or main ideas.</li>
          <li>Make a question for each point or idea.</li>
          <li>Answer the questions.</li>
        </ol>
        <p>
          Common question starters along with their possible answers are as
          follows:
        </p>
        <table className="starterTable">
          <thead>
            <tr>
              <th scope="col">Question Starter</th>
              <th scope="col">Possible Answer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Who</td>
              <td>Person</td>
            </tr>
            <tr>
              <td>What</td>
              <td>Object, Description or Process</td>
            </tr>
            <tr>
              <td>Where</td>
              <td>Location</td>
            </tr>
            <tr>
              <td>When</td>
              <td>Time</td>
            </tr>
            <tr>
              <td>Why</td>
              <td>Reason</td>
            </tr>
            <tr>
              <td>How</td>
              <td>Quantity, Process or Description</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Prompt label="A.">
        Read the passage. Generate at least five questions with the question
        starters and then answer them.
      </Prompt>
      <NumberedLines idPrefix="reading-questions" count={5} label="Question and answer" />

      <Prompt label="B.">
        Skim the ‘Reading’. Write its main idea.
      </Prompt>
      <Blank id="reading-main-idea" label="Main idea of the Reading" multiline rows={3} />

      <Prompt label="C.">
        Read the ‘Reading’. Find what these words refer to.
      </Prompt>
      <ul className="refList">
        {referents.map((referent) => (
          <li key={referent.word}>
            <span className="refList__word">{referent.word}</span>
            <span className="refList__where">({referent.where})</span>
            <Blank
              id={`referent-${referent.word}`}
              label={`What does "${referent.word}" refer to?`}
              grow
            />
          </li>
        ))}
      </ul>
    </Chapter>
  );
}
