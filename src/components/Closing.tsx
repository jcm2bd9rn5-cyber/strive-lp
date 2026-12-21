import { useState } from "react";
import { ArrowUp, Pause, Play } from "lucide-react";
import { links } from "../content";
import { Label, Brand, StoreLinks } from "./Shared";
import { ShaderScene } from "./ShaderScene";

export function Philosophy() {
  return (
    <section id="philosophy" className="story section">
      <div className="wrap">
        <Label>THE STORY</Label>
        <h2>
          自分が欲しかった。
          <br />
          だから、作った。
        </h2>
        <p>
          セットの直前に、前回の記録を探す。
          <br />
          そのひと手間をなくしたくて、Striveを作り始めました。
          <br />
          昨日の自分に負けたくない。
          <br />
          そんな気持ちが、またジムに向かう力になるように。
        </p>
        <b>SHOGO &nbsp; / &nbsp; DEVELOPER & LIFTER</b>
      </div>
    </section>
  );
}
export function Download() {
  const [paused, set] = useState(false);
  return (
    <section id="download" className="download section">
      <ShaderScene />
      <div className="wrap">
        <img
          loading="lazy"
          src="/assets/icon.webp"
          alt="Strive"
          width="84"
          height="84"
        />
        <h2>
          次の1セットを、
          <br className="mobile-break" />
          Striveに。
        </h2>
        <p>
          無料ダウンロード<span>iOS / Android</span>
        </p>
        <StoreLinks qr />
      </div>
      <button
        className="motion-toggle circle"
        aria-pressed={paused}
        aria-label={paused ? "モーション再開" : "モーション停止"}
        onClick={() => {
          set(!paused);
          document.documentElement.classList.toggle("motion-paused", !paused);
          document.dispatchEvent(new Event("strive-motionchange"));
        }}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="wrap">
      <div>
        <a href="#top" className="brand" aria-label="Strive トップ">
          <Brand />
        </a>
        <nav aria-label="フッター">
          <a href={links.privacy}>プライバシーポリシー</a>
          <a href={links.terms}>利用規約</a>
          <a href={links.support}>お問い合わせ</a>
        </nav>
        <a href="#top" className="circle" aria-label="ページトップへ">
          <ArrowUp />
        </a>
      </div>
      <div>
        <small>© 2026 STRIVE</small>
        <small>
          Apple、App StoreはApple Inc.の商標です。Google PlayはGoogle
          LLCの商標です。
        </small>
      </div>
    </footer>
  );
}
