"use client";

import { useState } from "react";
import Mandragora from "@/components/Mandragora";
import ThermalFigure from "@/components/ThermalFigure";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/config/site";
import { CONTACT_LIMITS } from "@/lib/contact";
import type { Thermal } from "@/lib/thermal";

const EMPTY = { name: "", email: "", subject: "", message: "" };

const FIELDS = [
  { name: "name", label: "Nombre", type: "text", autoComplete: "name" },
  { name: "email", label: "Correo", type: "email", autoComplete: "email" },
  { name: "subject", label: "Asunto", type: "text", autoComplete: "off" },
] as const;

const CONTROL =
  "mt-2 w-full border-b border-ash/60 bg-transparent py-2 text-lg transition-colors hover:border-paper focus:border-paper focus:outline-none focus:shadow-[0_1px_0_0_var(--color-paper)]";

export default function ContactForm() {
  const [formData, setFormData] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sentCount, setSentCount] = useState(0);
  const [wave, setWave] = useState<Thermal | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = new FormData(e.currentTarget).get("website");
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, website }),
      });
      if (!response.ok) throw new Error(`Error ${response.status}`);
      setStatus("sent");
      setSentCount((count) => count + 1);
      setFormData(EMPTY);
    } catch {
      // Se conserva lo escrito para que la persona pueda reintentar.
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div data-thermal-zone>
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <h2 className="display text-[clamp(2.5rem,8vw,7rem)]">Hablemos</h2>
          <p className="mt-6 max-w-[34ch] text-lg text-ash">
            Estoy disponible para nuevos proyectos. Cuéntame qué necesitas y te respondo por correo.
          </p>
          <a href={`mailto:${site.email}`} className="link mt-6 inline-block text-lg break-all">
            {site.email}
          </a>
          <div>
            <WhatsAppButton />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {FIELDS.map(({ name, label, type, autoComplete }) => (
            <label key={name} className={name === "subject" ? "sm:col-span-2" : ""}>
              {label}
              <input
                type={type}
                name={name}
                autoComplete={autoComplete}
                maxLength={CONTACT_LIMITS[name]}
                value={formData[name]}
                onChange={handleChange}
                required
                className={CONTROL}
              />
            </label>
          ))}
          <label className="sm:col-span-2">
            Mensaje
            <textarea
              name="message"
              rows={4}
              maxLength={CONTACT_LIMITS.message}
              value={formData.message}
              onChange={handleChange}
              required
              className={`${CONTROL} resize-y`}
            />
          </label>

          {/* Campo trampa para bots: oculto a las personas */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className="bg-paper px-7 py-4 font-medium text-ink transition-colors hover:bg-white disabled:opacity-60"
            >
              {status === "sending" ? "Enviando…" : "Enviar mensaje"}
            </button>
            <div aria-live="polite">
              {status === "sent" && <p>Mensaje enviado. Te responderé lo antes posible.</p>}
              {status === "error" && (
                <p className="text-ember">
                  No se pudo enviar. Escríbeme a{" "}
                  <a href={`mailto:${site.email}`} className="underline">
                    {site.email}
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        </form>
      </div>

      <div className="relative mt-24 h-[clamp(14rem,34vw,30rem)]">
        <ThermalFigure shape="wave" pulseKey={sentCount} onReady={setWave} />
        {/* Sorpresa: el pingüino sale a saludar cuando el mensaje se envía. */}
        {sentCount > 0 && (
          <Mandragora key={sentCount} wave={wave} className="absolute top-0 left-[62%] w-30 md:w-40" />
        )}
      </div>
    </div>
  );
}
