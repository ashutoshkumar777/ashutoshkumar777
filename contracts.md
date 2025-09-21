# API Contracts - AI Consultant Portfolio

## Overview
Transform the frontend from mock data to fully integrated backend-driven portfolio website.

## Data Models

### Portfolio (Main Profile)
```
- id: ObjectId
- personal: {name, title, tagline, mission, email, location}
- created_at: DateTime
- updated_at: DateTime
```

### Services 
```
- id: ObjectId
- title: String
- description: String  
- features: Array[String]
- icon_type: String
- order: Number
```

### Case Studies
```
- id: ObjectId
- title: String
- client: String
- description: String
- tags: Array[String]
- results: String
- image_url: String (optional)
- featured: Boolean
```

### Testimonials
```
- id: ObjectId
- name: String
- title: String
- company: String
- quote: String
- rating: Number (default: 5)
- image_url: String (optional)
```

### Contact Submissions
```
- id: ObjectId
- name: String
- email: String
- company: String (optional)
- message: String
- submitted_at: DateTime
- status: String (new/reviewed/responded)
```

## API Endpoints

### GET /api/portfolio - Get main profile data
### GET /api/services - Get all services
### GET /api/case-studies - Get featured case studies
### GET /api/testimonials - Get all testimonials
### POST /api/contact - Submit contact form

## Frontend Integration Plan

1. Replace mock.js imports with API calls
2. Add loading states for each section
3. Error handling for API failures
4. Contact form functionality with validation
5. Admin panel for content management (future)

## Mock Data Migration
All data from mock.js will be seeded into MongoDB collections during backend setup.