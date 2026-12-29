import Link from "next/link";
import { site, whatsappUrl } from "@/config/site";

const LINKS = [
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#sobre-mi", label: "Sobre mí" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Navbar() {
  return (
    <header className="shell absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-x-4 py-6 text-[13px] font-medium sm:text-base">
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
