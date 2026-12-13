import type { ReactNode } from "react";

export function SectionHead({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  children?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${dark ? "text-brass-light" : ""}`}>{eyebrow}</p>
      <h2 className={`h2 mt-4 ${dark ? "text-bone" : "text-ink"}`}>{title}</h2>
      {lead ? <p className={`lead mt-5 ${dark ? "text-bone/70" : ""}`}>{lead}</p> : null}
      {children}
    </div>
  );
}
