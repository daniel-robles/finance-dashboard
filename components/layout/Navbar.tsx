"use client";

import { TrendingUp, Sparkles } from "lucide-react";

export function Navbar() {
  return (
    <div className="sticky top-0 z-30 -mx-4 mb-8 border-b border-white/10 bg-navy-950/40 backdrop-blur-xl">
      <div className="navbar-glow pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="glass flex h-10 w-10 items-center justify-center rounded-2xl">
            <TrendingUp className="h-5 w-5 text-accent-teal" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight text-slate-50">
              Smart Finance
            </div>
            <div className="text-xs text-slate-400">
              Premium glass dashboard
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs text-slate-200 ring-1 ring-white/10 sm:flex">
          <Sparkles className="h-4 w-4 text-accent-purple" />
          Electric • Purple • Teal
        </div>
      </div>
    </div>
  );
}

