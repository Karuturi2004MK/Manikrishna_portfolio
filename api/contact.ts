// Put this file at: api/contact.ts (project root, next to package.json)
declare const process: { env: Record<string, string | undefined> };

const BASE_URL = "https://api.emailvyn.com";
const DOMAIN = "mail.karuturisrimanikrishna.com"; // must be verified in EmailVyn
const TO = "contact@karuturisrimanikrishna.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const reply = (success: boolean, status: number) => Response.json({ success }, { status });

export async function POST(request: Request) {
  const key = process.env.EMAILVYN_API_KEY;
  if (!key) {
    console.error("EMAILVYN_API_KEY is missing");
    return reply(false, 500);
  }

  const data = await request.json().catch(() => null);
  const name = String(data?.name ?? "").replace(/[\r\n]+/g, " ").trim();
  const email = String(data?.email ?? "").trim();
  const message = String(data?.message ?? "").trim();

  if (!name || name.length > 100 || !EMAIL_RE.test(email) || email.length > 200 || !message || message.length > 5000) {
    return reply(false, 400);
  }

  const res = await fetch(`${BASE_URL}/v3/${DOMAIN}/messages`, {
    method: "POST",
    headers: { Authorization: `Basic ${btoa(`api:${key}`)}` },
    body: new URLSearchParams({
      from: `"${name.replace(/["\\<>@]/g, "")} via Portfolio" <contact@${DOMAIN}>`,
      to: TO,
      subject: `Portfolio enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      "h:Reply-To": email,
    }),
  });

  if (!res.ok) {
    console.error("EmailVyn error", res.status, await res.text());
    return reply(false, 502);
  }
  return reply(true, 200);
}