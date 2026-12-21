import { useState } from "react";
import NumberFlow from "@number-flow/react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Label } from "./Shared";
const metrics = [
  {
    name: "推定1RM",
    unit: "kg",
    caption: "BENCH PRESS / ESTIMATED 1RM",
    values: [72, 76, 75, 81, 80, 86, 89, 88, 93, 97, 96, 102],
    precision: 1,
    note: "挙上重量と回数から算出した、最大挙上重量の目安。",
  },
  {
    name: "ボリューム",
    unit: "t",
    caption: "TOTAL TRAINING VOLUME",
    values: [8, 9, 8.5, 11, 10, 12, 13, 12, 14, 15, 14.5, 16.5],
    precision: 1,
    note: "重量 × 回数 × セット。積み重ねたトレーニングを可視化。",
  },
  {
    name: "成長スコア",
    unit: "pt",
    caption: "YOUR GROWTH SCORE",
    values: [35, 38, 40, 39, 44, 43, 49, 52, 50, 55, 58, 62],
    precision: 0,
    note: "自分の成長の変化を、ひとつの指標で振り返る。",
  },
  {
    name: "頻度",
    unit: "回 / 月",
    caption: "MONTHLY TRAINING FREQUENCY",
    values: [4, 5, 4, 6, 6, 5, 7, 6, 8, 7, 9, 10],
    precision: 0,
    note: "強くなるために重ねてきた、ジムへ向かった回数。",
  },
  {
    name: "自己ベスト",
    unit: "kg",
    caption: "BENCH PRESS / PERSONAL BEST",
    values: [60, 60, 65, 65, 65, 70, 70, 75, 75, 80, 80, 85],
    precision: 1,
    note: "あの日できなかった重量が、今日の記録になる。",
  },
  {
    name: "BIG3",
    unit: "kg",
    caption: "SQUAT + BENCH PRESS + DEADLIFT",
    values: [240, 250, 250, 265, 270, 285, 280, 295, 310, 320, 330, 350],
    precision: 0,
    note: "スクワット・ベンチプレス・デッドリフトの合計を追う。",
  },
];

export function Growth() {
  const [active, choose] = useState(0);
  const [point, select] = useState(11);
  const reduced = useReducedMotion();
  const m = metrics[active];
  const low = Math.min(...m.values);
  const span = Math.max(...m.values) - low;
  const coords = m.values.map((v, i) => [
    i * 60 + 20,
    215 - ((v - low) / span) * 185,
  ]);
  const line = "M" + coords.join(" L");
  const value = m.values[point];
  const unit = active === 3 ? "月" : "週";
  return (
    <section id="growth" className="growth section">
      <div className="wrap">
        <Label>02 / ANALYTICS</Label>
        <h2>伸びたのは、重量だけ？</h2>
        <p>
          自己ベストが動かない週も、回数や総重量は伸びているかもしれません。
          <br />
          6つの指標を切り替えて、積み重ねを振り返れます。
        </p>
        <div className="analytics panel">
          <div className="metric-tabs" role="group" aria-label="分析する指標">
            {metrics.map((it, i) => (
              <button
                key={it.name}
                aria-pressed={active === i}
                onClick={() => {
                  choose(i);
                  select(11);
                }}
              >
                {it.name}
              </button>
            ))}
          </div>
          <div className="analytics-body">
            <div className="summary">
              <b>{m.caption}</b>
              <div className="metric-value">
                <NumberFlow
                  value={value}
                  animated={!reduced}
                  format={{ minimumFractionDigits: m.precision }}
                />
                <span>{m.unit}</span>
              </div>
              <p>
                開始時から{" "}
                <strong>
                  +{+(value - m.values[0]).toFixed(1)} {m.unit}
                </strong>
              </p>
              <p>{m.note}</p>
            </div>
            <div className="chart">
              <div className="chart-meta">
                <b>
                  {point + 1}
                  {unit}目
                </b>
                <span>サンプルデータ</span>
              </div>
              <svg
                viewBox="0 0 700 245"
                role="img"
                aria-label={m.name + "の推移 " + m.values.join("、") + m.unit}
                onPointerMove={(e) => {
                  if (e.pointerType !== "mouse") return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  select(
                    Math.round(
                      (((e.clientX - rect.left) * 700) / rect.width - 20) / 60,
                    ),
                  );
                }}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  select(
                    Math.round(
                      (((e.clientX - rect.left) * 700) / rect.width - 20) / 60,
                    ),
                  );
                }}
              >
                <defs>
                  <linearGradient id="red" x2="0" y2="1">
                    <stop stopColor="#ff382a" stopOpacity=".4" />
                    <stop offset="1" stopColor="#ff382a" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[30, 90, 150, 215].map((y) => (
                  <path
                    d={"M20 " + y + "h660"}
                    key={y}
                    stroke="#ffffff24"
                    strokeDasharray="4 6"
                  />
                ))}
                <path d={line + " L680 245 H20Z"} fill="url(#red)" />
                <path
                  key={active}
                  className="series"
                  d={line}
                  pathLength="1"
                  stroke="var(--red)"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  d={"M" + coords[point][0] + " 12v228"}
                  stroke="#fffa"
                  strokeDasharray="6 8"
                />
                {coords.map(([x, y], i) => (
                  <circle
                    cx={x}
                    cy={y}
                    r={i === point ? 9 : 5}
                    fill={i === point ? "white" : "var(--red)"}
                    key={i}
                  />
                ))}
              </svg>
              <input
                type="range"
                aria-label={"表示する" + unit}
                aria-valuetext={point + 1 + unit + "目 " + value + m.unit}
                min="0"
                max="11"
                value={point}
                onChange={(e) => select(+e.target.value)}
              />
              <div className="chart-meta">
                {[1, 4, 8, 12].map((i) => (
                  <span key={i}>
                    {i}
                    {unit}目
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
