import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { getContent } from "@/lib/content";

const content = getContent();

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-ink/[0.07] bg-white/40 py-24 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHead eyebrow={content.services.eyebrow} title={content.services.title} lead={content.services.lead} />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.services.items.map((service, index) => (
            <Reveal key={service.id} delay={index * 60}>
              <article className="group h-full rounded-2xl border border-ink/[0.08] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-jade/30 hover:shadow-[0_30px_60px_-40px_rgba(11,27,24,0.5)]">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-jade/[0.08] text-jade transition-colors duration-300 group-hover:bg-jade group-hover:text-bone">
                  <Icon name={service.icon} />
                </span>
                <h3 className="mt-6 font-display text-[1.3rem] leading-snug tracking-tight text-ink">{service.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">{service.description}</p>
                <ul className="mt-5 space-y-2 border-t border-ink/[0.07] pt-5">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-[12.5px] text-ink/75">
                      <svg viewBox="0 0 16 16" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8.4l3 3L13 4.8" />
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
