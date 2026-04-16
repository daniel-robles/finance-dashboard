"use client";

import {
  AlertCircle,
  Lightbulb,
  Target,
  TrendingUp,
  Sparkles
} from "lucide-react";
import type { Expense } from "@/lib/types";
import type { Insight, InsightIconKey, InsightSeverity } from "@/lib/insights";
import { generateInsights } from "@/lib/insights";
import { cn } from "@/lib/utils";

const iconMap: Record<InsightIconKey, React.ComponentType<{ className?: string }>> =
  {
    TrendingUp,
    AlertCircle,
    Lightbulb,
    Target
  };

const severityStyles: Record<
  InsightSeverity,
  { ring: string; glow: string; icon: string; badge: string; bar: string }
> = {
  good: {
    ring: "ring-emerald-400/20",
    glow: "hover:shadow-[0_0_0_1px_rgba(16,185,129,0.20),_0_20px_60px_rgba(16,185,129,0.14)]",
    icon: "text-emerald-300",
    badge: "bg-emerald-400/10 text-emerald-200 ring-1 ring-emerald-400/20",
    bar: "bg-emerald-400/60"
  },
  warning: {
    ring: "ring-amber-400/25",
    glow: "hover:shadow-[0_0_0_1px_rgba(245,158,11,0.22),_0_20px_60px_rgba(245,158,11,0.14)]",
    icon: "text-amber-300",
    badge: "bg-amber-400/10 text-amber-200 ring-1 ring-amber-400/20",
    bar: "bg-amber-400/60"
  },
  alert: {
    ring: "ring-rose-400/25",
    glow: "hover:shadow-[0_0_0_1px_rgba(244,63,94,0.22),_0_20px_60px_rgba(244,63,94,0.14)]",
    icon: "text-rose-300",
    badge: "bg-rose-400/10 text-rose-200 ring-1 ring-rose-400/20",
    bar: "bg-rose-400/70"
  }
};

function severityLabel(sev: InsightSeverity) {
  if (sev === "good") return "Good";
  if (sev === "warning") return "Warning";
  return "Alert";
}

function InsightCard({ insight }: { insight: Insight }) {
  const styles = severityStyles[insight.severity];
  const Icon = iconMap[insight.icon];

  return (
    <div
      className={cn(
        "glass-card relative overflow-hidden rounded-3xl p-5 ring-1",
        styles.ring,
        styles.glow
      )}
    >
      <div className={cn("absolute left-0 top-0 h-full w-1", styles.bar)} />

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-semibold", styles.badge)}>
              {severityLabel(insight.severity)}
            </span>
          </div>
          <div className="mt-2 text-sm font-semibold text-slate-50">
            {insight.title}
          </div>
          <div className="mt-1 text-xs leading-relaxed text-slate-400">
            {insight.message}
          </div>
        </div>

        <div className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl">
          <Icon className={cn("h-5 w-5", styles.icon)} />
        </div>
      </div>
    </div>
  );
}

export function SmartInsights({
  expenses,
  monthlyBudget
}: {
  expenses: Expense[];
  monthlyBudget: number;
}) {
  const insights = generateInsights({ expenses, monthlyBudget, maxInsights: 4 });

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-50">
            <Sparkles className="h-4 w-4 text-accent-blue" />
            Smart Insights
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Rule-based analysis (AI-like tips) from your transactions.
          </div>
        </div>
      </div>

      {insights.length === 0 ? (
        <div className="glass-card rounded-3xl p-5">
          <div className="text-sm font-semibold text-slate-50">No insights yet</div>
          <div className="mt-1 text-xs text-slate-400">
            Add a few transactions to generate contextual tips.
          </div>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {insights.map((i) => (
            <InsightCard key={i.id} insight={i} />
          ))}
        </div>
      )}
    </section>
  );
}

