import type { ThermalShape } from "@/lib/thermal";

export interface Project {
  id: string;
  title: string;
  /** Qué clase de proyecto es, para no dar a entender que hubo un cliente. */
  kind: "Proyecto personal" | "Concepto" | "Demo" | "Cliente";
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  /** Texto del enlace a `liveUrl`. */
  liveLabel?: string;
  /** Página que cuenta cómo se hizo. */
  caseUrl?: string;
  /** Captura en `public/`, en proporción 4:3. */
  image: string;
  imageAlt: string;
  /** Figura térmica que cubre la captura. */
  figure: ThermalShape;
}

export interface ProjectGroup {
  id: string;
  title: string;
  intro: string;
  projects: Project[];
  /** Frase que cierra el grupo y lleva al contacto. */
  invitation?: string;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools";
}
