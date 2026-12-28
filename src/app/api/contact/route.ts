import { site } from "@/config/site";
import { parseContactMessage } from "@/lib/contact";

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);

  // Campo trampa: invisible para las personas, los bots suelen rellenarlo.
  if (data?.website) return Response.json({ ok: true });

  const contact = parseContactMessage(data);
  if (!contact) return Response.json({ error: "invalid" }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contacto: falta RESEND_API_KEY, el mensaje no se envió.");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || site.email],
        reply_to: contact.email,
        subject: `[Portfolio] ${contact.subject}`,
        text: `De: ${contact.name} <${contact.email}>\n\n${contact.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend respondió ${response.status}`);
  } catch (error) {
    console.error("Contacto: no se pudo enviar el mensaje.", error);
    return Response.json({ error: "failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
