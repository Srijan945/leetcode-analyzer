"use client";

import { CodeEditor } from "@/components/code-editor";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  code: string;
  onCodeChange: (v: string) => void;
  language: string;
};

export function UploadCodePanel({ code, onCodeChange, language }: Props) {
  return (
    <Card className="glass flex h-full min-h-[280px] flex-col border-white/10 md:min-h-[320px] md:rounded-r-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Code</CardTitle>
        <CardDescription className="text-xs">Monaco editor with syntax highlighting</CardDescription>
      </CardHeader>
      <CardContent className="min-h-0 flex-1 px-2 pb-4">
        <div className="h-full min-h-[220px] overflow-hidden rounded-lg border border-white/10 bg-[#0d1117] dark:bg-black/40 md:min-h-[280px]">
          <CodeEditor
            value={code}
            onChange={onCodeChange}
            language={language}
            className="h-[min(45vh,360px)] md:h-[min(62vh,520px)]"
          />
        </div>
      </CardContent>

    </Card>
  );
}
