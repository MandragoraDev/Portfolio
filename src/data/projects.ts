import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "prime",
    title: "Prime",
    kind: "Proyecto personal",
    description:
      "Tu gimnasio y tus hábitos convertidos en un RPG: rutinas con sobrecarga progresiva, misiones diarias y una hoja de personaje que sube de nivel. Se instala en el celular y funciona sin internet.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "IndexedDB", "Supabase", "PWA"],
    githubUrl: "https://github.com/MandragoraDev/my-prime",
    liveUrl: "https://my-prime-coral.vercel.app",
    caseUrl: "/proyectos/prime",
    image: "/projects/prime.webp",
    imageAlt: "Tres pantallas de Prime en el celular: hoy, gimnasio y personaje",
    figure: "mass",
  },
  {
    id: "retama-spa",
    title: "Retama Spa",
    kind: "Demo",
    description:
      "App para spas: la clienta reserva y junta sellos con un código QR, y la dueña maneja su agenda. Usa datos de ejemplo guardados en el navegador.",
    tags: ["JavaScript", "HTML/CSS", "PWA", "QR"],
    githubUrl: "https://github.com/MandragoraDev/retama-spa",
    liveUrl: "https://mandragoradev.github.io/retama-spa/",
    image: "/projects/retama-spa.webp",
    imageAlt: "Pantalla de entrada de Retama Spa para la clienta",
    figure: "wave",
  },
];
