import Mandragora from "@/components/Mandragora";
import { whatsappUrl } from "@/config/site";

/** Botón que se calienta al pasar el cursor, con el pingüino asomándose por detrás. */
export default function WhatsAppButton() {
  if (!whatsappUrl) return null;
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-4 inline-block font-medium text-ink"
    >
      <span aria-hidden="true" className="pointer-events-none block h-14 overflow-hidden pr-5">
        <Mandragora className="ml-auto w-16 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none [@media(hover:none)]:translate-y-0" />
      </span>
      <span className="relative block overflow-hidden bg-paper px-7 py-4">
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-[#eb3321] via-[#f5871f] to-[#fad438] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
        <span className="relative">Escríbeme por WhatsApp</span>
      </span>
    </a>
  );
}
