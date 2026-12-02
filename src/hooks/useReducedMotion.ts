// Adapted from SELENE useReducedMotion.ts. Added hydration-safe initialization
// and the persistent-in-page animation pause control.
import { useEffect, useState } from "react";
const QUERY = "(prefers-reduced-motion: reduce)";
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = matchMedia(QUERY);
    const update = () =>
      setReduced(
        mq.matches ||
          document.documentElement.classList.contains("motion-paused"),
      );
    update();
    mq.addEventListener("change", update);
    document.addEventListener("strive-motionchange", update);
    return () => {
      mq.removeEventListener("change", update);
      document.removeEventListener("strive-motionchange", update);
    };
  }, []);
  return reduced;
}
