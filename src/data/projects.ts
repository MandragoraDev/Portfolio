import type { Project, ProjectGroup } from "@/types";

const business: Project[] = [
  {
    id: "esquina-bajo",
    title: "Esquina Bajo",
    kind: "Proyecto personal",
    description:
      "Próximamente, mi propia marca de ropa urbana, inspirada en los micros de Cochabamba. Diseñé y desarrollé la tienda completa: catálogo, pedidos por WhatsApp y control de stock.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    githubUrl: "https://github.com/MandragoraDev/esquina-bajo",
    liveUrl: "https://esquina-bajo.mandragoradev.com",
    liveLabel: "Ver la tienda",
    image: "/projects/esquina-bajo.webp",
    imageAlt: "Tres pantallas de Esquina Bajo en el celular: portada con un micro, un canguro rojo y los pedidos por confirmar",
    figure: "wave",
  },
  {
    id: "pretty-please",
    title: "Pretty Please",
    kind: "Demo",
    description:
      "La clienta elige las uñas que le gustan o sube su propia foto, ve desde cuánto cuestan y separa su hora. La dueña confirma en su agenda, lleva la cuenta de los adelantos y tiene listo el recordatorio del día anterior. El salón, los precios y las citas son de ejemplo.",
    tags: ["TypeScript", "Vite", "Three.js", "WhatsApp"],
    liveUrl: "https://prettyplease.mandragoradev.com",
    liveLabel: "Abrir demo",
    image: "/projects/pretty-please.webp",
    imageAlt: "Tres pantallas de Pretty Please en el celular: inicio, precio de un diseño y agenda de la dueña",
    figure: "mass",
  },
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
    image: "/projects/retama-pantallas.webp",
    imageAlt: "Tres pantallas de Retama Spa en el celular: inicio de la clienta, tarjeta de sellos y agenda de la dueña",
    figure: "wave",
  },
];

const explorations: Project[] = [
  {
    id: "bolivia-viva",
    title: "Wasiy",
    kind: "Proyecto personal",
    description:
      "«Mi casa», en quechua: un vuelo nocturno sobre el relieve real de Bolivia, de la selva del Madidi al Salar de Uyuni. Si ahora llueve en un lugar, ahí también llueve. Mi pingüino está escondido en el camino.",
    tags: ["TypeScript", "Three.js", "WebGL", "Vite"],
    liveUrl: "https://bolivia.mandragoradev.com",
    liveLabel: "Empezar el vuelo",
    image: "/projects/bolivia-viva.webp",
    imageAlt: "Salar de Uyuni al atardecer: el cielo, las montañas y un pingüino con bufanda se reflejan en el agua",
    figure: "wave",
  },
  {
    id: "prime",
    title: "Prime",
    kind: "Proyecto personal",
    description:
      "Tu gimnasio y tus hábitos convertidos en un RPG: cumples misiones, subes de nivel y tu personaje mejora su equipo. Cada quien crea su cuenta, se instala en el celular y funciona sin internet.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "IndexedDB", "Supabase", "PWA"],
    githubUrl: "https://github.com/MandragoraDev/my-prime",
    liveUrl: "https://prime.mandragoradev.com",
    liveLabel: "Abrir app",
    caseUrl: "/proyectos/prime",
    image: "/projects/prime/portada.webp",
    imageAlt: "Tres pantallas de Prime en el celular: hoy, personaje y progreso",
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

/** El primer proyecto de cada grupo sale grande y los demás van de a dos; si solo queda uno, también sale grande. */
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
