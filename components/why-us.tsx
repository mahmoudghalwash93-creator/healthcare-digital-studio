import { Reveal } from "@/components/reveal";
import { getContent } from "@/lib/content";

const content = getContent();

export function WhyUs() {
  return (
    <section id="why" className="scroll-mt-24 border-y border-ink/[0.07] bg-white/40 py-24 sm:py-28">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">{content.why.eyebrow}</p>
              <h2 className="h2 mt-4 text-ink">{content.why.title}</h2>
              <p className="lead mt-5">{content.why.lead}</p>
            </div>
          </Reveal>

          <div>
            <ul>
              {content.why.items.map((item, index) => (
                <Reveal key={item.title} delay={index * 50}>
                  <li className="group flex gap-6 border-b border-ink/[0.08] py-6 first:border-t first:border-ink/[0.08]">
                    <span className="mt-1 font-display text-[12px] tabular-nums text-brass">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.15rem] tracking-tight text-ink">{item.title}</h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">{item.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
