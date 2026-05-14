"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const due = [
  { title: "Merge K sorted lists — heapify", due: "Today", ease: 0.62 },
  { title: "Word break — DP states", due: "Today", ease: 0.41 },
  { title: "Course schedule — topo sort", due: "Tomorrow", ease: 0.55 },
];

export default function RevisionPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Revision queue</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Spaced repetition due list — connect the API to persist real schedules.
        </p>
      </div>
      <div className="space-y-3">
        {due.map((item, i) => (
          <motion.div
            key={item.title}
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Card className="glass border-white/10">
              <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-2">
                <div>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <CardDescription>Due: {item.due}</CardDescription>
                </div>
                <Button size="sm">Review</Button>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Retention estimate</span>
                  <span>{Math.round(item.ease * 100)}%</span>
                </div>
                <Progress value={item.ease * 100} className="h-1.5" />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
