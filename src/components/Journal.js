import React, { useEffect, useState } from "react";
import { journal } from "../data";

const MINUS = "−";

/** 12000 → "120.00", integer maths only. */
const amount = (halalas) => {
  const abs = Math.abs(halalas);
  return `${Math.floor(abs / 100).toLocaleString("en-US")}.${String(abs % 100).padStart(2, "0")}`;
};
const signed = (h) => (h === 0 ? amount(0) : `${h > 0 ? "+" : MINUS}${amount(h)}`);

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * The hero's one animated moment: the journal entry writes itself line by line and the running balance
 * swings away from zero and back, landing on 0.00 under a double rule, the way an accountant closes a total.
 */
const Journal = () => {
  const total = journal.lines.length;
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? total : 0));

  useEffect(() => {
    if (shown >= total) return undefined;
    const t = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 700 : 650);
    return () => clearTimeout(t);
  }, [shown, total]);

  const balance = journal.lines.slice(0, shown).reduce((sum, l) => sum + l.amount, 0);
  const done = shown === total;

  return (
    <figure className="w-full">
      <div className="rounded-xl border border-rule bg-surface shadow-[0_1px_0_rgb(var(--rule)),0_18px_40px_-24px_rgb(var(--ink)/0.35)]">
        <div className="flex items-baseline justify-between gap-4 border-b-2 border-ink px-5 pb-3 pt-4">
          <p className="font-semibold">{journal.title}</p>
          <p className="whitespace-nowrap text-sm text-muted">{journal.reference}</p>
        </div>

        <ol className="ledger-ruled px-5" aria-label="Journal lines">
          {journal.lines.map((line, i) => (
            <li
              key={line.account}
              className={`flex h-11 items-center justify-between gap-4 ${i < shown ? "ledger-line" : "invisible"}`}
              aria-hidden={i >= shown}
            >
              <span>{line.account}</span>
              <span className={`font-mono tabular-nums ${line.amount < 0 ? "text-debit" : "text-credit"}`}>{signed(line.amount)}</span>
            </li>
          ))}
        </ol>

        <div className="flex items-center justify-between gap-4 px-5 pb-4 pt-2" aria-live="polite">
          <span className="font-semibold">Balance</span>
          <span className="flex items-center gap-2">
            <span
              className={`double-rule font-mono text-lg font-medium tabular-nums transition-colors ${
                balance === 0 ? "text-ink" : balance < 0 ? "text-debit" : "text-credit"
              }`}
            >
              {signed(balance)}
            </span>
            <span
              className={`inline-flex h-6 items-center rounded-full bg-credit px-2 text-xs font-semibold text-paper transition-opacity duration-500 ${
                done ? "opacity-100" : "opacity-0"
              }`}
            >
              Balanced
            </span>
          </span>
        </div>
      </div>
      <figcaption className="mt-3 max-w-md text-sm text-muted">{journal.caption}</figcaption>
    </figure>
  );
};

export default Journal;
