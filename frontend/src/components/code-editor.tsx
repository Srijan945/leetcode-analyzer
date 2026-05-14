"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const Monaco = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <Skeleton className="h-full min-h-[320px] w-full rounded-lg" />,
});

type Props = {
  value: string;
  onChange: (v: string) => void;
  language: string;
  className?: string;
};

const monacoLang: Record<string, string> = {
  java: "java",
  python: "python",
  cpp: "cpp",
  javascript: "javascript",
  go: "go",
};

export function CodeEditor({ value, onChange, language, className }: Props) {
  const { resolvedTheme } = useTheme();
  const monacoLanguage = monacoLang[language] ?? "plaintext";

  const theme = useMemo(
    () => (resolvedTheme === "dark" ? "vs-dark" : "light"),
    [resolvedTheme],
  );

  return (
    <div className={className}>
      <Monaco
        height="100%"
        language={monacoLanguage}
        theme={theme}
        value={value}
        onChange={(v) => onChange(v ?? "")}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          scrollBeyondLastLine: false,
          wordWrap: "on",
          padding: { top: 12, bottom: 12 },
          automaticLayout: true,
        }}
      />
    </div>
  );
}
