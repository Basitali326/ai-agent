
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "Qiyafa AI Assistant"
    APP_VERSION: str = "1.0.0"
    ENVIRONMENT: str = "development"

    OPENAI_API_KEY: str = ""
    OPENAI_MODEL: str = ""

    DATABASE_URL: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore"
    )


settings = Settings()
