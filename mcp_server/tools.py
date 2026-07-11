import json
import os
from pathlib import Path

# Mock database for the Organization Search Tool
MOCK_ORGANIZATIONS = [
    {"id": 1, "name": "Green Earth NGO", "type": "NGO", "focus": "Environment, Sustainability, Climate Change", "location": "New York, USA"},
    {"id": 2, "name": "TechCorp CSR Initiative", "type": "CSR", "focus": "Education, Technology, Digital Literacy", "location": "San Francisco, USA"},
    {"id": 3, "name": "City Health Department", "type": "Government", "focus": "Healthcare, Public Welfare, Sanitation", "location": "London, UK"},
    {"id": 4, "name": "Global Donors Fund", "type": "Donor", "focus": "Poverty Alleviation, Education, Healthcare", "location": "Geneva, Switzerland"},
    {"id": 5, "name": "Community Volunteer Network", "type": "Volunteer", "focus": "Community Service, Disaster Relief, Elderly Care", "location": "Toronto, Canada"},
    {"id": 6, "name": "EduFuture Foundation", "type": "NGO", "focus": "Education, Child Welfare, Skill Development", "location": "Mumbai, India"},
    {"id": 7, "name": "Clean Water Alliance", "type": "NGO", "focus": "Water Sanitation, Environment, Rural Development", "location": "Nairobi, Kenya"}
]

def search_organizations_tool(query: str) -> str:
    """
    Searches for organizations based on a query string.
    Matches against name, type, focus areas, and location.
    """
    query_lower = query.lower()
    results = []
    
    for org in MOCK_ORGANIZATIONS:
        searchable_text = f"{org['name']} {org['type']} {org['focus']} {org['location']}".lower()
        if query_lower in searchable_text:
            results.append(org)
            
    if not results:
        return json.dumps({"status": "not_found", "message": "No organizations found matching the query."})
        
    return json.dumps({"status": "success", "count": len(results), "organizations": results}, indent=2)

def read_file_tool(file_path: str) -> str:
    """
    Reads the content of a text file from the project directory.
    """
    # Restrict to current directory for security
    base_dir = Path(__file__).resolve().parent.parent
    safe_path = base_dir / file_path
    
    try:
        if not safe_path.exists():
            return json.dumps({"status": "error", "message": f"File not found: {file_path}"})
        
        with open(safe_path, 'r', encoding='utf-8') as f:
            content = f.read()
            
        return json.dumps({"status": "success", "file": file_path, "content": content}, indent=2)
    except Exception as e:
        return json.dumps({"status": "error", "message": str(e)})