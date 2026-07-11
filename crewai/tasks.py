from crewai import Task
from .agents import org_analysis_agent, ai_matching_agent, proposal_generation_agent, impact_evaluation_agent, workflow_manager

# Task 1: Analyze Organization
analyze_org_task = Task(
    description='Analyze the following organization profile: {org_profile}. Identify its core focus areas, strengths, and what kind of partners it needs.',
    expected_output='A detailed analysis report of the organization including focus areas, strengths, and partnership needs.',
    agent=org_analysis_agent
)

# Task 2: Find Matches
find_matches_task = Task(
    description='Based on the analysis report: {analysis_report}, search for compatible partner organizations. Use the OrganizationSearchTool to find potential matches.',
    expected_output='A list of top 3 compatible partner organizations with detailed reasons for compatibility.',
    agent=ai_matching_agent,
    context=[analyze_org_task]
)

# Task 3: Generate Proposal
generate_proposal_task = Task(
    description='Draft a partnership proposal between the original organization and the top matched partner: {matched_partner}. The proposal should include objectives, timeline, budget estimates, and mutual benefits.',
    expected_output='A complete, professional partnership proposal document formatted in Markdown.',
    agent=proposal_generation_agent,
    context=[analyze_org_task, find_matches_task]
)

# Task 4: Evaluate Impact
evaluate_impact_task = Task(
    description='Evaluate the potential social impact of the partnership proposed in: {proposal}. Suggest 3-5 key performance indicators (KPIs) to measure success and identify potential risks.',
    expected_output='An impact evaluation report with forecasted outcomes, suggested KPIs, and risk mitigation strategies.',
    agent=impact_evaluation_agent,
    context=[generate_proposal_task]
)

# Task 5: Final Workflow Summary
workflow_summary_task = Task(
    description='Compile all the outputs from the previous tasks into a final executive summary for the user. Include the analysis, matches, proposal highlights, and impact evaluation.',
    expected_output='A comprehensive executive summary of the entire partnership matching process, formatted clearly with headings.',
    agent=workflow_manager,
    context=[analyze_org_task, find_matches_task, generate_proposal_task, evaluate_impact_task]
)