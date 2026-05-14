"use client";

import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  language: string;
  onLanguageChange: (v: string) => void;
  url: string;
  onUrlChange: (v: string) => void;
  statement: string;
  onStatementChange: (v: string) => void;
  onAnalyze: () => void;
  isPending: boolean;
  canSubmit: boolean;
  errorMessage?: string | null;
};

export function UploadFormPanel({
  language,
  onLanguageChange,
  url,
  onUrlChange,
  statement,
  onStatementChange,
  onAnalyze,
  isPending,
  canSubmit,
  errorMessage,
}: Props) {
  return (
    <Card className="glass h-full border-white/10 md:rounded-l-2xl md:border-r">
      <CardHeader>
        <CardTitle className="text-base">Problem meta</CardTitle>
        <CardDescription>Link, statement, and language</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="space-y-2">
          <Label htmlFor="lang">Language</Label>
          <Select value={language} onValueChange={(v) => onLanguageChange(v ?? "python")}>
            <SelectTrigger className="w-full" id="lang">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="python">Python</SelectItem>
              <SelectItem value="java">Java</SelectItem>
              <SelectItem value="cpp">C++</SelectItem>
              <SelectItem value="javascript">JavaScript</SelectItem>
              <SelectItem value="go">Go</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="url">LeetCode URL</Label>
          <Input
            id="url"
            placeholder="https://leetcode.com/problems/..."
            value={url}
            onChange={(e) => onUrlChange(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="stmt">Problem statement (optional)</Label>
          <Textarea
            id="stmt"
            placeholder="Paste the prompt for richer feedback…"
            value={statement}
            onChange={(e) => onStatementChange(e.target.value)}
            className="min-h-[120px] resize-y"
          />
        </div>
        <Button
          className="mt-auto w-full gap-2"
          size="lg"
          disabled={isPending || !canSubmit}
          onClick={onAnalyze}
        >
          {isPending ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
          Analyze solution
        </Button>
        {errorMessage && <p className="text-sm text-destructive">{errorMessage}</p>}
      </CardContent>
    </Card>
  );
}
