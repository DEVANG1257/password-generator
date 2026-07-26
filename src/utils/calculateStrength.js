import { calculateEntropy, estimatePoolSize } from "./entropy";
import { estimateCrackSeconds, formatCrackTime } from "./crackTime";

export function getCharacterProfile(password) {
  const types = [
    /[A-Z]/.test(password) && "Uppercase",
    /[a-z]/.test(password) && "Lowercase",
    /[0-9]/.test(password) && "Numbers",
    /[^A-Za-z0-9]/.test(password) && "Symbols",
  ].filter(Boolean);

  const poolSize = estimatePoolSize(password);
  const entropy = calculateEntropy(password, poolSize);

  return {
    length: password.length,
    poolSize,
    entropy,
    types,
    uniqueCharacters: new Set(Array.from(password)).size,
  };
}

export function calculateStrength(password) {
  const profile = getCharacterProfile(password);
  const lengthScore = Math.min(30, profile.length * 1.4);
  const varietyScore = (profile.types.length / 4) * 25;
  const entropyScore = Math.min(45, profile.entropy * 0.55);
  const score = Math.round(Math.min(100, lengthScore + varietyScore + entropyScore));

  let label = "Weak";
  let tone = "bg-rose-500";
  let textTone = "text-rose-600 dark:text-rose-300";
  let segments = 4;

  if (score >= 75 && profile.entropy >= 70 && profile.types.length >= 3) {
    label = "Strong";
    tone = "bg-emerald-500";
    textTone = "text-emerald-600 dark:text-emerald-300";
    segments = 10;
  } else if (score >= 45 && profile.entropy >= 42 && profile.types.length >= 2) {
    label = "Medium";
    tone = "bg-amber-500";
    textTone = "text-amber-600 dark:text-amber-300";
    segments = 6;
  }

  return {
    ...profile,
    score,
    label,
    tone,
    textTone,
    segments,
    crackTime: formatCrackTime(estimateCrackSeconds(profile.entropy)),
  };
}
