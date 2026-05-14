export type FlashcardItem = {
  front: string;
  back: string;
  tags?: string[];
};

export type SolutionAnalysis = {
  pattern_used: string;
  difficulty: string;
  time_complexity: string;
  space_complexity: string;
  mistakes: string[];
  edge_cases: string[];
  optimization_ideas: string[];
  alternative_approaches: string[];
  interview_tips: string[];
  flashcards: FlashcardItem[];
  confidence_score?: number;
  brute_force_summary?: string;
  optimal_approach_summary?: string;
};
