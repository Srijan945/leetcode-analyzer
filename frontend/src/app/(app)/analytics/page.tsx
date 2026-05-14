"use client";

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { PatternHeatmap } from "@/components/pattern-heatmap";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { patternMastery } from "@/lib/mock-dashboard";

const pie = [
  { name: "Graph", value: 18 },
  { name: "DP", value: 24 },
  { name: "Greedy", value: 14 },
  { name: "Trees", value: 22 },
  { name: "Other", value: 22 },
];

const COLORS = [
  "oklch(0.55 0.2 264)",
  "oklch(0.65 0.18 200)",
  "oklch(0.7 0.15 145)",
  "oklch(0.72 0.14 300)",
  "oklch(0.5 0.02 260)",
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Pattern mix and mastery — backed by PostgreSQL once ingestion is enabled.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="glass border-white/10">
          <CardHeader>
            <CardTitle>Time by pattern family</CardTitle>
            <CardDescription>Where your reps go</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pie} dataKey="value" nameKey="name" innerRadius={56} outerRadius={88} paddingAngle={2}>
                  {pie.map((entry, i) => (
                    <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="glass border-white/10">
          <CardHeader>
            <CardTitle>Weak signals</CardTitle>
            <CardDescription>Heatmap of estimated mastery</CardDescription>
          </CardHeader>
          <CardContent>
            <PatternHeatmap cells={patternMastery} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
