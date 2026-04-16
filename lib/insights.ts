import type { Expense, ExpenseCategory } from "@/lib/types";
import { format, parseISO, startOfMonth, subMonths } from "date-fns";
import { formatCurrency } from "@/lib/utils";

export type InsightSeverity = "good" | "warning" | "alert";
export type InsightIconKey = "TrendingUp" | "AlertCircle" | "Lightbulb" | "Target";

export type Insight = {
  id: string;
  severity: InsightSeverity;
  icon: InsightIconKey;
  title: string;
  message: string;
};

const CATEGORIES: ExpenseCategory[] = [
  "Food",
  "Transport",
  "Entertainment",
  "Health",
  "Shopping",
  "Bills"
];

function sum(items: Expense[]) {
  return items.reduce((acc, e) => acc + e.amount, 0);
}

function byCategory(items: Expense[]) {
  const map: Record<ExpenseCategory, number> = {
    Food: 0,
    Transport: 0,
    Entertainment: 0,
    Health: 0,
    Shopping: 0,
    Bills: 0
  };
  for (const e of items) map[e.category] += e.amount;
  return map;
}

function pctChange(current: number, prev: number) {
  if (prev <= 0) return null;
  return ((current - prev) / prev) * 100;
}

function monthLabel(d: Date) {
  return format(d, "MMM yyyy");
}

export function generateInsights({
  expenses,
  monthlyBudget,
  maxInsights = 4
}: {
  expenses: Expense[];
  monthlyBudget: number;
  maxInsights?: number;
}): Insight[] {
  if (expenses.length === 0) return [];

  const latest = expenses
    .map((e) => parseISO(e.date))
    .reduce((a, b) => (a > b ? a : b));
  const currentMonthStart = startOfMonth(latest);
  const prevMonthStart = startOfMonth(subMonths(currentMonthStart, 1));
  const nextMonthStart = startOfMonth(subMonths(currentMonthStart, -1));

  const current = expenses.filter((e) => {
    const d = parseISO(e.date);
    return d >= currentMonthStart && d < nextMonthStart;
  });
  const prev = expenses.filter((e) => {
    const d = parseISO(e.date);
    return d >= prevMonthStart && d < currentMonthStart;
  });

  const currentTotal = sum(current);
  const prevTotal = sum(prev);
  const currentCat = byCategory(current);
  const prevCat = byCategory(prev);

  const insights: Insight[] = [];

  // Budget usage
  const usage = monthlyBudget > 0 ? currentTotal / monthlyBudget : 0;
  if (usage <= 0.6) {
    insights.push({
      id: "budget_ok",
      severity: "good",
      icon: "Target",
      title: "Budget in great shape",
      message: `You’ve used ${(usage * 100).toFixed(0)}% of your ${formatCurrency(
        monthlyBudget
      )} budget in ${monthLabel(currentMonthStart)}.`
    });
  } else if (usage <= 0.85) {
    insights.push({
      id: "budget_watch",
      severity: "warning",
      icon: "Target",
      title: "Budget watch",
      message: `You’re at ${(usage * 100).toFixed(0)}% of your ${formatCurrency(
        monthlyBudget
      )} budget for ${monthLabel(currentMonthStart)}.`
    });
  } else {
    insights.push({
      id: "budget_alert",
      severity: "alert",
      icon: "AlertCircle",
      title: "Budget risk",
      message: `You’ve used ${(usage * 100).toFixed(0)}% of your ${formatCurrency(
        monthlyBudget
      )} budget in ${monthLabel(currentMonthStart)}. Consider trimming a category this week.`
    });
  }

  // Month over month total spending trend
  if (prev.length > 0) {
    const delta = pctChange(currentTotal, prevTotal);
    if (delta !== null) {
      if (delta <= -10) {
        insights.push({
          id: "mom_down",
          severity: "good",
          icon: "TrendingUp",
          title: "Spending is down month-over-month",
          message: `You spent ${Math.abs(delta).toFixed(0)}% less in ${monthLabel(
            currentMonthStart
          )} vs ${monthLabel(prevMonthStart)}. Nice control.`
        });
      } else if (delta >= 15) {
        insights.push({
          id: "mom_up",
          severity: "warning",
          icon: "TrendingUp",
          title: "Spending is up month-over-month",
          message: `You spent ${delta.toFixed(0)}% more in ${monthLabel(
            currentMonthStart
          )} vs ${monthLabel(prevMonthStart)}.`
        });
      }
    }
  }

  // Biggest category (current month)
  const topCategory = CATEGORIES.map((c) => ({ c, v: currentCat[c] })).sort(
    (a, b) => b.v - a.v
  )[0];
  if (topCategory && topCategory.v > 0) {
    const share = currentTotal > 0 ? (topCategory.v / currentTotal) * 100 : 0;
    insights.push({
      id: "top_category",
      severity: share >= 45 ? "warning" : "good",
      icon: "Lightbulb",
      title: `${topCategory.c} is your top category`,
      message: `${formatCurrency(topCategory.v)} (${share.toFixed(
        0
      )}%) of spending in ${monthLabel(currentMonthStart)}.`
    });
  }

  // Biggest month-over-month category spike
  if (prev.length > 0) {
    const deltas = CATEGORIES.map((c) => {
      const d = pctChange(currentCat[c], prevCat[c]);
      return { c, d, cur: currentCat[c], prev: prevCat[c] };
    })
      .filter((x) => x.d !== null)
      .sort((a, b) => (b.d! > a.d! ? 1 : -1));

    const spike = deltas[0];
    if (spike?.d !== null && spike.d >= 25 && spike.cur > 0) {
      insights.push({
        id: "cat_spike",
        severity: spike.d >= 60 ? "alert" : "warning",
        icon: "AlertCircle",
        title: `${spike.c} jumped vs last month`,
        message: `You spent ${spike.d.toFixed(0)}% more on ${spike.c} in ${monthLabel(
          currentMonthStart
        )} vs ${monthLabel(prevMonthStart)}.`
      });
    }
  }

  // Deduplicate + limit
  const seen = new Set<string>();
  const unique = insights.filter((i) => (seen.has(i.id) ? false : (seen.add(i.id), true)));

  // Basic ranking: alerts first, then warnings, then good.
  const order: Record<InsightSeverity, number> = { alert: 0, warning: 1, good: 2 };
  return unique
    .sort((a, b) => order[a.severity] - order[b.severity])
    .slice(0, maxInsights);
}

