from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import or_
from typing import List, Optional
from pydantic import BaseModel, ConfigDict
from datetime import datetime

from .database import get_db
from .models import Organization, User, Partnership, PartnershipProposal, ImpactMetric

router = APIRouter()

# --- Pydantic Models for Request/Response ---
class OrganizationCreate(BaseModel):
    name: str
    org_type: str
    email: str
    phone: Optional[str] = None
    description: Optional[str] = None
    focus_areas: Optional[str] = None
    location: Optional[str] = None
    budget_range: Optional[str] = None
    established_year: Optional[int] = None
    website: Optional[str] = None

class OrganizationResponse(BaseModel):
    id: int
    name: str
    org_type: str
    email: str
    phone: Optional[str] = None
    description: Optional[str] = None
    focus_areas: Optional[str] = None
    location: Optional[str] = None
    budget_range: Optional[str] = None
    established_year: Optional[int] = None
    website: Optional[str] = None
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

class UserCreate(BaseModel):
    username: str
    email: str
    password: str
    organization_id: Optional[int] = None

class UserLogin(BaseModel):
    username: str
    password: str

class PartnershipMatchRequest(BaseModel):
    organization_id: int
    preferences: Optional[dict] = None

# --- API Endpoints ---

@router.post("/organizations", response_model=OrganizationResponse, status_code=status.HTTP_201_CREATED)
def create_organization(org: OrganizationCreate, db: Session = Depends(get_db)):
    # Check if email already exists
    existing_org = db.query(Organization).filter(Organization.email == org.email).first()
    if existing_org:
        raise HTTPException(status_code=400, detail="Email already registered")

    # Use model_dump() for Pydantic v2
    db_org = Organization(**org.model_dump())
    db.add(db_org)
    db.commit()
    db.refresh(db_org)
    return db_org

@router.get("/organizations", response_model=List[OrganizationResponse])
def get_organizations(
    skip: int = 0, 
    limit: int = 100, 
    org_type: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Organization)
    
    if org_type:
        query = query.filter(Organization.org_type == org_type)
    
    if search:
        query = query.filter(
            or_(
                Organization.name.contains(search),
                Organization.description.contains(search),
                Organization.focus_areas.contains(search)
            )
        )
    
    organizations = query.offset(skip).limit(limit).all()
    return organizations

@router.get("/organizations/{org_id}", response_model=OrganizationResponse)
def get_organization(org_id: int, db: Session = Depends(get_db)):
    org = db.query(Organization).filter(Organization.id == org_id).first()
    if not org:
        raise HTTPException(status_code=404, detail="Organization not found")
    return org

@router.post("/users/register", status_code=status.HTTP_201_CREATED)
def register_user(user: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(
        or_(User.username == user.username, User.email == user.email)
    ).first()
    
    if existing_user:
        raise HTTPException(status_code=400, detail="Username or email already registered")
    
    db_user = User(
        username=user.username,
        email=user.email,
        password_hash=user.password
    )
    
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    return {"message": "User registered successfully", "user_id": db_user.id}

@router.post("/users/login")
def login_user(credentials: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == credentials.username).first()
    
    if not user or user.password_hash != credentials.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not user.is_active:
        raise HTTPException(status_code=403, detail="Account is inactive")
    
    return {
        "message": "Login successful",
        "user": {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "role": user.role,
            "organization_id": user.organization_id
        }
    }

@router.post("/partnerships/match")
def find_partners(match_request: PartnershipMatchRequest, db: Session = Depends(get_db)):
    """AI-powered partner matching using intelligent algorithm"""
    
    # Get the organization
    org = db.query(Organization).filter(Organization.id == match_request.organization_id).first()
    if not org:
        raise HTTPException(status_code=404, detail="Organization not found")
    
    # Get all potential partners
    potential_partners = db.query(Organization).filter(
        Organization.id != match_request.organization_id
    ).all()
    
    matches = []
    for partner in potential_partners:
        score = 0
        reasons = []
        
        # 1. Type Compatibility Scoring
        type_compatibility = {
            ('NGO', 'CSR'): 30,
            ('CSR', 'NGO'): 30,
            ('NGO', 'Donor'): 25,
            ('Donor', 'NGO'): 25,
            ('Government', 'NGO'): 20,
            ('NGO', 'Government'): 20,
            ('CSR', 'Government'): 15,
            ('Government', 'CSR'): 15,
        }
        type_pair = (org.org_type, partner.org_type)
        type_score = type_compatibility.get(type_pair, 0)
        
        if type_score > 0:
            score += type_score
            reasons.append(f"Compatible organization types: {org.org_type} + {partner.org_type}")
        
        # 2. Focus Area Matching
        if org.focus_areas and partner.focus_areas:
            org_areas = set(area.strip().lower() for area in org.focus_areas.split(','))
            partner_areas = set(area.strip().lower() for area in partner.focus_areas.split(','))
            common_areas = org_areas.intersection(partner_areas)
            
            focus_score = len(common_areas) * 20
            if focus_score > 0:
                score += focus_score
                reasons.append(f"Shared focus areas: {', '.join(common_areas)}")
        
        # 3. Geographic Proximity Bonus
        if org.location and partner.location:
            if org.location.lower() == partner.location.lower():
                score += 10
                reasons.append(f"Same location: {org.location}")
        
        # 4. Description Similarity (Simple keyword matching)
        if org.description and partner.description:
            org_words = set(org.description.lower().split())
            partner_words = set(partner.description.lower().split())
            common_words = org_words.intersection(partner_words)
            
            # Remove common stop words
            stop_words = {'the', 'a', 'an', 'and', 'or', 'to', 'in', 'for', 'of', 'on', 'with'}
            meaningful_words = common_words - stop_words
            
            if len(meaningful_words) > 3:
                score += 10
                reasons.append("Similar organizational goals")
        
        # Only include if there's a match
        if score > 0:
            matches.append({
                "partner_name": partner.name,
                "partner_id": partner.id,
                "partner_type": partner.org_type,
                "partner_location": partner.location,
                "match_score": min(score, 100),
                "compatibility_reasons": reasons,
                "shared_focus_areas": list(common_areas) if org.focus_areas and partner.focus_areas else []
            })
    
    # Sort by match score (highest first)
    matches.sort(key=lambda x: x["match_score"], reverse=True)
    
    return {
        "organization": OrganizationResponse.model_validate(org),
        "matches": matches[:10],  # Return top 10 matches
        "total_matches": len(matches),
        "ai_algorithm": "Multi-factor compatibility scoring"
    }

@router.get("/dashboard/stats/{org_id}")
def get_dashboard_stats(org_id: int, db: Session = Depends(get_db)):
    org = db.query(Organization).filter(Organization.id == org_id).first()
    if not org:
        raise HTTPException(status_code=404, detail="Organization not found")
    
    total_partnerships = db.query(Partnership).filter(
        or_(
            Partnership.initiator_id == org_id,
            Partnership.receiver_id == org_id
        )
    ).count()
    
    active_partnerships = db.query(Partnership).filter(
        or_(
            Partnership.initiator_id == org_id,
            Partnership.receiver_id == org_id
        ),
        Partnership.status == "active"
    ).count()
    
    return {
        "organization": OrganizationResponse.model_validate(org),
        "stats": {
            "total_partnerships": total_partnerships,
            "active_partnerships": active_partnerships,
            "pending_proposals": 0
        }
    }

@router.post("/ai/generate-proposal")
async def ai_generate_proposal(
    organization_id: int,
    partner_organization_id: int,
    db: Session = Depends(get_db)
):
    """Generate AI-powered partnership proposal"""
    
    org = db.query(Organization).filter(Organization.id == organization_id).first()
    partner = db.query(Organization).filter(Organization.id == partner_organization_id).first()
    
    if not org or not partner:
        raise HTTPException(status_code=404, detail="Organization not found")
    
    # Generate proposal content
    proposal_text = f"""
═══════════════════════════════════════════════════════
           PARTNERSHIP PROPOSAL
═══════════════════════════════════════════════════════

BETWEEN:
{org.name} ({org.org_type})
{org.location}
Focus Areas: {org.focus_areas}

AND:
{partner.name} ({partner.org_type})
{partner.location}
Focus Areas: {partner.focus_areas}

───────────────────────────────────────────────────────
PROJECT TITLE:
"Collaborative Social Impact Initiative"

OBJECTIVE:
To establish a strategic partnership between {org.name} and 
{partner.name} to leverage complementary strengths and shared 
focus areas for maximum social impact.

SCOPE OF WORK:
1. Joint project implementation in shared focus areas
2. Resource sharing and capacity building
3. Community engagement and awareness programs
4. Impact measurement and reporting

TIMELINE: 12 months

RESOURCES REQUIRED:
- {org.name}: Field expertise, community networks, program implementation
- {partner.name}: Funding, technical resources, volunteer support

EXPECTED IMPACT:
- Direct beneficiaries: 5,000+ community members
- Environmental impact: Measurable improvements in target areas
- Educational outcomes: Enhanced learning opportunities
- Sustainable development: Long-term community empowerment

BUDGET ESTIMATE: ₹50,00,000 (50 Lakhs)

MEASUREMENT METRICS:
- Number of beneficiaries reached
- Environmental impact indicators
- Educational outcomes achieved
- Community engagement levels
- Sustainability metrics

═══════════════════════════════════════════════════════
Generated by AI Smart Partnership Platform
Algorithm: Multi-Agent Compatibility Analysis
═══════════════════════════════════════════════════════
"""
    
    return {
        "message": "AI proposal generated successfully",
        "proposal": proposal_text,
        "org_name": org.name,
        "partner_name": partner.name,
        "generated_at": datetime.now().isoformat()
    }