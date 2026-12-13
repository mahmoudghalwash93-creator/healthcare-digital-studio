import { DeviceShowcase } from "@/components/device-showcase";
import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/icons";
import { getContent } from "@/lib/content";

const content = getContent();

export function Hero() {
  const { hero } = content;

  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-fade" />
        <div className="absolute -right-24 -top-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(185,139,76,0.16),transparent_65%)] blur-2xl" />
        <div className="absolute -left-40 top-40 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(30,111,92,0.14),transparent_65%)] blur-2xl" />
      </div>

      <div className="container-x relative pb-24 pt-32 sm:pb-28 md:pt-40">
        <div className="grid items-center gap-16 lg:grid-cols-[1.03fr_0.97fr] lg:gap-12">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-ink-muted">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-jade opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-jade" />
                </span>
                {hero.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="h1 mt-7 text-ink">
                {hero.headline.line1}
                <br />
                <span className="relative inline-block italic text-jade">
                  {hero.headline.line2}
                  <svg
                    viewBox="0 0 240 12"
                    preserveAspectRatio="none"
                    className="absolute -bottom-2 left-0 h-2.5 w-full text-brass/70"
                    aria-hidden="true"
                  >
                    <path d="M2 8c40-5 84-7 118-6 34 1 74 4 118 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="lead mt-8 max-w-prose">{hero.supporting}</p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href={hero.primaryCta.href} className="btn-primary">
                  {hero.primaryCta.label}
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
                <a href={hero.secondaryCta.href} className="btn-ghost">
                  {hero.secondaryCta.label}
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <ul className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-ink-muted">
                {hero.meta.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-brass" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={200} className="lg:pl-4">
            <DeviceShowcase url={hero.showcase.url} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
