import { useEffect, useRef, useState } from "react";
import NumberFlow from "@number-flow/react";
import { onFrame } from "../lib/scroll";
import { clamp, range, lerp } from "../lib/math";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Label, Phone, StoreLinks, useInView } from "./Shared";
import { ShaderScene } from "./ShaderScene";
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const device = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const brand = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    root.current?.addEventListener("pointermove", move);
    const off = onFrame(() => {
      const r = root.current?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > innerHeight) return;
      x = lerp(x, tx, 0.045);
      y = lerp(y, ty, 0.045);
      const p = clamp(-r.top / r.height);
      device.current!.style.transform = `translate3d(${x * 15}px,${p * -150 + y * 10}px,0) rotateX(${-y * 5 + p * 14}deg) rotateY(${x * 7 - p * 20}deg) rotateZ(${-9 + p * 15}deg)`;
      brand.current!.style.transform = `translateY(${p * 90}px)`;
      copy.current!.style.transform = `translateY(${p * -65}px)`;
      copy.current!.style.opacity = String(1 - range(p, 0.18, 0.9));
    });
    return () => {
      root.current?.removeEventListener("pointermove", move);
      off();
    };
  }, [reduced]);
  return (
    <section className="hero" id="top" ref={root} aria-labelledby="hero-title">
      <ShaderScene />
      <div className="hero-vignette" />
      <div className="hero-topline">
        <Label>TRAINING IS PERSONAL. PROGRESS IS NOT.</Label>
        <span>筋トレ記録・分析・ランキング</span>
      </div>
      <div className="hero-word" ref={brand} aria-hidden="true">
        STRIVE<span>.</span>
      </div>
      <div className="hero-grid">
        <div className="hero-copy" ref={copy}>
          <p className="hero-kicker">BEAT YESTERDAY.</p>
          <h1 id="hero-title">
            負けたくない。
            <br />
            <span>だから、また行く。</span>
          </h1>
          <p className="hero-description">
            記録は、ただの数字じゃない。
            <br />
            昨日を超えたい気持ちに、火をつける。
          </p>
          <StoreLinks />
          <p className="availability">
            iOS & Android <span>無料ダウンロード</span>
          </p>
        </div>
        <div className="hero-device-area">
          <div className="hero-device" ref={device}>
            <Phone screen="home" className="phone-back" />
            <Phone eager />
            <span className="device-mark" aria-hidden="true">
              BUILT FOR YOUR NEXT REP.
            </span>
          </div>
          <div className="hero-caption">
            <span className="crosshair" /> ACTUAL APP SCREEN{" "}
            <b>WORKOUT / LOG</b>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <span>A LITTLE STRONGER. EVERY DAY.</span>
        <a href="#experience">
          スクロールして、体験する
          <span className="scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
export function Proof() {
  const { ref, visible } = useInView<HTMLElement>();
  const [count, setCount] = useState(1600);
  const reduced = useReducedMotion();
  useEffect(() => {
    setCount(0);
  }, []);
  useEffect(() => {
    if (visible) setCount(1600);
  }, [visible]);
  return (
    <section className="proof wrap" ref={ref} aria-label="実績・信頼性">
      <div>
        <p className="proof-number">
          <NumberFlow animated={!reduced} value={count} locales="en-US" />
          <span>+</span>
        </p>
        <p>
          累計ダウンロード<small>2026年11月時点</small>
        </p>
      </div>
      <div>
        <strong>
          技育展<span>2026</span>
        </strong>
        <p>
          決勝出場<small>アイデアを、実装する力。</small>
        </p>
      </div>
      <div>
        <strong>
          iOS <span>&</span> Android
        </strong>
        <p>
          両プラットフォーム対応<small>いつものスマートフォンで。</small>
        </p>
      </div>
    </section>
  );
}
