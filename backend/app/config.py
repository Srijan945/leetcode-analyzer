from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    gemini_api_key: str = ""
    gemini_model: str = "gemini-2.5-flash"
    database_url: str | None = None
    cors_origins: str = "http://localhost:3000"
    clerk_issuer: str | None = None
    clerk_jwks_url: str | None = None
    disable_auth: bool = False


settings = Settings()
