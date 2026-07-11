from crewai_tools import tool

@tool("OrganizationSearchTool")
def search_organizations(query: str) -> str:
    """Searches for organizations based on a query string (e.g., focus area, type, name)."""
    # Mock database for demonstration purposes
    mock_db = [
        {"name": "Green Earth NGO", "type": "NGO", "focus": "Environment, Sustainability, Climate Change"},
        {"name": "TechCorp CSR Initiative", "type": "CSR", "focus": "Education, Technology, Digital Literacy"},
        {"name": "City Health Department", "type": "Government", "focus": "Healthcare, Public Welfare, Sanitation"},
        {"name": "Global Donors Fund", "type": "Donor", "focus": "Poverty Alleviation, Education, Healthcare"},
        {"name": "Community Volunteer Network", "type": "Volunteer", "focus": "Community Service, Disaster Relief, Elderly Care"},
        {"name": "EduFuture Foundation", "type": "NGO", "focus": "Education, Child Welfare, Skill Development"},
        {"name": "Clean Water Alliance", "type": "NGO", "focus": "Water Sanitation, Environment, Rural Development"}
    ]
    
    results = []
    query_lower = query.lower()
    
    for org in mock_db:
        if (query_lower in org["name"].lower() or 
            query_lower in org["focus"].lower() or 
            query_lower in org["type"].lower()):
            results.append(org)
            
    if not results:
        return "No organizations found matching the query."
        
    return str(results)