import { NextResponse, type NextRequest } from "next/server";
import { contactSchema } from "@/lib/validation/contact";
import { rateLimit } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 10_000;

const json = (status: number, message: string) => NextResponse.json({ message }, { status });

export async function POST(request: NextRequest) {
  // 1. Only accept same-site JSON requests.
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json(415, "Unsupported content type.");
  }
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return json(403, "Forbidden.");
  }

  // 2. Basic rate limiting per client IP.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(`contact:${ip}`)) {
    return json(429, "Too many requests. Please try again in a minute.");
  }

  // 3. Parse with a size cap, then validate with the same schema as the form.
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, "Message is too large.");

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, "Invalid request.");
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return json(400, "Please check the form for errors and try again.");
  }

  const { website, ...enquiry } = result.data;

  // 4. Honeypot filled in: pretend it worked so bots learn nothing.
  if (website) return json(200, "Thanks! We'll be in touch soon.");

  // 5. Deliver the enquiry.
  // TODO: plug in an email provider here. Example with Resend (`npm i resend`):
  //
  //   import { Resend } from "resend";
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({
  //     from: process.env.CONTACT_FROM_EMAIL!,
  //     to: process.env.CONTACT_TO_EMAIL!,
  //     replyTo: enquiry.email,
  //     subject: `New enquiry: ${enquiry.service}`,
  //     text: enquiry.message,
  //   });
  //
  // Read credentials from environment variables only (see .env.example) — never hard-code them.

  // Log without contact details so personal data does not end up in server logs.
  console.info("[contact] new enquiry", {
    service: enquiry.service,
    messageLength: enquiry.message.length,
  });

  return json(200, "Thanks! We'll be in touch soon.");
}
