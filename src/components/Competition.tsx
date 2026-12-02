import { useRef, useState, useEffect } from "react";
import NumberFlow from "@number-flow/react";
import { Label, Phone, useInView } from "./Shared";
import { useReducedMotion } from "../hooks/useReducedMotion";
const names = ["REN", "YOU", "KAI"];
export function Competition() {
  const [pr, setPr] = useState(false);
  const [pending, setPending] = useState(false);
  const reduced = useReducedMotion();
  const { ref, visible } = useInView<HTMLElement>();
  const rows = useRef<Array<HTMLLIElement | null>>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const order = pr ? [1, 0, 2] : [0, 1, 2];
  const values = pr ? [105, 107.5, 100] : [105, 102.5, 100];
  useEffect(() => {
    rows.current.forEach((el, i) => {
      if (!el) return;
      const top = order.indexOf(i) * 86;
      el.animate(
        [
          { transform: el.style.transform || `translateY(${i * 86}px)` },
          { transform: `translateY(${top}px)` },
        ],
        {
          duration: reduced ? 0 : 800,
          easing: "cubic-bezier(.16,1,.3,1)",
          fill: "forwards",
        },
      );
      el.style.transform = `translateY(${top}px)`;
    });
  }, [pr, reduced]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const update = () => {
    clearTimeout(timer.current);
    setPending(true);
    timer.current = setTimeout(
      () => {
        setPr(!pr);
        setPending(false);
      },
      reduced ? 0 : 250,
    );
  };
  return (
    <section
      className="competition section"
      id="battle"
      ref={ref}
      aria-labelledby="battle-title"
    >
      <div className="competition-grid wrap">
        <div className="competition-copy">
          <Label>YOUR RIVAL. YOUR REASON.</Label>
          <h2 id="battle-title">
            一人じゃ、
            <br />
            ここまで
            <br />
            <em>来なかった。</em>
          </h2>
          <p>
            友達の記録を見て、少し悔しくなる。
            <br />
            その気持ちが、ジムに向かう理由になる。
            <br />
            競争は、続けるためのエネルギーだ。
          </p>
          <div className="competition-note">
            <span>COMPETE TO KEEP GOING.</span>
            <strong>
              強さだけじゃない。
              <br />
              継続も、成長も、競い合える。
            </strong>
          </div>
        </div>
        <div className="ranking-stage">
          <div className="ranking-real">
            <Phone screen="battle" />
          </div>
          <div className="ranking-panel">
            <div className="ranking-head">
              <span>FRIEND RANKING</span>
              <span>BENCH PRESS</span>
            </div>
            <div className="ranking-title">
              <h3>次は、君の番。</h3>
              <span className="sample-tag">SAMPLE</span>
            </div>
            <ol className="ranking-list" aria-label="サンプルランキング">
              {names.map((name, i) => (
                <li
                  key={name}
                  ref={(el) => {
                    rows.current[i] = el;
                  }}
                  className={i === 1 ? "you" : ""}
                  style={{ transform: `translateY(${i * 86}px)` }}
                >
                  <span className="rank">{order.indexOf(i) + 1}</span>
                  <span className="avatar">{name.slice(0, 1)}</span>
                  <span className="rival-name">
                    {name}
                    {i === 1 && <small>YOUR RECORD</small>}
                  </span>
                  <strong>
                    <NumberFlow
                      value={values[i]}
                      animated={visible && !reduced}
                    />
                    <small>kg</small>
                  </strong>
                </li>
              ))}
            </ol>
            <button className="pr-button" onClick={update} disabled={pending}>
              {pending
                ? "記録を更新中…"
                : pr
                  ? "もう一度、体験する"
                  : "自己ベストを更新してみる"}
              <span aria-hidden="true">＋</span>
            </button>
            <div className={`pr-status ${pr ? "is-pr" : ""}`} role="status">
              {pr ? (
                <>
                  <span>NEW PERSONAL BEST</span>
                  <strong>
                    107.5 kg <span>RANK #1</span>
                  </strong>
                </>
              ) : (
                <>
                  <span>YOUR NEXT PERSONAL BEST</span>
                  <strong>昨日の自分を、超えろ。</strong>
                </>
              )}
            </div>
            <p className="ranking-disclaimer">
              ランキング・名前・重量は体験用のサンプルです。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
