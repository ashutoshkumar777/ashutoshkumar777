import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { useToast } from '../hooks/use-toast';
import { 
  Mail, 
  MapPin, 
  ChevronRight, 
  Star, 
  TrendingUp,
  Users,
  Award,
  Target,
  Loader2,
  ExternalLink,
  CheckCircle,
  Brain,
  Cpu,
  Database,
  Linkedin,
  Twitter,
  Calendar
} from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Portfolio = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [portfolio, setPortfolio] = useState(null);
  const [services, setServices] = useState([]);
  const [caseStudies, setCaseStudies] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // Enhanced portfolio data
  const expertise = [
    "Machine Learning & Deep Learning",
    "Natural Language Processing", 
    "Computer Vision & OCR",
    "Predictive Analytics",
    "AI Strategy & Implementation",
    "Data Engineering & MLOps"
  ];

  const techStack = [
    { name: "Python", category: "Language" },
    { name: "TensorFlow", category: "ML Framework" },
    { name: "PyTorch", category: "ML Framework" },
    { name: "AWS", category: "Cloud" },
    { name: "Docker", category: "DevOps" },
    { name: "MongoDB", category: "Database" }
  ];

  const methodology = [
    { step: "1", title: "Discovery & Assessment", desc: "Analyze current state and AI opportunities" },
    { step: "2", title: "Strategy Development", desc: "Design tailored AI roadmap and implementation plan" },
    { step: "3", title: "Proof of Concept", desc: "Build and validate MVP solutions" },
    { step: "4", title: "Scale & Deploy", desc: "Full implementation with monitoring and optimization" }
  ];

  const pricingPlans = [
    {
      name: "Strategy Session",
      price: "$2,500",
      duration: "1-2 weeks",
      features: [
        "AI readiness assessment",
        "Strategic roadmap development", 
        "Technology recommendations",
        "ROI projections",
        "2 follow-up sessions"
      ]
    },
    {
      name: "Implementation Project",
      price: "$15,000+",
      duration: "2-6 months", 
      features: [
        "End-to-end AI solution development",
        "Custom model training",
        "Production deployment",
        "Team training & documentation",
        "3 months post-launch support"
      ]
    },
    {
      name: "Retainer Partnership",
      price: "$8,000/month",
      duration: "Ongoing",
      features: [
        "Monthly AI strategy reviews",
        "Continuous optimization",
        "Priority support & guidance",
        "Team training & workshops",
        "Technology stack evolution"
      ]
    }
  ];

  // Fetch all portfolio data
  useEffect(() => {
    const fetchPortfolioData = async () => {
      try {
        setIsLoading(true);
        
        const [portfolioRes, servicesRes, caseStudiesRes, testimonialsRes] = await Promise.all([
          axios.get(`${API}/portfolio`),
          axios.get(`${API}/services`),
          axios.get(`${API}/case-studies`),
          axios.get(`${API}/testimonials`)
        ]);
        
        setPortfolio(portfolioRes.data);
        setServices(servicesRes.data);
        setCaseStudies(caseStudiesRes.data);
        setTestimonials(testimonialsRes.data);
        
        setIsLoaded(true);
      } catch (error) {
        console.error('Error fetching portfolio data:', error);
        toast({
          title: "Error loading portfolio",
          description: "Please refresh the page or try again later.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchPortfolioData();
  }, [toast]);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await axios.post(`${API}/contact`, contactForm);
      
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you within 24 hours.",
      });
      
      setContactForm({
        name: '',
        email: '',
        company: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast({
        title: "Error sending message",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    });
  };

  if (isLoading || !portfolio) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-light tracking-tight">
              {portfolio.personal.name}
            </div>
            <div className="hidden md:flex items-center space-x-8 text-sm">
              <a href="#about" className="hover:text-gray-600 transition-colors">About</a>
              <a href="#services" className="hover:text-gray-600 transition-colors">Services</a>
              <a href="#work" className="hover:text-gray-600 transition-colors">Work</a>
              <a href="#pricing" className="hover:text-gray-600 transition-colors">Pricing</a>
              <a href="#testimonials" className="hover:text-gray-600 transition-colors">Testimonials</a>
              <Button 
                variant="outline" 
                className="border-black text-black hover:bg-black hover:text-white"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-6xl mx-auto text-center">
          <div className={`transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            
            {/* Profile Image */}
            <div className="mb-8">
              <img 
                src={portfolio.personal.profile_image || "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCACAAIADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD3+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//Z"} 
                alt={portfolio.personal.name}
                className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-gray-200 shadow-lg"
              />
            </div>

            <h1 className="text-7xl md:text-8xl font-light tracking-tight leading-none mb-6">
              {portfolio.personal.tagline.split(' ').slice(0, 4).join(' ')}
              <br />
              <span className="text-gray-400">
                {portfolio.personal.tagline.split(' ').slice(4).join(' ')}
              </span>
            </h1>
            <p className="text-xl md:text-2xl font-light text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              {portfolio.personal.mission}
            </p>
            
            {/* Social Links */}
            <div className="flex justify-center space-x-6 mb-12">
              <a href="https://linkedin.com/in/ashutoshkumar" target="_blank" rel="noopener noreferrer" 
                 className="text-gray-600 hover:text-black transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="https://twitter.com/ashutoshkumar" target="_blank" rel="noopener noreferrer"
                 className="text-gray-600 hover:text-black transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
            
            {/* Abstract rotating graphic */}
            <div className="relative w-32 h-32 mx-auto mb-12">
              <div className="absolute inset-0 border border-gray-300 rounded-full animate-spin-slow opacity-40"></div>
              <div className="absolute inset-4 border border-gray-400 rounded-full animate-spin-reverse opacity-60"></div>
              <div className="absolute inset-8 bg-black rounded-full"></div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-black text-white hover:bg-gray-900 px-8 py-6 text-lg"
                onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
              >
                Explore My Work <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline"
                className="border-black text-black hover:bg-gray-50 px-8 py-6 text-lg"
                onClick={() => window.open('https://calendly.com/ashutoshkumar', '_blank')}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Book Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {portfolio.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-light mb-2">{stat.number}</div>
                <div className="text-sm text-gray-600 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light mb-16 text-center">About</h2>
          
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-3xl font-light mb-6">AI Strategy Consultant & Technical Leader</h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                With over 8 years in AI and machine learning, I've helped 50+ startups navigate the complex AI landscape. 
                My expertise spans from strategic planning to hands-on implementation, ensuring your AI initiatives deliver measurable business value.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Previously at Google AI Research and Amazon Machine Learning, I bring enterprise-scale experience to ambitious startups 
                ready to transform their industries through intelligent technology.
              </p>
              
              <div className="mb-8">
                <h4 className="text-xl font-medium mb-4">Core Expertise</h4>
                <div className="grid grid-cols-2 gap-3">
                  {expertise.map((skill, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                      <span className="text-gray-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-xl font-medium mb-6">Technology Stack</h4>
              <div className="grid grid-cols-2 gap-4">
                {techStack.map((tech, index) => (
                  <Card key={index} className="p-4 border-gray-200">
                    <div className="flex items-center">
                      {tech.category === 'Language' && <Cpu className="h-8 w-8 text-blue-600 mr-3" />}
                      {tech.category === 'ML Framework' && <Brain className="h-8 w-8 text-purple-600 mr-3" />}
                      {tech.category === 'Cloud' && <TrendingUp className="h-8 w-8 text-green-600 mr-3" />}
                      {tech.category === 'DevOps' && <Target className="h-8 w-8 text-orange-600 mr-3" />}
                      {tech.category === 'Database' && <Database className="h-8 w-8 text-red-600 mr-3" />}
                      <div>
                        <div className="font-medium">{tech.name}</div>
                        <div className="text-sm text-gray-600">{tech.category}</div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light mb-4 text-center">My Process</h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            A proven methodology that transforms AI vision into profitable reality
          </p>
          
          <div className="grid md:grid-cols-4 gap-8">
            {methodology.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-2xl font-light mb-6 mx-auto">
                  {item.step}
                </div>
                <h3 className="text-xl font-medium mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light mb-4 text-center">Services</h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Strategic AI implementations that drive measurable growth for ambitious startups.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={service.id} className="border-gray-200 hover:shadow-lg transition-shadow group">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-6">
                    {service.icon_type === 'target' && <Target className="h-6 w-6 text-white" />}
                    {service.icon_type === 'users' && <Users className="h-6 w-6 text-white" />}
                    {service.icon_type === 'trending-up' && <TrendingUp className="h-6 w-6 text-white" />}
                  </div>
                  <h3 className="text-xl font-medium mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-black rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio/Work Section */}
      <section id="work" className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light mb-16 text-center">Selected Work</h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            {caseStudies.map((study, index) => (
              <div key={study.id} className="group cursor-pointer">
                <div className="aspect-[4/3] bg-gray-200 rounded-lg mb-6 overflow-hidden">
                  {study.image_url ? (
                    <img 
                      src={study.image_url} 
                      alt={study.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center">
                      <div className="text-gray-500 text-6xl font-light">{index + 1}</div>
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-medium mb-2 group-hover:text-gray-600 transition-colors">
                  {study.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{study.client}</p>
                <p className="text-gray-700 mb-4 leading-relaxed">{study.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {study.tags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <p className="text-sm font-medium text-black">{study.results}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light mb-4 text-center">Pricing</h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Transparent pricing for AI consulting services. All packages include full documentation and knowledge transfer.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`border-2 ${index === 1 ? 'border-black' : 'border-gray-200'} hover:shadow-lg transition-shadow`}>
                <CardContent className="p-8">
                  {index === 1 && (
                    <Badge className="bg-black text-white mb-4">Most Popular</Badge>
                  )}
                  <h3 className="text-2xl font-medium mb-2">{plan.name}</h3>
                  <div className="text-4xl font-light mb-2">{plan.price}</div>
                  <div className="text-gray-600 mb-8">{plan.duration}</div>
                  
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full ${index === 1 ? 'bg-black text-white hover:bg-gray-900' : 'border-black text-black hover:bg-gray-50'}`}
                    variant={index === 1 ? 'default' : 'outline'}
                    onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light mb-16 text-center">Testimonials</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-gray-200">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating || 5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-black text-black" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-200 rounded-full mr-4 flex items-center justify-center">
                      {testimonial.image_url ? (
                        <img 
                          src={testimonial.image_url} 
                          alt={testimonial.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-gray-600 font-medium">
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="font-medium">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.title}</div>
                      <div className="text-sm text-gray-600">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-black text-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-light mb-8">Let's Build Something</h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Ready to transform your startup with strategic AI? Let's discuss how we can accelerate your growth.
            </p>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto mb-12">
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={contactForm.name}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-md text-white placeholder-gray-400 focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={contactForm.email}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-md text-white placeholder-gray-400 focus:border-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <input
                  type="text"
                  name="company"
                  placeholder="Company Name (Optional)"
                  value={contactForm.company}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-md text-white placeholder-gray-400 focus:border-white focus:outline-none"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Tell me about your project and AI goals..."
                  value={contactForm.message}
                  onChange={handleFormChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-md text-white placeholder-gray-400 focus:border-white focus:outline-none resize-vertical"
                ></textarea>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-lg disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-6 text-lg"
                  onClick={() => window.open('https://calendly.com/ashutoshkumar', '_blank')}
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Schedule Call
                </Button>
              </div>
            </form>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
            <div className="flex items-center">
              <Mail className="h-5 w-5 mr-3" />
              <span className="text-lg">{portfolio.personal.email}</span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-5 w-5 mr-3" />
              <span className="text-lg">{portfolio.personal.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-black text-white border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-lg font-light mb-4 md:mb-0">
              {portfolio.personal.name} - AI Strategy Consultant
            </div>
            <div className="flex items-center space-x-6">
              <a href="https://linkedin.com/in/ashutoshkumar" target="_blank" rel="noopener noreferrer" 
                 className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://twitter.com/ashutoshkumar" target="_blank" rel="noopener noreferrer"
                 className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <div className="text-sm text-gray-400">
                © 2024 All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;