/** Datos personales y enlaces del sitio. Cámbialos aquí y se actualizan en todas las páginas. */
export const site = {
  name: "Gustavo Villarroel",
  brand: "MandragoraDev",
  email: "gussvillarroel@gmail.com",
  /** Con código de país y solo números. Vacío, el botón de WhatsApp no aparece. */
  whatsapp: "59160797917",
  role: "Web Developer & AI Engineer",
  location: "Cochabamba, Bolivia",
  github: "https://github.com/MandragoraDev",
  linkedin: "https://www.linkedin.com/in/gustavo-ernesto-villarroel-espinoza-4184ab246",
  instagram: "https://instagram.com/mandragora.dev",
  tiktok: "https://www.tiktok.com/@mandragora.dev",
};

const greeting = "Hola Gustavo, vi tu portafolio y quiero contarte una idea.";
export const whatsappUrl = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(greeting)}`
  : null;
