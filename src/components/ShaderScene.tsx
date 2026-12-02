import { lazy, Suspense, useEffect, useState } from "react";
import { useInView } from "./Shared";
import { useReducedMotion } from "../hooks/useReducedMotion";
const Smoke = lazy(() =>
  import("./ShaderSurface").then((m) => ({ default: m.SmokeSurface })),
);
const Border = lazy(() =>
  import("./ShaderSurface").then((m) => ({ default: m.BorderSurface })),
);
/** Licensed Paper Shaders; the fallback is a still image, never a CSS shader imitation. */
export function ShaderScene({
  border = false,
  reactive = false,
}: {
  border?: boolean;
  reactive?: boolean;
}) {
  const { ref, visible } = useInView<HTMLDivElement>("120px");
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [supported, setSupported] = useState(false);
  const [active, setActive] = useState(true);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2");
    setSupported(Boolean(gl));
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    setReady(true);
    const cb = () => setActive(!document.hidden);
    document.addEventListener("visibilitychange", cb);
    return () => document.removeEventListener("visibilitychange", cb);
  }, []);
  return (
    <div
      className={`shader-scene ${border ? "shader-border" : ""}`}
      ref={ref}
      aria-hidden="true"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      {ready && supported && visible && (
        <Suspense fallback={null}>
          {border ? (
            <Border
              speed={reduced || !active ? 0 : hover && reactive ? 0.9 : 0.3}
            />
          ) : (
            <Smoke speed={reduced || !active ? 0 : 0.18} />
          )}
        </Suspense>
      )}
    </div>
  );
}
