import type { SolutionAnalysis } from "@/types/analysis";

export type AnalyzePayload = {
  code: string;
  language: string;
  leetcode_url?: string;
  problem_statement?: string;
};

export async function analyzeSolution(
  token: string | null,
  payload: AnalyzePayload,
): Promise<SolutionAnalysis> {
  const base = process.env.NEXT_PUBLIC_API_URL;
  if (!base) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${base.replace(/\/$/, "")}/v1/analyze`, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Analysis failed (${res.status})`);
  }

  return res.json() as Promise<SolutionAnalysis>;
}
