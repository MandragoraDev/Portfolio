"use client";

import { useEffect, useRef } from "react";
import { useMotionPaused } from "@/lib/motion";
import { createThermal, type Thermal, type ThermalShape } from "@/lib/thermal";

interface ThermalFigureProps {
  shape: ThermalShape;
  className?: string;
  /** Al pasar el cursor, enfocar o verla en el celular, se abre y muestra lo que tiene detrás. */
  reveals?: boolean;
  /** Se enfría a medida que sale de la pantalla. */
  cools?: boolean;
  /** Cada vez que cambia, una onda recorre la figura. */
  pulseKey?: number;
  /** Entrega la figura ya creada, o `null` cuando se destruye. */
  onReady?: (thermal: Thermal | null) => void;
}

/** Figura decorativa. Reacciona al cursor dentro del ancestro con `data-thermal-zone`. */
export default function ThermalFigure({
  shape,
  className = "",
  reveals = false,
  cools = false,
  pulseKey = 0,
  onReady,
}: ThermalFigureProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const thermalRef = useRef<Thermal | null>(null);
  const paused = useMotionPaused();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const hide = () => {
      canvas.style.visibility = "hidden";
    };
    const thermal = createThermal(canvas, shape, hide);
    if (!thermal) return hide();
    thermalRef.current = thermal;
    onReady?.(thermal);

    const zone = canvas.closest<HTMLElement>("[data-thermal-zone]") ?? canvas;
    const listeners = new AbortController();
    const { signal } = listeners;
    const touch = window.matchMedia("(hover: none)").matches;

    const place = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      return [Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y))] as const;
    };

    zone.addEventListener("pointermove", (event) => thermal.point(...place(event)), { signal });
    zone.addEventListener("pointerleave", () => thermal.release(), { signal });
    zone.addEventListener("pointerdown", (event) => thermal.pulse(place(event)[0]), { signal });

    if (reveals && !touch) {
      zone.addEventListener(
        "pointerenter",
        (event) => {
          thermal.point(...place(event));
          thermal.reveal(true);
        },
        { signal },
      );
      zone.addEventListener("pointerleave", () => thermal.reveal(false), { signal });
      zone.addEventListener("focusin", () => thermal.reveal(true), { signal });
      zone.addEventListener("focusout", () => thermal.reveal(false), { signal });
    }

    if (cools) {
      const onScroll = () => {
        const box = canvas.getBoundingClientRect();
        thermal.cool((-box.top / box.height - 0.1) / 0.7);
      };
      window.addEventListener("scroll", onScroll, { signal, passive: true });
      onScroll();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        thermal.setVisible(entry.isIntersecting);
        if (reveals && touch) thermal.reveal(entry.intersectionRatio > 0.75);
      },
      { threshold: [0, 0.76] },
    );
    observer.observe(canvas);

    return () => {
      listeners.abort();
      observer.disconnect();
      thermal.destroy();
      thermalRef.current = null;
      onReady?.(null);
    };
  }, [shape, reveals, cools, onReady]);

  useEffect(() => {
    thermalRef.current?.setPaused(paused);
  }, [paused, shape, reveals, cools, onReady]);

  useEffect(() => {
    if (pulseKey > 0) thermalRef.current?.pulse();
  }, [pulseKey]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block size-full ${className}`} />;
}
