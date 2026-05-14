"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const deck = [
  { front: "When does sliding window shrink?", back: "When the constraint is violated (e.g. k distinct chars exceeded).", tag: "Sliding Window" },
  { front: "Two-sum with sorted array?", back: "Two pointers from both ends, move the smaller side toward center.", tag: "Two Pointers" },
  { front: "Binary search monotonicity?", back: "Answer must lie in a range where a predicate flips false→true.", tag: "Binary Search" },
  { front: "Detect cycle in linked list?", back: "Floyd tortoise & hare; meet inside loop if cycle.", tag: "Fast Slow" },
];

export default function FlashcardsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Flashcards</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Auto-generated from analyses — flip mentally, then check the back.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {deck.map((c, i) => (
          <motion.div
            key={c.front}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Card className="glass h-full border-white/10">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base leading-snug">{c.front}</CardTitle>
                  <Badge variant="secondary" className="shrink-0 text-xs">
                    {c.tag}
                  </Badge>
                </div>
                <CardDescription>Tap revise queue to schedule</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{c.back}</CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
