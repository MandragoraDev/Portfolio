export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** Longitud máxima de cada campo; la usan el formulario y la API. */
export const CONTACT_LIMITS: Record<keyof ContactMessage, number> = {
  name: 100,
  email: 200,
  subject: 150,
  message: 5000,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Devuelve el mensaje limpio, o `null` si falta algo o no es válido. */
export function parseContactMessage(data: unknown): ContactMessage | null {
  if (typeof data !== "object" || data === null) return null;
  const input = data as Record<string, unknown>;
  const result = {} as ContactMessage;

  for (const field of Object.keys(CONTACT_LIMITS) as (keyof ContactMessage)[]) {
    const value = input[field];
    if (typeof value !== "string") return null;
    // Solo el mensaje admite varias líneas: el resto va en las cabeceras del correo.
    const clean = (field === "message" ? value : value.replace(/\s+/g, " ")).trim();
    if (!clean || clean.length > CONTACT_LIMITS[field]) return null;
    result[field] = clean;
  }

  return EMAIL_PATTERN.test(result.email) ? result : null;
}
