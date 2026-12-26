"use client";

import Script from "next/script";
import { FormEvent, useRef, useState } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: Record<string, unknown>) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  function mountTurnstile() {
    if (!siteKey || !widgetRef.current || !window.turnstile || widgetId.current) return;
    widgetId.current = window.turnstile.render(widgetRef.current, {
      sitekey: siteKey,
      callback: (value: string) => setToken(value),
      "expired-callback": () => setToken(""),
      "error-callback": () => setToken("")
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    if (siteKey && !token) {
      setStatus("Please complete the spam protection check.");
      return;
    }
    setBusy(true);
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          subject: data.get("subject"),
          message: data.get("message"),
          website: data.get("website"),
          turnstileToken: token
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");
      form.reset();
      setToken("");
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
      setStatus("Thank you. Your message has been sent.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong.");
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
      setToken("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onLoad={mountTurnstile} />}
      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <label className="block text-sm">Name<input name="name" required maxLength={100} className="mt-2 w-full rounded-xl bg-black/20 border border-white/15 p-3" /></label>
        <label className="block text-sm">Email<input name="email" type="email" required maxLength={254} className="mt-2 w-full rounded-xl bg-black/20 border border-white/15 p-3" /></label>
        <label className="block text-sm">Subject<input name="subject" required maxLength={160} className="mt-2 w-full rounded-xl bg-black/20 border border-white/15 p-3" /></label>
        <label className="block text-sm">Message<textarea name="message" required maxLength={5000} rows={5} className="mt-2 w-full rounded-xl bg-black/20 border border-white/15 p-3" /></label>
        <div aria-hidden="true" className="hidden"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {siteKey && <div ref={widgetRef} className="min-h-16" />}
        {!siteKey && <p className="text-xs muted">Spam protection activates after configuring Cloudflare Turnstile keys.</p>}
        <button disabled={busy} className="btn btn-primary disabled:opacity-50" type="submit">{busy ? "Sending..." : "Send message ↗"}</button>
        <p aria-live="polite" className="text-sm muted">{status}</p>
      </form>
    </>
  );
}
