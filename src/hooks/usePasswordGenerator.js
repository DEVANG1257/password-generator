import { useCallback, useEffect, useState } from "react";
import { DEFAULT_OPTIONS, generatePasswords } from "../utils/generatePassword";

const OPTIONS_KEY = "password-generator-options";
const HISTORY_KEY = "password-generator-history";

function readStorage(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage can be unavailable in private browsing contexts.
  }
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();
  document.execCommand("copy");
  document.body.removeChild(textArea);
}

export function usePasswordGenerator() {
  const [options, setOptions] = useState(() => ({
    ...DEFAULT_OPTIONS,
    ...readStorage(OPTIONS_KEY, {}),
  }));
  const [passwords, setPasswords] = useState([]);
  const [history, setHistory] = useState(() => readStorage(HISTORY_KEY, []));
  const [error, setError] = useState("");
  const [copiedPassword, setCopiedPassword] = useState("");

  const updateOption = useCallback((key, value) => {
    setOptions((current) => ({
      ...current,
      [key]: value,
    }));
  }, []);

  const generateAgain = useCallback(() => {
    const result = generatePasswords(options, 10);
    setError(result.error);

    if (!result.error) {
      setPasswords(result.passwords);
      setHistory((current) => {
        const merged = [...result.passwords, ...current];
        return Array.from(new Set(merged)).slice(0, 10);
      });
    }
  }, [options]);

  const copyPassword = useCallback(async (password) => {
    try {
      await copyText(password);
      setCopiedPassword(password);
      window.setTimeout(() => setCopiedPassword(""), 1400);
    } catch {
      setError("Copy failed. Select the password and copy it manually.");
    }
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  useEffect(() => {
    writeStorage(OPTIONS_KEY, options);
  }, [options]);

  useEffect(() => {
    writeStorage(HISTORY_KEY, history);
  }, [history]);

  useEffect(() => {
    if (!passwords.length) generateAgain();
  }, [generateAgain, passwords.length]);

  return {
    options,
    passwords,
    primaryPassword: passwords[0] ?? "",
    history,
    error,
    copiedPassword,
    updateOption,
    generateAgain,
    copyPassword,
    clearHistory,
  };
}
