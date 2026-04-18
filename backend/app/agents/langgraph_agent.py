from typing import TypedDict, Annotated, List
from langgraph.graph import StateGraph, END
from langgraph.prebuilt import ToolExecutor
from app.tools import (
    log_interaction_tool,
    edit_interaction_tool,
    schedule_followup_tool,
    get_hcp_details_tool,
    sentiment_analysis_tool
)

class AgentState(TypedDict):
    messages: Annotated[List[str], "The messages in the conversation"]
    current_tool: str
    tool_result: str

tools = [
    log_interaction_tool,
    edit_interaction_tool,
    schedule_followup_tool,
    get_hcp_details_tool,
    sentiment_analysis_tool
]

tool_executor = ToolExecutor(tools)

def call_tool(state: AgentState):
    result = tool_executor.invoke(state["current_tool"])
    return {"tool_result": result}

def should_continue(state: AgentState):
    if state.get("current_tool"):
        return "continue"
    return "end"

workflow = StateGraph(AgentState)
workflow.add_node("call_tool", call_tool)
workflow.set_entry_point("call_tool")
workflow.add_conditional_edges("call_tool", should_continue, {
    "continue": "call_tool",
    "end": END
})

langgraph_agent = workflow.compile()
