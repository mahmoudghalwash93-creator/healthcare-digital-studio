const navBars = ["Services", "Team", "Patients"];
const cards = ["Family medicine", "Paediatrics", "Physiotherapy"];

export function DeviceShowcase({ url }: { url: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[3rem] bg-[radial-gradient(60%_55%_at_60%_35%,rgba(30,111,92,0.20),transparent_72%)] blur-2xl"
      />

      {/* Desktop */}
      <div className="relative overflow-hidden rounded-[1.15rem] border border-ink/10 bg-white shadow-[0_50px_90px_-45px_rgba(11,27,24,0.55)]">
        <div className="flex items-center gap-1.5 border-b border-ink/[0.07] bg-bone/80 px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="ml-2 flex-1 truncate rounded-full bg-white px-3 py-1 text-[10px] text-ink-muted ring-1 ring-ink/[0.06]">
            {url}
          </span>
        </div>

        <div className="bg-[#FBFAF7] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-4 w-4 rounded-[5px] bg-jade" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-ink">Northgrove</span>
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              {navBars.map((item) => (
                <span key={item} className="text-[7.5px] text-ink-muted">
                  {item}
                </span>
              ))}
            </div>
            <span className="rounded-full bg-jade px-2.5 py-1 text-[7.5px] font-medium text-bone">Book a visit</span>
          </div>

          <div className="mt-6 grid grid-cols-[1.12fr_0.88fr] gap-4">
            <div>
              <span className="text-[7px] uppercase tracking-[0.2em] text-jade">Family medicine</span>
              <p className="mt-2 font-display text-[19px] leading-[1.06] tracking-tight text-ink sm:text-[22px]">
                Care that
                <br />
                <span className="italic">listens first.</span>
              </p>
              <div className="mt-3 space-y-1.5">
                <span className="block h-[3px] w-[92%] rounded-full bg-ink/10" />
                <span className="block h-[3px] w-[78%] rounded-full bg-ink/10" />
                <span className="block h-[3px] w-[60%] rounded-full bg-ink/10" />
              </div>
              <div className="mt-4 flex gap-2">
                <span className="rounded-full bg-ink px-2.5 py-1 text-[7px] text-bone">Book now</span>
                <span className="rounded-full border border-ink/15 px-2.5 py-1 text-[7px] text-ink">Our team</span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-lg bg-[linear-gradient(155deg,#D6E5DB,#9FBFAD)]">
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-white/50" aria-hidden="true">
                <circle cx="50" cy="50" r="26" fill="none" stroke="currentColor" strokeWidth="0.7" />
                <circle cx="50" cy="50" r="17" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.7" />
                <path d="M50 34v32M34 50h32" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <span className="absolute bottom-2 left-2 rounded bg-white/85 px-1.5 py-0.5 text-[6px] text-ink">
                Mon–Fri · 9:00–18:00
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {cards.map((card) => (
              <div key={card} className="rounded-lg border border-ink/[0.06] bg-white p-2.5">
                <span className="block h-3 w-3 rounded-full bg-jade/20" />
                <span className="mt-2 block text-[6.5px] font-medium text-ink">{card}</span>
                <span className="mt-1 block h-[2px] w-[80%] rounded-full bg-ink/10" />
                <span className="mt-1 block h-[2px] w-[55%] rounded-full bg-ink/10" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phone */}
      <div className="absolute -bottom-12 -left-5 w-[31%] max-w-[150px] animate-float sm:-left-14">
        <div className="rounded-[1.5rem] border-[5px] border-ink bg-ink shadow-[0_30px_60px_-25px_rgba(11,27,24,0.7)]">
          <div className="overflow-hidden rounded-[1.15rem] bg-[#FBFAF7]">
            <div className="flex justify-center pt-1.5">
              <span className="h-[3px] w-8 rounded-full bg-ink/20" />
            </div>
            <div className="p-2.5">
              <div className="flex items-center justify-between">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-jade" />
                <span className="flex flex-col gap-[2px]">
                  <span className="block h-[1.5px] w-3 rounded-full bg-ink/30" />
                  <span className="block h-[1.5px] w-3 rounded-full bg-ink/30" />
                </span>
              </div>
              <p className="mt-2.5 font-display text-[11px] leading-[1.1] tracking-tight text-ink">
                Care that
                <br />
                <span className="italic">listens first.</span>
              </p>
              <div className="mt-2 space-y-1">
                <span className="block h-[2px] w-[88%] rounded-full bg-ink/10" />
                <span className="block h-[2px] w-[70%] rounded-full bg-ink/10" />
              </div>
              <div className="mt-2.5 h-10 rounded-md bg-[linear-gradient(155deg,#D6E5DB,#9FBFAD)]" />
              <span className="mt-2 block rounded-full bg-jade py-1 text-center text-[6px] text-bone">Book a visit</span>
              <div className="mt-2 space-y-1">
                <span className="block h-[2px] w-full rounded-full bg-ink/[0.07]" />
                <span className="block h-[2px] w-full rounded-full bg-ink/[0.07]" />
                <span className="block h-[2px] w-full rounded-full bg-ink/[0.07]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
