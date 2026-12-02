/** Uniform mapping adapted from the official Paper Shaders SmokeRing and
 * PulsingBorder components. GLSL is imported unchanged from the npm distribution.
 * Runtime: Paper's renderer with asynchronous program compilation (see vendor). */
import { useEffect, useRef } from "react";
import {
  smokeRingFragmentShader,
  pulsingBorderFragmentShader,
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
function Surface({
  speed,
  border = false,
}: {
  speed: number;
  border?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mount = useRef<ShaderMount | null>(null);
  const speedRef = useRef(speed);
  speedRef.current = speed;
  useEffect(() => {
    if (!ref.current) return;
    const colors = (
      border
        ? ["#f1b4b9", "#ce233c", "#790b1c"]
        : ["#7b0920", "#e33140", "#390710"]
    ).map(getShaderColorFromString);
    const uniforms = border
      ? {
          ...size,
          u_scale: 0.98,
          u_offsetX: 0,
          u_colorBack: [0, 0, 0, 0],
          u_colors: colors,
          u_colorsCount: 3,
          u_noiseTexture: getShaderNoiseTexture(),
          u_roundness: 0.45,
          u_thickness: 0.025,
          u_marginLeft: 0,
          u_marginRight: 0,
          u_marginTop: 0,
          u_marginBottom: 0,
          u_aspectRatio: 0,
          u_softness: 0.45,
          u_intensity: 0.35,
          u_bloom: 0.22,
          u_spots: 2,
          u_spotSize: 0.25,
          u_pulse: 0.15,
          u_smoke: 0.12,
          u_smokeSize: 0.6,
        }
      : {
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
      border ? pulsingBorderFragmentShader : smokeRingFragmentShader,
      uniforms,
      {},
      speedRef.current,
      26,
      border ? 0.8 : 0.6,
      border ? 90000 : 450000,
    );
    mount.current = renderer;
    return () => {
      renderer.dispose();
      mount.current = null;
    };
  }, [border]);
  useEffect(() => {
    mount.current?.setSpeed(speed);
  }, [speed]);
  return <div ref={ref} style={{ width: "100%", height: "100%" }} />;
}
export function SmokeSurface({ speed }: { speed: number }) {
  return <Surface speed={speed} />;
}
export function BorderSurface({ speed }: { speed: number }) {
  return <Surface speed={speed} border />;
}
