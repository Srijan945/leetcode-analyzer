"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Cell = { label: string; value: number };

function accent(v: number) {
  if (v >= 0.75) return "border-l-emerald-500";
  if (v >= 0.55) return "border-l-primary";
  if (v >= 0.4) return "border-l-amber-500";
  return "border-l-rose-500";
}

export function PatternHeatmap({ cells }: { cells: Cell[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {cells.map((c, i) => (
        <motion.div
          key={c.label}
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.03 }}
          className={cn(
            "glass flex flex-col justify-between rounded-xl border border-white/10 border-l-4 bg-card/40 p-3",
            accent(c.value),
          )}
        >
          <span className="text-xs font-medium text-muted-foreground">{c.label}</span>
          <span className="text-lg font-semibold tabular-nums text-foreground">
            {Math.round(c.value * 100)}%
          </span>
        </motion.div>
      ))}
    </div>
  );
}
