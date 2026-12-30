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

/** Intentos de volver a dibujar la figura si el navegador apaga su lienzo. */
const MAX_RETRIES = 3;

/**
 * Figura decorativa. Reacciona al cursor dentro del ancestro con `data-thermal-zone`.
 * El lienzo solo existe cerca de la pantalla: en el celular el navegador permite unos 8 a la vez y apaga el más antiguo.
 */
export default function ThermalFigure({
  shape,
  className = "",
  reveals = false,
  cools = false,
  pulseKey = 0,
  onReady,
}: ThermalFigureProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const thermalRef = useRef<Thermal | null>(null);
  const paused = useMotionPaused();
  const pausedRef = useRef(paused);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    let canvas: HTMLCanvasElement | null = null;
    let near = false;
    let visible = false;
    let open = false;
    let retries = 0;
    let timer = 0;

    const cool = () => {
      if (!cools) return;
      const { top, height } = box.getBoundingClientRect();
      thermalRef.current?.cool((-top / height - 0.1) / 0.7);
    };

    const stop = () => {
      if (!canvas) return;
      thermalRef.current?.destroy();
      thermalRef.current = null;
      canvas.remove();
      canvas = null;
      onReady?.(null);
    };

    const start = () => {
      canvas = document.createElement("canvas");
      canvas.className = "block size-full";
      box.append(canvas);
      const thermal = createThermal(canvas, shape, () => {
        stop();
        retries++;
        timer = window.setTimeout(sync, 500);
      });
      if (!thermal) {
        canvas.remove();
        canvas = null;
        retries = MAX_RETRIES + 1;
        return;
      }
      thermalRef.current = thermal;
      cool();
      thermal.setPaused(pausedRef.current);
      thermal.reveal(open);
      thermal.setVisible(visible);
      onReady?.(thermal);
    };

    const sync = () => {
      if (!near) stop();
      else if (!canvas && !document.hidden && retries <= MAX_RETRIES) start();
    };

    const zone = box.closest<HTMLElement>("[data-thermal-zone]") ?? box;
    const listeners = new AbortController();
    const { signal } = listeners;
    const touch = window.matchMedia("(hover: none)").matches;

    const place = (event: PointerEvent) => {
      const { left, top, width, height } = box.getBoundingClientRect();
      const x = (event.clientX - left) / width;
      const y = (event.clientY - top) / height;
      return [Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y))] as const;
    };
    const reveal = (value: boolean) => {
      open = value;
      thermalRef.current?.reveal(value);
    };

    zone.addEventListener("pointermove", (event) => thermalRef.current?.point(...place(event)), { signal });
    zone.addEventListener("pointerleave", () => thermalRef.current?.release(), { signal });
    zone.addEventListener("pointerdown", (event) => thermalRef.current?.pulse(place(event)[0]), { signal });

    if (reveals && !touch) {
      zone.addEventListener(
        "pointerenter",
        (event) => {
          thermalRef.current?.point(...place(event));
          reveal(true);
        },
        { signal },
      );
      zone.addEventListener("pointerleave", () => reveal(false), { signal });
      zone.addEventListener("focusin", () => reveal(true), { signal });
      zone.addEventListener("focusout", () => reveal(false), { signal });
    }

    if (cools) window.addEventListener("scroll", cool, { signal, passive: true });
    // Al volver a la pestaña se intenta de nuevo: el celular suele apagar los lienzos en segundo plano.
    const wake = () => {
      retries = 0;
      sync();
    };
    document.addEventListener("visibilitychange", wake, { signal });

    const nearby = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        sync();
      },
      { rootMargin: "50% 0px" },
    );
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        thermalRef.current?.setVisible(visible);
        if (reveals && touch) reveal(entry.intersectionRatio > 0.75);
      },
      { threshold: [0, 0.76] },
    );
    nearby.observe(box);
    observer.observe(box);

    return () => {
      clearTimeout(timer);
      listeners.abort();
      nearby.disconnect();
      observer.disconnect();
      stop();
    };
  }, [shape, reveals, cools, onReady]);

  useEffect(() => {
    pausedRef.current = paused;
    thermalRef.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    if (pulseKey > 0) thermalRef.current?.pulse();
  }, [pulseKey]);

  return <div ref={boxRef} aria-hidden="true" className={`size-full ${className}`} />;
}
