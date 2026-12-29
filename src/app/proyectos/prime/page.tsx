import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import MotionToggle from "@/components/MotionToggle";
import Navbar from "@/components/Navbar";
import ThermalFigure from "@/components/ThermalFigure";
import { site } from "@/config/site";
import { projects } from "@/data/projects";

const prime = projects.find((project) => project.id === "prime")!;

const title = `Prime, un proyecto de ${site.name}`;
const description =
  "Convertí mi vida en un RPG: cómo hice una app de gimnasio y hábitos que funciona sin internet.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: site.brand, locale: "es_BO", type: "article" },
};

const SCREENS = [
  { file: "hoy", alt: "Pantalla de hoy: nivel del personaje, entreno del día y misiones" },
  { file: "personaje", alt: "Hoja de personaje en pixel art con sus cinco atributos" },
  { file: "gym", alt: "Rutinas de gimnasio que rotan: empuje, tirón y pierna" },
  { file: "progreso", alt: "Gráfica de fuerza estimada y peso máximo por fecha" },
];

const SECTIONS = [
  {
    title: "Cómo funciona",
    items: [
      {
        term: "Los hábitos son misiones",
        text: "Leer, tomar agua y estudiar dan experiencia, igual que entrenar. Todo alimenta cinco atributos: fuerza, agilidad, intelecto, aguante y disciplina. Si paso cuatro días sin sumar intelecto, a mi personaje se le oxida la mente.",
      },
      {
        term: "La app propone el peso",
        text: "Si en el último entreno llegué al máximo de repeticiones en todas las series, Prime sugiere subir el peso. Si no, me pide mantenerlo y mejorar las repeticiones. Tras tres sesiones sin superar mi mejor marca, me avisa.",
      },
    ],
  },
  {
    title: "Lo que decidí",
    items: [
      {
        term: "Primero el celular, después la nube",
        text: "Registrar una serie no puede depender de la señal del gimnasio. Prime lee y guarda todo en el dispositivo, y cada cambio queda en una cola para subirlo cuando haya conexión.",
      },
      {
        term: "Ante la duda, pregunta",
        text: "Si el celular y la cuenta ya tienen datos, la sincronización se detiene y me deja elegir entre combinarlos o usar los de la cuenta. No borra nada sin avisar.",
      },
      {
        term: "Los niveles se calculan",
        text: "Cada punto de experiencia queda anotado en un historial, y el nivel sale de sumarlo. Si corrijo un entreno viejo, la experiencia se corrige con él.",
      },
    ],
  },
  {
    title: "Lo que falta",
    items: [
      {
        term: "Abrirlo a más gente",
        text: "Hice Prime para mí, así que los datos viven en el dispositivo. La copia en Supabase está programada, pero todavía no la probé con una base de datos real. Ese es el paso que falta para que otras personas puedan usarlo con su cuenta.",
      },
    ],
  },
];

export default function PrimePage() {
  return (
    <>
      <Navbar />
      <main>
        <div data-thermal-zone className="overflow-hidden">
          <header className="shell grid gap-8 pt-36 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-14 md:pt-48">
            <div>
              <h1 className="display text-[clamp(3.5rem,13vw,13rem)]">{prime.title}</h1>
              <p className="mt-8 max-w-[26ch] text-[clamp(1.5rem,2.8vw,2.5rem)] leading-tight font-medium">
                Convertí mi vida en un RPG: entreno, cumplo hábitos y mi personaje sube de nivel.
              </p>
            </div>
            <div>
              <p className="max-w-[46ch] text-ash">{prime.tags.join(", ")}</p>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-medium">
                <a href={prime.liveUrl} target="_blank" rel="noopener noreferrer" className="link">
                  Abrir demo →
                </a>
                <a href={prime.githubUrl} target="_blank" rel="noopener noreferrer" className="link">
                  Ver código →
                </a>
                <MotionToggle />
              </div>
            </div>
          </header>

          <div className="relative mt-16 md:mt-24">
            <div className="absolute inset-x-0 top-0 h-[70%]">
              <ThermalFigure
                shape={prime.figure}
                className="[mask-image:linear-gradient(#000_65%,transparent)]"
              />
            </div>
            <ul className="shell pointer-events-none relative grid grid-cols-2 gap-4 pt-16 md:grid-cols-4 md:gap-8 md:pt-28">
              {SCREENS.map(({ file, alt }) => (
                <li key={file}>
                  <Image
                    src={`/projects/prime/${file}.webp`}
                    alt={alt}
                    width={585}
                    height={1266}
                    sizes="(min-width: 768px) 23vw, 45vw"
                    className="h-auto w-full"
                  />
                </li>
              ))}
            </ul>
          </div>
          <p className="shell mt-4 text-ash">Las capturas usan datos de ejemplo.</p>
        </div>

        <section className="shell pt-24 md:pt-36">
          <h2 className="sr-only">Por qué lo hice</h2>
          <p className="max-w-[30ch] text-[clamp(1.75rem,3.6vw,3.25rem)] leading-tight font-medium">
            Siempre quise una app de tareas a mi estilo. Me gustan mucho los RPG, y siento que la
            vida se parece a uno.
          </p>
          <p className="mt-8 max-w-[52ch] text-lg text-ash">
            Además, estoy intentando ser constante en el gimnasio y mejorar. Prime también me ayuda
            con eso.
          </p>
        </section>

        {SECTIONS.map((section) => (
          <section key={section.title} className="shell pt-24 md:pt-36">
            <h2 className="display text-[clamp(1.75rem,3.6vw,3.25rem)]">{section.title}</h2>
            <dl className="mt-10 md:mt-14">
              {section.items.map(({ term, text }) => (
                <div
                  key={term}
                  className="grid gap-3 border-t border-line py-7 md:grid-cols-[1fr_1.35fr] md:gap-14 md:py-9"
                >
                  <dt className="text-xl font-medium">{term}</dt>
                  <dd className="max-w-[60ch] text-lg text-ash">{text}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}

        <p className="shell pt-20 pb-16 text-lg font-medium md:pt-28">
          <Link href="/#proyectos" className="link">
            ← Volver a los proyectos
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
