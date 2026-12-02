import { useEffect, useState } from "react";
import { Header } from "./components/Shared";
import { Hero, Proof } from "./components/Hero";
import { ProductJourney } from "./components/ProductJourney";
import { Growth } from "./components/Growth";
import { Competition } from "./components/Competition";
import { Download, Footer, Philosophy } from "./components/Closing";
import { startScroll, onFrame } from "./lib/scroll";
import { useReducedMotion } from "./hooks/useReducedMotion";
export function App() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  useEffect(() => startScroll(reduced || paused), [reduced, paused]);
  useEffect(() => {
    const el = document.getElementById("page-progress");
    return onFrame(() => {
      if (el)
        el.style.transform = `scaleX(${window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
    });
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        本文へ移動
      </a>
      <div className="page-progress" id="page-progress" aria-hidden="true" />
      <Header />
      <main id="main">
        <Hero />
        <Proof />
        <ProductJourney />
        <Growth />
        <Competition />
        <Philosophy />
        <Download />
      </main>
      <Footer />
      <button
        className="motion-toggle"
        aria-pressed={paused}
        onClick={() => {
          setPaused(!paused);
          document.documentElement.classList.toggle("motion-paused", !paused);
          document.dispatchEvent(new Event("strive-motionchange"));
        }}
      >
        {paused ? "モーション再開" : "モーション停止"}
      </button>
    </>
  );
}
