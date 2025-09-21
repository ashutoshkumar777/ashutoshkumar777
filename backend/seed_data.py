from database import get_collection
from models import Portfolio, PersonalInfo, Service, CaseStudy, Testimonial
import asyncio

async def seed_portfolio_data():
    """Seed initial portfolio data"""
    
    # Portfolio collection
    portfolio_collection = get_collection("portfolio")
    
    # Check if data already exists
    existing = await portfolio_collection.find_one()
    if existing:
        print("Portfolio data already exists, skipping seed...")
        return
    
    # Create main portfolio
    portfolio_data = Portfolio(
        personal=PersonalInfo(
            name="Ashutosh Kumar",
            title="AI Strategy Consultant",
            tagline="Transforming ambitious startups with intelligent AI strategies",
            mission="I help founders navigate the AI landscape with precision and purpose. No shortcuts. No generic solutions. Only strategic implementations that drive real growth.",
            email="ashutosh@aistrategy.co",
            location="San Francisco, CA"
        )
    )
    
    await portfolio_collection.insert_one(portfolio_data.dict())
    print("✅ Portfolio seeded")
    
    # Services collection
    services_collection = get_collection("services")
    services_data = [
        Service(
            title="AI Strategy & Roadmapping",
            description="Comprehensive AI adoption strategies tailored for startup growth and scalability.",
            features=["Market Analysis", "Technology Assessment", "Implementation Timeline", "ROI Projections"],
            icon_type="target",
            order=1
        ),
        Service(
            title="Founder AI Training", 
            description="Executive-level AI education to help founders make informed decisions about AI investments.",
            features=["Leadership Workshops", "Technology Deep-dives", "Decision Frameworks", "Team Training"],
            icon_type="users",
            order=2
        ),
        Service(
            title="Custom AI Solutions",
            description="End-to-end AI implementation from proof-of-concept to production deployment.",
            features=["MVP Development", "Data Pipeline Design", "Model Selection", "Production Deployment"],
            icon_type="trending-up",
            order=3
        )
    ]
    
    for service in services_data:
        await services_collection.insert_one(service.dict())
    print("✅ Services seeded")
    
    # Case Studies collection
    case_studies_collection = get_collection("case_studies")
    case_studies_data = [
        CaseStudy(
            title="FinTech Fraud Detection",
            client="Series A Fintech Startup",
            description="Implemented real-time fraud detection system reducing false positives by 73% and saving $2.1M annually.",
            tags=["Machine Learning", "Real-time Processing", "Risk Management"],
            results="73% reduction in false positives, $2.1M annual savings"
        ),
        CaseStudy(
            title="E-commerce Personalization",
            client="D2C Fashion Brand",
            description="Built AI-powered recommendation engine increasing conversion rates by 45% and customer lifetime value by 32%.",
            tags=["Recommendation Systems", "Personalization", "E-commerce"],
            results="45% increase in conversions, 32% higher LTV"
        ),
        CaseStudy(
            title="Healthcare AI Workflow",
            client="Digital Health Platform", 
            description="Designed AI-assisted diagnostic workflows reducing physician review time by 60% while maintaining accuracy.",
            tags=["Healthcare AI", "Workflow Optimization", "Computer Vision"],
            results="60% faster reviews, maintained 99.2% accuracy"
        )
    ]
    
    for case_study in case_studies_data:
        await case_studies_collection.insert_one(case_study.dict())
    print("✅ Case studies seeded")
    
    # Testimonials collection
    testimonials_collection = get_collection("testimonials")
    testimonials_data = [
        Testimonial(
            name="Sarah Mitchell",
            title="CEO & Co-Founder",
            company="TechFlow Analytics",
            quote="Alexandra didn't just implement AI – she transformed how we think about data. Her strategic approach saved us months of trial and error."
        ),
        Testimonial(
            name="David Park",
            title="Founder",
            company="NextGen Commerce",
            quote="The AI strategy Alexandra developed became our competitive advantage. Revenue increased 180% within 8 months of implementation."
        ),
        Testimonial(
            name="Maria Rodriguez",
            title="CTO",
            company="HealthTech Innovations", 
            quote="Working with Alexandra felt like having a seasoned AI executive on our team. Her expertise accelerated our product development significantly."
        )
    ]
    
    for testimonial in testimonials_data:
        await testimonials_collection.insert_one(testimonial.dict())
    print("✅ Testimonials seeded")
    
    print("🎉 All portfolio data seeded successfully!")

if __name__ == "__main__":
    asyncio.run(seed_portfolio_data())