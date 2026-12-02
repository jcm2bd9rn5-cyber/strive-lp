import { useEffect, useRef } from "react";
import { onFrame } from "../lib/scroll";
import { clamp } from "../lib/math";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { links } from "../content";
import { Brand, Label, StoreLinks } from "./Shared";
import { ShaderScene } from "./ShaderScene";
export function Philosophy() {
  const image = useRef<HTMLImageElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    return onFrame(() => {
      const el = image.current;
      if (!el) return;
      const r = el.parentElement!.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = clamp((innerHeight - r.top) / (innerHeight + r.height));
      el.style.transform = `translateY(${(p - 0.5) * 60}px) scale(1.08)`;
    });
  }, [reduced]);
  return (
    <section
      className="philosophy"
      id="philosophy"
      aria-labelledby="philosophy-title"
    >
      <div className="philosophy-image">
        <img
          ref={image}
          src="/assets/gym-plates.webp"
          width="1184"
          height="700"
          alt="ジムに積まれたウエイトプレート"
          loading="lazy"
        />
      </div>
      <div className="philosophy-copy">
        <Label>MADE BY A LIFTER. FOR LIFTERS.</Label>
        <h2 id="philosophy-title">
          自分が、
          <br />
          欲しかった。
          <br />
          <em>だから、作った。</em>
        </h2>
        <p>
          トレーニングを続ける一人のユーザーとして。
          <br />
          記録の小さな不便も、伸び悩む日の悔しさも。
          <br />
          自分が感じてきた課題から、Striveは生まれた。
        </p>
        <p className="founder-sign">SHOGO / DEVELOPER & LIFTER</p>
      </div>
    </section>
  );
}
export function Download() {
  return (
    <section
      className="download section"
      id="download"
      aria-labelledby="download-title"
    >
      <ShaderScene />
      <div className="download-content wrap">
        <Label>YOUR NEXT REP STARTS HERE.</Label>
        <h2 id="download-title">
          悔しさを、
          <br />
          <em>強さに変えろ。</em>
        </h2>
        <p>昨日の自分を超える。その一歩を、今日。</p>
        <div className="download-store-frame">
          <ShaderScene border reactive />
          <StoreLinks final />
        </div>
        <p className="availability">
          iOS & Android <span>無料ダウンロード</span>
        </p>
      </div>
      <div className="download-word" aria-hidden="true">
        BEAT YESTERDAY.
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="footer wrap">
      <div className="footer-top">
        <a className="brand" href="#top" aria-label="Strive トップ">
          <Brand />
        </a>
        <p>負けたくない。だから、また行く。</p>
        <a className="back-top" href="#top">
          BACK TO TOP <span aria-hidden="true">＋</span>
        </a>
      </div>
      <div className="footer-bottom">
        <span>© 2026 STRIVE</span>
        <nav aria-label="フッター">
          <a href={links.ios}>App Store</a>
          <a href={links.android}>Google Play</a>
          <a href={links.privacy}>プライバシーポリシー</a>
          <a href={links.terms}>利用規約</a>
          <a href={links.support}>お問い合わせ</a>
        </nav>
        <span>BUILT TO KEEP YOU GOING.</span>
      </div>
      <p className="trademarks">
        Apple、App StoreはApple Inc.の商標です。Google PlayはGoogle
        LLCの商標です。
      </p>
    </footer>
  );
}
