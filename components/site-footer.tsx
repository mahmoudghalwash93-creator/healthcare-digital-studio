import { LogoMark, Wordmark } from "@/components/logo";
import { getContent } from "@/lib/content";
import { siteConfig } from "@/lib/site.config";

const content = getContent();
const year = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/[0.08] bg-bone-deep/60">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-3">
              <LogoMark />
              <Wordmark />
            </a>
            <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-ink-muted">{content.footer.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink/40">Sections</h2>
            <ul className="mt-4 space-y-2.5">
              {content.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-[13px] text-ink-muted transition-colors hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink/40">Start</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href="#contact" className="text-[13px] text-ink-muted transition-colors hover:text-ink">
                  Project enquiry
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-[13px] text-ink-muted transition-colors hover:text-ink">
                  Starting prices
                </a>
              </li>
              <li>
                <a href="#work" className="text-[13px] text-ink-muted transition-colors hover:text-ink">
                  Demo concepts
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-ink/[0.08] pt-6">
          <p className="max-w-3xl text-[11.5px] leading-relaxed text-ink/40">{content.footer.note}</p>
          <div className="mt-5 flex flex-col gap-2 text-[11.5px] text-ink/45 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {siteConfig.name}. {content.footer.rights}
            </p>
            <p>{siteConfig.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
