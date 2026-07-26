export const LENGTH_LIMITS = {
  min: 8,
  max: 50,
};

export const DEFAULT_OPTIONS = {
  length: 16,
  includeUppercase: true,
  includeLowercase: true,
  includeNumbers: true,
  includeSymbols: true,
  excludeAmbiguousSymbols: true,
  avoidRepeats: true,
  requireEveryType: true,
  pronounceable: false,
  customCharset: "",
};

export const CHARACTER_TYPES = [
  { key: "includeUppercase", label: "Uppercase", chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
  { key: "includeLowercase", label: "Lowercase", chars: "abcdefghijklmnopqrstuvwxyz" },
  { key: "includeNumbers", label: "Numbers", chars: "0123456789" },
  {
    key: "includeSymbols",
    label: "Symbols",
    chars: "!@#$%^&*()_+-=[]{};:,.<>/?~\"'`\\|",
  },
];

const AMBIGUOUS_SYMBOLS = new Set(['"', "'", "`", "\\", "|"]);
const SYLLABLES = [
  "ba",
  "be",
  "bi",
  "bo",
  "da",
  "de",
  "di",
  "fa",
  "fi",
  "ka",
  "ke",
  "ki",
  "la",
  "le",
  "li",
  "ma",
  "me",
  "mi",
  "na",
  "ne",
  "ni",
  "pa",
  "pe",
  "ra",
  "re",
  "ri",
  "sa",
  "se",
  "ta",
  "te",
  "va",
  "ve",
  "zo",
];

export function clampLength(value) {
  const nextValue = Number.parseInt(value, 10);
  if (Number.isNaN(nextValue)) return DEFAULT_OPTIONS.length;
  return Math.min(LENGTH_LIMITS.max, Math.max(LENGTH_LIMITS.min, nextValue));
}

function randomInt(max) {
  if (max <= 0) return 0;

  const cryptoSource = globalThis.crypto;
  if (cryptoSource?.getRandomValues) {
    const bucket = new Uint32Array(1);
    const limit = Math.floor(0xffffffff / max) * max;

    do {
      cryptoSource.getRandomValues(bucket);
    } while (bucket[0] >= limit);

    return bucket[0] % max;
  }

  return Math.floor(Math.random() * max);
}

function uniqueChars(value, excludeAmbiguousSymbols = false) {
  const seen = new Set();

  return Array.from(value).filter((char) => {
    if (excludeAmbiguousSymbols && AMBIGUOUS_SYMBOLS.has(char)) return false;
    if (seen.has(char)) return false;
    seen.add(char);
    return true;
  });
}

function shuffle(chars) {
  const nextChars = [...chars];

  for (let index = nextChars.length - 1; index > 0; index -= 1) {
    const swapIndex = randomInt(index + 1);
    [nextChars[index], nextChars[swapIndex]] = [nextChars[swapIndex], nextChars[index]];
  }

  return nextChars;
}

function pick(chars) {
  return chars[randomInt(chars.length)];
}

function selectedTypes(options) {
  return CHARACTER_TYPES.filter((type) => options[type.key]);
}

function cleanTypeCharacters(type, options) {
  if (type.key !== "includeSymbols" || !options.excludeAmbiguousSymbols) {
    return Array.from(type.chars);
  }

  return Array.from(type.chars).filter((char) => !AMBIGUOUS_SYMBOLS.has(char));
}

function matchesType(char, typeKey) {
  if (typeKey === "includeUppercase") return /[A-Z]/.test(char);
  if (typeKey === "includeLowercase") return /[a-z]/.test(char);
  if (typeKey === "includeNumbers") return /[0-9]/.test(char);
  return /[^A-Za-z0-9]/.test(char);
}

function makePool(options) {
  const types = selectedTypes(options);

  if (!types.length) {
    return {
      error: "Select at least one character type.",
      pool: [],
      requiredSets: [],
    };
  }

  if (options.customCharset.length) {
    const customChars = uniqueChars(options.customCharset, options.excludeAmbiguousSymbols);
    const pool = customChars.filter((char) => types.some((type) => matchesType(char, type.key)));
    const requiredSets = options.requireEveryType
      ? types.map((type) => ({
          label: type.label,
          chars: customChars.filter((char) => matchesType(char, type.key)),
        }))
      : [];
    const missingTypes = requiredSets.filter((set) => !set.chars.length).map((set) => set.label);

    if (!customChars.length) {
      return {
        error: "Add at least one character to the custom set.",
        pool,
        requiredSets,
      };
    }

    if (!pool.length) {
      return {
        error: "The custom set does not match the selected character types.",
        pool,
        requiredSets,
      };
    }

    if (missingTypes.length) {
      return {
        error: `Custom set is missing: ${missingTypes.join(", ")}.`,
        pool,
        requiredSets,
      };
    }

    return {
      pool,
      requiredSets: requiredSets.map((set) => set.chars),
    };
  }

  const typeSets = types.map((type) => cleanTypeCharacters(type, options));

  return {
    pool: uniqueChars(typeSets.flat().join("")),
    requiredSets: options.requireEveryType ? typeSets : [],
  };
}

function makeRandomPassword(options) {
  const length = clampLength(options.length);
  const { pool, requiredSets, error } = makePool(options);

  if (error) return { password: "", error };
  if (requiredSets.length > length) {
    return {
      password: "",
      error: "Length is too short for the selected requirements.",
    };
  }
  if (options.avoidRepeats && pool.length === 1 && length > 1) {
    return {
      password: "",
      error: "Add more allowed characters to avoid repeats.",
    };
  }

  const chars = [];
  const used = new Set();
  const canStayUnique = options.avoidRepeats && pool.length >= length;

  requiredSets.forEach((set) => {
    const available = canStayUnique ? set.filter((char) => !used.has(char)) : set;
    const chosen = pick(available.length ? available : set);
    chars.push(chosen);
    used.add(chosen);
  });

  if (canStayUnique) {
    const available = pool.filter((char) => !used.has(char));

    while (chars.length < length && available.length) {
      const index = randomInt(available.length);
      const [chosen] = available.splice(index, 1);
      chars.push(chosen);
    }
  }

  while (chars.length < length) {
    let available = pool;
    const previous = chars[chars.length - 1];

    if (options.avoidRepeats && pool.length > 1) {
      available = pool.filter((char) => char !== previous);
    }

    chars.push(pick(available));
  }

  return {
    password: shuffle(chars).join(""),
    error: "",
  };
}

function makePronounceablePassword(options) {
  if (options.customCharset.length || (!options.includeLowercase && !options.includeUppercase)) {
    return null;
  }

  const length = clampLength(options.length);
  const symbolType = CHARACTER_TYPES.find((type) => type.key === "includeSymbols");
  const symbols = cleanTypeCharacters(symbolType, options);
  const suffix = [];

  if (options.includeNumbers) suffix.push(pick(Array.from("0123456789")));
  if (options.includeSymbols) suffix.push(pick(symbols));

  const letterBudget = length - suffix.length;
  if (letterBudget < 2) return null;

  let letters = "";
  while (letters.length < letterBudget) {
    letters += pick(SYLLABLES);
  }
  letters = letters.slice(0, letterBudget);

  if (options.includeUppercase && options.includeLowercase) {
    const chunks = letters.match(/.{1,2}/g) ?? [letters];
    letters = chunks
      .map((chunk, index) => (index % 2 === 0 ? chunk[0].toUpperCase() + chunk.slice(1) : chunk))
      .join("");
  } else if (options.includeUppercase) {
    letters = letters.toUpperCase();
  } else {
    letters = letters.toLowerCase();
  }

  return {
    password: `${letters}${suffix.join("")}`,
    error: "",
  };
}

export function generatePassword(options) {
  const safeOptions = {
    ...DEFAULT_OPTIONS,
    ...options,
    length: clampLength(options.length),
  };

  if (safeOptions.pronounceable) {
    const pronounceablePassword = makePronounceablePassword(safeOptions);
    if (pronounceablePassword) return pronounceablePassword;
  }

  return makeRandomPassword(safeOptions);
}

export function generatePasswords(options, count = 10) {
  const passwords = [];
  let lastError = "";

  for (let index = 0; index < count; index += 1) {
    const result = generatePassword(options);
    if (result.error) {
      lastError = result.error;
      break;
    }
    passwords.push(result.password);
  }

  return {
    passwords,
    error: lastError,
  };
}
