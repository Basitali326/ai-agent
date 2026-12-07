from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.db import Base, check_db_connection, engine
import app.models  # noqa: F401


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="AI-powered Shopify customer assistant for Qiyafa.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://happy-sky-0350c2900.4.azurestaticapps.net",
    ],
    allow_origin_regex=r"https://.*\.azurestaticapps\.net",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {
        "message": "Welcome to Qiyafa AI Assistant",
        "status": "running"
    }


@app.get("/health")
async def health_check():
    db_ok, db_detail = check_db_connection()
    return {
        "status": "healthy" if db_ok else "degraded",
        "application": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "database": db_detail,
    }