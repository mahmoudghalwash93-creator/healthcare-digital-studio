"use client";

const KEY = "hds-demo-lang";

export function DemoLangSwitch({
  enHref,
  arHref,
  current,
}: {
  enHref: string;
  arHref: string;
  current: "en" | "ar";
}) {
  const remember = (lang: "en" | "ar") => {
    try {
      window.localStorage.setItem(KEY, lang);
    } catch {
      /* storage can be blocked; the switcher still works as a link */
    }
  };

  const base = "transition-opacity hover:opacity-100";
  const active = "opacity-100 underline decoration-1 underline-offset-4";
  const idle = "opacity-45";

  return (
    <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-current">
      <a
        href={enHref}
        onClick={() => remember("en")}
        aria-current={current === "en" ? "true" : undefined}
        className={`${base} ${current === "en" ? active : idle}`}
        lang="en"
      >
        EN
      </a>
      <span aria-hidden="true" className="opacity-25">
        /
      </span>
      <a
        href={arHref}
        onClick={() => remember("ar")}
        aria-current={current === "ar" ? "true" : undefined}
        className={`${base} ${current === "ar" ? active : idle}`}
        lang="ar"
      >
        عربي
      </a>
    </div>
  );
}
