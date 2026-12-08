import {
  Chapter,
  Choice,
  NumberedLines,
  Prompt,
} from "../components/Book";

function Gap({
  id,
  options,
  label,
}: {
  id: string;
  options: string[];
  label: string;
}) {
  return (
    <span className="clozeGap">
      <span aria-hidden="true"> (</span>
      <Choice id={id} options={options} label={label} />
      <span aria-hidden="true">)</span>
    </span>
  );
}

export function PassiveVoice() {
  return (
    <Chapter
      id="passive-voice"
      kicker="Pages 29–30"
      title="Grammar"
      subtitle="Passive Voice"
      tone="grammar"
      page="29–30"
    >
      <Prompt label="A.">Read the following text.</Prompt>
      <div className="readerCard">
        <img
          className="readerCard__banner"
          src="/images/hafez.jpg"
          alt="The tomb of Hafez surrounded by trees in Shiraz."
          loading="lazy"
        />
        <div className="readerCard__body">
          <p>
            Hafez is known to be as one of the most famous Persian poets of all
            time. He was born sometime between the years 1310 and 1337 A.D.
            <sup>1</sup> in Shiraz. In his childhood, he received religious
            education. He is called Hafez because he learned the Holy Quran by
            heart. Hafez is mostly remembered for a special type of poetry that
            is called Ghazal. Emotions and ethics are used in Ghazals a lot. The
            collection of his poems is called Divan. It has been translated into
            countless languages including German, English and French. Hafez is
            known to be the inspiration for many poets and authors around the
            world.
          </p>
        </div>
      </div>
      <Prompt label="B.">Read the following example sentences.</Prompt>
      <div className="grammarTable" role="table" aria-label="Active and passive example sentences">
        <div className="grammarTable__head" role="row">
          <span role="columnheader">Active</span>
          <span role="columnheader">Passive</span>
        </div>
        <div className="grammarTable__row" role="row">
          <p role="cell">
            She <span className="vActive">makes</span> pancakes every morning.
          </p>
          <p role="cell">
            Pancakes <span className="vPassive">are made</span> every morning.
          </p>
        </div>
        <div className="grammarTable__row" role="row">
          <p role="cell">
            Ali <span className="vActive">broke</span> the window yesterday.
          </p>
          <p role="cell">
            The window <span className="vPassive">was broken</span> yesterday.
          </p>
        </div>
        <div className="grammarTable__row" role="row">
          <p role="cell">
            They <span className="vActive">have fixed</span> the cars.
          </p>
          <p role="cell">
            The cars <span className="vPassive">have been fixed</span>.
          </p>
        </div>
        <div className="grammarTable__row" role="row">
          <p role="cell">
            Alexander Fleming <span className="vActive">discovered</span>{" "}
            penicillin.
          </p>
          <p role="cell">
            Penicillin <span className="vPassive">was discovered</span> by
            Alexander Fleming.
          </p>
        </div>
        <div className="grammarTable__row" role="row">
          <p role="cell">
            Scientists <span className="vActive">find</span> solutions to
            problems.
          </p>
          <p role="cell">
            Solutions to problems <span className="vPassive">are found</span> by
            scientists.
          </p>
        </div>
        <div className="grammarTable__row" role="row">
          <p role="cell">
            Doctors <span className="vActive">have made</span> a new medicine to
            cure cancer.
          </p>
          <p role="cell">
            A new medicine <span className="vPassive">has been made</span> by
            doctors to cure cancer.
          </p>
        </div>
      </div>
      <p className="footnote">
        1. Anno Domini: Used after a date to show that it is after the birth of
        Christ.
      </p>

      <Prompt label="C.">Tell your teacher how ‘passive voice’ is made.</Prompt>

      <Prompt label="D.">
        Read the Conversation and underline all ‘passive voices’.{" "}
        <a className="textLink" href="#conversation">
          Open the Conversation
        </a>
      </Prompt>

      <Prompt label="E.">
        Read the following paragraph and choose the best verb forms.
      </Prompt>
      <div className="cloze">
        <p>
          Many products<Gap id="passive-gap-1" options={["are developed", "developed"]} label="Many products: choose the best verb form" /> each
          year. Light bulb, camera, airplane, and telephone<Gap id="passive-gap-2" options={["were invented", "invented"]} label="Light bulb, camera, airplane, and telephone: choose the best verb form" /> by
          scientists and inventors. Laptops, smart phones, and tablets<Gap id="passive-gap-3" options={["were made", "made"]} label="Laptops, smart phones, and tablets: choose the best verb form" /> by
          lots of work. But not all products<Gap id="passive-gap-4" options={["are developed", "developed"]} label="But not all products: choose the best verb form" /> by
          hard work. Some inventions<Gap id="passive-gap-5" options={["were created", "are created"]} label="Some inventions: choose the best verb form" /> by
          accident or scientists’ mistakes. Penicillin, for instance,<Gap id="passive-gap-6" options={["was discovered", "were discovered"]} label="Penicillin: choose the best verb form" /> quite
          accidentally when Alexander Fleming<Gap id="passive-gap-7" options={["was working", "was worked"]} label="Alexander Fleming: choose the best verb form" /> on
          bacteria. Microwave oven also<Gap id="passive-gap-8" options={["was invented", "invented"]} label="Microwave oven: choose the best verb form" /> during
          a scientist’s experiment on energy. More interestingly, some tools and
          technologies<Gap id="passive-gap-9" options={["are not made", "do not make"]} label="Some tools and technologies: choose the best verb form" /> by
          scientists at all. Some like dishwashers and computer games<Gap id="passive-gap-10" options={["were made", "made"]} label="Dishwashers and computer games: choose the best verb form" /> by
          ordinary people like workers, housewives and school students.
        </p>
      </div>

      <Prompt label="F.">
        Pair up and talk about the things that happened in the past without
        mentioning the doer. Example: <b>The window was broken.</b>
      </Prompt>
      <NumberedLines idPrefix="passive-sentence" count={5} label="Sentence about the past" />

      <p className="workbookNote">
        <span>
          <b className="promptLabel">G.</b> Go to Part ‘Grammar’ of your
          Workbook and do A and B.
        </span>
      </p>
    </Chapter>
  );
}
