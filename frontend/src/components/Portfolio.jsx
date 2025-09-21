import React, { useState, useEffect } from 'react';
import { portfolioData } from '../mock';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Mail, 
  MapPin, 
  ChevronRight, 
  Star, 
  TrendingUp,
  Users,
  Award,
  Target
} from 'lucide-react';

const Portfolio = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-light tracking-tight">
              {portfolioData.personal.name}
            </div>
            <div className="hidden md:flex items-center space-x-8 text-sm">
              <a href="#services" className="hover:text-gray-600 transition-colors">Services</a>
              <a href="#work" className="hover:text-gray-600 transition-colors">Work</a>
              <a href="#testimonials" className="hover:text-gray-600 transition-colors">Testimonials</a>
              <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                Contact
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-6xl mx-auto text-center">
          <div className={`transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-7xl md:text-8xl font-light tracking-tight leading-none mb-6">
              {portfolioData.personal.tagline.split(' ').slice(0, 4).join(' ')}
              <br />
              <span className="text-gray-400">
                {portfolioData.personal.tagline.split(' ').slice(4).join(' ')}
              </span>
            </h1>
            <p className="text-xl md:text-2xl font-light text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              {portfolioData.personal.mission}
            </p>
            
            {/* Abstract rotating graphic */}
            <div className="relative w-32 h-32 mx-auto mb-12">
              <div className="absolute inset-0 border border-gray-300 rounded-full animate-spin-slow opacity-40"></div>
              <div className="absolute inset-4 border border-gray-400 rounded-full animate-spin-reverse opacity-60"></div>
              <div className="absolute inset-8 bg-black rounded-full"></div>
            </div>

            <Button 
              className="bg-black text-white hover:bg-gray-900 px-8 py-6 text-lg"
              onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
            >
              Explore My Work <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {portfolioData.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-light mb-2">{stat.number}</div>
                <div className="text-sm text-gray-600 uppercase tracking-wider">{stat.label}</div>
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
            {portfolioData.services.map((service, index) => (
              <Card key={service.id} className="border-gray-200 hover:shadow-lg transition-shadow group">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-6">
                    {index === 0 && <Target className="h-6 w-6 text-white" />}
                    {index === 1 && <Users className="h-6 w-6 text-white" />}
                    {index === 2 && <TrendingUp className="h-6 w-6 text-white" />}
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
            {portfolioData.caseStudies.map((study, index) => (
              <div key={study.id} className="group cursor-pointer">
                <div className="aspect-[4/3] bg-gray-200 rounded-lg mb-6 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center">
                    <div className="text-gray-500 text-6xl font-light">{index + 1}</div>
                  </div>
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

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-light mb-16 text-center">Testimonials</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {portfolioData.testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-gray-200">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-black text-black" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-200 rounded-full mr-4 flex items-center justify-center">
                      <span className="text-gray-600 font-medium">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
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
      <section className="py-24 px-6 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-light mb-8">Let's Build Something</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Ready to transform your startup with strategic AI? Let's discuss how we can accelerate your growth.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
            <div className="flex items-center">
              <Mail className="h-5 w-5 mr-3" />
              <span className="text-lg">{portfolioData.personal.email}</span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-5 w-5 mr-3" />
              <span className="text-lg">{portfolioData.personal.location}</span>
            </div>
          </div>
          
          <Button 
            className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-lg"
            onClick={() => window.location.href = `mailto:${portfolioData.personal.email}`}
          >
            Start a Conversation
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-black text-white border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-lg font-light mb-4 md:mb-0">
              {portfolioData.personal.name}
            </div>
            <div className="text-sm text-gray-400">
              © 2024 All rights reserved. Crafted with precision.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;