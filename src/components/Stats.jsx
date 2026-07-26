import { BarChart3, Binary, Braces, Timer } from "lucide-react";
import { formatEntropy } from "../utils/entropy";

function StatItem({ icon: Icon, label, value }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
        <Icon size={18} aria-hidden="true" />
      </div>
      <p className="muted-text">{label}</p>
      <p className="mt-1 text-lg font-bold text-zinc-950 dark:text-zinc-50">{value}</p>
    </div>
  );
}

export default function Stats({ strength }) {
  return (
    <section className="panel p-5" aria-label="Password stats">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatItem icon={BarChart3} label="Length" value={strength.length} />
        <StatItem icon={Braces} label="Variety" value={strength.types.length} />
        <StatItem icon={Binary} label="Entropy" value={formatEntropy(strength.entropy)} />
        <StatItem icon={Timer} label="Estimate" value={strength.crackTime} />
      </div>
    </section>
  );
}
