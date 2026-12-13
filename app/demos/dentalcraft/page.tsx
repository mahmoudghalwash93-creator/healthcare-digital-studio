import type { Metadata } from "next";
import { DemoLangSwitch } from "@/components/demo-lang-switch";

export const metadata: Metadata = {
  title: "DentalCraft — dental clinic concept",
  description:
    "A fictional dental clinic website concept by Healthcare Digital Studio: treatment explainers, transparent pricing and a first-visit path designed to remove anxiety.",
  alternates: {
    canonical: "/demos/dentalcraft/",
    languages: { en: "/demos/dentalcraft/", ar: "/demos/dentalcraft/ar/" },
  },
  robots: { index: false, follow: true },
};

const BOOK_URL =
  "https://joy-clinic-amber.vercel.app/patient?clinic=demo-clinic&doctor=890818be-802a-42ea-a7d1-10de18df9928";

const treatments = [
  { name: "Examination & X-ray", time: "40 min", note: "Full chart, photos and a written plan" },
  { name: "Hygiene & scaling", time: "45 min", note: "Ultrasonic clean, polish and advice" },
  { name: "Composite filling", time: "60 min", note: "Tooth-coloured, single visit" },
  { name: "Root canal", time: "90 min", note: "Rotary endodontics, usually one visit" },
  { name: "Crown or veneer", time: "2 visits", note: "Digital scan, no impression trays" },
  { name: "Implant assessment", time: "60 min", note: "CBCT scan and staged plan" },
];

const visitSteps = [
  { title: "Before you arrive", body: "A two-minute form by phone: medical history and what is bothering you. No clipboard at reception." },
  { title: "The first ten minutes", body: "You sit down, we listen, then we look. Nothing is drilled before you have seen the plan and the price." },
  { title: "The plan", body: "Written, itemised, with what is urgent, what can wait, and what it costs at each stage." },
];

export default function DentalCraftDemo() {
  return (
    <div className="min-h-screen bg-[#F4F8FB] text-[#12293A]">
      <div className="bg-[#12293A] px-5 py-2 text-center text-[11px] tracking-wide text-[#F4F8FB]/70">
        Fictional demo concept by Healthcare Digital Studio · not a real clinic
      </div>

      <header className="sticky top-0 z-40 border-b border-[#12293A]/10 bg-[#F4F8FB]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <span className="font-display text-[16px] tracking-tight">
            Dental<span className="text-[#2F6E96]">Craft</span>
          </span>
          <nav className="hidden items-center gap-7 text-[12px] font-medium text-[#12293A]/60 sm:flex">
            <a href="#treatments" className="hover:text-[#12293A]">Treatments &amp; prices</a>
            <a href="#first-visit" className="hover:text-[#12293A]">First visit</a>
            <a href="#book" className="hover:text-[#12293A]">Book</a>
          </nav>
          <div className="flex items-center gap-4 text-[#12293A]">
            <DemoLangSwitch enHref="/demos/dentalcraft/" arHref="/demos/dentalcraft/ar/" current="en" />
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-md bg-[#2F6E96] px-4 py-2 text-[12px] font-medium text-white"
            >
              Book a check-up
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-5 pb-16 pt-16 md:pt-24">
          <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#2F6E96]/10 px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#2F6E96]">
                Transparent pricing
              </span>
              <h1 className="mt-6 font-display text-[clamp(2.3rem,5.8vw,3.7rem)] leading-[1.0] tracking-tightest">
                DentalCraft
                <br />
                <span className="italic text-[#2F6E96]">without the guesswork.</span>
              </h1>
              <p className="mt-6 max-w-md text-[14.5px] leading-[1.8] text-[#12293A]/65">
                Every treatment is explained before it is recommended, and priced before it is booked.
                You leave the first visit knowing exactly what is urgent and what is not.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={BOOK_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-md bg-[#12293A] px-6 py-3 text-[13px] font-medium text-[#F4F8FB]"
                >
                  Book a check-up
                </a>
                <a href="#treatments" className="rounded-md border border-[#12293A]/20 px-6 py-3 text-[13px]">See prices</a>
              </div>
            </div>

            <div className="rounded-xl border border-[#12293A]/10 bg-white p-6 shadow-[0_30px_60px_-45px_rgba(18,41,58,0.6)]">
              <div className="flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#2F6E96]">First visit</p>
                <span className="rounded bg-[#12293A]/[0.05] px-2 py-1 text-[10px] text-[#12293A]/60">40 minutes</span>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  "Full examination and X-ray",
                  "Written, itemised plan",
                  "Cost confirmed before booking",
                  "No treatment on the first visit unless urgent",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[13px] text-[#12293A]/75">
                    <svg viewBox="0 0 16 16" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2F6E96]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8.4l3 3L13 4.8" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-[#12293A]/10 pt-4">
                <p className="text-[11px] text-[#12293A]/45">Demo concept — prices and times shown are placeholders.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="treatments" className="border-y border-[#12293A]/10 bg-white py-16">
          <div className="mx-auto max-w-5xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.06] tracking-tightest">Treatments &amp; prices</h2>
              <p className="text-[11.5px] text-[#12293A]/45">Every item priced in full, not “from”.</p>
            </div>
            <div className="mt-8 overflow-hidden rounded-xl border border-[#12293A]/10">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#F4F8FB] text-[10.5px] uppercase tracking-[0.14em] text-[#12293A]/50">
                    <th className="px-5 py-3 font-medium">Treatment</th>
                    <th className="px-5 py-3 font-medium">Time</th>
                    <th className="hidden px-5 py-3 font-medium sm:table-cell">What it covers</th>
                  </tr>
                </thead>
                <tbody>
                  {treatments.map((treatment) => (
                    <tr key={treatment.name} className="border-t border-[#12293A]/8">
                      <td className="px-5 py-4 font-display text-[14.5px] tracking-tight">{treatment.name}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-[12.5px] text-[#2F6E96]">{treatment.time}</td>
                      <td className="hidden px-5 py-4 text-[12.5px] text-[#12293A]/60 sm:table-cell">{treatment.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="first-visit" className="mx-auto max-w-5xl px-5 py-20">
          <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#2F6E96]">First visit</p>
              <h2 className="mt-4 font-display text-[clamp(1.6rem,3.2vw,2.2rem)] leading-[1.06] tracking-tightest">
                Nothing happens
                <br />
                before you agree.
              </h2>
            </div>
            <ol className="grid gap-4 sm:grid-cols-3">
              {visitSteps.map((step, index) => (
                <li key={step.title} className="rounded-xl border border-[#12293A]/10 bg-white p-5">
                  <span className="font-display text-[12px] text-[#2F6E96]">0{index + 1}</span>
                  <h3 className="mt-2 font-display text-[1rem] leading-snug tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#12293A]/60">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-y border-[#12293A]/10 bg-[#EAF2F7] py-16">
          <div className="mx-auto grid max-w-5xl gap-8 px-5 md:grid-cols-3">
            {[
              { label: "Digital scanning", value: "No impression trays", note: "Intraoral scan, results on screen in minutes" },
              { label: "Same-day crowns", value: "Where suitable", note: "Milled on site for selected cases" },
              { label: "Nervous patients", value: "Longer slots", note: "Double appointments and a stop signal you control" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-white/70 p-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#2F6E96]">{item.label}</p>
                <p className="mt-2 font-display text-[1.15rem] tracking-tight">{item.value}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#12293A]/60">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="book" className="mx-auto max-w-5xl px-5 py-20">
          <div className="grid gap-10 rounded-2xl bg-[#12293A] p-8 text-[#F4F8FB] md:grid-cols-[1.1fr_0.9fr] md:p-12">
            <div>
              <h2 className="font-display text-[clamp(1.6rem,3.2vw,2.2rem)] leading-[1.06] tracking-tightest">Book a check-up.</h2>
              <p className="mt-4 max-w-sm text-[13.5px] leading-[1.8] text-[#F4F8FB]/65">
                The button opens the live booking page of a demonstration clinic. Appointments are taken on the Joy-in clinic system, so the flow is real even though the clinic is a demo.
              </p>
              <a
                href={BOOK_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#2F6E96] px-6 py-3 text-[13px] font-medium text-white"
              >
                Book a check-up
              </a>
            </div>
            <div className="rounded-xl border border-[#F4F8FB]/15 p-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#F4F8FB]/45">Demo concept</p>
              <p className="mt-3 text-[12.5px] leading-[1.8] text-[#F4F8FB]/70">
                A design demonstration by Healthcare Digital Studio. No real clinic, dentist, price or availability is
                represented.
              </p>
              <a href="/" className="mt-5 inline-flex rounded-md border border-[#F4F8FB]/30 px-5 py-2.5 text-[12px] font-medium">
                Back to the studio
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#12293A]/10 pb-10 pt-8">
        <div className="mx-auto max-w-5xl px-5 text-[11px] text-[#12293A]/40">
          DentalCraft is a fictional demo concept by Healthcare Digital Studio. No testimonials, no claimed clinical results. The booking button opens the real booking page of a demonstration clinic, and appointments are booked on the Joy-in clinic system.
        </div>
      </footer>
    </div>
  );
}
