const SECOND = 1;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const YEAR = 365 * DAY;

export function estimateCrackSeconds(entropyBits, guessesPerSecond = 10_000_000_000) {
  if (!entropyBits) return 0;
  return 2 ** entropyBits / guessesPerSecond;
}

export function formatCrackTime(seconds) {
  if (!Number.isFinite(seconds)) return "ages";
  if (seconds < 1) return "instantly";
  if (seconds < MINUTE) return `${Math.ceil(seconds)} sec`;
  if (seconds < HOUR) return `${Math.ceil(seconds / MINUTE)} min`;
  if (seconds < DAY) return `${Math.ceil(seconds / HOUR)} hr`;
  if (seconds < YEAR) return `${Math.ceil(seconds / DAY)} days`;
  if (seconds < YEAR * 1_000) return `${Math.ceil(seconds / YEAR)} years`;
  if (seconds < YEAR * 1_000_000) return `${Math.ceil(seconds / YEAR / 1_000)}K years`;
  if (seconds < YEAR * 1_000_000_000) return `${Math.ceil(seconds / YEAR / 1_000_000)}M years`;
  return "billions of years";
}
