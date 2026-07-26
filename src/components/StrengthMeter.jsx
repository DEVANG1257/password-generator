import { ShieldCheck } from "lucide-react";

export default function StrengthMeter({ strength }) {
  const blocks = Array.from({ length: 10 }, (_, index) => index < strength.segments);

  return (
    <section className="panel p-5" aria-label="Password strength">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
            <ShieldCheck size={20} aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Strength
            </p>
            <p className={`text-lg font-bold ${strength.textTone}`}>{strength.label}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{strength.score}/100</p>
          <p className="muted-text">Crack time: {strength.crackTime}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-10 gap-1" aria-hidden="true">
        {blocks.map((isActive, index) => (
          <span
            key={index}
            className={`h-3 rounded-sm ${isActive ? strength.tone : "bg-zinc-200 dark:bg-zinc-800"}`}
          />
        ))}
      </div>
    </section>
  );
}
