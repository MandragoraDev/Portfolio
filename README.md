# Portfolio de Gustavo Villarroel

Sitio personal de una sola página: proyectos, presentación y formulario de contacto, con figuras térmicas
interactivas dibujadas en WebGL.

**Demo:** https://portfolio-alpha-ivory-54.vercel.app

Next.js (App Router) · TypeScript · Tailwind CSS 4 · Resend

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
| Proyectos | `src/data/projects.ts` (capturas 4:3 en `public/projects`) |
| Habilidades de «Sobre mí» | `src/data/skills.ts` |

## Figuras térmicas

`src/lib/thermal.ts` contiene el shader y su ciclo de vida; `src/components/ThermalFigure.tsx` lo conecta con el cursor,
el teclado y el desplazamiento. Solo se animan mientras están en pantalla y respetan «reducir movimiento». Sin WebGL, los
proyectos muestran directamente su captura.

## Formulario de contacto

`POST /api/contact` valida el mensaje y lo envía por correo con [Resend](https://resend.com). Copia `.env.example` a
`.env.local` y, en producción, define las mismas variables en Vercel:

- `RESEND_API_KEY` (obligatoria). Sin ella, el formulario avisa que no pudo enviar y muestra el correo directo.
- `CONTACT_TO_EMAIL` (opcional): destinatario. Por defecto, el correo de `src/config/site.ts`.
- `CONTACT_FROM_EMAIL` (opcional): remitente con un dominio verificado. Sin ella se usa `onboarding@resend.dev`, que
  solo entrega al correo dueño de la cuenta de Resend.
