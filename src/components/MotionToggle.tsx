"use client";

import { toggleMotion, useMotionPaused } from "@/lib/motion";

export default function MotionToggle() {
  const paused = useMotionPaused();

  return (
    <button type="button" onClick={toggleMotion} className="link">
      {paused ? "Activar movimiento" : "Pausar movimiento"}
    </button>
  );
}
