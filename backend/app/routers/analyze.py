import logging
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException

from app.auth.clerk import require_user
from app.schemas.analysis import AnalyzeRequest, SolutionAnalysis
from app.services.llm import analyze_submission

log = logging.getLogger(__name__)
router = APIRouter(prefix="/v1", tags=["analyze"])


@router.post("/analyze", response_model=SolutionAnalysis)
async def analyze(
    body: AnalyzeRequest,
    _user_id: Annotated[str, Depends(require_user)],
) -> SolutionAnalysis:
    if not body.code.strip():
        raise HTTPException(status_code=400, detail="code is required")

    try:
        return await analyze_submission(
            code=body.code,
            language=body.language,
            leetcode_url=body.leetcode_url,
            problem_statement=body.problem_statement,
        )
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e)) from e
    except Exception as e:
        log.exception("analyze failed")
        raise HTTPException(status_code=500, detail="Analysis failed") from e
