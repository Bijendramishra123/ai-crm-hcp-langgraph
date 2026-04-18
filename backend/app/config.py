import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    GROQ_API_KEY = os.getenv("GROQ_API_KEY")
    LLM_MODEL = os.getenv("LLM_MODEL", "gemma2-9b-it")
    DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./crm.db")
    APP_NAME = os.getenv("APP_NAME", "CRM HCP Module")
    DEBUG = os.getenv("DEBUG", "True").lower() == "true"
