from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

# Portfolio Models
class PersonalInfo(BaseModel):
    name: str
    title: str
    tagline: str
    mission: str
    email: str
    location: str
    profile_image: Optional[str] = None

class Portfolio(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    personal: PersonalInfo
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class PortfolioResponse(BaseModel):
    personal: PersonalInfo
    stats: List[dict]

# Service Models
class Service(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    features: List[str]
    icon_type: str = "target"
    order: int = 0

class ServiceCreate(BaseModel):
    title: str
    description: str
    features: List[str]
    icon_type: str = "target"
    order: int = 0

# Case Study Models
class CaseStudy(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    client: str
    description: str
    tags: List[str]
    results: str
    image_url: Optional[str] = None
    featured: bool = True

class CaseStudyCreate(BaseModel):
    title: str
    client: str
    description: str
    tags: List[str]
    results: str
    image_url: Optional[str] = None
    featured: bool = True

# Testimonial Models
class Testimonial(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    title: str
    company: str
    quote: str
    rating: int = 5
    image_url: Optional[str] = None

class TestimonialCreate(BaseModel):
    name: str
    title: str
    company: str
    quote: str
    rating: int = 5
    image_url: Optional[str] = None

# Contact Models
class ContactSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    company: Optional[str] = None
    message: str
    submitted_at: datetime = Field(default_factory=datetime.utcnow)
    status: str = "new"

class ContactCreate(BaseModel):
    name: str
    email: str
    company: Optional[str] = None
    message: str