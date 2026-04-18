from langchain.tools import tool
from app.database import SessionLocal
from app.models.interaction import Interaction

@tool
def edit_interaction_tool(interaction_id: int, field: str, new_value: str) -> str:
    """Edit an existing logged interaction."""
    db = SessionLocal()
    interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()
    
    if not interaction:
        db.close()
        return f"❌ Interaction ID {interaction_id} not found."
    
    if hasattr(interaction, field):
        setattr(interaction, field, new_value)
        db.commit()
        result = f"✅ Updated {field} to '{new_value}' for interaction {interaction_id}"
    else:
        result = f"❌ Field '{field}' not found. Available: hcp_name, hcp_specialty, interaction_type, notes"
    
    db.close()
    return result
