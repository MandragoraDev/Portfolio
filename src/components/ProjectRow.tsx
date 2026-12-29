import Image from "next/image";
import Link from "next/link";
import ThermalFigure from "@/components/ThermalFigure";
import type { Project } from "@/types";

export default function ProjectRow({ project }: { project: Project }) {
  return (
    <article
      data-thermal-zone
      className="grid gap-8 border-t border-line py-8 md:grid-cols-[1fr_1.35fr] md:gap-14 md:py-12"
    >
      <div className="flex flex-col">
        <h3 className="display text-[clamp(2rem,4.4vw,4rem)]">{project.title}</h3>
        <p className="mt-3 font-medium">{project.kind}</p>
        <p className="mt-5 max-w-[46ch] text-lg text-ash">{project.description}</p>
        <p className="mt-5 max-w-[46ch]">{project.tags.join(", ")}</p>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-medium md:mt-auto md:pt-8">
          {project.caseUrl && (
            <Link href={project.caseUrl} className="link">
              Cómo lo hice<span className="sr-only">: {project.title}</span> →
            </Link>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link">
              Abrir demo<span className="sr-only"> de {project.title}</span> →
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="link">
              Ver código<span className="sr-only"> de {project.title}</span> →
            </a>
          )}
        </div>
      </div>
      <div className="relative order-first aspect-[4/3] overflow-hidden md:order-none">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 768px) 56vw, 100vw"
          className="object-cover"
        />
        <ThermalFigure shape={project.figure} reveals className="absolute inset-0" />
      </div>
    </article>
  );
}
