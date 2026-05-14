import { create } from "zustand";
import type { SolutionAnalysis } from "@/types/analysis";

type AnalysisState = {
  lastAnalysis: SolutionAnalysis | null;
  setLastAnalysis: (a: SolutionAnalysis | null) => void;
};

export const useAnalysisStore = create<AnalysisState>((set) => ({
  lastAnalysis: null,
  setLastAnalysis: (lastAnalysis) => set({ lastAnalysis }),
}));
