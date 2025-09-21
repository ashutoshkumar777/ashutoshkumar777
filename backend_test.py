#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for AI Consultant Portfolio
Tests all endpoints with proper data validation and error handling
"""

import requests
import json
import sys
from datetime import datetime
from typing import Dict, Any
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv('/app/frontend/.env')

# Get the backend URL from environment
BACKEND_URL = os.getenv('REACT_APP_BACKEND_URL', 'https://career-launchpad-26.preview.emergentagent.com')
API_BASE_URL = f"{BACKEND_URL}/api"

class APITester:
    def __init__(self):
        self.results = {
            'total_tests': 0,
            'passed': 0,
            'failed': 0,
            'errors': []
        }
        
    def log_result(self, test_name: str, success: bool, message: str = ""):
        """Log test result"""
        self.results['total_tests'] += 1
        if success:
            self.results['passed'] += 1
            print(f"✅ {test_name}: PASSED {message}")
        else:
            self.results['failed'] += 1
            self.results['errors'].append(f"{test_name}: {message}")
            print(f"❌ {test_name}: FAILED - {message}")
    
    def test_health_check(self):
        """Test GET /api/ health check endpoint"""
        try:
            response = requests.get(f"{API_BASE_URL}/", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "status" in data:
                    self.log_result("Health Check", True, f"Status: {data['status']}")
                    return True
                else:
                    self.log_result("Health Check", False, "Missing required fields in response")
            else:
                self.log_result("Health Check", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("Health Check", False, f"Exception: {str(e)}")
        return False
    
    def test_portfolio_endpoint(self):
        """Test GET /api/portfolio endpoint"""
        try:
            response = requests.get(f"{API_BASE_URL}/portfolio", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                # Validate structure
                required_fields = ['personal', 'stats']
                personal_fields = ['name', 'title', 'tagline', 'mission', 'email', 'location']
                
                missing_fields = []
                for field in required_fields:
                    if field not in data:
                        missing_fields.append(field)
                
                if 'personal' in data:
                    for field in personal_fields:
                        if field not in data['personal']:
                            missing_fields.append(f"personal.{field}")
                
                if missing_fields:
                    self.log_result("Portfolio GET", False, f"Missing fields: {missing_fields}")
                    return False
                
                # Validate stats structure
                if isinstance(data['stats'], list) and len(data['stats']) > 0:
                    stat_sample = data['stats'][0]
                    if 'number' in stat_sample and 'label' in stat_sample:
                        self.log_result("Portfolio GET", True, f"Retrieved portfolio for {data['personal']['name']}")
                        return True
                    else:
                        self.log_result("Portfolio GET", False, "Stats missing required fields")
                else:
                    self.log_result("Portfolio GET", False, "Stats not properly formatted")
            else:
                self.log_result("Portfolio GET", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("Portfolio GET", False, f"Exception: {str(e)}")
        return False
    
    def test_services_endpoints(self):
        """Test services endpoints"""
        # Test GET /api/services
        try:
            response = requests.get(f"{API_BASE_URL}/services", timeout=10)
            
            if response.status_code == 200:
                services = response.json()
                
                if isinstance(services, list) and len(services) > 0:
                    # Validate service structure
                    service = services[0]
                    required_fields = ['id', 'title', 'description', 'features', 'icon_type', 'order']
                    missing_fields = [field for field in required_fields if field not in service]
                    
                    if missing_fields:
                        self.log_result("Services GET", False, f"Missing fields: {missing_fields}")
                        return False
                    
                    # Check if services are ordered correctly
                    orders = [s.get('order', 0) for s in services]
                    if orders == sorted(orders):
                        self.log_result("Services GET", True, f"Retrieved {len(services)} services in correct order")
                    else:
                        self.log_result("Services GET", False, "Services not properly ordered")
                        return False
                else:
                    self.log_result("Services GET", False, "No services returned or invalid format")
                    return False
            else:
                self.log_result("Services GET", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_result("Services GET", False, f"Exception: {str(e)}")
            return False
        
        # Test POST /api/services
        try:
            new_service = {
                "title": "Test AI Consulting Service",
                "description": "A test service for API validation",
                "features": ["Feature 1", "Feature 2", "Feature 3"],
                "icon_type": "test-icon",
                "order": 99
            }
            
            response = requests.post(f"{API_BASE_URL}/services", 
                                   json=new_service, 
                                   headers={'Content-Type': 'application/json'},
                                   timeout=10)
            
            if response.status_code == 200:
                created_service = response.json()
                if 'id' in created_service and created_service['title'] == new_service['title']:
                    self.log_result("Services POST", True, f"Created service with ID: {created_service['id']}")
                    return True
                else:
                    self.log_result("Services POST", False, "Created service missing ID or incorrect data")
            else:
                self.log_result("Services POST", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("Services POST", False, f"Exception: {str(e)}")
        
        return False
    
    def test_case_studies_endpoints(self):
        """Test case studies endpoints"""
        # Test GET /api/case-studies (featured only - default)
        try:
            response = requests.get(f"{API_BASE_URL}/case-studies", timeout=10)
            
            if response.status_code == 200:
                case_studies = response.json()
                
                if isinstance(case_studies, list):
                    if len(case_studies) > 0:
                        # Validate structure
                        case_study = case_studies[0]
                        required_fields = ['id', 'title', 'client', 'description', 'tags', 'results', 'featured']
                        missing_fields = [field for field in required_fields if field not in case_study]
                        
                        if missing_fields:
                            self.log_result("Case Studies GET (featured)", False, f"Missing fields: {missing_fields}")
                            return False
                        
                        # Check if all returned case studies are featured
                        all_featured = all(cs.get('featured', False) for cs in case_studies)
                        if all_featured:
                            self.log_result("Case Studies GET (featured)", True, f"Retrieved {len(case_studies)} featured case studies")
                        else:
                            self.log_result("Case Studies GET (featured)", False, "Non-featured case studies returned")
                            return False
                    else:
                        self.log_result("Case Studies GET (featured)", True, "No featured case studies (valid)")
                else:
                    self.log_result("Case Studies GET (featured)", False, "Invalid response format")
                    return False
            else:
                self.log_result("Case Studies GET (featured)", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_result("Case Studies GET (featured)", False, f"Exception: {str(e)}")
            return False
        
        # Test GET /api/case-studies?featured_only=false (all case studies)
        try:
            response = requests.get(f"{API_BASE_URL}/case-studies?featured_only=false", timeout=10)
            
            if response.status_code == 200:
                all_case_studies = response.json()
                if isinstance(all_case_studies, list):
                    self.log_result("Case Studies GET (all)", True, f"Retrieved {len(all_case_studies)} total case studies")
                else:
                    self.log_result("Case Studies GET (all)", False, "Invalid response format")
                    return False
            else:
                self.log_result("Case Studies GET (all)", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_result("Case Studies GET (all)", False, f"Exception: {str(e)}")
            return False
        
        # Test POST /api/case-studies
        try:
            new_case_study = {
                "title": "Test AI Implementation",
                "client": "Test Company Inc.",
                "description": "A comprehensive test case study for API validation",
                "tags": ["AI", "Testing", "Validation"],
                "results": "100% API test coverage achieved",
                "featured": True
            }
            
            response = requests.post(f"{API_BASE_URL}/case-studies", 
                                   json=new_case_study,
                                   headers={'Content-Type': 'application/json'},
                                   timeout=10)
            
            if response.status_code == 200:
                created_case_study = response.json()
                if 'id' in created_case_study and created_case_study['title'] == new_case_study['title']:
                    self.log_result("Case Studies POST", True, f"Created case study with ID: {created_case_study['id']}")
                    return True
                else:
                    self.log_result("Case Studies POST", False, "Created case study missing ID or incorrect data")
            else:
                self.log_result("Case Studies POST", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("Case Studies POST", False, f"Exception: {str(e)}")
        
        return False
    
    def test_testimonials_endpoints(self):
        """Test testimonials endpoints"""
        # Test GET /api/testimonials
        try:
            response = requests.get(f"{API_BASE_URL}/testimonials", timeout=10)
            
            if response.status_code == 200:
                testimonials = response.json()
                
                if isinstance(testimonials, list):
                    if len(testimonials) > 0:
                        # Validate structure
                        testimonial = testimonials[0]
                        required_fields = ['id', 'name', 'title', 'company', 'quote', 'rating']
                        missing_fields = [field for field in required_fields if field not in testimonial]
                        
                        if missing_fields:
                            self.log_result("Testimonials GET", False, f"Missing fields: {missing_fields}")
                            return False
                        
                        self.log_result("Testimonials GET", True, f"Retrieved {len(testimonials)} testimonials")
                    else:
                        self.log_result("Testimonials GET", True, "No testimonials found (valid)")
                else:
                    self.log_result("Testimonials GET", False, "Invalid response format")
                    return False
            else:
                self.log_result("Testimonials GET", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_result("Testimonials GET", False, f"Exception: {str(e)}")
            return False
        
        # Test POST /api/testimonials
        try:
            new_testimonial = {
                "name": "John Smith",
                "title": "CTO",
                "company": "Test Tech Solutions",
                "quote": "Excellent API testing capabilities demonstrated. Highly recommend for backend validation.",
                "rating": 5
            }
            
            response = requests.post(f"{API_BASE_URL}/testimonials",
                                   json=new_testimonial,
                                   headers={'Content-Type': 'application/json'},
                                   timeout=10)
            
            if response.status_code == 200:
                created_testimonial = response.json()
                if 'id' in created_testimonial and created_testimonial['name'] == new_testimonial['name']:
                    self.log_result("Testimonials POST", True, f"Created testimonial with ID: {created_testimonial['id']}")
                    return True
                else:
                    self.log_result("Testimonials POST", False, "Created testimonial missing ID or incorrect data")
            else:
                self.log_result("Testimonials POST", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("Testimonials POST", False, f"Exception: {str(e)}")
        
        return False
    
    def test_contact_endpoints(self):
        """Test contact endpoints"""
        # Test POST /api/contact
        try:
            contact_data = {
                "name": "Jane Doe",
                "email": "jane.doe@testcompany.com",
                "company": "Test Company Ltd",
                "message": "I'm interested in your AI consulting services. Please contact me to discuss potential collaboration opportunities."
            }
            
            response = requests.post(f"{API_BASE_URL}/contact",
                                   json=contact_data,
                                   headers={'Content-Type': 'application/json'},
                                   timeout=10)
            
            if response.status_code == 200:
                result = response.json()
                if 'message' in result and 'id' in result:
                    contact_id = result['id']
                    self.log_result("Contact POST", True, f"Contact submitted with ID: {contact_id}")
                else:
                    self.log_result("Contact POST", False, "Missing message or ID in response")
                    return False
            else:
                self.log_result("Contact POST", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_result("Contact POST", False, f"Exception: {str(e)}")
            return False
        
        # Test GET /api/contacts
        try:
            response = requests.get(f"{API_BASE_URL}/contacts", timeout=10)
            
            if response.status_code == 200:
                contacts = response.json()
                
                if isinstance(contacts, list):
                    if len(contacts) > 0:
                        # Validate structure
                        contact = contacts[0]
                        required_fields = ['id', 'name', 'email', 'message', 'submitted_at', 'status']
                        missing_fields = [field for field in required_fields if field not in contact]
                        
                        if missing_fields:
                            self.log_result("Contacts GET", False, f"Missing fields: {missing_fields}")
                            return False
                        
                        # Verify timestamp format
                        try:
                            datetime.fromisoformat(contact['submitted_at'].replace('Z', '+00:00'))
                            self.log_result("Contacts GET", True, f"Retrieved {len(contacts)} contact submissions")
                        except ValueError:
                            self.log_result("Contacts GET", False, "Invalid timestamp format")
                            return False
                    else:
                        self.log_result("Contacts GET", True, "No contact submissions found (valid)")
                else:
                    self.log_result("Contacts GET", False, "Invalid response format")
                    return False
            else:
                self.log_result("Contacts GET", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_result("Contacts GET", False, f"Exception: {str(e)}")
            return False
        
        return True
    
    def run_all_tests(self):
        """Run all API tests"""
        print(f"🚀 Starting comprehensive API testing for: {API_BASE_URL}")
        print("=" * 60)
        
        # Run all tests
        self.test_health_check()
        self.test_portfolio_endpoint()
        self.test_services_endpoints()
        self.test_case_studies_endpoints()
        self.test_testimonials_endpoints()
        self.test_contact_endpoints()
        
        # Print summary
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        print(f"Total Tests: {self.results['total_tests']}")
        print(f"✅ Passed: {self.results['passed']}")
        print(f"❌ Failed: {self.results['failed']}")
        
        if self.results['failed'] > 0:
            print("\n🔍 FAILED TESTS:")
            for error in self.results['errors']:
                print(f"  • {error}")
        
        success_rate = (self.results['passed'] / self.results['total_tests']) * 100 if self.results['total_tests'] > 0 else 0
        print(f"\n📈 Success Rate: {success_rate:.1f}%")
        
        if success_rate >= 90:
            print("🎉 Excellent! Backend API is working properly.")
        elif success_rate >= 70:
            print("⚠️  Good, but some issues need attention.")
        else:
            print("🚨 Critical issues found. Backend needs immediate attention.")
        
        return success_rate >= 90

if __name__ == "__main__":
    tester = APITester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)