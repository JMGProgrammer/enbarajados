/**
 * Envío de correo transaccional (D12) con Resend.
 *
 * - Sin `RESEND_API_KEY` (dev/CI) el mensaje se imprime en consola con el link
 *   completo: el flujo se puede probar de punta a punta sin cuenta externa.
 * - En producción la API key obliga a enviar de verdad.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";

export function hasResend(): boolean {
  return (process.env["RESEND_API_KEY"] ?? "") !== "";
}

/** URL del front para los links de verificación / restablecimiento. */
export function frontUrl(path: string, params: Record<string, string>): string {
  const base = process.env["PUBLIC_APP_URL"] ?? "http://localhost:5173";
  const url = new URL(path, base);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  return url.toString();
}

export async function sendEmail(payload: {
  to: string;
  subject: string;
  text: string;
}): Promise<void> {
  const apiKey = process.env["RESEND_API_KEY"];
  const from = process.env["EMAIL_FROM"] ?? "ENBARAJADOS <onboarding@resend.dev>";

  if (apiKey === undefined || apiKey === "") {
    // Dev/CI: sin cuenta externa. El link queda en la consola del server.
    console.log(`[email:dev] Para: ${payload.to}\n[email:dev] Asunto: ${payload.subject}\n[email:dev] ${payload.text}`);
    return;
  }

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [payload.to],
      subject: payload.subject,
      text: payload.text,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Resend respondió ${response.status}: ${detail}`);
  }
}
