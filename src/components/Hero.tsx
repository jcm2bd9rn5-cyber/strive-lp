import { screenshots } from "../content";
import { useRef, useState } from "react";
import {
  ZoomIn,
  X,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Download,
  Trophy,
  Smartphone,
} from "lucide-react";
import { Phone, StoreLinks } from "./Shared";

const views = [
  ["home", "ホーム"],
  ["record", "トレーニング記録"],
  ["analytics", "成長分析"],
  ["battle", "ランキング"],
] as const;

export function Hero() {
  const [index, select] = useState(0);
  const [screen, name] = views[index];
  const move = (by: number) =>
    select((i) => (i + by + views.length) % views.length);
  const touch = useRef(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => {
      touch.current = e.touches[0].clientX;
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const dx = e.changedTouches[0].clientX - touch.current;
      if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
    },
  };
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <img
        className="campaign"
        src="/assets/strength.webp"
        alt=""
        width="1672"
        height="941"
        fetchPriority="high"
      />
      <div className="hero-inner wrap">
        <div className="lead">
          <p className="kicker">筋トレ記録・分析アプリ</p>
          <h1 id="hero-title" lang="en">
            BEAT
            <br />
            <em>YESTERDAY.</em>
          </h1>
          <h2>昨日の自分を、超えていけ。</h2>
          <p className="intro">
            前回の重量と回数を、セットの前にすぐ確認。
            <br />
            記録も、成長の分析も、仲間との勝負も、Striveで。
          </p>
          <StoreLinks />
        </div>
        <div
          className="showcase"
          role="group"
          aria-label="アプリの画面例"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") move(-1);
            if (e.key === "ArrowRight") move(1);
          }}
        >
          <div className="device" {...swipe}>
            <Phone screen={screen} eager />
            <button
              className="zoom"
              aria-label={name + "画面を拡大"}
              onClick={() => viewer.current?.showModal()}
            >
              <ZoomIn />
            </button>
          </div>
          <dialog
            className="viewer"
            ref={viewer}
            aria-label="Striveの実画面"
            onClick={(e) => {
              if (e.target === e.currentTarget) viewer.current?.close();
            }}
          >
            <div>
              <div className="viewer-head">
                <span aria-live="polite">{name}</span>
                <button
                  aria-label="閉じる"
                  className="circle"
                  onClick={() => viewer.current?.close()}
                >
                  <X />
                </button>
              </div>
              <img
                {...swipe}
                src={screenshots[screen]}
                alt={"Striveの" + name + "画面"}
                width="1179"
                height="2556"
              />
              <div className="viewer-foot">
                <button
                  className="circle"
                  aria-label="前の画面"
                  onClick={() => move(-1)}
                >
                  <ArrowLeft />
                </button>
                <b>0{index + 1} / 04</b>
                <button
                  className="circle"
                  aria-label="次の画面"
                  onClick={() => move(1)}
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
          </dialog>
          <div className="switcher">
            <button
              className="circle"
              aria-label="前の画面"
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </button>
            <div aria-live="polite" className="slide-info">
              <b>0{index + 1}</b>
              <span className="track">
                <i style={{ transform: "translateX(" + 100 * index + "%)" }} />
              </span>
              <b>04</b>
              <span className="screen-name">{name}</span>
            </div>
            <button
              className="circle"
              aria-label="次の画面"
              onClick={() => move(1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <a className="scroll" href="#experience">
          <ArrowDown size={18} />
          SCROLL
        </a>
      </div>
    </section>
  );
}

export function Proof() {
  return (
    <section className="proof" aria-label="実績・対応OS">
      <div className="wrap">
        <div>
          <Download />
          <p>
            <strong>
              1,600<span>+</span>
            </strong>
            累計ダウンロード<small>2026年11月時点</small>
          </p>
        </div>
        <div>
          <Trophy />
          <p>
            <strong>技育展 2026</strong>決勝大会出場
          </p>
        </div>
        <div>
          <Smartphone />
          <p>
            <strong>iOS & Android</strong>無料ダウンロード
          </p>
        </div>
      </div>
    </section>
  );
}
