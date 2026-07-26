import { useEffect, useMemo, useState } from "react";
import PasswordDisplay from "./components/PasswordDisplay";
import PasswordHistory from "./components/PasswordHistory";
import PasswordOptions from "./components/PasswordOptions";
import Stats from "./components/Stats";
import StrengthMeter from "./components/StrengthMeter";
import ThemeToggle from "./components/ThemeToggle";
import { usePasswordGenerator } from "./hooks/usePasswordGenerator";
import { calculateStrength } from "./utils/calculateStrength";

const THEME_KEY = "password-generator-theme";

function getInitialTheme() {
  try {
    const storedTheme = localStorage.getItem(THEME_KEY);
    if (storedTheme === "light" || storedTheme === "dark") return storedTheme;
  } catch {
    return "light";
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const {
    options,
    passwords,
    primaryPassword,
    history,
    error,
    copiedPassword,
    updateOption,
    generateAgain,
    copyPassword,
    clearHistory,
  } = usePasswordGenerator();
  const [theme, setTheme] = useState(getInitialTheme);
  const strength = useMemo(() => calculateStrength(primaryPassword), [primaryPassword]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");

    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Theme still works even when storage is unavailable.
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-stone-50 text-zinc-950 transition-colors dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="mb-4 flex items-center justify-end">
          <ThemeToggle
            theme={theme}
            onToggle={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          />
        </header>

        <main className="grid flex-1 gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
          <PasswordOptions options={options} onChange={updateOption} />

          <div className="grid content-start gap-4">
            <PasswordDisplay
              password={primaryPassword}
              copied={copiedPassword}
              onCopy={copyPassword}
              onGenerate={generateAgain}
              error={error}
            />

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
              <div className="grid gap-4">
                <StrengthMeter strength={strength} />
                <Stats strength={strength} />

                <section className="panel p-5" aria-label="Generated passwords">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">Generated Passwords</h2>
                      <p className="muted-text">10 fresh options from the current settings.</p>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    {passwords.map((password) => {
                      const isCopied = copiedPassword === password;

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
                            onClick={() => copyPassword(password)}
                            className="focus-ring inline-flex h-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white px-3 text-xs font-bold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700"
                          >
                            {isCopied ? "Copied" : "Copy"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>

              <PasswordHistory
                history={history}
                copied={copiedPassword}
                onCopy={copyPassword}
                onClear={clearHistory}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
