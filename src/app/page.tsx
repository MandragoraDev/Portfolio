import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Doghouse from "@/components/Doghouse";
import Footer from "@/components/Footer";
import Mandragora from "@/components/Mandragora";
import MotionToggle from "@/components/MotionToggle";
import Navbar from "@/components/Navbar";
import ProjectRow from "@/components/ProjectRow";
import ThermalFigure from "@/components/ThermalFigure";
import { site } from "@/config/site";
import { projectGroups } from "@/data/projects";
import { services } from "@/data/services";
import { skills } from "@/data/skills";
import { steps } from "@/data/steps";

/** Manchas de color del fondo, de arriba a abajo. */
const GLOWS = [
  "top-0 left-0 [--glow-side:left] [--glow:rgb(102_36_224/0.36)]",
  "top-[24%] right-0 [--glow-side:right] [--glow:rgb(235_51_33/0.3)]",
  "top-[46%] left-0 [--glow-side:left] [--glow:rgb(102_36_224/0.34)]",
  "top-[64%] right-0 [--glow-side:right] [--glow:rgb(245_135_31/0.22)]",
];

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
              <p>
                {site.role}. <span className="whitespace-nowrap">{site.location}</span>
              </p>
              <div className="pointer-events-auto">
                <MotionToggle />
              </div>
            </div>
          </div>
        </section>

        <div className="relative isolate overflow-clip">
          {GLOWS.map((glow) => (
            <div key={glow} aria-hidden="true" className={`glow ${glow}`} />
          ))}
          <div id="proyectos">
            {projectGroups.map(({ id, title, intro, invitation, projects: [first, ...rest] }) => (
              <section key={id} aria-labelledby={id} className="shell pt-28 md:pt-40">
                <div className="mb-12 grid items-end gap-5 md:mb-16 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
                  <h2 id={id} className="display text-[clamp(2.2rem,5.5vw,5rem)]">
                    {title}
                  </h2>
                  <p className="max-w-[44ch] text-lg text-ash">{intro}</p>
                </div>
                <ProjectRow project={first} />
                {rest.length === 1 && <ProjectRow project={rest[0]} />}
                {rest.length > 1 && (
                  <div className="grid md:grid-cols-2 md:gap-x-14 md:gap-y-20 md:border-t md:border-line md:pt-12">
                    {rest.map((project) => (
                      <ProjectRow key={project.id} project={project} compact />
                    ))}
                  </div>
                )}
                {invitation && (
                  <p className="flex flex-wrap items-baseline gap-x-8 gap-y-3 border-t border-line pt-8 text-[clamp(1.25rem,1.9vw,1.75rem)] font-medium">
                    {invitation}
                    <Link href="/#contacto" className="link">
                      Cuéntame tu idea →
                    </Link>
                  </p>
                )}
              </section>
            ))}
          </div>

          <section id="sobre-mi" data-thermal-zone className="shell pt-28 md:pt-40">
            <div className="grid items-center gap-28 md:grid-cols-[1.5fr_1fr] md:gap-20">
              <div>
                <h2 className="display text-[clamp(2.2rem,5.5vw,5.25rem)]">
                  Tú pones la idea.
                  <br />
                  Yo, el código.
                </h2>
                <p className="mt-8 max-w-[34ch] text-[clamp(1.25rem,1.9vw,1.75rem)] leading-snug font-medium">
                  Soy ingeniero de sistemas, desarrollador full stack y AI engineer.
                </p>
                <p className="mt-5 max-w-[50ch] text-lg text-ash">
                  Diseño y desarrollo webs, sistemas a medida y automatizaciones con IA que te ahorran
                  trabajo, tiempo y dinero.
                </p>
                <Link
                  href="/#contacto"
                  className="mt-10 inline-block bg-paper px-7 py-4 font-medium text-ink transition-colors hover:bg-white"
                >
                  Cuéntame tu idea
                </Link>
              </div>
              <div className="relative mx-auto w-full max-w-md">
                {/* El calor asoma por detrás del retrato. */}
                <div className="pointer-events-none absolute -inset-[22%]">
                  <ThermalFigure shape="halo" />
                </div>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src="/gustavo.webp"
                    alt={`${site.name}, de noche, sentado en la ventana de una camioneta`}
                    fill
                    sizes="(min-width: 768px) 28rem, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <ul className="mt-24 md:mt-32">
              {services.map(({ name, text }) => (
                <li
                  key={name}
                  className="grid items-baseline gap-2 border-t border-line py-6 md:grid-cols-[1fr_1fr] md:gap-14 md:py-8"
                >
                  <h3 className="display text-[clamp(1.4rem,2.6vw,2.4rem)]">{name}</h3>
                  <p className="max-w-[44ch] text-lg text-ash">{text}</p>
                </li>
              ))}
            </ul>
            <p className="border-t border-line pt-6 text-ash md:pt-8">
              Trabajo con {skills.map((skill) => skill.name).join(", ")}.
            </p>
          </section>

          <section aria-labelledby="como-trabajo" data-thermal-zone className="shell pt-28 md:pt-40">
            <h2 id="como-trabajo" className="display text-[clamp(2.2rem,5.5vw,5rem)]">
              Cómo trabajo
            </h2>
            {/* La onda empieza fría, se calienta en cada paso y sale de la pantalla. En el celular baja por la izquierda. */}
            <div className="relative mt-12 pl-24 lg:mt-6 lg:pt-64 lg:pl-0">
              <div className="absolute inset-y-0 left-0 w-20 lg:right-[calc(50%-50vw)] lg:bottom-auto lg:h-60 lg:w-auto">
                <ThermalFigure shape="trail" />
              </div>
              <ol className="grid gap-16 py-6 lg:grid-cols-4 lg:gap-10 lg:py-0">
                {steps.map(({ name, text }) => (
                  <li key={name}>
                    <h3 className="display text-[clamp(1.4rem,1.9vw,1.9rem)]">{name}</h3>
                    <p className="mt-4 max-w-[34ch] text-lg text-ash">{text}</p>
                  </li>
                ))}
              </ol>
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

          <section
            aria-labelledby="snoopy"
            className="shell grid items-center gap-10 pt-24 sm:grid-cols-[1fr_1.4fr] md:gap-20 md:pt-28"
          >
            <div className="sm:order-last">
              <h2 id="snoopy" className="display text-[clamp(1.75rem,3.6vw,3.25rem)]">
                Dato importante:
                <br />
                soy fan de Snoopy
              </h2>
              <p className="mt-6 max-w-[46ch] text-lg text-ash">
                De él aprendí que las buenas ideas se piensan echado en el techo. El pingüino ya
                tomó nota.
              </p>
            </div>
            <Doghouse className="w-60 justify-self-center lg:w-80" />
          </section>

          <section id="contacto" className="pt-28 md:pt-40">
            <ContactForm />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
