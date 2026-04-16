"use client";

import { useMemo, useState } from "react";
import { X, Check, Info } from "lucide-react";
import type { Expense, ExpenseCategory } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

const CATEGORIES: ExpenseCategory[] = [
  "Food",
  "Transport",
  "Entertainment",
  "Health",
  "Shopping",
  "Bills"
];

function todayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function ExpenseForm({
  monthlyBudget,
  onSubmit,
  onCancel
}: {
  monthlyBudget: number;
  onSubmit: (expense: Omit<Expense, "id">) => void | Promise<void>;
  onCancel: () => void;
}) {
  const [category, setCategory] = useState<ExpenseCategory>("Food");
  const [amount, setAmount] = useState<string>("12.50");
  const [date, setDate] = useState<string>(todayISO());
  const [description, setDescription] = useState<string>("Lunch");
  const [formError, setFormError] = useState<string | null>(null);

  const parsedAmount = useMemo(() => Number(amount), [amount]);
  const canSubmit =
    Boolean(description.trim()) &&
    Boolean(date) &&
    Number.isFinite(parsedAmount) &&
    parsedAmount > 0;

  return (
    <section className="glass-card rounded-3xl p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-sm font-medium text-slate-50">Add expense</div>
          <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
            <Info className="h-4 w-4" />
            <span>
              This demo uses an in-memory API store (refresh resets data).
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2 text-xs font-medium text-slate-100 ring-1 ring-white/10 transition hover:bg-white/10"
        >
          <X className="h-4 w-4" />
          Close
        </button>
      </div>

      <form
        className="mt-5 grid gap-4 md:grid-cols-4"
        onSubmit={(e) => {
          e.preventDefault();
          setFormError(null);
          if (!canSubmit) {
            setFormError("Please provide a valid amount, date, and description.");
            return;
          }
          onSubmit({
            category,
            amount: parsedAmount,
            date,
            description: description.trim()
          });
        }}
      >
        <label className="space-y-1 text-xs text-slate-300">
          <span>Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
            className="w-full rounded-2xl bg-white/5 px-3 py-2 text-sm text-slate-50 ring-1 ring-white/10 outline-none transition focus:ring-2 focus:ring-accent-teal/50"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1 text-xs text-slate-300">
          <span>Amount</span>
          <input
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full rounded-2xl bg-white/5 px-3 py-2 text-sm text-slate-50 ring-1 ring-white/10 outline-none transition focus:ring-2 focus:ring-accent-teal/50"
          />
        </label>

        <label className="space-y-1 text-xs text-slate-300">
          <span>Date</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-2xl bg-white/5 px-3 py-2 text-sm text-slate-50 ring-1 ring-white/10 outline-none transition focus:ring-2 focus:ring-accent-teal/50"
          />
        </label>

        <label className="space-y-1 text-xs text-slate-300 md:col-span-1">
          <span>Description</span>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What was this for?"
            className="w-full rounded-2xl bg-white/5 px-3 py-2 text-sm text-slate-50 ring-1 ring-white/10 outline-none transition focus:ring-2 focus:ring-accent-teal/50"
          />
        </label>

        <div className="md:col-span-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-slate-400">
              Budget:{" "}
              <span className="font-semibold text-slate-50">
                {formatCurrency(monthlyBudget)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-2xl bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 ring-1 ring-white/10 transition hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!canSubmit}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-accent-teal/90 via-accent-blue/90 to-accent-purple/90 px-4 py-2 text-sm font-semibold text-slate-950 shadow-glass transition hover:brightness-110 hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Check className="h-4 w-4" />
                Save
              </button>
            </div>
          </div>

          {formError ? (
            <div className="mt-3 rounded-2xl bg-rose-500/10 px-3 py-2 text-xs text-rose-200 ring-1 ring-rose-400/20">
              {formError}
            </div>
          ) : null}
        </div>
      </form>
    </section>
  );
}

