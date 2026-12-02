/** Adapted from Scrolltide SELENE Earthrise.tsx: pinned progress, layered transforms,
 * timed ranges and direct DOM writes. Moon layers replaced by actual Strive screens.
 * Distribution: https://www.scrolltide.co/templates/selene (official Download source). */
import { useEffect, useRef, useState } from "react";
import { features } from "../content";
import { onFrame } from "../lib/scroll";
import { clamp, easeOutCubic, lerp, pinProgress, range } from "../lib/math";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Label, Phone } from "./Shared";
export function ProductJourney() {
  const root = useRef<HTMLElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const texts = useRef<Array<HTMLElement | null>>([]);
  const shots = useRef<Array<HTMLDivElement | null>>([]);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const current = useRef(0);
  useEffect(() => {
    let lastP = -1;
    return onFrame(() => {
      const el = root.current;
      if (!el) return;
      const { p, rect, vh } = pinProgress(el);
      if (rect.bottom < 0 || rect.top > vh) return;
      if (Math.abs(p - lastP) < 0.00005) return;
      lastP = p;
      const u = range(p, 0, 0.98) * (features.length - 0.001);
      const i = clamp(Math.floor(u), 0, features.length - 1);
      if (current.current !== i) {
        current.current = i;
        setActive(i);
      }
      const step = u - i;
      const k = easeOutCubic(range(step, 0, 0.6));
      const angles = [-14, 10, -6, 8, -12, 0];
      const turns = [-8, 6, 0, -5, 5, -2];
      const previous = Math.max(0, i - 1);
      if (phone.current)
        phone.current.style.transform = reduced
          ? "none"
          : `translate3d(${lerp(turns[previous] * 2, turns[i] * 2, k)}px,${Math.sin(u * 1.5) * 16}px,0) rotateY(${lerp(angles[previous], angles[i], k)}deg) rotateZ(${lerp(turns[previous], turns[i], k)}deg) scale(${i === 1 ? 1.12 : i === 2 ? 1.07 : i === 3 ? 0.94 : 1})`;
      if (ring.current)
        ring.current.style.transform = reduced
          ? "none"
          : `rotateX(66deg) rotateZ(${p * 140}deg) scale(${1 + Math.sin(p * 6) * 0.08})`;
      texts.current.forEach((text, j) => {
        if (!text) return;
        text.style.transform = reduced
          ? "none"
          : `translateY(${j === i ? (1 - k) * 28 : j < i ? -30 : 30}px)`;
        text.style.opacity = j === i ? "1" : "0";
        text.style.visibility = j === i ? "visible" : "hidden";
      });
      shots.current.forEach((shot, j) => {
        if (!shot) return;
        shot.style.clipPath =
          j === i
            ? "inset(0 0 0 0)"
            : j < i
              ? "inset(0 0 100% 0)"
              : "inset(100% 0 0 0)";
        shot.style.transform = reduced
          ? "none"
          : `scale(${j === i && i === 1 ? 1.15 : 1}) translateY(${j === i && i === 3 ? "-9%" : "0"})`;
      });
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    });
  }, [reduced]);
  const jump = (index: number) => {
    const el = root.current;
    if (!el) return;
    const y =
      scrollY +
      el.getBoundingClientRect().top +
      (el.offsetHeight - innerHeight) *
        (((index + 0.35) / features.length) * 0.98);
    window.scrollTo({ top: y, behavior: "instant" });
  };
  return (
    <section
      className="product-journey"
      id="experience"
      ref={root}
      aria-labelledby="experience-title"
    >
      <div className="product-sticky">
        <div className="product-heading wrap">
          <Label>THE STRIVE EXPERIENCE</Label>
          <h2 id="experience-title">
            記録から、<span>次の一回へ。</span>
          </h2>
        </div>
        <div className="product-layout wrap">
          <div className="product-visual">
            <span className="giant-index" aria-hidden="true">
              0{active + 1}
            </span>
            <div className="orbital" ref={ring} aria-hidden="true">
              <i />
              <i />
            </div>
            <div className="journey-device" ref={phone}>
              <div className="phone">
                <div className="phone-screen">
                  {features.map((f, i) => (
                    <div
                      key={f.tag}
                      className={`journey-shot ${i === 0 ? "initial" : ""}`}
                      ref={(el) => {
                        shots.current[i] = el;
                      }}
                    >
                      <img
                        src={`/assets/${f.image}.webp`}
                        alt={`実際のアプリ画面：${f.label}`}
                        width="590"
                        height="1279"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
                <i className="phone-island" aria-hidden="true" />
              </div>
            </div>
            <div className="product-callout" aria-hidden="true">
              <span className="callout-line" />
              <small>{features[active].detail}</small>
              <strong>{features[active].callout}</strong>
            </div>
            <p className="actual-screen">
              実際のアプリ画面<span>STRIVE / {features[active].tag}</span>
            </p>
          </div>
          <div className="feature-copy-area">
            {features.map((f, i) => (
              <article
                className={`feature-copy ${i === 0 ? "initial" : ""}`}
                key={f.tag}
                ref={(el) => {
                  texts.current[i] = el;
                }}
              >
                <p className="feature-tag">
                  {f.tag}
                  <span>0{i + 1} / 06</span>
                </p>
                <h3>
                  {f.title[0]}
                  <br />
                  <em>{f.title[1]}</em>
                </h3>
                <p>{f.body}</p>
                <div className="feature-note">
                  <span aria-hidden="true">+</span>
                  {f.note}
                </div>
                {i === 2 && (
                  <small className="screen-note">
                    画面は記録画面。キーボードの挙動はアプリで体験できます。
                  </small>
                )}
              </article>
            ))}
          </div>
        </div>
        <div className="product-controls wrap">
          <div className="product-progress" aria-hidden="true">
            <span ref={bar} />
          </div>
          <div
            className="feature-tabs"
            role="group"
            aria-label="機能紹介を選択"
          >
            {features.map((f, i) => (
              <button
                key={f.tag}
                aria-pressed={active === i}
                onClick={() => jump(i)}
              >
                <span>0{i + 1}</span>
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
