/** SVG ink-on and capsule marker animation adapted from SELENE Trajectory.tsx.
 * The original scroll path is now a real, selectable sample analytics series. */
import { useEffect, useRef, useState } from "react";
import NumberFlow from "@number-flow/react";
import { onFrame } from "../lib/scroll";
import { clamp, easeOutCubic } from "../lib/math";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Label, useInView } from "./Shared";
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
  const [metric, setMetric] = useState(0);
  const [point, setPoint] = useState(11);
  const { ref, visible } = useInView<HTMLElement>();
  const path = useRef<SVGPathElement>(null);
  const marker = useRef<SVGGElement>(null);
  const reduced = useReducedMotion();
  const m = metrics[metric];
  const min = Math.min(...m.values) * 0.88,
    max = Math.max(...m.values) * 1.08;
  const points = m.values.map((v, i) => [
    42 + i * 62,
    220 - ((v - min) / (max - min)) * 170,
  ]);
  const d = points.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
  useEffect(() => {
    if (!visible || !path.current) return;
    const started = performance.now();
    const length = path.current.getTotalLength();
    return onFrame((time) => {
      const k = reduced ? 1 : easeOutCubic(clamp((time - started) / 1300));
      if (path.current) path.current.style.strokeDashoffset = String(1 - k);
      if (marker.current && path.current) {
        const pt = path.current.getPointAtLength(length * k);
        marker.current.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      }
    });
  }, [metric, visible, reduced]);
  const value = m.values[point];
  return (
    <section
      className="growth section wrap"
      id="growth"
      ref={ref}
      aria-labelledby="growth-title"
    >
      <div className="section-intro">
        <div>
          <Label>PROOF OF YOUR EFFORT</Label>
          <h2 id="growth-title">
            成長は、
            <br />
            <em>感覚で終わらせない。</em>
          </h2>
        </div>
        <p>
          見えない日も、ちゃんと進んでいる。
          <br />
          その積み重ねを、Striveが見える形にする。
        </p>
      </div>
      <div className="analytics-panel">
        <div className="metric-tabs" role="group" aria-label="分析する指標">
          {metrics.map((m, i) => (
            <button
              key={m.name}
              onClick={() => {
                setMetric(i);
                setPoint(11);
              }}
              aria-pressed={i === metric}
            >
              {m.name}
            </button>
          ))}
        </div>
        <div className="analytics-body">
          <div className="metric-summary">
            <p className="technical-label">{m.caption}</p>
            <p className="metric-value">
              <NumberFlow
                value={value}
                animated={!reduced}
                format={{
                  maximumFractionDigits: m.precision,
                  minimumFractionDigits: m.precision,
                }}
              />
              <span>{m.unit}</span>
            </p>
            <p className="metric-gain">
              +{(value - m.values[0]).toFixed(m.precision)} {m.unit}
              <span>計測開始時との比較</span>
            </p>
            <p className="metric-description">{m.note}</p>
            <span className="sample-tag">DEMO DATA / サンプルデータ</span>
          </div>
          <div className="chart-area">
            <div className="chart-meta">
              <span>YOUR PROGRESS</span>
              <span>12 WEEKS</span>
            </div>
            <svg
              className="growth-chart"
              viewBox="0 0 760 260"
              role="img"
              aria-label={`${m.name}の12週間のサンプル推移。${m.values.join("、")}${m.unit}`}
            >
              <defs>
                <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#da233d" stopOpacity=".25" />
                  <stop offset="1" stopColor="#da233d" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[50, 100, 150, 200].map((y) => (
                <line
                  key={y}
                  x1="20"
                  x2="748"
                  y1={y}
                  y2={y}
                  stroke="#ffffff13"
                  strokeDasharray="3 7"
                />
              ))}
              <path d={`${d} L724,245 L42,245 Z`} fill="url(#chart-fill)" />
              <path
                ref={path}
                d={d}
                fill="none"
                stroke="#e73950"
                strokeWidth="3"
                strokeLinejoin="round"
                pathLength="1"
                strokeDasharray="1"
              />
              <g ref={marker}>
                <circle r="10" fill="#e7395022" />
                <circle r="4" fill="#ffb6c0" />
              </g>
              <line
                x1={points[point][0]}
                x2={points[point][0]}
                y1="20"
                y2="245"
                stroke="#fff5"
                strokeDasharray="4 5"
              />
              <circle
                cx={points[point][0]}
                cy={points[point][1]}
                r="5"
                fill="#fff"
              />
              {points.map(([x, y], i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="15"
                  fill="transparent"
                  onPointerEnter={() => setPoint(i)}
                />
              ))}
            </svg>
            <div className="chart-weeks">
              {[0, 3, 7, 11].map((i) => (
                <span key={i}>WEEK {String(i + 1).padStart(2, "0")}</span>
              ))}
            </div>
            <label className="chart-slider">
              データをたどる<span>WEEK {point + 1}</span>
              <input
                aria-label="表示する週"
                type="range"
                min="0"
                max="11"
                value={point}
                onChange={(e) => setPoint(Number(e.target.value))}
              />
            </label>
          </div>
        </div>
      </div>
      <p className="data-note">
        表示しているグラフと数値は、機能を説明するためのサンプルです。実際のユーザーの実績ではありません。
      </p>
    </section>
  );
}
