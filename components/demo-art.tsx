type Art = {
  variant: "editorial" | "centered" | "luxury" | "clinical" | "portrait";
  surface: string;
  ink: string;
  accent: string;
};

export function DemoArt({ art, name, specialty }: { art: Art; name: string; specialty: string }) {
  const shell = `relative flex h-full w-full flex-col overflow-hidden ${art.surface}`;
  const label = (
    <span className="text-[9px] font-medium uppercase tracking-[0.22em]" style={{ color: art.accent }}>
      {specialty}
    </span>
  );

  if (art.variant === "editorial") {
    return (
      <div className={shell}>
        <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="font-display text-[13px] tracking-tight" style={{ color: art.ink }}>
              {name}
            </span>
            <span className="h-[3px] w-6 rounded-full" style={{ background: art.accent }} />
          </div>
          <div className="max-w-[78%]">
            {label}
            <p className="mt-3 font-display text-[clamp(1.45rem,3.2vw,2.05rem)] leading-[1.02] tracking-tight" style={{ color: art.ink }}>
              Move well
              <br />
              <span className="italic">again.</span>
            </p>
          </div>
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="block h-[3px] w-20 rounded-full" style={{ background: `${art.ink}22` }} />
              <span className="block h-[3px] w-12 rounded-full" style={{ background: `${art.ink}18` }} />
            </div>
            <span className="rounded-full px-3 py-1.5 text-[9px] font-medium text-white" style={{ background: art.accent }}>
              Book assessment
            </span>
          </div>
        </div>
        <div className="absolute -right-8 top-1/4 h-28 w-28 rounded-full" style={{ background: `${art.accent}1f` }} />
      </div>
    );
  }

  if (art.variant === "centered") {
    return (
      <div className={shell}>
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
          {label}
          <p className="mt-3 font-display text-[clamp(1.5rem,3.4vw,2.1rem)] leading-[1.02] tracking-tight" style={{ color: art.ink }}>
            Food that
            <br />
            <span className="italic">fits your life.</span>
          </p>
          <div className="mt-5 flex gap-1.5">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className="h-1.5 rounded-full"
                style={{ width: index === 0 ? 26 : 12, background: index === 0 ? art.accent : `${art.ink}25` }}
              />
            ))}
          </div>
          <span className="absolute bottom-5 font-display text-[12px]" style={{ color: `${art.ink}90` }}>
            {name}
          </span>
        </div>
        <div className="absolute -left-8 -top-8 h-24 w-24 rounded-full" style={{ background: `${art.accent}1f` }} />
        <div className="absolute -bottom-10 right-0 h-24 w-24 rounded-full" style={{ background: `${art.ink}0d` }} />
      </div>
    );
  }

  if (art.variant === "luxury") {
    return (
      <div className={shell}>
        <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="font-display text-[13px] tracking-[0.06em]" style={{ color: art.ink }}>
              {name}
            </span>
            {label}
          </div>
          <p className="max-w-[80%] font-display text-[clamp(1.4rem,3.2vw,2rem)] leading-[1.04] tracking-tight" style={{ color: art.ink }}>
            Skin, treated
            <br />
            <span className="italic">with restraint.</span>
          </p>
          <div className="flex items-center gap-2">
            {[0, 1, 2, 3].map((index) => (
              <span
                key={index}
                className="h-[2px] flex-1 rounded-full"
                style={{ background: index === 0 ? art.accent : `${art.ink}1a` }}
              />
            ))}
          </div>
        </div>
        <div className="absolute right-4 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full border" style={{ borderColor: `${art.accent}33` }} />
      </div>
    );
  }

  if (art.variant === "clinical") {
    return (
      <div className={shell}>
        <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            {label}
            <span className="shrink-0 rounded-full px-2.5 py-1 text-[8px] font-medium" style={{ background: `${art.ink}12`, color: art.ink }}>
              Transparent pricing
            </span>
          </div>
          <p className="max-w-[92%] font-display text-[clamp(1.35rem,3vw,1.9rem)] leading-[1.05] tracking-tight" style={{ color: art.ink }}>
            {name}
            <br />
            <span className="italic">without the guesswork.</span>
          </p>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((index) => (
              <div key={index} className="rounded-lg bg-white/75 p-2">
                <span className="block h-1.5 w-1.5 rounded-full" style={{ background: art.accent }} />
                <span className="mt-2 block h-[2px] w-full rounded-full" style={{ background: `${art.ink}22` }} />
                <span className="mt-1 block h-[2px] w-2/3 rounded-full" style={{ background: `${art.ink}14` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={shell}>
      <div
        className="absolute bottom-0 right-0 h-[56%] w-[40%] rounded-tl-[100%]"
        style={{ background: `linear-gradient(180deg,${art.accent}40,${art.accent}10)` }}
      />
      <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-8">
        <span className="font-display text-[13px] tracking-tight" style={{ color: art.ink }}>
          Dr. Alex Morgan
        </span>
        <p className="max-w-[74%] font-display text-[clamp(1.4rem,3.2vw,2rem)] leading-[1.03] tracking-tight" style={{ color: art.ink }}>
          Twenty years
          <br />
          <span className="italic">of listening.</span>
        </p>
        <div className="space-y-1.5">
          <span className="block h-[2px] w-20 rounded-full" style={{ background: `${art.ink}22` }} />
          <span className="mt-2 block text-[9px] uppercase tracking-[0.2em]" style={{ color: `${art.ink}75` }}>
            Consultant physician
          </span>
        </div>
      </div>
    </div>
  );
}
