import json
import logging
import re
from typing import Any

from google import genai
from google.genai import types

from app.config import settings
from app.schemas.analysis import SolutionAnalysis

log = logging.getLogger(__name__)

SYSTEM = """You are a principal engineer and FAANG interviewer.
Analyze the user's LeetCode-style solution. Respond with ONLY valid JSON matching this shape:
{
  "pattern_used": string,
  "difficulty": "Easy" | "Medium" | "Hard",
  "time_complexity": string (e.g. "O(n)"),
  "space_complexity": string (e.g. "O(1)"),
  "mistakes": string[],
  "edge_cases": string[],
  "optimization_ideas": string[],
  "alternative_approaches": string[],
  "interview_tips": string[],
  "flashcards": { "front": string, "back": string }[],
  "confidence_score": number (0-1),
  "brute_force_summary": string,
  "optimal_approach_summary": string
}

Guidelines:
- Use technical markdown (backticks) for variables and complexities (e.g., `O(n log n)`, `nums[i]`).
- Be concise but high-signal.
- Flashcards: 4–6 items focusing on the "Aha!" moment of the problem.
- brute_force_summary and optimal_approach_summary can use markdown for better readability."""


def _extract_json(text: str) -> dict[str, Any]:
    text = text.strip()
    m = re.search(r"\{[\s\S]*\}", text)
    if not m:
        raise ValueError("No JSON object in model output")
    return json.loads(m.group(0))


async def analyze_submission(
    *,
    code: str,
    language: str,
    leetcode_url: str | None,
    problem_statement: str | None,
) -> SolutionAnalysis:
    if not settings.gemini_api_key:
        raise RuntimeError("GEMINI_API_KEY is not set")

    client = genai.Client(api_key=settings.gemini_api_key)
    user_parts = [
        f"Language: {language}",
        f"LeetCode URL: {leetcode_url or 'not provided'}",
        f"Problem statement:\n{problem_statement or 'not provided'}",
        f"Code:\n```{language}\n{code}\n```",
    ]
    user_msg = "\n\n".join(user_parts)

    response = await client.aio.models.generate_content(
        model=settings.gemini_model,
        contents=user_msg,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM,
            temperature=0.2,
            response_mime_type="application/json",
            response_schema=SolutionAnalysis,
        ),
    )
    raw = response.text or "{}"
    try:
        data = json.loads(raw)
    except json.JSONDecodeError:
        data = _extract_json(raw)

    return SolutionAnalysis.model_validate(data)
