import { Hash, ListChecks, LockKeyhole, Repeat, ScanLine, Volume2 } from "lucide-react";
import { CHARACTER_TYPES, LENGTH_LIMITS, clampLength } from "../utils/generatePassword";

function ToggleRow({ checked, disabled, icon: Icon, label, onChange }) {
  return (
    <label
      className={`flex min-h-11 items-center justify-between gap-3 rounded-lg border px-3 py-2 transition ${
        checked
          ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/50 dark:bg-emerald-500/10 dark:text-emerald-100"
          : "border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
      } ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:border-emerald-300"}`}
    >
      <span className="flex items-center gap-2 text-sm font-semibold">
        <Icon size={17} aria-hidden="true" />
        {label}
      </span>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500"
      />
    </label>
  );
}

export default function PasswordOptions({ options, onChange }) {
  const hasCustomCharset = options.customCharset.length > 0;

  return (
    <section className="panel p-5" aria-label="Password options">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
          <LockKeyhole size={19} aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">Options</h2>
          <p className="muted-text">Length, rules, and character sources.</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <div className="mb-3 flex items-center justify-between gap-3">
            <label htmlFor="password-length" className="field-label">
              Length
            </label>
            <input
              id="password-length-number"
              type="number"
              min={LENGTH_LIMITS.min}
              max={LENGTH_LIMITS.max}
              value={options.length}
              onChange={(event) => onChange("length", clampLength(event.target.value))}
              className="focus-ring h-10 w-20 rounded-lg border border-zinc-200 bg-white px-3 text-center text-sm font-semibold text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
            />
          </div>
          <input
            id="password-length"
            type="range"
            min={LENGTH_LIMITS.min}
            max={LENGTH_LIMITS.max}
            value={options.length}
            onChange={(event) => onChange("length", clampLength(event.target.value))}
            className="h-2 w-full cursor-pointer accent-emerald-600"
          />
          <div className="mt-2 flex justify-between text-xs font-semibold text-zinc-400">
            <span>{LENGTH_LIMITS.min}</span>
            <span>{LENGTH_LIMITS.max}</span>
          </div>
        </div>

        <div>
          <p className="field-label mb-3">Character Types</p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {CHARACTER_TYPES.map((type) => (
              <label
                key={type.key}
                className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 py-2 transition ${
                  options[type.key]
                    ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/50 dark:bg-emerald-500/10 dark:text-emerald-100"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-emerald-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                }`}
              >
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <Hash size={17} aria-hidden="true" />
                  {type.label}
                </span>
                <input
                  type="checkbox"
                  checked={options[type.key]}
                  onChange={(event) => onChange(type.key, event.target.checked)}
                  className="h-4 w-4 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500"
                />
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="custom-charset" className="field-label">
            Custom Character Set
          </label>
          <input
            id="custom-charset"
            type="text"
            value={options.customCharset}
            onChange={(event) => onChange("customCharset", event.target.value)}
            placeholder="abc123XYZ"
            className="focus-ring mt-2 h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-950 placeholder:text-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </div>

        <div className="grid gap-2">
          <ToggleRow
            icon={ListChecks}
            label="Require Every Selected Type"
            checked={options.requireEveryType}
            onChange={(value) => onChange("requireEveryType", value)}
          />
          <ToggleRow
            icon={ScanLine}
            label="Exclude Ambiguous Symbols"
            checked={options.excludeAmbiguousSymbols}
            onChange={(value) => onChange("excludeAmbiguousSymbols", value)}
          />
          <ToggleRow
            icon={Repeat}
            label="Avoid Repeated Characters"
            checked={options.avoidRepeats}
            onChange={(value) => onChange("avoidRepeats", value)}
          />
          <ToggleRow
            icon={Volume2}
            label="Pronounceable Mode"
            checked={options.pronounceable}
            disabled={hasCustomCharset}
            onChange={(value) => onChange("pronounceable", value)}
          />
        </div>
      </div>
    </section>
  );
}
