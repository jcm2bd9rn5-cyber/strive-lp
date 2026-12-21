import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import {
  ArrowDownToLine,
  Menu,
  X,
  Wifi,
  Signal,
  BatteryFull,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { screenshots, links } from "../content";

export function Brand() {
  return (
    <>
      <svg viewBox="0 0 38 32" aria-hidden="true">
        <path
          d="M0 32 13 0h10L10 32zm15 0L28 0h10L25 32z"
          fill="currentColor"
        />
      </svg>
      <span>STRIVE</span>
    </>
  );
}

export function StoreLinks({ qr = false }: { qr?: boolean }) {
  return (
    <div
      className={"stores" + (qr ? " qr" : "")}
      role="group"
      aria-label="アプリのダウンロード先"
    >
      <a href={links.ios} aria-label="ダウンロード App Store — Strive">
        {qr && (
          <QRCodeSVG
            title="App StoreのQRコード"
            value={links.ios}
            marginSize={4}
            size={148}
          />
        )}
        <span className="badge">
          <svg viewBox="0 0 24 26" aria-hidden="true">
            <path
              fill="currentColor"
              d="M16.1 4.3c.9-1 1.5-2.4 1.3-3.8-1.3.1-2.9.9-3.8 1.9-.8.9-1.6 2.3-1.4 3.6 1.5.1 3-.7 3.9-1.7ZM21 18.6c-.5 1.2-.8 1.8-1.5 2.9-1 1.5-2.4 3.3-4.1 3.3-1.5 0-1.9-1-4-1-2 0-2.5 1-4 1-1.6 0-2.9-1.6-3.9-3.1C.8 17.5.1 12.1 1.9 9.3c1.2-2 3.2-3.2 5.1-3.2 1.7 0 2.8 1 4.2 1 1.4 0 3.3-.9 4.5 2.4-4 2.2-3.3 7.9 1.1 10.1Z"
            />
          </svg>
          <span>
            <small>ダウンロード</small>
            <strong>App Store</strong>
          </span>
        </span>
      </a>
      <a href={links.android} aria-label="手に入れよう Google Play — Strive">
        {qr && (
          <QRCodeSVG
            title="Google PlayのQRコード"
            value={links.android}
            marginSize={4}
            size={148}
          />
        )}
        <span className="badge">
          <svg viewBox="0 0 24 26" aria-hidden="true">
            <path fill="#44bdf7" d="M1 1 13 13 1 25Q0 24 0 23V3Q0 2 1 1" />
            <path fill="#2bd17b" d="M1 1Q2 0 3 1L18 9L13 13Z" />
            <path
              fill="#ffcf4a"
              d="M17 8.5 23 12Q24 13 23 14L17 17.5 12.5 13Z"
            />
            <path fill="#fa4056" d="M1 25Q2 26 3 25L18 17 13 12.5Z" />
          </svg>
          <span>
            <small>手に入れよう</small>
            <strong>Google Play</strong>
          </span>
        </span>
      </a>
    </div>
  );
}

export function InstallDialog({ ref }: { ref: Ref<HTMLDialogElement> }) {
  return (
    <dialog
      ref={ref}
      className="install"
      aria-labelledby="install-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div>
        <form method="dialog">
          <button aria-label="閉じる" className="circle">
            <X />
          </button>
        </form>
        <img width="68" height="68" src="/assets/icon.webp" alt="" />
        <h2 id="install-title">Striveをダウンロード</h2>
        <p>
          スマートフォンのカメラで読み取るか、
          <br />
          ストアを選んでください。
        </p>
        <StoreLinks qr />
      </div>
    </dialog>
  );
}

const screens = {
  home: "ホーム",
  record: "トレーニング記録",
  analytics: "成長分析",
  battle: "フレンドランキング",
};
export function Phone({
  screen,
  eager = false,
}: {
  screen: keyof typeof screens;
  eager?: boolean;
}) {
  return (
    <div className="phone">
      <div className="screen">
        <img
          key={screen}
          src={screenshots[screen]}
          width="1179"
          height="2556"
          alt={"Striveの" + screens[screen] + "画面"}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
        />
        <div aria-hidden="true" className="phone-status">
          <b>9:41</b>
          <i />
          <span>
            <Signal />
            <Wifi />
            <BatteryFull />
          </span>
        </div>
        <div className="glass" />
      </div>
      <i className="rail" />
      <i className="rocker" />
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
  return <p className="eyebrow">{children}</p>;
}
const sections = [
  ["experience", "トレーニング記録"],
  ["growth", "成長分析"],
  ["battle", "ランキング"],
  ["faq", "よくある質問"],
];
export function Header({ install }: { install: () => void }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const scroll = () => setSolid(window.scrollY > 24);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e.target instanceof Element && !e.target.closest("header"))
        setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [open]);
  return (
    <header
      className={solid || open ? "solid" : ""}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="bar wrap">
        <a
          className="brand"
          aria-label="Strive トップ"
          href="#top"
          onClick={() => setOpen(false)}
        >
          <Brand />
        </a>
        <nav aria-label="メイン" className="desktop">
          {sections.map(([id, name]) => (
            <a key={id} href={"#" + id}>
              {name}
            </a>
          ))}
        </nav>
        <a
          className="cta"
          href="#download"
          onClick={(e) => {
            setOpen(false);
            if (window.matchMedia("(min-width: 801px)").matches) {
              e.preventDefault();
              install();
            }
          }}
        >
          <ArrowDownToLine size={18} strokeWidth={2.4} />
          無料ダウンロード
        </a>
        <button
          className="menu"
          ref={trigger}
          aria-expanded={open}
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          aria-controls="mobile"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="mobile" aria-label="モバイル" hidden={!open}>
          {[...sections, ["philosophy", "開発ストーリー"]].map(([id, name]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
