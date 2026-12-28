import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proyectos - Gustavo Villarroel",
  description: "Explora mis proyectos de desarrollo web y aplicaciones",
};

export default function ProyectosPage() {
  return (
    <div className="container mx-auto px-4 pt-28 pb-16">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl font-bold mb-4">Proyectos</h1>
        <p className="text-xl text-muted-foreground">
          Proyectos propios que puedes probar en línea y cuyo código está en GitHub.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
