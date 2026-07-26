import { Check, Clipboard, KeyRound } from "lucide-react";
import GenerateButton from "./GenerateButton";

export default function PasswordDisplay({ password, copied, onCopy, onGenerate, error }) {
  const isCopied = copied === password && password.length > 0;

  return (
    <section className="panel p-5 sm:p-6" aria-label="Generated password">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
            <KeyRound size={21} aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-zinc-950 dark:text-zinc-50">Password Generator</h1>
            <p className="muted-text">Create strong passwords with flexible rules.</p>
          </div>
        </div>
        <GenerateButton onGenerate={onGenerate} />
      </div>

      <div className="rounded-lg border border-zinc-200 bg-stone-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <output
            className="min-h-12 flex-1 break-all rounded-lg bg-white px-4 py-3 font-mono text-base font-semibold text-zinc-950 ring-1 ring-inset ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-50 dark:ring-zinc-800 sm:text-lg"
            aria-live="polite"
          >
            {password || "No password generated"}
          </output>
          <button
            type="button"
            onClick={() => onCopy(password)}
            disabled={!password}
            className="focus-ring inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
          >
            {isCopied ? <Check size={18} aria-hidden="true" /> : <Clipboard size={18} aria-hidden="true" />}
            {isCopied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      {error ? (
        <p className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-900/80 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </p>
      ) : null}
    </section>
  );
}
