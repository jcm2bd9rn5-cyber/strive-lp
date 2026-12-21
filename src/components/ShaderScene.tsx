import { lazy, Suspense, useEffect, useState } from "react";
import { useInView } from "./Shared";
import { useReducedMotion } from "../hooks/useReducedMotion";
const Smoke = lazy(() =>
  import("./ShaderSurface").then((m) => ({ default: m.SmokeSurface })),
);

export function ShaderScene() {
  const { ref, visible } = useInView<HTMLDivElement>("120px");
  const reduced = useReducedMotion();
  const [supported, setSupported] = useState<boolean>();
  const [active, setActive] = useState(true);
  useEffect(() => {
    if (!visible || reduced || supported !== undefined) return;
    const gl = document.createElement("canvas").getContext("webgl2");
    setSupported(!!gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }, [visible, reduced, supported]);
  useEffect(() => {
    const sync = () => setActive(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  return (
    <div aria-hidden="true" className="shader-scene" ref={ref}>
      {supported && visible && !reduced && (
        <Suspense fallback={null}>
          <Smoke speed={active ? 0.18 : 0} />
        </Suspense>
      )}
    </div>
  );
}
