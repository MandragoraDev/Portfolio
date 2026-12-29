import type { Metadata, Viewport } from "next";
import { Golos_Text, Unbounded } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const golos = Golos_Text({ subsets: ["latin"], variable: "--font-golos" });
const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-unbounded" });

const title = `${site.name}, desarrollador web`;
const description = `Desarrollador web en ${site.location}. Aplicaciones con React y Next.js, de la interfaz a la base de datos.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: site.brand, locale: "es_BO", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#070707" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${golos.variable} ${unbounded.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans leading-relaxed antialiased">{children}</body>
    </html>
  );
}
