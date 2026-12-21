import { useSyncExternalStore } from "react";
const query = "(prefers-reduced-motion: reduce)";
function subscribe(update: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", update);
  document.addEventListener("strive-motionchange", update);
  return () => {
    media.removeEventListener("change", update);
    document.removeEventListener("strive-motionchange", update);
  };
}
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () =>
      matchMedia(query).matches ||
      document.documentElement.classList.contains("motion-paused"),
    () => true,
  );
}
