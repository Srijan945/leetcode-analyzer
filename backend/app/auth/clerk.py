import logging
from typing import Annotated

import jwt
from fastapi import Header, HTTPException
from jwt import PyJWKClient

from app.config import settings

log = logging.getLogger(__name__)
_jwk_client: PyJWKClient | None = None


def _jwks_url() -> str | None:
    if settings.clerk_jwks_url:
        return settings.clerk_jwks_url
    if settings.clerk_issuer:
        return settings.clerk_issuer.rstrip("/") + "/.well-known/jwks.json"
    return None


async def require_user(
    authorization: Annotated[str | None, Header()] = None,
) -> str:
    if settings.disable_auth:
        return "dev-user"

    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing bearer token")

    token = authorization.removeprefix("Bearer ").strip()
    jwks = _jwks_url()
    if not jwks:
        log.warning("Clerk JWKS not configured; set CLERK_ISSUER or CLERK_JWKS_URL")
        raise HTTPException(status_code=500, detail="Auth not configured on server")

    global _jwk_client
    if _jwk_client is None:
        _jwk_client = PyJWKClient(jwks, cache_keys=True)

    try:
        signing_key = _jwk_client.get_signing_key_from_jwt(token)
        if settings.clerk_issuer:
            payload = jwt.decode(
                token,
                signing_key.key,
                algorithms=["RS256"],
                issuer=settings.clerk_issuer,
                options={"verify_aud": False},
            )
        else:
            payload = jwt.decode(
                token,
                signing_key.key,
                algorithms=["RS256"],
                options={"verify_iss": False, "verify_aud": False},
            )
    except jwt.PyJWTError as e:
        log.error(f"JWT decode error: {e}")
        raise HTTPException(status_code=401, detail=f"Invalid token: {e}") from e

    sub = payload.get("sub")
    if not sub:
        raise HTTPException(status_code=401, detail="Invalid token payload")
    return str(sub)
