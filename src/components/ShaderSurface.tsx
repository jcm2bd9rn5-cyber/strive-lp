/** Uniform mapping adapted from the official Paper Shaders SmokeRing component. GLSL is imported unchanged from the npm distribution.
 * Runtime: Paper's renderer with asynchronous program compilation (see vendor). */
import { useEffect, useRef } from "react";
import {
  smokeRingFragmentShader,
  getShaderColorFromString,
  getShaderNoiseTexture,
} from "@paper-design/shaders";
import { ShaderMount } from "../vendor/paper/shader-mount";
const size = {
  u_fit: 1,
  u_scale: 1.15,
  u_rotation: 0,
  u_offsetX: 0.1,
  u_offsetY: 0,
  u_originX: 0.5,
  u_originY: 0.5,
  u_worldWidth: 0,
  u_worldHeight: 0,
};
export function SmokeSurface({ speed }: { speed: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mount = useRef<ShaderMount | null>(null);
  const speedRef = useRef(speed);
  speedRef.current = speed;
  useEffect(() => {
    if (!ref.current) return;
    const colors = ["#7b0920", "#e33140", "#390710"].map(
      getShaderColorFromString,
    );
    const uniforms = {
      ...size,
      u_colorBack: getShaderColorFromString("#08080a"),
      u_colors: colors,
      u_colorsCount: 3,
      u_noiseTexture: getShaderNoiseTexture(),
      u_noiseScale: 2.4,
      u_thickness: 0.45,
      u_radius: 0.38,
      u_innerShape: 0.7,
      u_noiseIterations: 4,
    };
    const renderer = new ShaderMount(
      ref.current,
      smokeRingFragmentShader,
      uniforms,
      {},
      speedRef.current,
      26,
      0.6,
      450000,
    );
    mount.current = renderer;
    return () => {
      renderer.dispose();
      mount.current = null;
    };
  }, []);
  useEffect(() => {
    mount.current?.setSpeed(speed);
  }, [speed]);
  return <div ref={ref} style={{ width: "100%", height: "100%" }} />;
}
