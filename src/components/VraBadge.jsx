import React from "react";

const STATUS_MAP = {
  STRONG: { ar: "قوية", color: "text-emerald-400", border: "border-emerald-500/30", bg: "bg-emerald-500/10", dot: "bg-emerald-400", bar: "bg-emerald-400" },
  STABLE: { ar: "مستقرة", color: "text-sky-400", border: "border-sky-500/30", bg: "bg-sky-500/10", dot: "bg-sky-400", bar: "bg-sky-400" },
  CAUTION: { ar: "حذر", color: "text-amber-400", border: "border-amber-500/30", bg: "bg-amber-500/10", dot: "bg-amber-400", bar: "bg-amber-400" },
  ALERT: { ar: "خطر", color: "text-rose-400", border: "border-rose-500/30", bg: "bg-rose-500/10", dot: "bg-rose-400", bar: "bg-rose-400" },
};

function resolveStatus(score) {
  if (score >= 75) return STATUS_MAP.STRONG;
  if (score >= 55) return STATUS_MAP.STABLE;
  if (score >= 35) return STATUS_MAP.CAUTION;
  return STATUS_MAP.ALERT;
}

export default function VraBadge({ score = 78, delta = 2.4, portfolioState, metrics = { v: 82, r: 70, a: 79, p: 81 } }) {
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const status = portfolioState ? STATUS_MAP[portfolioState] : resolveStatus(clamped);
  const isUp = delta >= 0;

  return (
    <div dir="ltr" className={`w-full max-w-[280px] rounded-2xl border ${status.border} bg-zinc-950/85 backdrop-blur-md p-4 text-zinc-100 shadow-lg`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold tracking-widest text-zinc-400">VRA</span>
        <span className={`inline-flex items-center gap-1.5 rounded-full border ${status.border} ${status.bg} px-2.5 py-0.5 text-[11px] font-medium ${status.color}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
          {status.ar}
        </span>
      </div>
      <div className="flex items-baseline justify-between mb-3">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold tracking-tight tabular-nums">{clamped}</span>
          <span className="text-xs text-zinc-500">/100</span>
        </div>
        <span className={`text-xs font-semibold tabular-nums ${isUp ? "text-emerald-400" : "text-rose-400"}`}>
          {isUp ? "▲" : "▼"} {Math.abs(delta).toFixed(1)}
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden mb-3">
        <div className={`h-full rounded-full transition-all duration-500 ${status.bar}`} style={{ width: `${clamped}%` }} />
      </div>
      <div className="grid grid-cols-4 gap-1.5 text-center border-t border-zinc-800/80 pt-2.5">
        {[{ k: "V", val: metrics.v }, { k: "R", val: metrics.r }, { k: "A", val: metrics.a }, { k: "P", val: metrics.p }].map((item) => (
          <div key={item.k} className="rounded-lg bg-zinc-900/80 py-1">
            <div className="text-[10px] text-zinc-500">{item.k}</div>
            <div className="text-xs font-semibold tabular-nums text-zinc-200">{item.val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
