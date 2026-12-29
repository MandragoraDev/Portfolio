import { site } from "@/config/site";

const NETWORKS = [
  { href: site.github, label: "GitHub" },
  { href: site.linkedin, label: "LinkedIn" },
  { href: site.instagram, label: "Instagram" },
  { href: site.tiktok, label: "TikTok" },
];

export default function Footer() {
  return (
    <footer className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-8">
      <p className="text-ash">
        © {new Date().getFullYear()} {site.name}
      </p>
      <ul className="flex flex-wrap gap-x-8 gap-y-3">
        {NETWORKS.map(({ href, label }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="link">
              {label}
            </a>
          </li>
        ))}
        <li>
          <a href="#inicio" className="link">
            Volver arriba
          </a>
        </li>
      </ul>
    </footer>
  );
}
