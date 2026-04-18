from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import interactions
from app.config import Config
from app.database import engine, Base
from app.models import interaction

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title=Config.APP_NAME, debug=Config.DEBUG)

# CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(interactions.router)

@app.get("/")
def root():
    return {"message": "CRM HCP Module API", "status": "running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
