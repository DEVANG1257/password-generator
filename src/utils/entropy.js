export function estimatePoolSize(password) {
  let size = 0;

  if (/[a-z]/.test(password)) size += 26;
  if (/[A-Z]/.test(password)) size += 26;
  if (/[0-9]/.test(password)) size += 10;
  if (/[^A-Za-z0-9]/.test(password)) size += 32;

  return Math.max(size, new Set(Array.from(password)).size);
}

export function calculateEntropy(password, poolSize = estimatePoolSize(password)) {
  if (!password || poolSize <= 1) return 0;
  return password.length * Math.log2(poolSize);
}

export function formatEntropy(bits) {
  if (!Number.isFinite(bits)) return "0 bits";
  return `${Math.round(bits)} bits`;
}
