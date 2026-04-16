import { ArrowDownRight, Target, Sparkles } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export function SummaryCards({
  totalSpent,
  monthlyBudget,
  savings
}: {
  totalSpent: number;
  monthlyBudget: number;
  savings: number;
}) {
  const progress = Math.min(100, (totalSpent / monthlyBudget) * 100);

  return (
    <section className="grid gap-6 md:grid-cols-3">
      <div className="glass-card rounded-3xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">Total spent</div>
            <div className="mt-1 text-2xl font-semibold text-slate-50">
              {formatCurrency(totalSpent)}
            </div>
          </div>
          <div className="rounded-2xl bg-accent-teal/10 p-3 ring-1 ring-white/10">
            <ArrowDownRight className="h-5 w-5 text-accent-teal" />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Budget usage</span>
            <span className="font-medium text-slate-200">
              {progress.toFixed(0)}%
            </span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-accent-teal to-accent-purple"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">Monthly budget</div>
            <div className="mt-1 text-2xl font-semibold text-slate-50">
              {formatCurrency(monthlyBudget)}
            </div>
          </div>
          <div className="rounded-2xl bg-accent-blue/10 p-3 ring-1 ring-white/10">
            <Target className="h-5 w-5 text-accent-blue" />
          </div>
        </div>

        <div className="mt-4 text-xs text-slate-400">
          Tip: keep spending under{" "}
          <span className="font-semibold text-slate-100">
            {formatCurrency(monthlyBudget * 0.85)}
          </span>{" "}
          to build a buffer.
        </div>
      </div>

      <div className="glass-card rounded-3xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">Estimated savings</div>
            <div className="mt-1 text-2xl font-semibold text-slate-50">
              {formatCurrency(savings)}
            </div>
          </div>
          <div className="rounded-2xl bg-accent-purple/10 p-3 ring-1 ring-white/10">
            <Sparkles className="h-5 w-5 text-accent-purple" />
          </div>
        </div>

        <div className="mt-4 text-xs text-slate-400">
          {savings > 0
            ? "On track for positive savings this month."
            : "You’ve hit the budget—review categories to optimize."}
        </div>
      </div>
    </section>
  );
}

