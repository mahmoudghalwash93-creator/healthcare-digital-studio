import type { Metadata } from "next";
import { DemoLangSwitch } from "@/components/demo-lang-switch";

export const metadata: Metadata = {
  title: "PhysioCare — physiotherapy clinic concept",
  description:
    "A fictional physiotherapy clinic website concept by Healthcare Digital Studio: treatment pathways, an assessment-led booking flow and a calm, movement-first design.",
  alternates: {
    canonical: "/demos/physiocare/",
    languages: { en: "/demos/physiocare/", ar: "/demos/physiocare/ar/" },
  },
  robots: { index: false, follow: true },
};

const BOOK_URL =
  "https://joy-clinic-amber.vercel.app/patient?clinic=demo-clinic&doctor=890818be-802a-42ea-a7d1-10de18df9928";

const treatments = [
  {
    name: "Back & neck pain",
    body: "A structured programme for persistent pain, starting with an assessment of how you actually move, not just where it hurts.",
    detail: "6–8 sessions",
  },
  {
    name: "Post-surgery rehab",
    body: "Progressive loading after orthopaedic surgery, planned with your surgeon's protocol and reviewed every two weeks.",
    detail: "8–16 sessions",
  },
  {
    name: "Sports injuries",
    body: "Return-to-sport testing before you go back to training, so a niggle does not become the injury that ends a season.",
    detail: "4–10 sessions",
  },
  {
    name: "Posture & desk pain",
    body: "For the shoulders, wrists and lower back that come from nine hours at a screen. Setup review included.",
    detail: "3–5 sessions",
  },
];

const steps = [
  { title: "Assess", body: "A 45-minute assessment: history, movement screen and a clear explanation of what we found." },
  { title: "Treat", body: "Hands-on work plus a programme you can do at home, adjusted at every visit." },
  { title: "Maintain", body: "A short plan to keep the result, with a check-in six weeks after discharge." },
];

const team = [
  { name: "Nadia Farouk", role: "Lead physiotherapist", focus: "Spine and post-surgical rehab" },
  { name: "Omar Selim", role: "Sports physiotherapist", focus: "Knee, ankle and return-to-play testing" },
];

export default function PhysioCareDemo() {
  return (
    <div className="min-h-screen bg-[#F3F1EA] text-[#1F3529]">
      <div className="bg-[#1F3529] px-5 py-2 text-center text-[11px] tracking-wide text-[#F3F1EA]/70">
        Fictional demo concept by Healthcare Digital Studio · not a real clinic
      </div>

      <header className="sticky top-0 z-40 border-b border-[#1F3529]/10 bg-[#F3F1EA]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <a href="/demos/physiocare/" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5C8A6A]">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#F3F1EA]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 15c3 0 4-6 8-6s4 6 8 6" />
              </svg>
            </span>
            <span className="font-display text-[15px] tracking-tight">PhysioCare</span>
          </a>
          <nav className="hidden items-center gap-7 text-[12.5px] text-[#1F3529]/70 sm:flex">
            <a href="#treatments" className="hover:text-[#1F3529]">Treatments</a>
            <a href="#approach" className="hover:text-[#1F3529]">Approach</a>
            <a href="#team" className="hover:text-[#1F3529]">Team</a>
          </nav>
          <div className="flex items-center gap-4 text-[#1F3529]">
            <DemoLangSwitch enHref="/demos/physiocare/" arHref="/demos/physiocare/ar/" current="en" />
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full bg-[#1F3529] px-4 py-2 text-[12px] text-[#F3F1EA]"
            >
              Book an assessment
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C8A6A]">Physiotherapy · Maadi, Cairo</p>
              <h1 className="mt-5 font-display text-[clamp(2.4rem,6vw,3.9rem)] leading-[0.98] tracking-tightest">
                Move well
                <br />
                <span className="italic text-[#5C8A6A]">again.</span>
              </h1>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#1F3529]/70">
                Assessment-led physiotherapy for people who want to get back to the thing that stopped working:
                the run, the shift, the stairs, the sleep.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={BOOK_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full bg-[#5C8A6A] px-6 py-3 text-[13px] font-medium text-[#F3F1EA]"
                >
                  Book an assessment
                </a>
                <a href="#treatments" className="rounded-full border border-[#1F3529]/20 px-6 py-3 text-[13px]">See treatments</a>
              </div>
              <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-[12px] text-[#1F3529]/60">
                <div><dt className="text-[#1F3529]/40">First appointment</dt><dd className="mt-0.5 text-[13px] text-[#1F3529]">45 minutes</dd></div>
                <div><dt className="text-[#1F3529]/40">Same-week</dt><dd className="mt-0.5 text-[13px] text-[#1F3529]">Usually available</dd></div>
                <div><dt className="text-[#1F3529]/40">Languages</dt><dd className="mt-0.5 text-[13px] text-[#1F3529]">Arabic · English</dd></div>
              </dl>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[linear-gradient(160deg,#DCE6D8,#B8CDB6)]">
                <svg viewBox="0 0 200 250" className="absolute inset-0 h-full w-full text-[#1F3529]/25" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <path d="M20 210c30-10 44-40 62-78s44-62 78-70" />
                  <path d="M20 230c40-14 58-48 78-88s42-52 72-58" opacity="0.6" />
                  <circle cx="120" cy="120" r="46" opacity="0.5" />
                  <circle cx="120" cy="120" r="66" opacity="0.3" />
                </svg>
                <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#F3F1EA]/85 p-4 backdrop-blur">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#5C8A6A]">Session plan</p>
                  <p className="mt-1 font-display text-[15px]">Week 1–2 · mobility and load</p>
                  <div className="mt-2 flex gap-1">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span key={i} className={`h-1 flex-1 rounded-full ${i < 2 ? "bg-[#5C8A6A]" : "bg-[#1F3529]/12"}`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="treatments" className="border-t border-[#1F3529]/10 py-20">
          <div className="mx-auto max-w-5xl px-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C8A6A]">Treatments</p>
            <h2 className="mt-4 max-w-lg font-display text-[clamp(1.7rem,3.4vw,2.5rem)] leading-[1.05] tracking-tightest">
              Start from the injury, not the menu.
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {treatments.map((item) => (
                <article key={item.name} className="group rounded-2xl border border-[#1F3529]/10 bg-[#F8F7F2] p-6 transition-colors hover:border-[#5C8A6A]/50">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[1.15rem] tracking-tight">{item.name}</h3>
                    <span className="shrink-0 rounded-full bg-[#1F3529]/[0.06] px-2.5 py-1 text-[10px] text-[#1F3529]/60">{item.detail}</span>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#1F3529]/65">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="border-t border-[#1F3529]/10 bg-[#EDEBE2] py-20">
          <div className="mx-auto max-w-5xl px-5">
            <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C8A6A]">Approach</p>
                <h2 className="mt-4 font-display text-[clamp(1.7rem,3.4vw,2.4rem)] leading-[1.05] tracking-tightest">
                  Three steps, measured.
                </h2>
                <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-[#1F3529]/65">
                  No endless packages. Every plan has a review date and a discharge point, agreed with you at the first visit.
                </p>
              </div>
              <ol className="space-y-5">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-5 rounded-2xl bg-[#F3F1EA] p-5">
                    <span className="font-display text-[13px] text-[#5C8A6A]">0{index + 1}</span>
                    <div>
                      <h3 className="font-display text-[1.1rem] tracking-tight">{step.title}</h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#1F3529]/65">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="team" className="border-t border-[#1F3529]/10 py-20">
          <div className="mx-auto max-w-5xl px-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C8A6A]">Team</p>
            <h2 className="mt-4 font-display text-[clamp(1.7rem,3.4vw,2.4rem)] leading-[1.05] tracking-tightest">Who you will see.</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {team.map((person) => (
                <article key={person.name} className="flex items-center gap-5 rounded-2xl border border-[#1F3529]/10 bg-[#F8F7F2] p-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(150deg,#DCE6D8,#B8CDB6)] font-display text-[15px] text-[#1F3529]/70">
                    {person.name.split(" ").map((part) => part[0]).join("")}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.05rem] tracking-tight">{person.name}</h3>
                    <p className="text-[12px] text-[#5C8A6A]">{person.role}</p>
                    <p className="mt-1 text-[12.5px] text-[#1F3529]/60">{person.focus}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="book" className="border-t border-[#1F3529]/10 bg-[#1F3529] py-20 text-[#F3F1EA]">
          <div className="mx-auto max-w-5xl px-5">
            <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
              <div>
                <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.4rem)] leading-[1.05] tracking-tightest">Book an assessment.</h2>
                <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[#F3F1EA]/65">
                  The button opens the live booking page of a demonstration clinic. Appointments are taken on the
                  Joy-in clinic system, so the flow is real even though the clinic is a demo.
                </p>
                <a
                  href={BOOK_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#5C8A6A] px-6 py-3 text-[13px] font-medium text-[#F3F1EA]"
                >
                  Book an assessment
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" />
                  </svg>
                </a>
              </div>
              <div className="rounded-2xl border border-[#F3F1EA]/15 p-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#F3F1EA]/45">Demo concept</p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#F3F1EA]/70">
                  Built by Healthcare Digital Studio to show a physiotherapy site end to end. Nothing here is a real
                  clinic, practitioner or result.
                </p>
                <a href="/" className="mt-5 inline-flex rounded-full bg-[#5C8A6A] px-5 py-2.5 text-[12.5px] font-medium text-[#F3F1EA]">
                  Back to the studio
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1F3529] pb-10 text-[#F3F1EA]/50">
        <div className="mx-auto max-w-5xl px-5 text-[11.5px]">
          PhysioCare is a fictional demo concept by Healthcare Digital Studio. No real clinic, no testimonials, no
          claimed results. The booking button opens the real booking page of a demonstration clinic, and appointments
          are booked on the Joy-in clinic system.
        </div>
      </footer>
    </div>
  );
}
