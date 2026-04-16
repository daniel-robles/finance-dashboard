import { format, parseISO } from "date-fns";
import { Receipt } from "lucide-react";
import type { Expense } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";

const categoryTone: Record<
  Expense["category"],
  { bg: string; text: string; ring: string }
> = {
  Food: { bg: "bg-accent-teal/10", text: "text-slate-100", ring: "ring-white/10" },
  Transport: {
    bg: "bg-accent-blue/10",
    text: "text-slate-100",
    ring: "ring-white/10"
  },
  Entertainment: {
    bg: "bg-accent-purple/10",
    text: "text-slate-100",
    ring: "ring-white/10"
  },
  Health: {
    bg: "bg-accent-teal/10",
    text: "text-slate-100",
    ring: "ring-white/10"
  },
  Shopping: {
    bg: "bg-accent-purple/10",
    text: "text-slate-100",
    ring: "ring-white/10"
  },
  Bills: { bg: "bg-accent-blue/10", text: "text-slate-100", ring: "ring-white/10" }
};

export function TransactionsList({
  expenses,
  loading
}: {
  expenses: Expense[];
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="grid gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-14 rounded-2xl bg-white/5 ring-1 ring-white/10"
          />
        ))}
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="rounded-2xl bg-white/5 px-4 py-10 text-center ring-1 ring-white/10">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
          <Receipt className="h-5 w-5 text-slate-200" />
        </div>
        <div className="mt-3 text-sm font-medium text-slate-50">
          No transactions yet
        </div>
        <div className="mt-1 text-xs text-slate-400">
          Add an expense to see it appear here.
        </div>
      </div>
    );
  }

  const items = [...expenses].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 10);

  return (
    <div className="grid gap-2">
      {items.map((e) => {
        const tone = categoryTone[e.category];
        return (
          <div
            key={e.id}
            className="flex flex-col gap-2 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 transition hover:bg-white/10 hover:shadow-glow sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1",
                    tone.bg,
                    tone.text,
                    tone.ring
                  )}
                >
                  {e.category}
                </span>
                <span className="truncate text-sm font-medium text-slate-50">
                  {e.description}
                </span>
              </div>
              <div className="mt-1 text-xs text-slate-400">
                {format(parseISO(e.date), "MMM d, yyyy")}
              </div>
            </div>

            <div className="text-sm font-semibold text-slate-50">
              {formatCurrency(e.amount)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

