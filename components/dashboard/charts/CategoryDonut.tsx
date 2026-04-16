"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ChartOptions
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import type { ExpenseCategory } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS: Record<ExpenseCategory, string> = {
  Food: "rgba(6, 182, 212, 0.75)",
  Transport: "rgba(99, 102, 241, 0.75)",
  Entertainment: "rgba(139, 92, 246, 0.75)",
  Health: "rgba(6, 182, 212, 0.55)",
  Shopping: "rgba(139, 92, 246, 0.55)",
  Bills: "rgba(99, 102, 241, 0.55)"
};

export function CategoryDonut({
  byCategory
}: {
  byCategory: Record<ExpenseCategory, number>;
}) {
  const labels = Object.keys(byCategory) as ExpenseCategory[];
  const values = labels.map((c) => byCategory[c]);

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: labels.map((c) => COLORS[c]),
        borderColor: "rgba(255,255,255,0.08)",
        borderWidth: 2,
        hoverOffset: 8,
        cutout: "70%"
      }
    ]
  };

  const options: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "rgba(248,250,252,0.9)",
          boxWidth: 10,
          usePointStyle: true,
          pointStyle: "circle",
          padding: 16
        }
      },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const label = ctx.label ?? "Category";
            const value = ctx.parsed ?? 0;
            return `${label}: ${formatCurrency(value)}`;
          }
        }
      }
    }
  };

  return <Doughnut data={data} options={options} />;
}

