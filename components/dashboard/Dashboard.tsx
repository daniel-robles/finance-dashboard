"use client";

import { useEffect, useMemo, useState } from "react";
import { Wallet, PiggyBank, TrendingUp, Plus } from "lucide-react";
import type { Expense, ExpenseCategory } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { ExpenseForm } from "@/components/dashboard/ExpenseForm";
import { CategoryDonut } from "@/components/dashboard/charts/CategoryDonut";
import { SpendLine } from "@/components/dashboard/charts/SpendLine";
import { TransactionsList } from "@/components/dashboard/TransactionsList";
import { SmartInsights } from "@/components/dashboard/SmartInsights";

const MONTHLY_BUDGET = 2000;

async function fetchExpenses(): Promise<Expense[]> {
  const res = await fetch("/api/expenses", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load expenses");
  const data = (await res.json()) as { expenses: Expense[] };
  return data.expenses;
}

async function createExpense(input: Omit<Expense, "id">): Promise<Expense> {
  const res = await fetch("/api/expenses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  if (!res.ok) throw new Error("Failed to create expense");
  const data = (await res.json()) as { expense: Expense };
  return data.expense;
}

export function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setLoading(true);
        const items = await fetchExpenses();
        if (!active) return;
        setExpenses(items);
        setError(null);
      } catch (e) {
        if (!active) return;
        setError(e instanceof Error ? e.message : "Something went wrong.");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const totalSpent = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  );
  const savings = useMemo(
    () => Math.max(0, MONTHLY_BUDGET - totalSpent),
    [totalSpent]
  );

  const byCategory = useMemo(() => {
    const map: Record<ExpenseCategory, number> = {
      Food: 0,
      Transport: 0,
      Entertainment: 0,
      Health: 0,
      Shopping: 0,
      Bills: 0
    };
    for (const e of expenses) map[e.category] += e.amount;
    return map;
  }, [expenses]);

  const seriesByDate = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of expenses) {
      map.set(e.date, (map.get(e.date) ?? 0) + e.amount);
    }
    return Array.from(map.entries())
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(([date, amount]) => ({ date, amount }));
  }, [expenses]);

  async function onAddExpense(input: Omit<Expense, "id">) {
    const optimistic: Expense = { id: `tmp_${Date.now()}`, ...input };
    setExpenses((prev) => [optimistic, ...prev]);
    setShowForm(false);
    try {
      const created = await createExpense(input);
      setExpenses((prev) => [created, ...prev.filter((e) => e.id !== optimistic.id)]);
    } catch (e) {
      setExpenses((prev) => prev.filter((e) => e.id !== optimistic.id));
      setError(e instanceof Error ? e.message : "Could not add expense.");
      setShowForm(true);
    }
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200 ring-1 ring-white/10">
            <TrendingUp className="h-4 w-4 text-accent-teal" />
            Smart Personal Finance
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-slate-400">
            Track your spending, spot trends, and stay within budget.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="glass hidden items-center gap-2 rounded-2xl px-4 py-3 sm:flex">
            <Wallet className="h-5 w-5 text-slate-200" />
            <div className="text-xs text-slate-400">Monthly budget</div>
            <div className="text-sm font-semibold text-slate-50">
              {formatCurrency(MONTHLY_BUDGET)}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="glass inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-slate-50 transition hover:bg-white/15 hover:shadow-glow"
          >
            <Plus className="h-4 w-4" />
            Add expense
          </button>
        </div>
      </header>

      {error ? (
        <div className="glass rounded-2xl px-4 py-3 text-sm text-rose-200 ring-1 ring-rose-400/30">
          {error}
        </div>
      ) : null}

      {showForm ? (
        <ExpenseForm
          monthlyBudget={MONTHLY_BUDGET}
          onSubmit={onAddExpense}
          onCancel={() => setShowForm(false)}
        />
      ) : null}

      <SummaryCards
        totalSpent={totalSpent}
        monthlyBudget={MONTHLY_BUDGET}
        savings={savings}
      />

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="glass-card rounded-3xl p-5 lg:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-slate-50">
                Spending by category
              </div>
              <div className="text-xs text-slate-400">This month</div>
            </div>
            <PiggyBank className="h-5 w-5 text-accent-purple" />
          </div>
          <div className="mt-4 h-[260px]">
            <CategoryDonut byCategory={byCategory} />
          </div>
        </div>

        <div className="glass-card rounded-3xl p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-slate-50">
                Spending over time
              </div>
              <div className="text-xs text-slate-400">Daily totals</div>
            </div>
            <div className="text-xs text-slate-400">
              Total:{" "}
              <span className="font-semibold text-slate-50">
                {formatCurrency(totalSpent)}
              </span>
            </div>
          </div>
          <div className="mt-4 h-[260px]">
            <SpendLine points={seriesByDate} />
          </div>
        </div>
      </section>

      <SmartInsights expenses={expenses} monthlyBudget={MONTHLY_BUDGET} />

      <section className="glass-card rounded-3xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-slate-50">
              Recent transactions
            </div>
            <div className="text-xs text-slate-400">
              {loading ? "Loading…" : `${expenses.length} total`}
            </div>
          </div>
        </div>
        <div className="mt-4">
          <TransactionsList expenses={expenses} loading={loading} />
        </div>
      </section>
    </div>
  );
}

