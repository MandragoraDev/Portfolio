# Portfolio de Gustavo Villarroel

Sitio personal con estética de terminal: proyectos, presentación y formulario de contacto.

**Demo:** https://portfolio-alpha-ivory-54.vercel.app

Next.js (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Resend

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Editar el contenido

| Qué | Dónde |
| --- | --- |
| Correo, ubicación, marca y redes | `src/config/site.ts` |
| Proyectos | `src/data/projects.ts` |
| Habilidades de «Sobre mí» | `src/data/skills.ts` |

## Formulario de contacto

`POST /api/contact` valida el mensaje y lo envía por correo con [Resend](https://resend.com). Copia `.env.example` a
`.env.local` y, en producción, define las mismas variables en Vercel:

- `RESEND_API_KEY` (obligatoria). Sin ella, el formulario avisa que no pudo enviar y muestra el correo directo.
- `CONTACT_TO_EMAIL` (opcional): destinatario. Por defecto, el correo de `src/config/site.ts`.
- `CONTACT_FROM_EMAIL` (opcional): remitente con un dominio verificado. Sin ella se usa `onboarding@resend.dev`, que
  solo entrega al correo dueño de la cuenta de Resend.
