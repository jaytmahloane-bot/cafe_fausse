import os
from dotenv import load_dotenv

load_dotenv()


class Config:
    """Application configuration, pulled from environment variables."""

    SQLALCHEMY_DATABASE_URI = os.environ.get(
        "DATABASE_URL",
        "postgresql://postgres:postgres@localhost:5432/cafe_fausse",
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    TOTAL_TABLES = int(os.environ.get("TOTAL_TABLES", 30))
