from sqlalchemy import Column, Integer, String, Text, Float, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base

class Organization(Base):
    __tablename__ = "organizations"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    org_type = Column(String(100), nullable=False)
    email = Column(String(255), unique=True, nullable=False)
    phone = Column(String(20))
    description = Column(Text)
    focus_areas = Column(Text)
    location = Column(String(255))
    budget_range = Column(String(100))
    established_year = Column(Integer)
    website = Column(String(255))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), unique=True, nullable=False, index=True)
    email = Column(String(255), unique=True, nullable=False)
    password_hash = Column(String(255))
    organization_id = Column(Integer, ForeignKey("organizations.id"))
    role = Column(String(50), default="member")
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Partnership(Base):
    __tablename__ = "partnerships"
    
    id = Column(Integer, primary_key=True, index=True)
    initiator_id = Column(Integer, ForeignKey("organizations.id"), nullable=False)
    receiver_id = Column(Integer, ForeignKey("organizations.id"), nullable=False)
    status = Column(String(50), default="pending")
    match_score = Column(Float)
    compatibility_reasons = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class PartnershipProposal(Base):
    __tablename__ = "partnership_proposals"
    
    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(Integer, ForeignKey("organizations.id"), nullable=False)
    partnership_id = Column(Integer, ForeignKey("partnerships.id"))
    title = Column(String(255), nullable=False)
    content = Column(Text, nullable=False)
    objectives = Column(Text)
    timeline = Column(String(255))
    budget_proposal = Column(String(255))
    expected_impact = Column(Text)
    status = Column(String(50), default="draft")
    generated_by_ai = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class ImpactMetric(Base):
    __tablename__ = "impact_metrics"
    
    id = Column(Integer, primary_key=True, index=True)
    partnership_id = Column(Integer, ForeignKey("partnerships.id"))
    metric_name = Column(String(255), nullable=False)
    metric_value = Column(Float)
    metric_unit = Column(String(100))
    measurement_date = Column(DateTime(timezone=True))
    notes = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())