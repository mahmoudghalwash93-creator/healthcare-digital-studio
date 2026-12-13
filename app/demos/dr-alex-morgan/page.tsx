import type { Metadata } from "next";
import { DemoLangSwitch } from "@/components/demo-lang-switch";

export const metadata: Metadata = {
  title: "Dr. Alex Morgan — personal brand concept",
  description:
    "A fictional personal branding website concept for a doctor by Healthcare Digital Studio: a portrait-led hero, credentials in plain sight and writing in the doctor's own voice.",
  alternates: {
    canonical: "/demos/dr-alex-morgan/",
    languages: { en: "/demos/dr-alex-morgan/", ar: "/demos/dr-alex-morgan/ar/" },
  },
  robots: { index: false, follow: true },
};

const BOOK_URL =
  "https://joy-clinic-amber.vercel.app/patient?clinic=demo-clinic&doctor=890818be-802a-42ea-a7d1-10de18df9928";

const credentials = [
  { year: "2006", item: "MBBS, Cairo University" },
  { year: "2012", item: "MRCP (UK), Royal College of Physicians" },
  { year: "2015", item: "Consultant physician, internal medicine" },
  { year: "2019", item: "Diploma in diabetes care, Cardiff" },
];

const writing = [
  {
    title: "Why your blood pressure reads higher in the clinic",
    kind: "Essay · 6 min",
    body: "White-coat readings are real, common and mostly harmless, which is exactly why they are worth measuring properly at home.",
  },
  {
    title: "The blood test you probably do not need",
    kind: "Essay · 4 min",
    body: "A short guide to the panels that change decisions, and the ones that mostly change the invoice.",
  },
  {
    title: "How to prepare for a first consultation",
    kind: "Guide · 3 min",
    body: "Bring the boxes, not the list. What actually helps a physician in the first ten minutes.",
  },
];

export default function DrAlexMorganDemo() {
  return (
    <div className="min-h-screen bg-[#F2F0EA] text-[#171614]">
      <div className="bg-[#171614] px-5 py-2 text-center text-[11px] tracking-wide text-[#F2F0EA]/70">
        Fictional demo concept by Healthcare Digital Studio · not a real doctor
      </div>

      <header className="border-b border-[#171614]/10">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-5">
          <span className="font-display text-[15px] tracking-tight">Dr. Alex Morgan</span>
          <nav className="hidden items-center gap-8 text-[12px] text-[#171614]/60 sm:flex">
            <a href="#practice" className="hover:text-[#171614]">Practice</a>
            <a href="#credentials" className="hover:text-[#171614]">Credentials</a>
            <a href="#writing" className="hover:text-[#171614]">Writing</a>
          </nav>
          <div className="flex items-center gap-4 text-[#171614]">
            <DemoLangSwitch enHref="/demos/dr-alex-morgan/" arHref="/demos/dr-alex-morgan/ar/" current="en" />
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="border-b border-[#171614] pb-0.5 text-[12px]"
            >
              Request a consultation
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-4xl px-5 pb-16 pt-16 md:pt-24">
          <div className="grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#171614]/45">Consultant physician · internal medicine</p>
              <h1 className="mt-7 font-display text-[clamp(2.3rem,5.6vw,3.7rem)] leading-[1.0] tracking-tightest">
                Twenty years
                <br />
                <span className="italic">of listening.</span>
              </h1>
              <p className="mt-7 max-w-md text-[14.5px] leading-[1.8] text-[#171614]/65">
                I am a physician in Cairo working with adults on long-term conditions: blood pressure, diabetes,
                cholesterol and the quiet problems that do not fit a single specialty.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href={BOOK_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="bg-[#171614] px-6 py-3 text-[12.5px] font-medium text-[#F2F0EA]"
                >
                  Request a consultation
                </a>
                <a href="#writing" className="text-[12.5px] text-[#171614]/60 underline decoration-[#171614]/20 underline-offset-4">
                  Read the writing
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#E4E0D6]">
                <div className="absolute bottom-0 left-1/2 h-[86%] w-[74%] -translate-x-1/2 rounded-t-[45%] bg-[linear-gradient(180deg,#CFC7B6,#B7AC96)]" />
                <div className="absolute bottom-[46%] left-1/2 h-[18%] w-[26%] -translate-x-1/2 rounded-full bg-[#C4BBA8]" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(23,22,20,0.08))]" />
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-[#171614]/35">Portrait placeholder · concept</p>
            </div>
          </div>
        </section>

        <section id="practice" className="border-y border-[#171614]/10 bg-[#EAE7DF] py-16">
          <div className="mx-auto grid max-w-4xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr]">
            <h2 className="font-display text-[clamp(1.5rem,3vw,2.1rem)] leading-[1.08] tracking-tightest">
              How I work.
            </h2>
            <div className="space-y-5 text-[13.5px] leading-[1.85] text-[#171614]/70">
              <p>
                Appointments are forty-five minutes, not fifteen. The first one is mostly conversation: what has
                happened, what has been tried, what you are actually worried about.
              </p>
              <p>
                I write to your other doctors rather than through you, keep one plan rather than several, and tell you
                plainly when a test or a drug will not change anything.
              </p>
              <p className="text-[#171614]/50">
                Second opinions on an existing diagnosis are welcome, and usually take one visit.
              </p>
            </div>
          </div>
        </section>

        <section id="credentials" className="mx-auto max-w-4xl px-5 py-20">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#171614]/45">Credentials</p>
          <ul className="mt-8 divide-y divide-[#171614]/12 border-y border-[#171614]/12">
            {credentials.map((row) => (
              <li key={row.item} className="flex items-baseline gap-8 py-4">
                <span className="w-14 shrink-0 font-display text-[12px] text-[#171614]/40">{row.year}</span>
                <span className="text-[13.5px]">{row.item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="writing" className="border-y border-[#171614]/10 bg-white/40 py-20">
          <div className="mx-auto max-w-4xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-[clamp(1.5rem,3vw,2.1rem)] leading-[1.08] tracking-tightest">Writing</h2>
              <p className="text-[11.5px] text-[#171614]/45">Plain language, no sponsored content.</p>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {writing.map((post) => (
                <article key={post.title}>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#171614]/40">{post.kind}</p>
                  <h3 className="mt-3 font-display text-[1.1rem] leading-snug tracking-tight">{post.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#171614]/60">{post.body}</p>
                  <span className="mt-3 inline-block border-b border-[#171614]/25 pb-0.5 text-[11.5px] text-[#171614]/50">
                    Demo article
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="consult" className="bg-[#171614] py-20 text-[#F2F0EA]">
          <div className="mx-auto grid max-w-4xl gap-10 px-5 md:grid-cols-[1.05fr_0.95fr] md:items-center">
            <div>
              <h2 className="font-display text-[clamp(1.6rem,3.2vw,2.2rem)] leading-[1.06] tracking-tightest">
                Request a consultation.
              </h2>
              <p className="mt-4 max-w-sm text-[13.5px] leading-[1.8] text-[#F2F0EA]/65">
                The button opens the live booking page of a demonstration clinic. Appointments are taken on the Joy-in clinic system, so the flow is real even though the clinic is a demo.
              </p>
              <a
                href={BOOK_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-6 inline-flex items-center gap-2 bg-[#F2F0EA] px-6 py-3 text-[12.5px] font-medium text-[#171614]"
              >
                Request a consultation
              </a>
            </div>
            <div className="border border-[#F2F0EA]/15 p-6">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#F2F0EA]/40">Demo concept</p>
              <p className="mt-3 text-[12.5px] leading-[1.8] text-[#F2F0EA]/70">
                A design demonstration by Healthcare Digital Studio. The doctor, credentials and articles are
                fictional placeholders.
              </p>
              <a href="/" className="mt-5 inline-flex bg-[#F2F0EA] px-5 py-2.5 text-[12px] font-medium text-[#171614]">
                Back to the studio
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#171614] pb-10 text-[#F2F0EA]/40">
        <div className="mx-auto max-w-4xl px-5 text-[11px]">
          Dr. Alex Morgan is a fictional demo concept by Healthcare Digital Studio. No real doctor, patient or result is represented. The booking button opens the real booking page of a demonstration clinic, and appointments are booked on the Joy-in clinic system.
        </div>
      </footer>
    </div>
  );
}
