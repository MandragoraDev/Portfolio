import type { Project, ProjectGroup } from "@/types";

const business: Project[] = [
  {
    id: "retama-spa",
    title: "Retama Spa",
    kind: "Demo",
    description:
      "Reservas sin idas y vueltas por mensaje: la clienta elige su hora y junta sellos con un código QR, y la dueña maneja su agenda. Usa datos de ejemplo.",
    tags: ["JavaScript", "HTML/CSS", "PWA", "QR"],
    githubUrl: "https://github.com/MandragoraDev/retama-spa",
    liveUrl: "https://mandragoradev.github.io/retama-spa/",
    liveLabel: "Abrir demo",
    image: "/projects/retama-spa.webp",
    imageAlt: "Pantalla de entrada de Retama Spa para la clienta",
    figure: "wave",
  },
];

const explorations: Project[] = [
  {
    id: "prime",
    title: "Prime",
    kind: "Proyecto personal",
    description:
      "Tu gimnasio y tus hábitos convertidos en un RPG: rutinas con sobrecarga progresiva, misiones diarias y una hoja de personaje que sube de nivel. Se instala en el celular y funciona sin internet.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "IndexedDB", "Supabase", "PWA"],
    githubUrl: "https://github.com/MandragoraDev/my-prime",
    liveUrl: "https://prime.mandragoradev.com",
    liveLabel: "Abrir app",
    caseUrl: "/proyectos/prime",
    image: "/projects/prime.webp",
    imageAlt: "Tres pantallas de Prime en el celular: hoy, gimnasio y personaje",
    figure: "mass",
  },
  {
    id: "bocamina",
    title: "Bocamina",
    kind: "Concepto",
    description:
      "Una agenda techno para Bolivia, con lugares secretos que se revelan a su hora y un modo rave que hace saltar a la multitud con el bombo. Los eventos y DJs son inventados.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Web Audio"],
    githubUrl: "https://github.com/MandragoraDev/Bocamina",
    liveUrl: "https://bocamina.mandragoradev.com",
    liveLabel: "Entrar al rave",
    image: "/projects/bocamina.webp",
    imageAlt: "Portada de Bocamina: un túnel de colores sobre la silueta de una multitud",
    figure: "wave",
  },
  {
    id: "mysushi",
    title: "MySushi",
    kind: "Proyecto personal",
    description:
      "Un pez globo en pixel art que se infla con cada pieza que comes en un rodizio. Al terminar te arma la boleta y, si pones el precio, te dice cuánto te salió cada una.",
    tags: ["Next.js", "TypeScript", "Pixel art", "PWA"],
    githubUrl: "https://github.com/MandragoraDev/MySushi",
    liveUrl: "https://mysushi.mandragoradev.com",
    liveLabel: "Abrir app",
    image: "/projects/mysushi.webp",
    imageAlt: "Tres pantallas de MySushi en el celular: contador, boleta y álbum de sushi",
    figure: "mass",
  },
];

/** El primer proyecto de cada grupo sale grande y los demás van de a dos. */
export const projectGroups: ProjectGroup[] = [
  {
    id: "para-tu-negocio",
    title: "Para tu negocio",
    intro: "Tiendas, reservas y agendas que atienden a tus clientes mientras tú haces lo tuyo.",
    projects: business,
    invitation: "El próximo puede ser el tuyo.",
  },
  {
    id: "exploraciones",
    title: "Exploraciones",
    intro: "Ideas propias, sin encargo de por medio. Aquí pruebo lo que después puede servirle a tu proyecto.",
    projects: explorations,
  },
];
