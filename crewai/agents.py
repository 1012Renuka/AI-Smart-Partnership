from crewai import Agent, Task, Crew, Process
from langchain_openai import ChatOpenAI
from pydantic import BaseModel, Field
from typing import List, Optional
import os

# You can use OpenAI API or free alternatives like Ollama
# For demo, we'll use a mock LLM if no API key

class OrganizationAnalysisResult(BaseModel):
    org_type: str
    primary_focus: str
    secondary_focus: List[str]
    capabilities: List[str]
    location: str

class PartnerMatchResult(BaseModel):
    partner_name: str
    match_score: int
    compatibility_reasons: List[str]
    shared_focus_areas: List[str]

class ProposalResult(BaseModel):
    title: str
    objectives: str
    scope: str
    timeline: str
    expected_impact: str

# Initialize LLM (you can use OpenAI or free alternatives)
# For free option, use: ollama pull llama2 and set base_url="http://localhost:11434"
llm = ChatOpenAI(
    model="gpt-3.5-turbo",
    temperature=0.7,
    # api_key="your-openai-key",  # Add your key here
    # OR use free local model:
    # base_url="http://localhost:11434/v1",
    # api_key="ollama"
)

def create_organization_analysis_agent():
    """Agent 2: Organization Analysis Agent"""
    return Agent(
        role='Organization Data Analyst',
        goal='Analyze organization profiles and extract key information for partnership matching',
        backstory='''You are an expert analyst specializing in evaluating NGO, CSR, and 
        government organization profiles. You identify key focus areas, capabilities, and 
        partnership potential.''',
        verbose=True,
        allow_delegation=False,
        llm=llm
    )

def create_partner_matching_agent():
    """Agent 3: Partner Matching Agent"""
    return Agent(
        role='Partnership Matching Specialist',
        goal='Find highly compatible organizations for partnerships based on type, focus areas, and goals',
        backstory='''You are an AI matchmaking expert for the social sector. You understand 
        organizational synergies, complementary strengths, and shared value creation. 
        You calculate compatibility scores based on multiple factors.''',
        verbose=True,
        allow_delegation=False,
        llm=llm
    )

def create_proposal_generation_agent():
    """Agent 4: Proposal Generation Agent"""
    return Agent(
        role='Partnership Proposal Writer',
        goal='Generate professional, detailed partnership proposals between matched organizations',
        backstory='''You are a professional proposal writer with expertise in social sector 
        partnerships. You create compelling, structured proposals that clearly outline 
        objectives, scope, timeline, and expected impact.''',
        verbose=True,
        allow_delegation=False,
        llm=llm
    )

def analyze_organization(org_data: dict) -> OrganizationAnalysisResult:
    """
    Use AI to analyze an organization profile
    """
    analyzer = create_organization_analysis_agent()
    
    task = Task(
        description=f'''
        Analyze this organization profile:
        
        Name: {org_data.get('name')}
        Type: {org_data.get('org_type')}
        Location: {org_data.get('location')}
        Focus Areas: {org_data.get('focus_areas')}
        Description: {org_data.get('description')}
        
        Extract:
        1. Primary organizational type and characteristics
        2. Main focus area and secondary focus areas
        3. Key capabilities and strengths
        4. Partnership suitability factors
        ''',
        expected_output='''
        Detailed analysis including:
        - Organizational type classification
        - Primary and secondary focus areas
        - List of capabilities
        - Partnership readiness assessment
        ''',
        agent=analyzer,
        output_pydantic=OrganizationAnalysisResult
    )
    
    crew = Crew(
        agents=[analyzer],
        tasks=[task],
        verbose=2
    )
    
    result = crew.kickoff()
    return result

def find_partners_ai(org_id: int, org_data: dict, potential_partners: list) -> list:
    """
    Use AI to find and rank compatible partners
    """
    matcher = create_partner_matching_agent()
    
    partners_text = "\n\n".join([
        f"Organization: {p.get('name')}\n"
        f"Type: {p.get('org_type')}\n"
        f"Location: {p.get('location')}\n"
        f"Focus Areas: {p.get('focus_areas')}\n"
        f"Description: {p.get('description')}"
        for p in potential_partners
    ])
    
    task = Task(
        description=f'''
        Find the best partnership matches for:
        
        Organization: {org_data.get('name')}
        Type: {org_data.get('org_type')}
        Focus Areas: {org_data.get('focus_areas')}
        
        From these potential partners:
        
        {partners_text}
        
        For each potential partner, calculate:
        1. Compatibility score (0-100) based on:
           - Type compatibility (NGO+CSR = high match, etc.)
           - Shared focus areas
           - Geographic proximity
           - Complementary capabilities
        2. Specific reasons for compatibility
        3. Shared focus areas
        4. Partnership potential
        
        Return top 5 matches ranked by score.
        ''',
        expected_output='''
        List of matched partners with:
        - Partner name and details
        - Match score (0-100)
        - Detailed compatibility reasons
        - Shared focus areas
        ''',
        agent=matcher,
        output_pydantic=PartnerMatchResult
    )
    
    crew = Crew(
        agents=[matcher],
        tasks=[task],
        verbose=2
    )
    
    result = crew.kickoff()
    return result

def generate_proposal_ai(org1: dict, org2: dict) -> ProposalResult:
    """
    Use AI to generate a partnership proposal
    """
    writer = create_proposal_generation_agent()
    
    task = Task(
        description=f'''
        Generate a comprehensive partnership proposal between:
        
        Organization 1:
        Name: {org1.get('name')}
        Type: {org1.get('org_type')}
        Focus Areas: {org1.get('focus_areas')}
        Location: {org1.get('location')}
        Description: {org1.get('description')}
        
        Organization 2:
        Name: {org2.get('name')}
        Type: {org2.get('org_type')}
        Focus Areas: {org2.get('focus_areas')}
        Location: {org2.get('location')}
        Description: {org2.get('description')}
        
        Create a professional proposal including:
        1. Compelling project title
        2. Clear objectives (SMART format)
        3. Detailed scope of work
        4. Realistic timeline (6-18 months)
        5. Expected social impact with measurable outcomes
        6. Resource requirements
        7. Success metrics
        ''',
        expected_output='''
        Professional partnership proposal with:
        - Project title
        - Clear objectives
        - Scope of work
        - Timeline
        - Expected impact with metrics
        ''',
        agent=writer,
        output_pydantic=ProposalResult
    )
    
    crew = Crew(
        agents=[writer],
        tasks=[task],
        verbose=2
    )
    
    result = crew.kickoff()
    return result