##  Project Overview
An AI-powered Customer Relationship Management system for Healthcare Professionals (HCPs) with LangGraph agent integration.

##  Tech Stack
- **Frontend:** React 18 + Redux
- **Backend:** FastAPI (Python)
- **AI Framework:** LangGraph
- **LLM:** Groq (gemma2-9b-it)
- **Database:** SQLite

##  Features
- Structured form for logging HCP interactions
- AI-powered chat interface using LangGraph
- 5 LangGraph tools for sales activities
- Responsive modern UI
- CRUD operations for interactions

## Installation

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/Scripts/activate  # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000