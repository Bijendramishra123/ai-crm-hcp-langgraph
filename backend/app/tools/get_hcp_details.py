from langchain.tools import tool
from app.database import SessionLocal
from app.models.interaction import Interaction

@tool
def get_hcp_details_tool(hcp_name: str) -> str:
    """Get all interactions and details for a specific HCP."""
    db = SessionLocal()
    interactions = db.query(Interaction).filter(Interaction.hcp_name.ilike(f"%{hcp_name}%")).all()
    db.close()
    
    if not interactions:
        return f"í³‹ No interactions found for HCP: {hcp_name}"
    
    result = f"í³Š Found {len(interactions)} interactions for {hcp_name}:\n"
    for idx, interaction in enumerate(interactions, 1):
        result += f"{idx}. {interaction.interaction_type} | {interaction.notes[:50]}...\n"
    
    return result
