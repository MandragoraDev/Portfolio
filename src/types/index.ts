import type { ThermalShape } from "@/lib/thermal";

export interface Project {
  id: string;
  title: string;
  /** Qué clase de proyecto es, para no dar a entender que hubo un cliente. */
  kind: "Proyecto personal" | "Demo" | "Cliente";
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  /** Página que cuenta cómo se hizo. */
  caseUrl?: string;
  /** Captura en `public/`, en proporción 4:3. */
  image: string;
  imageAlt: string;
  /** Figura térmica que cubre la captura. */
  figure: ThermalShape;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools";
}
