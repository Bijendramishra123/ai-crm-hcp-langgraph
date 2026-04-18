from langchain.tools import tool
from app.services.llm_service import llm_service
from app.database import SessionLocal
from app.models.interaction import Interaction
from datetime import datetime
import json

@tool
def log_interaction_tool(hcp_name: str, interaction_text: str) -> str:
    """Log an interaction with an HCP. Extracts key information using LLM."""
    extraction_prompt = f"""
    Extract from this text: hcp_specialty, interaction_type, summary, sentiment.
    Return ONLY JSON format: {{"specialty": "...", "type": "...", "summary": "...", "sentiment": "..."}}
    
    Text: {interaction_text}
    """
    
    try:
        extracted = llm_service.get_sync_response(extraction_prompt)
        data = json.loads(extracted)
    except:
        data = {"specialty": "General", "type": "meeting", "summary": interaction_text[:100], "sentiment": "neutral"}
    
    db = SessionLocal()
    interaction = Interaction(
        hcp_name=hcp_name,
        hcp_specialty=data.get("specialty", "General"),
        interaction_type=data.get("type", "meeting"),
        notes=interaction_text,
        sentiment_score=1.0 if data.get("sentiment") == "positive" else (0.5 if data.get("sentiment") == "neutral" else 0.0),
        follow_up_date=datetime.now()
    )
    db.add(interaction)
    db.commit()
    db.refresh(interaction)
    db.close()
    
    return f"‚úÖ Interaction logged! ID: {interaction.id}\nÌ≥ù Extracted: {data}"
