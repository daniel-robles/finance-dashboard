"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  Legend,
  type ChartOptions
} from "chart.js";
import { Line } from "react-chartjs-2";
import { format, parseISO } from "date-fns";
import { formatCurrency } from "@/lib/utils";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  Legend
);

export function SpendLine({
  points
}: {
  points: { date: string; amount: number }[];
}) {
  const labels = points.map((p) => format(parseISO(p.date), "MMM d"));
  const values = points.map((p) => p.amount);

  const data = {
    labels,
    datasets: [
      {
        label: "Spending",
        data: values,
        borderColor: "rgba(6, 182, 212, 0.95)",
        backgroundColor: "rgba(99, 102, 241, 0.16)",
        pointBackgroundColor: "rgba(139, 92, 246, 0.95)",
        pointBorderColor: "rgba(255,255,255,0.15)",
        pointRadius: 3,
        tension: 0.35,
        fill: true
      }
    ]
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (ctx) => formatCurrency(Number(ctx.parsed.y ?? 0))
        }
      }
    },
    scales: {
      x: {
        ticks: { color: "rgba(148,163,184,0.95)" },
        grid: { color: "rgba(255,255,255,0.06)" }
      },
      y: {
        ticks: {
          color: "rgba(148,163,184,0.95)",
          callback: (v) => formatCurrency(Number(v))
        },
        grid: { color: "rgba(255,255,255,0.06)" }
      }
    }
  };

  return <Line data={data} options={options} />;
}

