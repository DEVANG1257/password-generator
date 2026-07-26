import { Check, Clipboard, History, Trash2 } from "lucide-react";

export default function PasswordHistory({ history, copied, onCopy, onClear }) {
  return (
    <section className="panel p-5" aria-label="Password history">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300">
            <History size={19} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">History</h2>
            <p className="muted-text">Last 10 generated passwords.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClear}
          disabled={!history.length}
          className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition hover:border-rose-300 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-rose-800 dark:hover:text-rose-300"
          aria-label="Clear history"
          title="Clear history"
        >
          <Trash2 size={17} aria-hidden="true" />
        </button>
      </div>

      <div className="grid gap-2">
        {history.length ? (
          history.map((password) => {
            const isCopied = copied === password;

            return (
              <div
                key={password}
                className="flex min-h-12 items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950/40"
              >
                <code className="min-w-0 flex-1 break-all font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {password}
                </code>
                <button
                  type="button"
                  onClick={() => onCopy(password)}
                  className="focus-ring inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-bold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700"
                >
                  {isCopied ? <Check size={16} aria-hidden="true" /> : <Clipboard size={16} aria-hidden="true" />}
                  {isCopied ? "Copied" : "Copy"}
                </button>
              </div>
            );
          })
        ) : (
          <div className="rounded-lg border border-dashed border-zinc-300 p-6 text-center muted-text dark:border-zinc-700">
            No history yet
          </div>
        )}
      </div>
    </section>
  );
}
