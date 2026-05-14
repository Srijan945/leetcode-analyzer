from pydantic import BaseModel, Field


class FlashcardItem(BaseModel):
    front: str
    back: str
    tags: list[str] = Field(default_factory=list)


class AnalyzeRequest(BaseModel):
    code: str
    language: str
    leetcode_url: str | None = None
    problem_statement: str | None = None


class SolutionAnalysis(BaseModel):
    pattern_used: str
    difficulty: str
    time_complexity: str
    space_complexity: str
    mistakes: list[str]
    edge_cases: list[str]
    optimization_ideas: list[str]
    alternative_approaches: list[str]
    interview_tips: list[str]
    flashcards: list[FlashcardItem]
    confidence_score: float = Field(ge=0, le=1, default=0.75)
    brute_force_summary: str = ""
    optimal_approach_summary: str = ""
