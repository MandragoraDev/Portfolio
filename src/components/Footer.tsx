import Link from "next/link";
import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { site } from "@/config/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-terminal-border bg-terminal-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-terminal-muted">
            <span className="text-terminal-green">©</span> {currentYear} {site.name}. Todos los derechos reservados.
          </p>
          
          <div className="flex gap-4">
            <Link
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-terminal-muted hover:text-terminal-green transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </Link>
            <Link
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-terminal-muted hover:text-terminal-green transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </Link>
            <Link
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-terminal-muted hover:text-terminal-green transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </Link>
            <Link
              href={`mailto:${site.email}`}
              className="text-terminal-muted hover:text-terminal-green transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
