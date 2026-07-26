import { RotateCw } from "lucide-react";

export default function GenerateButton({ onGenerate }) {
  return (
    <button
      type="button"
      onClick={onGenerate}
      className="focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-700 active:scale-[0.99] dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
    >
      <RotateCw size={18} aria-hidden="true" />
      Generate Again
    </button>
  );
}
