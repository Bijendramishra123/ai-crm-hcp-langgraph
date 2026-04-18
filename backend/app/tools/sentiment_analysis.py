from langchain.tools import tool
from app.services.llm_service import llm_service

@tool
def sentiment_analysis_tool(text: str) -> str:
    """Analyze sentiment of interaction text."""
    prompt = f"""
    Analyze sentiment of: "{text}"
    Return: sentiment (positive/neutral/negative), score (0-1), key emotions.
    """
    analysis = llm_service.get_sync_response(prompt)
    return f"í¾­ Sentiment Analysis:\n{analysis}"
