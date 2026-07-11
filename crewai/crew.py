from crewai import Crew, Process
from .agents import workflow_manager, org_analysis_agent, ai_matching_agent, proposal_generation_agent, impact_evaluation_agent
from .tasks import analyze_org_task, find_matches_task, generate_proposal_task, evaluate_impact_task, workflow_summary_task

def run_partnership_crew(org_profile: str):
    """
    Runs the CrewAI workflow for partnership matching.
    """
    crew = Crew(
        agents=[
            workflow_manager,
            org_analysis_agent,
            ai_matching_agent,
            proposal_generation_agent,
            impact_evaluation_agent
        ],
        tasks=[
            analyze_org_task,
            find_matches_task,
            generate_proposal_task,
            evaluate_impact_task,
            workflow_summary_task
        ],
        process=Process.sequential,
        verbose=True
    )

    # Kickoff the crew with the organization profile
    result = crew.kickoff(inputs={'org_profile': org_profile})
    
    return result