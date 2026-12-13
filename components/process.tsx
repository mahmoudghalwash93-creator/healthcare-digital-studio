import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { getContent } from "@/lib/content";

const content = getContent();

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 py-24 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHead eyebrow={content.process.eyebrow} title={content.process.title} lead={content.process.lead} />
        </Reveal>

        <div className="relative mt-16">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[13px] hidden h-px bg-ink/10 lg:block" />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {content.process.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 90}>
                <li className="relative">
                  <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full border border-ink/15 bg-bone font-display text-[11px] text-jade">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-display text-[1.15rem] leading-snug tracking-tight text-ink">{step.title}</h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-muted">{step.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
