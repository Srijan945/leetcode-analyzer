"use client";

import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { SolutionAnalysis } from "@/types/analysis";

function MarkdownContent({ content, className = "" }: { content: string; className?: string }) {
  return (
    <div className={`prose prose-sm prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-black/20 ${className}`}>
      <ReactMarkdown
        components={{
          p: ({ node, ...props }) => <p className="mb-0 last:mb-0" {...props} />,
          code: ({ node, ...props }) => (
            <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-xs text-primary" {...props} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold tracking-tight text-foreground/90">{title}</h4>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/40" />
            <MarkdownContent content={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AnalysisResult({ data }: { data: SolutionAnalysis }) {
  const score = Math.round((data.confidence_score ?? 0.75) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="space-y-6"
    >
      {/* Overview Stats */}
      <div className="glass grid gap-6 rounded-2xl border border-white/10 p-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70">
            Primary Pattern
          </p>
          <div className="flex items-baseline gap-2">
            <p className="text-xl font-bold tracking-tight text-foreground">
              {data.pattern_used || "—"}
            </p>
            <Badge variant="outline" className="bg-primary/5 text-[10px] font-semibold uppercase">
              {data.difficulty || "Unknown"}
            </Badge>
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70">
            Complexity Analysis
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-muted-foreground">Time:</span>
              <code className="text-xs font-bold text-primary">{data.time_complexity}</code>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-muted-foreground">Space:</span>
              <code className="text-xs font-bold text-primary">{data.space_complexity}</code>
            </div>
          </div>
        </div>

        <div className="space-y-2 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70">
              AI Confidence
            </p>
            <span className="text-xs font-bold text-foreground">{score}%</span>
          </div>
          <Progress value={score} className="h-1.5" />
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList
          variant="line"
          className="glass mb-6 flex h-auto w-full items-center justify-start gap-1 overflow-x-auto bg-transparent p-1 no-scrollbar sm:w-auto"
        >
          <TabsTrigger value="overview" className="px-4 py-2">Overview</TabsTrigger>
          <TabsTrigger value="interview" className="px-4 py-2">Interview</TabsTrigger>
          <TabsTrigger value="flashcards" className="px-4 py-2">
            Flashcards
            <Badge variant="secondary" className="ml-2 bg-white/5 text-[10px]">
              {data.flashcards?.length ?? 0}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-0 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {(data.brute_force_summary || data.optimal_approach_summary) && (
            <div className="grid gap-4 md:grid-cols-2">
              {data.brute_force_summary && (
                <Card className="glass-strong border-white/10">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-bold text-foreground/90">Brute Force</CardTitle>
                    <CardDescription className="text-xs">Baseline implementation</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-muted-foreground">
                    <MarkdownContent content={data.brute_force_summary} />
                  </CardContent>
                </Card>
              )}
              {data.optimal_approach_summary && (
                <Card className="glass-strong border-white/10 ring-1 ring-primary/20">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-bold text-primary">Optimal Approach</CardTitle>
                    <CardDescription className="text-xs text-primary/70">Recommended for interviews</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-muted-foreground">
                    <MarkdownContent content={data.optimal_approach_summary} />
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-8">
              <ListSection title="Common Mistakes" items={data.mistakes} />
              <ListSection title="Crucial Edge Cases" items={data.edge_cases} />
            </div>
            <div className="space-y-8">
              <ListSection title="Optimization Ideas" items={data.optimization_ideas} />
              <ListSection title="Alternative Approaches" items={data.alternative_approaches} />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="interview" className="mt-0 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <Card className="glass border-white/10">
            <CardHeader>
              <CardTitle className="text-lg">Interview Strategy</CardTitle>
              <CardDescription>Tips for explaining this solution to an interviewer</CardDescription>
            </CardHeader>
            <CardContent>
              <ListSection title="Communication Tips" items={data.interview_tips} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="flashcards" className="mt-0 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(data.flashcards ?? []).map((fc, i) => (
              <Card key={i} className="glass group border-white/10 transition-colors hover:border-primary/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-xs font-bold leading-relaxed text-foreground/90">
                    {fc.front}
                  </CardTitle>
                </CardHeader>
                <Separator className="opacity-50" />
                <CardContent className="pt-4">
                  <MarkdownContent
                    content={fc.back}
                    className="text-xs leading-relaxed text-muted-foreground group-hover:text-foreground/80"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}

