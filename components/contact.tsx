"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { getContent } from "@/lib/content";
import { siteConfig } from "@/lib/site.config";

const content = getContent();
const { form, aside, direct } = content.contact;

const services = [...content.services.items.map((item) => item.title), form.serviceOther];

const waHref = siteConfig.contact.whatsapp
  ? `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`
  : "";
const mailHref = siteConfig.contact.email ? `mailto:${siteConfig.contact.email}` : "";

type Status = "idle" | "sending" | "success" | "error" | "not_configured" | "invalid";

const fieldClass =
  "w-full rounded-xl border border-ink/12 bg-white px-4 py-3 text-[14px] text-ink placeholder:text-ink/30 transition-colors focus:border-jade focus:outline-none focus:ring-2 focus:ring-jade/15";

/**
 * The form is kept in the code and rendered only when
 * `siteConfig.contact.formEnabled` is true. It needs a delivery service
 * (Resend or a webhook) in `functions/api/contact.js`. While it is off, the
 * section works with nothing but WhatsApp and email links.
 */
function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const data = Object.fromEntries(new FormData(formElement).entries());

    if (!String(data.name ?? "").trim() || !String(data.email ?? "").includes("@") || !String(data.details ?? "").trim()) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
        formElement.reset();
        return;
      }
      setStatus(response.status === 503 ? "not_configured" : "error");
    } catch {
      setStatus("error");
    }
  }

  const message =
    status === "success"
      ? form.success
      : status === "error"
        ? form.error
        : status === "not_configured"
          ? form.notConfigured
          : status === "invalid"
            ? form.required
            : "";

  return (
    <form onSubmit={onSubmit} className="mt-10 rounded-2xl border border-ink/[0.08] bg-white p-6 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[12px] font-medium text-ink/70">{form.name}</span>
          <input name="name" type="text" autoComplete="name" maxLength={120} required className={fieldClass} />
        </label>
        <label className="block">
          <span className="mb-2 block text-[12px] font-medium text-ink/70">{form.email}</span>
          <input name="email" type="email" autoComplete="email" maxLength={160} required className={fieldClass} />
        </label>
        <label className="block">
          <span className="mb-2 block text-[12px] font-medium text-ink/70">{form.country}</span>
          <input name="country" type="text" autoComplete="country-name" maxLength={80} className={fieldClass} />
        </label>
        <label className="block">
          <span className="mb-2 block text-[12px] font-medium text-ink/70">{form.service}</span>
          <select name="service" className={`${fieldClass} appearance-none bg-white`} defaultValue={services[0]}>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 block">
        <span className="mb-2 block text-[12px] font-medium text-ink/70">{form.details}</span>
        <textarea name="details" rows={5} maxLength={4000} required placeholder={form.detailsPlaceholder} className={`${fieldClass} resize-y`} />
      </label>

      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto disabled:opacity-60">
          {status === "sending" ? form.sending : form.submit}
          <Icon name="arrow" className="h-4 w-4" />
        </button>
        <p className="text-[11px] leading-relaxed text-ink/40">We use your details to reply to this enquiry only.</p>
      </div>

      <p
        aria-live="polite"
        className={`mt-4 text-[13px] leading-relaxed ${
          status === "success" ? "text-jade" : status === "idle" || status === "sending" ? "text-transparent" : "text-brass"
        }`}
      >
        {message || "placeholder"}
      </p>
    </form>
  );
}

function DirectChannels() {
  return (
    <div className="mt-10 rounded-2xl border border-ink/[0.08] bg-white p-6 sm:p-8">
      <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink/45">{direct.title}</p>

      <div className="mt-5 grid gap-3">
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-center justify-between gap-4 rounded-xl border border-ink/10 px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-jade/40 hover:bg-jade/[0.03]"
          >
            <span className="flex flex-col">
              <span className="text-[13.5px] font-medium text-ink">{aside.whatsapp}</span>
              <span className="mt-0.5 text-[12.5px] text-ink-muted" dir="ltr">
                {siteConfig.contact.whatsappDisplay}
              </span>
            </span>
            <Icon name="arrow" className="h-4 w-4 shrink-0 text-ink/35 transition-transform group-hover:translate-x-1" />
          </a>
        ) : null}

        {mailHref ? (
          <a
            href={mailHref}
            className="group flex items-center justify-between gap-4 rounded-xl border border-ink/10 px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-jade/40 hover:bg-jade/[0.03]"
          >
            <span className="flex flex-col">
              <span className="text-[13.5px] font-medium text-ink">{aside.email}</span>
              <span className="mt-0.5 truncate text-[12.5px] text-ink-muted">{siteConfig.contact.email}</span>
            </span>
            <Icon name="arrow" className="h-4 w-4 shrink-0 text-ink/35 transition-transform group-hover:translate-x-1" />
          </a>
        ) : null}

        {!waHref && !mailHref ? (
          <p className="rounded-xl border border-ink/10 px-5 py-4 text-[13px] leading-relaxed text-ink-muted">{aside.pending}</p>
        ) : null}
      </div>

      <p className="mt-4 text-[11.5px] leading-relaxed text-ink/40">{direct.note}</p>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <div>
              <p className="eyebrow">{content.contact.eyebrow}</p>
              <h2 className="h2 mt-4 text-ink">{content.contact.title}</h2>
              <p className="lead mt-5 max-w-prose">{content.contact.lead}</p>
              {siteConfig.contact.formEnabled ? <EnquiryForm /> : <DirectChannels />}
            </div>
          </Reveal>

          <Reveal delay={140}>
            <aside className="flex h-full flex-col justify-between rounded-2xl bg-ink p-8 text-bone sm:p-10">
              <div>
                <h3 className="font-display text-[1.5rem] leading-snug tracking-tight">
                  {siteConfig.contact.formEnabled ? aside.title : aside.nextTitle}
                </h3>
                {siteConfig.contact.formEnabled ? (
                  <p className="mt-3 text-[14px] leading-relaxed text-bone/65">{aside.body}</p>
                ) : (
                  <ol className="mt-6 space-y-4">
                    {aside.nextSteps.map((step, index) => (
                      <li key={step} className="flex gap-3.5 text-[13.5px] leading-relaxed text-bone/70">
                        <span className="mt-0.5 font-display text-[11px] tabular-nums text-brass-light">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              <div className="mt-10 border-t border-bone/15 pt-6">
                <p className="text-[12px] leading-relaxed text-bone/40">
                  Enquiries go straight to the studio inbox. Nothing here is a shared inbox or a call centre.
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
