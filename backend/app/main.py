import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routers import analyze as analyze_router

logging.basicConfig(level=logging.INFO)
log = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    if settings.database_url:
        from app.db import models  # noqa: F401 — register metadata
        from app.db.session import init_db

        try:
            await init_db()
            log.info("Database tables ensured")
        except Exception as e:
            log.warning("Could not init database: %s", e)
    yield


app = FastAPI(title="RevDSA API", version="0.1.0", lifespan=lifespan)

origins = [o.strip() for o in settings.cors_origins.split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins or ["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(analyze_router.router)


def create_app() -> FastAPI:
    return app
