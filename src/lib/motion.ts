import { useSyncExternalStore } from "react";

/** Elección de la persona; mientras no elija, manda la preferencia del sistema. */
let choice: boolean | null = null;
const listeners = new Set<() => void>();
const query = () => window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribe(listener: () => void) {
  const media = query();
  listeners.add(listener);
  media.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", listener);
  };
}

const isPaused = () => choice ?? query().matches;

export function useMotionPaused() {
  return useSyncExternalStore(subscribe, isPaused, () => false);
}

export function toggleMotion() {
  choice = !isPaused();
  listeners.forEach((listener) => listener());
}
