import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

function safeText(value: unknown, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = safeText(body.name, 100);
    const email = safeText(body.email, 254);
    const subject = safeText(body.subject, 160);
    const message = safeText(body.message, 5000);
    const honeypot = safeText(body.website, 200);
    const token = safeText(body.turnstileToken, 2048);

    // Quietly accept honeypot submissions without sending mail.
    if (honeypot) return NextResponse.json({ ok: true });

    if (!name || !email || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please complete all fields with a valid email." }, { status: 400 });
    }

    const secret = process.env.TURNSTILE_SECRET_KEY;
    if (secret) {
      if (!token) return NextResponse.json({ error: "Please complete the spam check." }, { status: 400 });
      const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token, remoteip: request.headers.get("x-forwarded-for")?.split(",")[0] || "" })
      });
      const result = await verify.json();
      if (!result.success) return NextResponse.json({ error: "Spam check failed. Please try again." }, { status: 403 });
    }

    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL || !process.env.CONTACT_FROM_EMAIL) {
      return NextResponse.json({ error: "Contact delivery is not configured yet. Please email directly." }, { status: 503 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL,
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `Portfolio contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`
    });

    if (error) return NextResponse.json({ error: "Message could not be sent. Please try again later." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 });
  }
}
