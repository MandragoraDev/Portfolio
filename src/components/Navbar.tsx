"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { site, whatsappUrl } from "@/config/site";

const LINKS = [
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#sobre-mi", label: "Sobre mí" },
  { href: "/#contacto", label: "Contacto" },
];

/** Acompaña al bajar. La línea de calor de abajo muestra cuánto se ha recorrido de la página. */
export default function Navbar() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const update = () => {
      const page = document.documentElement;
      const distance = page.scrollHeight - window.innerHeight;
      header.toggleAttribute("data-scrolled", window.scrollY > 40);
      header.style.setProperty("--progress", String(distance > 0 ? Math.min(1, window.scrollY / distance) : 0));
    };
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="group/header shell fixed inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-x-4 py-6 text-[13px] font-medium transition-[padding,background-color] duration-300 data-scrolled:bg-ink data-scrolled:py-2 motion-reduce:transition-none sm:text-base"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-[#6624e0] via-[#eb3321] to-[#fad438] opacity-0 transition-opacity duration-300 [clip-path:inset(0_calc(100%-var(--progress,0)*100%)_0_0)] group-data-scrolled/header:opacity-100"
      />
      <Link href="/" className="py-2">
        {site.brand}
      </Link>
      <nav aria-label="Principal">
        <ul className="flex gap-4 whitespace-nowrap sm:gap-8">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="py-2 underline-offset-[0.35em] hover:underline">
                {label}
              </Link>
            </li>
          ))}
          {/* En el celular no cabe en el menú; ahí está en «Contacto». */}
          {whatsappUrl && (
            <li className="hidden sm:block">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 underline-offset-[0.35em] hover:underline"
              >
                WhatsApp
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
