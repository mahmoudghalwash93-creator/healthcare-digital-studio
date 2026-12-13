import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/icons";
import { getContent } from "@/lib/content";
import { siteConfig } from "@/lib/site.config";

const content = getContent();

export function JoyIn() {
  return (
    <section id="joy-in" className="scroll-mt-24 bg-ink py-24 text-bone sm:py-28">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
          <Reveal>
            <div>
              <p className="eyebrow text-brass-light">{content.joyIn.eyebrow}</p>
              <h2 className="h2 mt-4 text-bone">{content.joyIn.title}</h2>
              <p className="mt-6 max-w-prose text-[1.02rem] leading-[1.75] text-bone/70">{content.joyIn.body}</p>

              {siteConfig.joyInUrl ? (
                <a
                  href={siteConfig.joyInUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn mt-8 border border-bone/25 text-bone hover:border-bone/50 hover:bg-bone/5"
                >
                  Visit Joy-in
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
              ) : null}

              <p className="mt-8 max-w-prose border-t border-bone/15 pt-6 text-[12px] leading-relaxed text-bone/45">
                {content.joyIn.footnote}
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <ul className="space-y-4">
              {content.joyIn.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-4 rounded-2xl border border-bone/10 bg-bone/[0.03] p-5 text-[14px] leading-relaxed text-bone/80"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brass/20 text-brass-light">
                    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 8.4l3 3L13 4.8" />
                    </svg>
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
