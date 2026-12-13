import type { Metadata } from "next";
import { DemoLangSwitch } from "@/components/demo-lang-switch";

export const metadata: Metadata = {
  title: "DermaGlow — dermatology & aesthetics concept",
  description:
    "A fictional dermatology and aesthetics clinic website concept by Healthcare Digital Studio: a treatment index, a consultation-led flow and a restrained, editorial design.",
  alternates: {
    canonical: "/demos/dermaglow/",
    languages: { en: "/demos/dermaglow/", ar: "/demos/dermaglow/ar/" },
  },
  robots: { index: false, follow: true },
};

const BOOK_URL =
  "https://joy-clinic-amber.vercel.app/patient?clinic=demo-clinic&doctor=890818be-802a-42ea-a7d1-10de18df9928";

const treatments = [
  { name: "Medical dermatology", detail: "Acne, eczema, rosacea, hair loss", sessions: "Consultation first" },
  { name: "Laser & light", detail: "Pigmentation, redness, hair reduction", sessions: "3–6 sessions" },
  { name: "Injectables", detail: "Assessment-led, conservative dosing", sessions: "Single visit" },
  { name: "Skin health plan", detail: "A six-month plan, reviewed every 8 weeks", sessions: "Ongoing" },
];

const principles = [
  { title: "One doctor, start to finish", body: "The dermatologist who assesses you performs your treatment. No rotating rota, no handover." },
  { title: "Conservative by default", body: "The smallest effective dose and the fewest sessions. We say no when a treatment will not help." },
  { title: "Written aftercare", body: "What to expect, what to avoid, and who to call, in writing before you leave." },
];

export default function DermaGlowDemo() {
  return (
    <div className="min-h-screen bg-[#F7F2F7] text-[#3A2946]">
      <div className="bg-[#3A2946] px-5 py-2 text-center text-[11px] tracking-wide text-[#F7F2F7]/70">
        Fictional demo concept by Healthcare Digital Studio · not a real clinic
      </div>

      <header className="border-b border-[#3A2946]/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-6">
          <span className="font-display text-[18px] tracking-[0.06em]">
            Derma<span className="italic text-[#8B6AA6]">Glow</span>
          </span>
          <nav className="hidden items-center gap-8 text-[11px] uppercase tracking-[0.2em] text-[#3A2946]/55 sm:flex">
            <a href="#index" className="hover:text-[#3A2946]">Treatments</a>
            <a href="#principles" className="hover:text-[#3A2946]">Principles</a>
            <a href="#visit" className="hover:text-[#3A2946]">The visit</a>
          </nav>
          <div className="flex items-center gap-4 text-[#3A2946]">
            <DemoLangSwitch enHref="/demos/dermaglow/" arHref="/demos/dermaglow/ar/" current="en" />
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="border border-[#3A2946]/25 px-5 py-2 text-[11px] uppercase tracking-[0.16em]"
            >
              Book a consultation
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-5 pb-20 pt-16 md:pt-24">
          <div className="grid gap-14 md:grid-cols-[1.15fr_0.85fr] md:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#8B6AA6]">Dermatology &amp; aesthetics</p>
              <h1 className="mt-8 font-display text-[clamp(2.4rem,6.2vw,4.1rem)] leading-[1.0] tracking-tightest">
                Skin, treated
                <br />
                <span className="italic text-[#8B6AA6]">with restraint.</span>
              </h1>
              <p className="mt-8 max-w-md text-[14.5px] leading-[1.8] text-[#3A2946]/65">
                A dermatology clinic built around the assessment, not the treatment menu. What your skin needs first,
                and what it can wait for.
              </p>
            </div>
            <div className="relative aspect-[3/4] overflow-hidden bg-[linear-gradient(165deg,#EDE3F0,#D9C7E2)]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-40 w-40 rounded-full border border-[#8B6AA6]/35" />
                <div className="absolute h-56 w-56 rounded-full border border-[#8B6AA6]/20" />
                <div className="absolute h-72 w-72 rounded-full border border-[#8B6AA6]/10" />
              </div>
              <p className="absolute bottom-5 left-5 text-[10px] uppercase tracking-[0.22em] text-[#3A2946]/50">
                Assessment room · concept
              </p>
            </div>
          </div>
        </section>

        <section id="index" className="border-y border-[#3A2946]/10 bg-white/40 py-16">
          <div className="mx-auto max-w-5xl px-5">
            <div className="flex items-baseline justify-between">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#8B6AA6]">The index</p>
              <p className="text-[11px] text-[#3A2946]/45">Four areas of practice</p>
            </div>
            <ul className="mt-8 divide-y divide-[#3A2946]/12 border-y border-[#3A2946]/12">
              {treatments.map((treatment, index) => (
                <li key={treatment.name} className="grid grid-cols-[auto_1fr_auto] items-baseline gap-5 py-6">
                  <span className="font-display text-[12px] text-[#8B6AA6]">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 className="font-display text-[1.35rem] leading-tight tracking-tight">{treatment.name}</h2>
                    <p className="mt-1 text-[12.5px] text-[#3A2946]/55">{treatment.detail}</p>
                  </div>
                  <span className="text-right text-[11px] uppercase tracking-[0.14em] text-[#3A2946]/45">{treatment.sessions}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="principles" className="mx-auto max-w-5xl px-5 py-20">
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <h2 className="font-display text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.08] tracking-tightest">
              How the clinic
              <br />
              works.
            </h2>
            <div className="space-y-8">
              {principles.map((item) => (
                <div key={item.title} className="border-l border-[#8B6AA6]/30 pl-6">
                  <h3 className="font-display text-[1.1rem] tracking-tight">{item.title}</h3>
                  <p className="mt-2 max-w-md text-[13.5px] leading-[1.75] text-[#3A2946]/65">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" className="bg-[#3A2946] py-20 text-[#F7F2F7]">
          <div className="mx-auto max-w-5xl px-5">
            <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#D3BEE0]">The visit</p>
                <h2 className="mt-5 font-display text-[clamp(1.7rem,3.4vw,2.4rem)] leading-[1.06] tracking-tightest">
                  Assessment first, always.
                </h2>
                <p className="mt-5 max-w-md text-[13.5px] leading-[1.8] text-[#F7F2F7]/65">
                  Forty-five minutes with the dermatologist, a written plan with costs, and a two-week cooling-off
                  period before any course of treatment begins.
                </p>
                <p className="mt-4 max-w-md text-[13px] leading-[1.8] text-[#F7F2F7]/50">
                  The button opens the live booking page of a demonstration clinic. Appointments are taken on the Joy-in clinic system, so the flow is real even though the clinic is a demo.
                </p>
                <a
                  href={BOOK_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-6 inline-flex items-center gap-2 border border-[#F7F2F7]/35 px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-[#F7F2F7]"
                >
                  Book a consultation
                </a>
              </div>
              <div className="border border-[#F7F2F7]/15 p-7">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#F7F2F7]/45">Demo concept</p>
                <p className="mt-3 text-[13px] leading-[1.8] text-[#F7F2F7]/70">
                  This is a design demonstration by Healthcare Digital Studio. No real clinic, doctor, price or result
                  is represented. The booking button opens a real demonstration-clinic booking page.
                </p>
                <a href="/" className="mt-6 inline-flex border border-[#F7F2F7]/30 px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#F7F2F7]">
                  Back to the studio
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#3A2946] pb-10 text-[#F7F2F7]/45">
        <div className="mx-auto max-w-5xl px-5 text-[11px]">
          DermaGlow is a fictional demo concept by Healthcare Digital Studio. No testimonials or before-and-after claims. The booking button opens the real booking page of a demonstration clinic, and appointments are booked on the Joy-in clinic system.
        </div>
      </footer>
    </div>
  );
}
