"use client";

import { motion } from "framer-motion";
import { Shuffle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const suggestions = [
  { title: "3Sum variant", pattern: "Two Pointers", difficulty: "Medium" },
  { title: "Minimum window substring", pattern: "Sliding Window", difficulty: "Hard" },
  { title: "Rotated sorted array search", pattern: "Binary Search", difficulty: "Medium" },
];

export default function PracticePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Practice</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Similar and random drills based on weak tags — wire pgvector + embeddings on the backend.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button className="gap-2">
          <Sparkles className="size-4" />
          Similar to last solve
        </Button>
        <Button variant="outline" className="gap-2 border-white/15 bg-transparent">
          <Shuffle className="size-4" />
          Random weak pattern
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {suggestions.map((s, i) => (
          <motion.div
            key={s.title}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Card className="glass border-white/10">
              <CardHeader>
                <CardTitle className="text-base">{s.title}</CardTitle>
                <CardDescription>
                  {s.pattern} · {s.difficulty}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" size="sm" className="w-full">
                  Open on LeetCode
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
