import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { getContent } from "@/lib/content";

const content = getContent();

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 border-y border-ink/[0.07] bg-white/40 py-24 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHead eyebrow={content.pricing.eyebrow} title={content.pricing.title} lead={content.pricing.lead} />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.pricing.items.map((item, index) => (
            <Reveal key={item.name} delay={index * 70}>
              <div className="group relative flex h-full flex-col rounded-2xl border border-ink/[0.08] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40">
                <span className="absolute right-7 top-7 h-1.5 w-1.5 rounded-full bg-brass/50 transition-transform duration-300 group-hover:scale-150" />
                <h3 className="pr-6 font-display text-[1.15rem] tracking-tight text-ink">{item.name}</h3>
                <p className="mt-4 font-display text-[1.7rem] tracking-tight text-jade">{item.from}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <p className="mt-8 max-w-2xl text-[12px] leading-relaxed text-ink/45">{content.pricing.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
