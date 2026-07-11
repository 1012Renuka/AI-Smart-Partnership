from crewai import Agent, Task, Crew
from langchain_openai import ChatOpenAI
from pydantic import BaseModel
from typing import List

# Simple mock LLM for demo (no API key needed)
class MockLLM:
    def __call__(self, prompt):
        return "AI analysis complete"

llm = MockLLM()

def find_partners_ai(org_id: int, org_data: dict, potential_partners: list) -> list:
    """AI-powered partner matching"""
    matches = []
    
    for partner in potential_partners:
        score = 0
        reasons = []
        
        # Type compatibility
        type_compatibility = {
            ('NGO', 'CSR'): 30,
            ('CSR', 'NGO'): 30,
            ('NGO', 'Donor'): 25,
            ('Government', 'NGO'): 20,
        }
        type_pair = (org_data.get('org_type'), partner.get('org_type'))
        type_score = type_compatibility.get(type_pair, 0)
        if type_score > 0:
            score += type_score
            reasons.append(f"Compatible types: {org_data.get('org_type')} + {partner.get('org_type')}")
        
        # Focus area matching
        if org_data.get('focus_areas') and partner.get('focus_areas'):
            org_areas = set(org_data['focus_areas'].lower().split(','))
            partner_areas = set(partner['focus_areas'].lower().split(','))
            common_areas = org_areas.intersection(partner_areas)
            focus_score = len(common_areas) * 20
            if focus_score > 0:
                score += focus_score
                reasons.append(f"Shared focus: {', '.join(common_areas)}")
        
        if score > 0:
            matches.append({
                "partner_name": partner.get('name'),
                "match_score": min(score, 100),
                "compatibility_reasons": reasons,
                "shared_focus_areas": list(common_areas) if common_areas else []
            })
    
    matches.sort(key=lambda x: x["match_score"], reverse=True)
    return matches

def generate_proposal_ai(org1: dict, org2: dict) -> dict:
    """AI-powered proposal generation"""
    return {
        "title": f"Partnership between {org1.get('name')} and {org2.get('name')}",
        "objectives": "Collaborate on shared focus areas for maximum social impact",
        "scope": "Joint projects, resource sharing, and community engagement",
        "timeline": "12 months",
        "expected_impact": "Significant improvement in target communities"
    }