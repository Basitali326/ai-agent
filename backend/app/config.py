from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "Qiyafa AI Assistant"
    APP_VERSION: str = "1.0.0"
    ENVIRONMENT: str = "development"

    OPENAI_API_KEY: str = ""
    OPENAI_MODEL: str = ""

    DATABASE_URL: str = ""

    JWT_SECRET: str = "change-this-to-a-long-random-secret"
    SEED_OWNER_NAME: str = "Qiyafa Owner"
    SEED_OWNER_EMAIL: str = ""
    SEED_OWNER_PASSWORD: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore"
    )


settings = Settings()