import asyncio
from mcp.server import Server
from mcp.server.stdio import stdio_server
from mcp.types import Tool, TextContent
from .tools import search_organizations_tool, read_file_tool

# Initialize the MCP Server
app = Server("smart-partnership-mcp")

@app.list_tools()
async def list_tools() -> list[Tool]:
    """
    List all available tools provided by this MCP server.
    """
    return [
        Tool(
            name="search_organizations",
            description="Search for NGOs, CSR companies, Government organizations, Volunteers, and Donors based on focus areas, name, or location.",
            inputSchema={
                "type": "object",
                "properties": {
                    "query": {
                        "type": "string",
                        "description": "The search query (e.g., 'Education', 'NGO', 'Healthcare')"
                    }
                },
                "required": ["query"]
            }
        ),
        Tool(
            name="read_file",
            description="Read the content of a text file within the project directory.",
            inputSchema={
                "type": "object",
                "properties": {
                    "file_path": {
                        "type": "string",
                        "description": "The relative path to the file (e.g., 'README.md')"
                    }
                },
                "required": ["file_path"]
            }
        )
    ]

@app.call_tool()
async def call_tool(name: str, arguments: dict) -> list[TextContent]:
    """
    Execute the requested tool with the provided arguments.
    """
    if name == "search_organizations":
        query = arguments.get("query", "")
        result = search_organizations_tool(query)
        return [TextContent(type="text", text=result)]
        
    elif name == "read_file":
        file_path = arguments.get("file_path", "")
        result = read_file_tool(file_path)
        return [TextContent(type="text", text=result)]
        
    else:
        return [TextContent(type="text", text=f"Unknown tool: {name}")]

async def main():
    """
    Run the MCP server using standard input/output (stdio).
    """
    async with stdio_server() as (read_stream, write_stream):
        await app.run(
            read_stream,
            write_stream,
            app.create_initialization_options()
        )

if __name__ == "__main__":
    asyncio.run(main())