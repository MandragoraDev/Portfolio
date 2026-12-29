import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Mandragora from "@/components/Mandragora";
import MotionToggle from "@/components/MotionToggle";
import Navbar from "@/components/Navbar";
import ProjectRow from "@/components/ProjectRow";
import ThermalFigure from "@/components/ThermalFigure";
import { site } from "@/config/site";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

const SKILL_GROUPS = [
  { category: "frontend", label: "Interfaz" },
  { category: "backend", label: "Servidor y datos" },
  { category: "tools", label: "Herramientas" },
] as const;

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section id="inicio" data-thermal-zone className="relative flex h-svh min-h-[34rem] flex-col justify-end overflow-hidden">
          <div className="absolute inset-0">
            <ThermalFigure shape="band" cools />
          </div>
          <div className="shell pointer-events-none relative pb-8">
            <h1 className="display text-[clamp(2.6rem,8.6vw,10rem)]">
              Gustavo
              <br />
              Villarroel
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-3 sm:mt-10">
              <p>Desarrollador web. {site.location}</p>
              <div className="pointer-events-auto">
                <MotionToggle />
              </div>
            </div>
          </div>
        </section>

        <section id="proyectos" className="shell pt-28 md:pt-40">
          <h2 className="display mb-12 text-[clamp(2.2rem,5.5vw,5rem)] md:mb-16">Proyectos</h2>
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </section>

        <section id="sobre-mi" className="shell grid gap-12 pt-28 md:grid-cols-[1.7fr_1fr] md:gap-20 md:pt-40">
          <div>
            <h2 className="sr-only">Sobre mí</h2>
            <p className="max-w-[24ch] text-[clamp(1.75rem,3.6vw,3.25rem)] leading-tight font-medium">
              Estudio Ingeniería de Sistemas y construyo aplicaciones web con React y Next.js.
            </p>
            <p className="mt-8 max-w-[52ch] text-lg text-ash">
              Trabajo de punta a punta: la interfaz, la API y la base de datos. Me gusta aprender
              tecnologías nuevas y usarlas para resolver problemas reales.
            </p>
            <dl className="mt-14 max-w-3xl">
              {SKILL_GROUPS.map(({ category, label }) => (
                <div key={category} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[12rem_1fr]">
                  <dt className="text-ash">{label}</dt>
                  <dd>
                    {skills
                      .filter((skill) => skill.category === category)
                      .map((skill) => skill.name)
                      .join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[4/5] self-start overflow-hidden">
            <Image
              src="/gusblackwhite.png"
              alt={`Retrato de ${site.name}`}
              fill
              sizes="(min-width: 768px) 34vw, 100vw"
              className="object-cover object-[50%_60%]"
            />
          </div>
        </section>

        <section
          aria-labelledby="mandragora"
          className="shell grid items-center gap-10 pt-28 sm:grid-cols-[1.4fr_1fr] md:gap-20 md:pt-40"
        >
          <div>
            <h2 id="mandragora" className="display max-w-[14ch] text-[clamp(1.75rem,3.6vw,3.25rem)]">
              También soy este pingüino
            </h2>
            <p className="mt-6 max-w-[46ch] text-lg text-ash">
              En {site.brand} cuento lo que construyo, con menos traje y más bufanda. Y sí, es un
              pingüino porque me encanta Linux.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-lg">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link">
                Instagram
              </a>
              <a href={site.tiktok} target="_blank" rel="noopener noreferrer" className="link">
                TikTok
              </a>
            </div>
          </div>
          <Mandragora className="w-60 justify-self-center lg:w-80" />
        </section>

        <section id="contacto" className="pt-28 md:pt-40">
          <ContactForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
