"use client";

import { useEffect, useState } from "react";
import { LogoMark, Wordmark } from "@/components/logo";
import { siteConfig } from "@/lib/site.config";
import { getContent } from "@/lib/content";

const content = getContent();

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-ink/10 bg-bone/90 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-[74px] items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3" aria-label={`${siteConfig.name} home`} onClick={() => setOpen(false)}>
          <LogoMark />
          <Wordmark className="hidden sm:block" />
          <span className="font-display text-[15px] tracking-tight sm:hidden">HDS</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {content.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-[13.5px] font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-jade transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={content.header.cta.href} className="btn-primary !px-5 !py-2.5 text-[13px]">
            {content.header.cta.label}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-ink/10 bg-bone transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="container-x flex flex-col gap-1 py-6" aria-label="Mobile">
          {content.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-ink/[0.07] py-3.5 font-display text-xl tracking-tight"
            >
              {item.label}
            </a>
          ))}
          <a
            href={content.header.cta.href}
            onClick={() => setOpen(false)}
            className="btn-primary mt-5 w-full"
          >
            {content.header.cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
