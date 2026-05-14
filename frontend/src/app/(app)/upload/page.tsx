"use client";

import { useAuth } from "@clerk/nextjs";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useState } from "react";
import { Group, Panel, Separator as PanelSeparator } from "react-resizable-panels";
import { AnalysisResult } from "@/components/analysis-result";
import { Label } from "@/components/ui/label";
import { UploadCodePanel } from "@/components/upload-code-panel";
import { UploadFormPanel } from "@/components/upload-form-panel";
import { analyzeSolution } from "@/lib/api";
import { useAnalysisStore } from "@/stores/analysis-store";

const defaultCode = `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        complement = target - n
        if complement in seen:
            return [seen[complement], i]
        seen[n] = i
    return []
`;

export default function UploadPage() {
  const { getToken } = useAuth();
  const [code, setCode] = useState(defaultCode);
  const [language, setLanguage] = useState("python");
  const [url, setUrl] = useState("");
  const [statement, setStatement] = useState("");
  const lastAnalysis = useAnalysisStore((s) => s.lastAnalysis);
  const setLastAnalysis = useAnalysisStore((s) => s.setLastAnalysis);

  const mutation = useMutation({
    mutationFn: async () => {
      const token = await getToken();
      return analyzeSolution(token, {
        code,
        language,
        leetcode_url: url || undefined,
        problem_statement: statement || undefined,
      });
    },
    onSuccess: (data) => setLastAnalysis(data),
  });

  const err =
    mutation.isError &&
    ((mutation.error as Error).message ||
      "Could not reach the API. Check NEXT_PUBLIC_API_URL and backend logs.");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Upload solution</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Paste your LeetCode submission, then run a structured AI review tuned for interviews.
        </p>
      </div>

      <div className="flex flex-col gap-6 md:hidden">
        <UploadFormPanel
          language={language}
          onLanguageChange={setLanguage}
          url={url}
          onUrlChange={setUrl}
          statement={statement}
          onStatementChange={setStatement}
          onAnalyze={() => mutation.mutate()}
          isPending={mutation.isPending}
          canSubmit={!!code.trim()}
          errorMessage={err ? String(err) : null}
        />
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">
            Solution Code
          </Label>
          <UploadCodePanel code={code} onCodeChange={setCode} language={language} />
        </div>
      </div>

      <Group
        orientation="horizontal"
        className="hidden min-h-[600px] rounded-2xl border border-white/10 md:flex"
      >
        <Panel id="meta" defaultSize={32} minSize={25} className="min-w-0">
          <UploadFormPanel
            language={language}
            onLanguageChange={setLanguage}
            url={url}
            onUrlChange={setUrl}
            statement={statement}
            onStatementChange={setStatement}
            onAnalyze={() => mutation.mutate()}
            isPending={mutation.isPending}
            canSubmit={!!code.trim()}
            errorMessage={err ? String(err) : null}
          />
        </Panel>
        <PanelSeparator className="group relative w-2 shrink-0 bg-transparent">
          <span className="pointer-events-none absolute inset-y-10 left-1/2 w-1 -translate-x-1/2 rounded-full bg-border transition-colors group-hover:bg-primary/50 group-active:bg-primary" />
        </PanelSeparator>
        <Panel id="editor" minSize={45} className="min-w-0">
          <UploadCodePanel code={code} onCodeChange={setCode} language={language} />
        </Panel>
      </Group>

      {lastAnalysis && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative pt-8"
        >
          <div className="absolute inset-x-0 top-0 flex items-center justify-center">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight">Latest analysis</h2>
            <div className="h-px flex-1 bg-white/5 ml-4 hidden sm:block" />
          </div>
          <AnalysisResult data={lastAnalysis} />
        </motion.section>
      )}

    </div>
  );
}
