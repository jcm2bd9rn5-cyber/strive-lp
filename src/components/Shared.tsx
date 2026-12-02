import { useEffect, useRef, useState, type ReactNode } from "react";
import { links } from "../content";
import { scrollToHash } from "../lib/scroll";
export function Brand() {
  return (
    <>
      <svg viewBox="0 0 30 30" aria-hidden="true">
        <path d="M2 26 13 4h7L9 26zm11 0L24 4h5L18 26z" fill="currentColor" />
      </svg>
      <span>
        STRIVE<span className="brand-dot">.</span>
      </span>
    </>
  );
}
export function StoreLinks({ final = false }: { final?: boolean }) {
  return (
    <div
      className={`stores ${final ? "stores-final" : ""}`}
      role="group"
      aria-label="アプリのダウンロード先"
    >
      <a href={links.ios} aria-label="ダウンロード App Store — Strive">
        <svg viewBox="0 0 24 26" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16.1 4.3c.9-1 1.5-2.4 1.3-3.8-1.3.1-2.9.9-3.8 1.9-.8.9-1.6 2.3-1.4 3.6 1.5.1 3-.7 3.9-1.7ZM21 18.6c-.5 1.2-.8 1.8-1.5 2.9-1 1.5-2.4 3.3-4.1 3.3-1.5 0-1.9-1-4-1-2 0-2.5 1-4 1-1.6 0-2.9-1.6-3.9-3.1C.8 17.5.1 12.1 1.9 9.3c1.2-2 3.2-3.2 5.1-3.2 1.7 0 2.8 1 4.2 1 1.4 0 2.3-1 4.2-1 1.6 0 3.3.9 4.5 2.4-4 2.2-3.3 7.9 1.1 10.1Z"
          />
        </svg>
        <span>
          <small>ダウンロード</small>
          <strong>App Store</strong>
        </span>
      </a>
      <a href={links.android} aria-label="手に入れよう Google Play — Strive">
        <svg viewBox="0 0 24 26" aria-hidden="true">
          <path
            fill="currentColor"
            d="M2 1 15 13 2 25V1zm2-1 15 9-3 3L4 0zm15 10 4 2c1 1 1 1 0 2l-4 2-3-3 3-3zm-3 4 3 3-15 9 12-12z"
          />
        </svg>
        <span>
          <small>手に入れよう</small>
          <strong>Google Play</strong>
        </span>
      </a>
    </div>
  );
}
export function Phone({
  screen = "record",
  className = "",
  eager = false,
}: {
  screen?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        <img
          src={`/assets/${screen}.webp`}
          width="590"
          height="1279"
          alt={`Strive 実際の${screen === "analytics" ? "成長分析" : screen === "battle" ? "フレンドランキング" : screen === "home" ? "ホーム" : "トレーニング記録"}画面`}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
        />
      </div>
      <i className="phone-island" aria-hidden="true" />
      <i className="phone-side" aria-hidden="true" />
    </div>
  );
}
export function useInView<T extends HTMLElement>(margin = "0px") {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      rootMargin: margin,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return { ref, visible };
}
export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    scrollToHash(e.currentTarget.hash);
  };
  return (
    <header className="header">
      <a className="brand" href="#top" onClick={go} aria-label="Strive トップ">
        <Brand />
      </a>
      <nav className="desktop-nav" aria-label="メインナビゲーション">
        <a href="#experience" onClick={go}>
          EXPERIENCE
        </a>
        <a href="#growth" onClick={go}>
          PROGRESS
        </a>
        <a href="#battle" onClick={go}>
          COMPETE
        </a>
      </nav>
      <div className="header-actions">
        <a className="download-link" href="#download" onClick={go}>
          GET THE APP<span>無料ではじめる</span>
        </a>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        >
          {open ? "閉じる" : "メニュー"}
        </button>
      </div>
      <nav
        className="mobile-nav"
        id="mobile-nav"
        aria-label="モバイルナビゲーション"
        hidden={!open}
      >
        <a href="#experience" onClick={go}>
          アプリの体験
        </a>
        <a href="#growth" onClick={go}>
          成長の可視化
        </a>
        <a href="#battle" onClick={go}>
          仲間と競う
        </a>
        <a href="#philosophy" onClick={go}>
          開発思想
        </a>
      </nav>
    </header>
  );
}
