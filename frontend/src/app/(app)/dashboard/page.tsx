"use client";

import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PatternHeatmap } from "@/components/pattern-heatmap";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  dashboardStats,
  patternMastery,
  revisionConsistency,
  weeklySolved,
} from "@/lib/mock-dashboard";

const statMotion = {
  initial: false as const,
  animate: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your revision cockpit — patterns, consistency, and momentum at a glance.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[
          { label: "Problems solved", value: dashboardStats.totalSolved, hint: "All-time tracked" },
          { label: "Flashcards due today", value: dashboardStats.dueToday, hint: "Spaced repetition" },
          { label: "Strongest pattern", value: dashboardStats.strongest, hint: "By review accuracy" },
          { label: "Weakest pattern", value: dashboardStats.weakest, hint: "Focus area" },
          { label: "Revision streak", value: `${dashboardStats.streak}d`, hint: "Keep the chain" },
          { label: "AI learning score", value: dashboardStats.learningScore, hint: "Composite signal" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            {...statMotion}
            transition={{ delay: i * 0.05, duration: 0.25 }}
          >
            <Card className="glass h-full border-white/10">
              <CardHeader className="pb-2">
                <CardDescription>{s.label}</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums">{s.value}</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">{s.hint}</CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="glass border-white/10">
          <CardHeader>
            <CardTitle>Problems solved / week</CardTitle>
            <CardDescription>Rolling study volume</CardDescription>
          </CardHeader>
          <CardContent className="h-64 pl-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklySolved}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
                <XAxis dataKey="week" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="count" fill="oklch(0.55 0.2 264)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass border-white/10">
          <CardHeader>
            <CardTitle>Revision consistency</CardTitle>
            <CardDescription>Minutes reviewed (sample week)</CardDescription>
          </CardHeader>
          <CardContent className="h-64 pl-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revisionConsistency}>
                <defs>
                  <linearGradient id="fillRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.55 0.2 264)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="oklch(0.55 0.2 264)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
                <XAxis dataKey="day" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="minutes"
                  stroke="oklch(0.55 0.2 264)"
                  fill="url(#fillRev)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="glass border-white/10">
        <CardHeader>
          <CardTitle>Pattern mastery heatmap</CardTitle>
          <CardDescription>Estimated mastery from reviews & solves</CardDescription>
        </CardHeader>
        <CardContent>
          <PatternHeatmap cells={patternMastery} />
        </CardContent>
      </Card>

      <Card className="glass border-white/10">
        <CardHeader>
          <CardTitle>Trend</CardTitle>
          <CardDescription>Weekly revision minutes vs. new solves</CardDescription>
        </CardHeader>
        <CardContent className="h-72 pl-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={weeklySolved.map((w, i) => ({
                week: w.week,
                solved: w.count,
                minutes: revisionConsistency[i % revisionConsistency.length].minutes,
              }))}
            >
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/60" />
              <XAxis dataKey="week" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
              <YAxis yAxisId="left" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--popover)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                }}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="solved"
                stroke="oklch(0.65 0.18 200)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="minutes"
                stroke="oklch(0.72 0.14 264)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
