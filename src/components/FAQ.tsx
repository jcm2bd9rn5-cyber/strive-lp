/* Lucian UX/UI Prompt #424 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#424 */
import { useId, useState, useRef, useEffect } from "react";
import { Label } from "./Shared";
import "../faq.css";

const questions = [
  [
    "無料で使えますか？",
    "無料でダウンロードして記録を始められます。一部の分析機能などは有料プランで利用できます。",
  ],
  [
    "アカウントは必要ですか？",
    "ゲストでも記録できます。ゲストの記録は端末内に保存されるため、機種変更の前にアプリでログインと同期の状態をご確認ください。",
  ],
  [
    "ひとりでも使えますか？",
    "はい。フレンドを追加しなくても、前回の重量や回数を確認し、トレーニングを記録できます。",
  ],
  [
    "どの端末で使えますか？",
    "iPhoneとAndroidに対応しています。必要なOSのバージョンは、各ストアのアプリページでご確認ください。",
  ],
];
export function FAQ() {
  const [active, setActive] = useState(-1);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const uid = useId();
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <section className="wrap split section faq" id="faq">
      <div>
        <Label>FAQ</Label>
        <h2>よくある質問</h2>
      </div>
      <div className="ux u424">
        <ul className="u424-ls">
          {questions.map(([title, body], i) => {
            const open = active === i;
            return (
              <li key={title} className={"u424-it" + (open ? " open" : "")}>
                <button
                  type="button"
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  className="u424-q"
                  id={uid + "q" + i}
                  aria-expanded={!ready || open}
                  aria-controls={uid + "a" + i}
                  onClick={() => setActive(open ? -1 : i)}
                  onKeyDown={(e) => {
                    const n = questions.length;
                    const to = (
                      {
                        ArrowDown: i + 1,
                        ArrowUp: i - 1,
                        Home: 0,
                        End: n - 1,
                      } as Record<string, number>
                    )[e.key];
                    if (typeof to === "number") {
                      e.preventDefault();
                      items.current[(to + n) % n]?.focus();
                    }
                  }}
                >
                  <span>{title}</span>
                  <i className="u424-pm" aria-hidden="true" />
                </button>
                <div
                  className="u424-a"
                  role="region"
                  id={uid + "a" + i}
                  aria-labelledby={uid + "q" + i}
                  inert={ready && !open}
                >
                  <div>
                    <p>{body}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
