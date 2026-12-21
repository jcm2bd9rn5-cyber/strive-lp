import { useState, useEffect } from "react";
import { Check, Dumbbell, RotateCcw, Timer, ArrowRight } from "lucide-react";
import { Label } from "./Shared";

function Rest({ end, skip }: { end: number; skip: () => void }) {
  const [now, tick] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => {
      const time = Date.now();
      if (time >= end) clearInterval(timer);
      tick(time);
    }, 500);
    return () => clearInterval(timer);
  }, [end]);
  const left = Math.max(0, Math.ceil((end - now) / 1000));
  return (
    <div className="rest">
      <Timer size={18} />
      {left ? "休憩中" : "休憩終了"}{" "}
      <strong role="timer">
        0{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
      </strong>
      <button type="button" onClick={skip}>
        {left ? "スキップ" : "次のセットへ"}
        <ArrowRight size={16} />
      </button>
    </div>
  );
}

export function ProductJourney() {
  const [weight, changeWeight] = useState("60");
  const [reps, changeReps] = useState("8");
  const [sets, log] = useState<{ kg: number; count: number }[]>([]);
  const [until, rest] = useState(0);
  const last = sets.at(-1);
  const diff = last ? last.kg * last.count - 480 : 0;
  return (
    <section id="experience" className="wrap section split">
      <div>
        <Label>01 / WORKOUT LOG</Label>
        <h2>
          前回、何キロで
          <br />
          何回できたっけ？
        </h2>
        <p>
          種目を開くと、前回の重量と回数が目の前に。
          <br />
          今日のセットを記録したら、休憩タイマーで次のセットまでの時間を計れます。
        </p>
        <p className="tip">
          「＋1回」を押してから、1セット目を記録してみよう。
        </p>
      </div>
      <form
        className="panel demo"
        onSubmit={(e) => {
          e.preventDefault();
          log([...sets, { kg: Number(weight), count: Number(reps) }]);
          rest(Date.now() + 90000);
        }}
      >
        <div className="panel-title">
          <Dumbbell />
          <h3>ベンチプレス</h3>
          <small>体験デモ</small>
        </div>
        <div className="last">
          <span>前回の記録</span>60 kg × 8 回
        </div>
        <div className="fields">
          <label>
            重量
            <div>
              <input
                aria-label="重量（kg）"
                required
                type="number"
                min="0.5"
                max="500"
                step="0.5"
                inputMode="decimal"
                value={weight}
                onChange={(e) => changeWeight(e.target.value)}
              />
              kg
            </div>
          </label>
          <label>
            回数
            <div>
              <input
                aria-label="回数"
                required
                type="number"
                min="1"
                max="100"
                inputMode="numeric"
                value={reps}
                onChange={(e) => changeReps(e.target.value)}
              />
              回
            </div>
          </label>
          <button
            type="button"
            onClick={() =>
              changeWeight(String(Math.min(500, Number(weight) + 2.5)))
            }
          >
            ＋2.5 kg
          </button>
          <button
            type="button"
            onClick={() => changeReps(String(Math.min(100, Number(reps) + 1)))}
          >
            ＋1回
          </button>
        </div>
        <button className="action">
          <Check size={19} />
          {sets.length + 1}セット目を記録
        </button>
        <div role="status">
          {last && (
            <div className="feedback">
              <strong>
                {last.kg} kg × {last.count} 回
              </strong>{" "}
              前回比 {diff > 0 ? "+" : ""}
              {diff} kg（総重量）
            </div>
          )}
        </div>
        {until > 0 && <Rest key={until} end={until} skip={() => rest(0)} />}
        <div className="footnote">
          体験用の入力はアプリに保存されません。
          <button
            type="button"
            onClick={() => {
              changeWeight("60");
              changeReps("8");
              rest(0);
              log([]);
            }}
          >
            <RotateCcw size={14} />
            リセット
          </button>
        </div>
      </form>
    </section>
  );
}
