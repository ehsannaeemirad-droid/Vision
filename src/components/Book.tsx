import { Fragment, type CSSProperties, type ReactNode } from "react";
import { useSavedValue } from "../lib/useSavedValue";

/* ---------------------------------------------------------------
   Page chrome
   --------------------------------------------------------------- */
export function Page({
  tone,
  page,
  lesson = 1,
  children,
}: {
  tone: string;
  page: string;
  lesson?: number;
  children: ReactNode;
}) {
  return (
    <div className={`page tone-${tone}`} data-lesson={lesson}>
      <div className="page__inner">{children}</div>
      <span className="pageTab" aria-hidden="true">
        <span className="pageTab__dots" />
        <span className="pageTab__label">LESSON</span>
        <span className="pageTab__num">{lesson}</span>
      </span>
      <span className="pageNum" aria-hidden="true">
        {page}
      </span>
    </div>
  );
}

export function Chapter({
  id,
  kicker,
  title,
  subtitle,
  tone,
  page,
  lesson = 1,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  subtitle?: string;
  tone: string;
  page: string;
  lesson?: number;
  children: ReactNode;
}) {
  return (
    <section id={id} className="chapter" aria-labelledby={`${id}-title`}>
      <Page tone={tone} page={page} lesson={lesson}>
        <header className="pageHead">
          <p className="pageKicker">{kicker}</p>
          <h2 id={`${id}-title`} className="pageTitle">
            {title}
          </h2>
          {subtitle ? <p className="pageSubtitle">{subtitle}</p> : null}
        </header>
        {children}
      </Page>
    </section>
  );
}

/* ---------------------------------------------------------------
   Text helpers
   --------------------------------------------------------------- */
export function Nw({ children }: { children: ReactNode }) {
  return <strong className="newWord">{children}</strong>;
}

export function Prompt({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <p className="prompt">
      <b className="promptLabel">{label}</b> {children}
    </p>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="lead">{children}</p>;
}

/* ---------------------------------------------------------------
   Answers
   --------------------------------------------------------------- */
export function Blank({
  id,
  label,
  width = 20,
  grow = false,
  multiline = false,
  rows = 4,
}: {
  id: string;
  label: string;
  width?: number;
  grow?: boolean;
  multiline?: boolean;
  rows?: number;
}) {
  const [value, setValue] = useSavedValue(id);

  if (multiline) {
    return (
      <label className="blankBlock" style={{ "--rows": rows } as CSSProperties}>
        <span className="srOnly">{label}</span>
        <textarea
          rows={rows}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Write your answer here…"
        />
      </label>
    );
  }

  return (
    <label
      className={grow ? "blankInline blankInline--grow" : "blankInline"}
      style={{ "--blank-width": `${width}ch` } as CSSProperties}
    >
      <span className="srOnly">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </label>
  );
}

export function NumberedLines({
  idPrefix,
  count = 5,
  label = "Answer",
}: {
  idPrefix: string;
  count?: number;
  label?: string;
}) {
  return (
    <ol className="writeLines">
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          <span className="writeLines__num" aria-hidden="true">
            {index + 1}.
          </span>
          <Blank
            id={`${idPrefix}-${index + 1}`}
            label={`${label} ${index + 1}`}
            grow
          />
        </li>
      ))}
    </ol>
  );
}

export function Highlight({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  const [value, setValue] = useSavedValue(id);

  return (
    <button
      type="button"
      className={value === "1" ? "hl is-on" : "hl"}
      aria-pressed={value === "1"}
      onClick={() => setValue(value === "1" ? "" : "1")}
    >
      {children}
    </button>
  );
}

export function AnswerLine({
  id,
  question,
  label,
}: {
  id: string;
  question: ReactNode;
  label: string;
}) {
  return (
    <div className="answerLine">
      <span className="answerLine__q">{question}</span>
      <Blank id={id} label={label} grow />
    </div>
  );
}

export function Choice({
  id,
  options,
  label,
}: {
  id: string;
  options: string[];
  label: string;
}) {
  const [value, setValue] = useSavedValue(id);

  return (
    <span className="choice" role="group" aria-label={label}>
      {options.map((option, index) => (
        <Fragment key={option}>
          {index > 0 ? (
            <span className="choice__sep" aria-hidden="true">
              /
            </span>
          ) : null}
          <button
            type="button"
            className={value === option ? "choice__opt is-on" : "choice__opt"}
            aria-pressed={value === option}
            onClick={() => setValue(value === option ? "" : option)}
          >
            {option}
          </button>
        </Fragment>
      ))}
    </span>
  );
}

export function Check({ id, label }: { id: string; label: string }) {
  const [value, setValue] = useSavedValue(id);

  return (
    <label className="checkBox">
      <input
        type="checkbox"
        checked={value === "1"}
        onChange={(event) => setValue(event.target.checked ? "1" : "")}
      />
      <span className="checkBox__box" aria-hidden="true">
        ✓
      </span>
      <span className="srOnly">{label}</span>
    </label>
  );
}

export function SelectBlank({
  id,
  label,
  options,
}: {
  id: string;
  label: string;
  options: string[];
}) {
  const [value, setValue] = useSavedValue(id);

  return (
    <label className="picker">
      <span className="srOnly">{label}</span>
      <select value={value} onChange={(event) => setValue(event.target.value)}>
        <option value="">?</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

/* ---------------------------------------------------------------
   Callouts and media
   --------------------------------------------------------------- */
export function HighlightNote() {
  return (
    <p className="highlightHint">
      Tap a sentence to highlight it. Tap it again to remove the highlight.
    </p>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <aside className="note">
      <span className="note__tab">Note</span>
      <div className="note__body">{children}</div>
    </aside>
  );
}

const WAVE = [10, 18, 26, 14, 22, 30, 16, 24, 12, 20, 28, 16, 22, 11];

export function AudioCard({ title }: { title: string }) {
  return (
    <div className="audioCard">
      <button
        type="button"
        className="audioCard__play"
        disabled
        aria-label={`${title}: audio has not been added yet`}
      >
        <svg width="13" height="14" viewBox="0 0 12 14" aria-hidden="true">
          <path
            d="M1 1.2v11.6c0 .8.9 1.3 1.6.9l9-5.8c.6-.4.6-1.4 0-1.8l-9-5.8C1.9-.1 1 .4 1 1.2Z"
            fill="currentColor"
          />
        </svg>
      </button>
      <div className="audioCard__meta">
        <strong>{title}</strong>
        <span>Listening track</span>
      </div>
      <div className="wave" aria-hidden="true">
        {WAVE.map((height, index) => (
          <i
            key={index}
            style={{ "--h": `${height}px` } as CSSProperties}
          />
        ))}
      </div>
      <span className="audioCard__soon">Audio to be added</span>
    </div>
  );
}

export function PhotoCard({
  src,
  alt,
  className = "",
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <figure className={`photoCard ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  );
}
