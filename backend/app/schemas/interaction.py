from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class InteractionBase(BaseModel):
    hcp_name: str
    hcp_specialty: Optional[str] = None
    interaction_type: str
    notes: Optional[str] = None
    sentiment_score: Optional[float] = 0.0
    follow_up_date: Optional[datetime] = None

class InteractionCreate(InteractionBase):
    pass

class InteractionUpdate(BaseModel):
    hcp_name: Optional[str] = None
    hcp_specialty: Optional[str] = None
    interaction_type: Optional[str] = None
    notes: Optional[str] = None
    sentiment_score: Optional[float] = None
    follow_up_date: Optional[datetime] = None

class InteractionResponse(InteractionBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True
