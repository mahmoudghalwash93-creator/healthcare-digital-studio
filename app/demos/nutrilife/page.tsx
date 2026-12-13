import type { Metadata } from "next";
import { DemoLangSwitch } from "@/components/demo-lang-switch";

export const metadata: Metadata = {
  title: "NutriLife — nutrition practice concept",
  description:
    "A fictional nutrition and weight-management website concept by Healthcare Digital Studio: programmes, a sample day of meals and a warm, editorial layout.",
  alternates: {
    canonical: "/demos/nutrilife/",
    languages: { en: "/demos/nutrilife/", ar: "/demos/nutrilife/ar/" },
  },
  robots: { index: false, follow: true },
};

const BOOK_URL =
  "https://joy-clinic-amber.vercel.app/patient?clinic=demo-clinic&doctor=890818be-802a-42ea-a7d1-10de18df9928";

const programmes = [
  {
    name: "Reset",
    length: "6 weeks",
    body: "For people who want a structured start: weekly sessions, a plan built around the food you already eat, and one habit changed at a time.",
    includes: ["Weekly 1:1 session", "Grocery list per week", "WhatsApp check-in"],
  },
  {
    name: "Sustain",
    length: "3 months",
    body: "For weight that has come back before. Slower, with more attention on the weekends, travel and the days that go wrong.",
    includes: ["Bi-weekly sessions", "Restaurant and travel guide", "Review at week 6 and 12"],
  },
  {
    name: "Clinical",
    length: "Ongoing",
    body: "For insulin resistance, PCOS, high cholesterol or post-surgery recovery, planned with your treating doctor.",
    includes: ["Medical history review", "Lab-result based plan", "Letter to your doctor"],
  },
];

const sampleDay = [
  { meal: "Breakfast", detail: "Greek yoghurt, berries, walnuts, honey", note: "Protein first" },
  { meal: "Lunch", detail: "Grilled chicken, freekeh, roasted vegetables", note: "Half the plate vegetables" },
  { meal: "Snack", detail: "Apple with tahini", note: "Fat and fibre together" },
  { meal: "Dinner", detail: "Baked fish, lentil salad, olive oil", note: "Finish by 9pm" },
];

export default function NutriLifeDemo() {
  return (
    <div className="min-h-screen bg-[#FDF6EC] text-[#432B18]">
      <div className="bg-[#432B18] px-5 py-2 text-center text-[11px] tracking-wide text-[#FDF6EC]/70">
        Fictional demo concept by Healthcare Digital Studio · not a real practice
      </div>

      <header className="border-b border-[#432B18]/10">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-5">
          <span className="font-display text-[17px] tracking-tight">
            Nutri<span className="italic text-[#C0703A]">Life</span>
          </span>
          <nav className="hidden items-center gap-7 text-[12px] uppercase tracking-[0.16em] text-[#432B18]/60 sm:flex">
            <a href="#programmes" className="hover:text-[#432B18]">Programmes</a>
            <a href="#day" className="hover:text-[#432B18]">A sample day</a>
            <a href="#start" className="hover:text-[#432B18]">Start</a>
          </nav>
          <div className="flex items-center gap-4 text-[#432B18]">
            <DemoLangSwitch enHref="/demos/nutrilife/" arHref="/demos/nutrilife/ar/" current="en" />
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full border border-[#432B18]/25 px-4 py-2 text-[12px]"
            >
              Book a call
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-3xl px-5 pb-16 pt-20 text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C0703A]">Nutrition &amp; weight management</p>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,6.4vw,4.2rem)] leading-[1.02] tracking-tightest">
            Food that
            <br />
            <span className="italic text-[#C0703A]">fits your life.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-[#432B18]/70">
            No banned lists, no shakes, no before-and-after photos. A plan built from what you already eat,
            adjusted week by week until it holds on a bad Tuesday.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full bg-[#C0703A] px-6 py-3 text-[13px] font-medium text-[#FDF6EC]"
            >
              Book a free call
            </a>
            <a href="#programmes" className="rounded-full border border-[#432B18]/20 px-6 py-3 text-[13px]">See programmes</a>
          </div>
        </section>

        <section className="border-y border-[#432B18]/10 bg-[#FBEFDD]/60 py-16">
          <div className="mx-auto grid max-w-4xl gap-10 px-5 md:grid-cols-3">
            {[
              { label: "First consultation", value: "60 min", note: "History, habits and a food diary review" },
              { label: "Plans are built", value: "Weekly", note: "Changed with you, not handed to you" },
              { label: "Follow-up", value: "15 min", note: "Between sessions, when a week goes sideways" },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C0703A]">{item.label}</p>
                <p className="mt-2 font-display text-[1.5rem] tracking-tight">{item.value}</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#432B18]/60">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="programmes" className="mx-auto max-w-4xl px-5 py-20">
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#C0703A]">Programmes</p>
            <h2 className="mt-4 font-display text-[clamp(1.7rem,3.6vw,2.6rem)] leading-[1.05] tracking-tightest">
              Three ways to work together.
            </h2>
          </div>
          <div className="mt-10 divide-y divide-[#432B18]/10 border-y border-[#432B18]/10">
            {programmes.map((programme, index) => (
              <article key={programme.name} className="grid gap-4 py-7 md:grid-cols-[0.7fr_1.3fr_0.8fr] md:gap-8">
                <div>
                  <p className="font-display text-[1.3rem] tracking-tight">{programme.name}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#C0703A]">{programme.length}</p>
                </div>
                <p className="text-[13.5px] leading-relaxed text-[#432B18]/70">{programme.body}</p>
                <ul className="space-y-1.5 text-[12.5px] text-[#432B18]/60">
                  {programme.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C0703A]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <span className="sr-only">{`Programme ${index + 1}`}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="day" className="border-y border-[#432B18]/10 bg-[#432B18] py-20 text-[#FDF6EC]">
          <div className="mx-auto grid max-w-4xl gap-12 px-5 md:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#E0B27F]">A sample day</p>
              <h2 className="mt-4 font-display text-[clamp(1.7rem,3.6vw,2.4rem)] leading-[1.05] tracking-tightest">
                Ordinary food, arranged better.
              </h2>
              <p className="mt-5 text-[13.5px] leading-relaxed text-[#FDF6EC]/65">
                One day from a plan, shown exactly as a client would see it. No supplements, no products to buy.
              </p>
            </div>
            <ul className="divide-y divide-[#FDF6EC]/12 border-y border-[#FDF6EC]/12">
              {sampleDay.map((row) => (
                <li key={row.meal} className="flex items-baseline justify-between gap-6 py-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#E0B27F]">{row.meal}</p>
                    <p className="mt-1 font-display text-[1.05rem] tracking-tight">{row.detail}</p>
                  </div>
                  <p className="shrink-0 text-[11.5px] text-[#FDF6EC]/50">{row.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-20 text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C0703A]">The thinking</p>
          <p className="mx-auto mt-6 max-w-2xl font-display text-[clamp(1.3rem,2.6vw,1.75rem)] leading-[1.4] tracking-tight">
            A plan you can keep for a year is worth more than a perfect plan you keep for two weeks.
          </p>
          <p className="mx-auto mt-5 max-w-xl text-[13px] leading-relaxed text-[#432B18]/55">
            Every programme is reviewed against what actually happened, not what was supposed to happen.
            Progress is measured in habits and lab results, never in photographs.
          </p>
        </section>

        <section id="start" className="border-t border-[#432B18]/10 bg-[#FBEFDD] py-20">
          <div className="mx-auto grid max-w-4xl items-center gap-10 px-5 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="font-display text-[clamp(1.7rem,3.6vw,2.4rem)] leading-[1.05] tracking-tightest">Start with a free call.</h2>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[#432B18]/65">
                The button opens the live booking page of a demonstration clinic. Appointments are taken on the Joy-in clinic system, so the flow is real even though the clinic is a demo.
              </p>
              <a
                href={BOOK_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C0703A] px-6 py-3 text-[13px] font-medium text-[#FDF6EC]"
              >
                Book a free call
              </a>
            </div>
            <div className="rounded-2xl border border-[#432B18]/15 bg-[#FDF6EC] p-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C0703A]">Demo concept</p>
              <p className="mt-3 text-[13px] leading-relaxed text-[#432B18]/70">
                Built by Healthcare Digital Studio to show a nutrition practice site end to end. No real practitioner,
                client or result is represented.
              </p>
              <a href="/" className="mt-5 inline-flex rounded-full bg-[#432B18] px-5 py-2.5 text-[12.5px] font-medium text-[#FDF6EC]">
                Back to the studio
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#432B18] pb-10 pt-8 text-[#FDF6EC]/50">
        <div className="mx-auto max-w-4xl px-5 text-[11.5px]">
          NutriLife is a fictional demo concept by Healthcare Digital Studio. No testimonials, no before-and-after claims. The booking button opens the real booking page of a demonstration clinic, and appointments are booked on the Joy-in clinic system.
        </div>
      </footer>
    </div>
  );
}
