from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from typing import List
from models import (
    Portfolio, PortfolioResponse, PersonalInfo, 
    Service, ServiceCreate, 
    CaseStudy, CaseStudyCreate,
    Testimonial, TestimonialCreate,
    ContactSubmission, ContactCreate
)
from database import connect_to_mongo, close_mongo_connection, get_collection

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app without a prefix
app = FastAPI(title="AI Consultant Portfolio API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Startup event
@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()
    
    # Seed data on startup
    from seed_data import seed_portfolio_data
    await seed_portfolio_data()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

# Portfolio endpoints
@api_router.get("/portfolio", response_model=PortfolioResponse)
async def get_portfolio():
    """Get main portfolio information"""
    collection = get_collection("portfolio")
    portfolio = await collection.find_one()
    
    if not portfolio:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    
    # Static stats (could be dynamic in future)
    stats = [
        {"number": "50+", "label": "Startups Transformed"},
        {"number": "$12M+", "label": "Value Created"},
        {"number": "95%", "label": "Client Retention"},
        {"number": "3.2x", "label": "Average ROI"}
    ]
    
    return PortfolioResponse(
        personal=PersonalInfo(**portfolio["personal"]),
        stats=stats
    )

# Services endpoints
@api_router.get("/services", response_model=List[Service])
async def get_services():
    """Get all services"""
    collection = get_collection("services")
    services = await collection.find().sort("order", 1).to_list(100)
    return [Service(**service) for service in services]

@api_router.post("/services", response_model=Service)
async def create_service(service_data: ServiceCreate):
    """Create new service (admin only)"""
    collection = get_collection("services")
    service = Service(**service_data.dict())
    await collection.insert_one(service.dict())
    return service

# Case Studies endpoints
@api_router.get("/case-studies", response_model=List[CaseStudy])
async def get_case_studies(featured_only: bool = True):
    """Get case studies"""
    collection = get_collection("case_studies")
    query = {"featured": True} if featured_only else {}
    case_studies = await collection.find(query).to_list(100)
    return [CaseStudy(**case_study) for case_study in case_studies]

@api_router.post("/case-studies", response_model=CaseStudy)
async def create_case_study(case_study_data: CaseStudyCreate):
    """Create new case study (admin only)"""
    collection = get_collection("case_studies")
    case_study = CaseStudy(**case_study_data.dict())
    await collection.insert_one(case_study.dict())
    return case_study

# Testimonials endpoints
@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    """Get all testimonials"""
    collection = get_collection("testimonials")
    testimonials = await collection.find().to_list(100)
    return [Testimonial(**testimonial) for testimonial in testimonials]

@api_router.post("/testimonials", response_model=Testimonial)
async def create_testimonial(testimonial_data: TestimonialCreate):
    """Create new testimonial (admin only)"""
    collection = get_collection("testimonials")
    testimonial = Testimonial(**testimonial_data.dict())
    await collection.insert_one(testimonial.dict())
    return testimonial

# Contact endpoints
@api_router.post("/contact", response_model=dict)
async def submit_contact(contact_data: ContactCreate):
    """Submit contact form"""
    collection = get_collection("contacts")
    contact = ContactSubmission(**contact_data.dict())
    await collection.insert_one(contact.dict())
    
    # In a real app, you'd send email notifications here
    return {"message": "Contact form submitted successfully", "id": contact.id}

@api_router.get("/contacts", response_model=List[ContactSubmission])
async def get_contacts(status: str = "all"):
    """Get contact submissions (admin only)"""
    collection = get_collection("contacts")
    query = {} if status == "all" else {"status": status}
    contacts = await collection.find(query).sort("submitted_at", -1).to_list(100)
    return [ContactSubmission(**contact) for contact in contacts]

# Health check
@api_router.get("/")
async def root():
    return {"message": "AI Portfolio API is running", "status": "healthy"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


