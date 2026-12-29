"use client";

import { useEffect, useRef } from "react";
import { CANVAS_HEIGHT, CANVAS_WIDTH, createMandragora } from "@/lib/mandragora";
import { useMotionPaused } from "@/lib/motion";
import type { Thermal } from "@/lib/thermal";

interface MandragoraProps {
  className?: string;
  /** Onda sobre la que aparece y flota. Sin ella, se queda quieto en su sitio. */
  wave?: Thermal | null;
}

/** Distancia máxima, en píxeles, que puede asomar por encima de la figura. */
const MAX_RISE = 88;

export default function Mandragora({ className = "", wave }: MandragoraProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const penguinRef = useRef<ReturnType<typeof createMandragora>>(null);
  const paused = useMotionPaused();
  const rides = wave !== undefined;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ride = (shown: number) => {
      const parent = canvas.offsetParent;
      if (!parent) return;
      const center = (canvas.offsetLeft + canvas.clientWidth / 2) / parent.clientWidth;
      const ground = (wave?.crest(center) ?? 0.4) * parent.clientHeight;
      const top = Math.max(-MAX_RISE, ground - canvas.clientHeight);
      canvas.style.transform = `translateY(${top + (1 - shown) ** 3 * canvas.clientHeight * 0.5}px)`;
    };
    const penguin = createMandragora(canvas, rides ? { enters: true, onFrame: ride } : {});
    if (!penguin) return;
    penguinRef.current = penguin;

    const listeners = new AbortController();
    const { signal } = listeners;
    const place = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      return [(event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height] as const;
    };
    canvas.addEventListener("pointermove", (event) => penguin.point(...place(event)), { signal });
    canvas.addEventListener("pointerleave", () => penguin.release(), { signal });
    canvas.addEventListener("click", (event) => penguin.burst(...place(event as PointerEvent)), { signal });

    const observer = new IntersectionObserver(([entry]) => penguin.setVisible(entry.isIntersecting));
    observer.observe(canvas);

    return () => {
      listeners.abort();
      observer.disconnect();
      penguin.destroy();
      penguinRef.current = null;
    };
  }, [wave, rides]);

  useEffect(() => {
    penguinRef.current?.setPaused(paused);
  }, [paused, wave, rides]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_WIDTH}
      height={CANVAS_HEIGHT}
      role="img"
      aria-label="Mandragora, un pingüino con lentes y bufanda, visto con cámara térmica"
      className={`block [image-rendering:pixelated] ${className}`}
    />
  );
}
