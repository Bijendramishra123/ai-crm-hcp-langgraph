from langchain.tools import tool
from datetime import datetime, timedelta
from app.database import SessionLocal
from app.models.interaction import Interaction

@tool
def schedule_followup_tool(interaction_id: int, days: int = 7) -> str:
    """Schedule a follow-up for an HCP interaction."""
    db = SessionLocal()
    interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()
    
    if not interaction:
        db.close()
        return f"❌ Interaction ID {interaction_id} not found."
    
    follow_up_date = datetime.now() + timedelta(days=days)
    interaction.follow_up_date = follow_up_date
    db.commit()
    db.close()
    
    return f"✅ Follow-up scheduled for {follow_up_date.strftime('%Y-%m-%d')} with HCP: {interaction.hcp_name}"
