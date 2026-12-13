import { DemoArt } from "@/components/demo-art";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { Icon } from "@/components/icons";
import { getContent } from "@/lib/content";

const content = getContent();
const spans = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 py-24 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead eyebrow={content.work.eyebrow} title={content.work.title} lead={content.work.lead} />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {content.work.demos.map((demo, index) => (
            <Reveal key={demo.slug} delay={index * 70} className={spans[index] ?? "lg:col-span-2"}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/[0.08] bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_40px_70px_-45px_rgba(11,27,24,0.55)]">
                <div className="aspect-[16/11] overflow-hidden">
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]">
                    <DemoArt art={demo.art} name={demo.name} specialty={demo.specialty} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-[1.25rem] tracking-tight text-ink">{demo.name}</h3>
                    {(demo.status as string) === "in-build" ? (
                      <span className="shrink-0 rounded-full border border-ink/12 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                        {content.work.inBuildLabel}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-jade">{demo.specialty}</p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-ink-muted">{demo.blurb}</p>

                  <div className="mt-auto pt-5">
                    {demo.href ? (
                      <a
                        href={demo.href}
                        className="inline-flex items-center gap-2 text-[13px] font-medium text-ink transition-colors hover:text-jade"
                      >
                        {content.work.demoCta}
                        <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-[13px] text-ink/35" aria-disabled="true">
                        {content.work.demoCta}
                        <Icon name="arrow" className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 max-w-2xl text-[12px] leading-relaxed text-ink/45">{content.work.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
