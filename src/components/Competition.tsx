import { useState } from "react";
import { Trophy, RotateCcw, ArrowUpRight } from "lucide-react";
import { Label } from "./Shared";

export function Competition() {
  const [pr, set] = useState(false);
  const rankings = pr
    ? [
        ["YOU", 15],
        ["REN", 14],
        ["KAI", 11],
      ]
    : [
        ["REN", 14],
        ["YOU", 13],
        ["KAI", 11],
      ];
  return (
    <section className="wrap split section" id="battle">
      <div>
        <Label>03 / FRIEND RANKING</Label>
        <h2>
          あいつが行った。
          <br />
          だから、俺も。
        </h2>
        <p>
          フレンドと競うのは、ジムに通った回数や自己ベストを更新した数。扱う重量が違っても、今月どれだけ続けたかで競い合えます。
        </p>
      </div>
      <div className="panel ranking">
        <div className="panel-title">
          <Trophy />
          <h3>今月の自己ベスト更新数</h3>
          <small>デモ</small>
        </div>
        <ol className="ranking-list">
          {rankings.map(([name, score], i) => (
            <li key={name} className={name === "YOU" ? "you" : ""}>
              <b className="rank">{i + 1}</b>
              {name}
              <strong>
                {score} <small>回</small>
              </strong>
            </li>
          ))}
        </ol>
        <button className="action pr-button" onClick={() => set(!pr)}>
          {pr ? (
            <>
              <RotateCcw size={18} />
              もう一度試す
            </>
          ) : (
            <>
              自己ベストを2回更新してみる
              <ArrowUpRight size={19} />
            </>
          )}
        </button>
        <p className="footnote" role="status">
          {pr
            ? "15回の更新で、あなたが1位になりました。"
            : "名前・更新回数は体験用のサンプルです。"}
        </p>
      </div>
    </section>
  );
}
