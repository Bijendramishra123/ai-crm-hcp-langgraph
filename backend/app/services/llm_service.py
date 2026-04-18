from langchain_groq import ChatGroq
from app.config import Config

class LLMService:
    def __init__(self):
        self.llm = ChatGroq(
            api_key=Config.GROQ_API_KEY,
            model=Config.LLM_MODEL,
            temperature=0.7
        )
    
    async def get_response(self, prompt: str) -> str:
        response = await self.llm.ainvoke(prompt)
        return response.content
    
    def get_sync_response(self, prompt: str) -> str:
        response = self.llm.invoke(prompt)
        return response.content

llm_service = LLMService()
