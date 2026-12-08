import { useEffect, useState } from "react";
import { NavList } from "./components/Nav";
import { lessons, type LessonId } from "./content/lesson";
import { LessonOne } from "./lessons/LessonOne";
import { LessonThree } from "./lessons/LessonThree";
import { LessonTwo } from "./lessons/LessonTwo";

const LESSON_WORDS: Record<LessonId, string> = {
  1: "One",
  2: "Two",
  3: "Three",
};

const FA_FOOTER: Record<LessonId, string> = {
  1: "نسخهٔ دیجیتال درس اول کتاب Vision 3 برای تمرین و مطالعه",
  2: "نسخهٔ دیجیتال درس دوم کتاب Vision 3 برای تمرین و مطالعه",
  3: "نسخهٔ دیجیتال درس سوم کتاب Vision 3 برای تمرین و مطالعه",
};

function useActiveSection(items: { id: string }[], lessonId: LessonId): string {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    setActive(items[0].id);

    const sections = items
      .map((item) => ({ id: item.id, element: document.getElementById(item.id) }))
      .filter(
        (section): section is { id: string; element: HTMLElement } =>
          section.element !== null,
      );

    let frame = 0;

    const update = () => {
      const probe = window.scrollY + 160;
      let current = items[0].id;
      for (const section of sections) {
        const top = section.element.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = section.id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items, lessonId]);

  return active;
}

function LessonSwitch({
  current,
  onChange,
}: {
  current: LessonId;
  onChange: (id: LessonId) => void;
}) {
  return (
    <div className="lessonSwitch" role="group" aria-label="Choose a lesson">
      <span className="lessonSwitch__caption">Lessons</span>
      <div className="lessonSwitch__tabs">
        {lessons.map((item) => (
          <button
            key={item.id}
            type="button"
            className={
              item.id === current
                ? "lessonSwitch__tab is-active"
                : "lessonSwitch__tab"
            }
            aria-pressed={item.id === current}
            aria-label={`Lesson ${item.id}: ${item.title}`}
            onClick={() => onChange(item.id)}
          >
            {String(item.id).padStart(2, "0")}
          </button>
        ))}
      </div>
    </div>
  );
}

const PERSIAN_NOTE =
  "ترجمهٔ فارسی، توضیح دستور زبان و فایل‌های صوتی در گام بعدی افزوده می‌شود.";

function initialLesson(): LessonId {
  const stored = Number(window.localStorage.getItem("vision3-lesson"));
  return stored === 2 || stored === 3 ? stored : 1;
}

export default function App() {
  const [lessonId, setLessonId] = useState<LessonId>(initialLesson);
  const lesson = lessons.find((item) => item.id === lessonId) ?? lessons[0];
  const active = useActiveSection(lesson.nav, lessonId);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pendingSection, setPendingSection] = useState<string | null>(null);

  useEffect(() => {
    document.title = `${lesson.title} · Vision 3`;
  }, [lesson.title]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen || !pendingSection) return;

    const target = document.getElementById(pendingSection);
    if (!target) {
      setPendingSection(null);
      return;
    }

    let cancelled = false;
    const align = () => {
      if (!cancelled) {
        target.scrollIntoView({ behavior: "instant", block: "start" });
      }
    };

    window.history.replaceState(null, "", `#${pendingSection}`);

    // Lazy images above the destination can load after the jump and push it
    // down. Load just those images first, then align the section once stable.
    const targetTop = target.getBoundingClientRect().top + window.scrollY;
    const imagesAbove = [...document.images].filter((image) => {
      if (image.complete) return false;
      const imageTop = image.getBoundingClientRect().top + window.scrollY;
      return imageTop < targetTop;
    });

    if (imagesAbove.length === 0) {
      align();
      setPendingSection(null);
      return;
    }

    Promise.all(
      imagesAbove.map(
        (image) =>
          new Promise<void>((resolve) => {
            if (image.complete) {
              resolve();
              return;
            }
            const finish = () => resolve();
            image.addEventListener("load", finish, { once: true });
            image.addEventListener("error", finish, { once: true });
            image.loading = "eager";
            if (image.complete) finish();
          }),
      ),
    ).then(() => {
      if (cancelled) return;
      align();
      window.requestAnimationFrame(() => {
        if (cancelled) return;
        align();
        setPendingSection(null);
      });
    });

    return () => {
      cancelled = true;
    };
  }, [menuOpen, pendingSection]);

  const changeLesson = (id: LessonId) => {
    if (id === lessonId) {
      setMenuOpen(false);
      return;
    }
    setLessonId(id);
    window.localStorage.setItem("vision3-lesson", String(id));
    window.history.replaceState(null, "", window.location.pathname);
    window.scrollTo({ top: 0, behavior: "auto" });
    setMenuOpen(false);
  };

  return (
    <div className="app" id="top" data-lesson={lessonId}>
      <header className="mobilebar">
        <button
          type="button"
          className="mobilebar__menu"
          aria-label="Open lesson contents"
          aria-expanded={menuOpen}
          aria-controls="lesson-drawer"
          onClick={() => setMenuOpen(true)}
        >
          <svg width="20" height="16" viewBox="0 0 20 16" aria-hidden="true">
            <path
              d="M1 1.5h18M1 8h18M1 14.5h12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <div className="mobilebar__title">
          <span>LESSON {lesson.id} OF 3</span>
          <strong>{lesson.title}</strong>
        </div>
        <span className="mobilebar__badge" aria-hidden="true">
          V3
        </span>
      </header>

      <aside className="sidebar" aria-label="Lesson navigation">
        <a className="brand" href="#top">
          <span className="brand__mark">
            VISION <span>3</span>
          </span>
          <span className="brand__lesson">
            LESSON <b>{lesson.id}</b>
          </span>
          <span className="brand__title">{lesson.title}</span>
          <span className="brand__fa" dir="rtl" lang="fa">
            {lesson.fa}
          </span>
        </a>

        <LessonSwitch current={lessonId} onChange={changeLesson} />

        <NavList active={active} items={lesson.nav} />

        <div className="sidebar__note">
          <p className="sidebar__farewell" dir="rtl" lang="fa">
            {PERSIAN_NOTE}
          </p>
          <p>
            Persian translation, grammar notes and audio are planned for the
            next step.
          </p>
        </div>

        <p className="sidebar__footer">VISION 3 · GRADE 12</p>
      </aside>

      {menuOpen ? (
        <div
          className="drawer"
          id="lesson-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Lesson contents"
        >
          <div
            className="drawer__scrim"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <div className="drawer__panel">
            <div className="drawer__head">
              <div className="drawer__headText">
                <span>VISION 3 · LESSON {String(lesson.id).padStart(2, "0")}</span>
                <strong>{lesson.title}</strong>
              </div>
              <button
                type="button"
                className="drawer__close"
                aria-label="Close lesson contents"
                onClick={() => setMenuOpen(false)}
                autoFocus
              >
                ×
              </button>
            </div>
            <LessonSwitch current={lessonId} onChange={changeLesson} />
            <NavList
              active={active}
              items={lesson.nav}
              onNavigate={(id) => {
                setMenuOpen(false);
                setPendingSection(id);
              }}
            />
            <div className="sidebar__note">
              <p className="sidebar__farewell" dir="rtl" lang="fa">
                {PERSIAN_NOTE}
              </p>
              <p>
                Persian translation, grammar notes and audio are planned for the
                next step.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <main className="main">
        <div className="shell">
          {lessonId === 1 ? <LessonOne /> : null}
          {lessonId === 2 ? <LessonTwo /> : null}
          {lessonId === 3 ? <LessonThree /> : null}

          <footer className="footer">
            <p>
              Vision 3 · English for Grade 12 — Lesson {LESSON_WORDS[lesson.id]},
              “{lesson.title}” (pp. {lesson.pages}).
            </p>
            <p>Recreated as a digital lesson for classroom and self-study use.</p>
            <p className="footer__fa" dir="rtl" lang="fa">
              {FA_FOOTER[lesson.id]}
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
