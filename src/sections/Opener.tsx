import type { CSSProperties } from "react";

export function Opener() {
  return (
    <section id="overview" className="hero" aria-labelledby="lesson-title">
      <div className="hero__top">
        <p className="hero__lesson">
          <span>LESSON</span>
          <span className="hero__badge">1</span>
        </p>
        <h1 id="lesson-title" className="sticker">
          Sense of Appreciation
        </h1>
      </div>

      <div className="hero__grid">
        <div className="hero__body">
          <div className="facts">
            <h2>Interesting Facts:</h2>
            <ul>
              <li>Helping others lowers blood pressure.</li>
              <li>Kindness boosts energy and strength in elderly people.</li>
              <li>Teenagers who help others are more successful in life.</li>
              <li>Listening to the advice of older people improves our lives.</li>
              <li>
                Taking care of grandchildren increases brain function and memory.
              </li>
            </ul>
          </div>
          <p className="hero__fa" dir="rtl" lang="fa">
            درس اول · برای دانش‌آموزان فارسی‌زبان
          </p>
        </div>

        <div className="collage" aria-hidden="true">
        <img src="/images/hero-1.jpg" alt="" style={{ "--r": "-1.4deg" } as CSSProperties} />
        <img src="/images/hero-2.jpg" alt="" style={{ "--r": "1.1deg" } as CSSProperties} />
        <img src="/images/hero-3.jpg" alt="" style={{ "--r": "-0.8deg" } as CSSProperties} />
        <img src="/images/hero-4.jpg" alt="" style={{ "--r": "1.5deg" } as CSSProperties} />
        </div>
      </div>
    </section>
  );
}
