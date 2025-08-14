import React from 'react';
import { Heart, Brain, Eye, Stethoscope, Activity, Users } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      icon: Heart,
      title: 'Cardiology',
      description: 'Complete heart care with advanced diagnostic and treatment options',
      color: 'bg-red-100 text-red-500'
    },
    {
      icon: Brain,
      title: 'Neurology',
      description: 'Expert neurological care for brain and nervous system conditions',
      color: 'bg-purple-100 text-purple-500'
    },
    {
      icon: Eye,
      title: 'Ophthalmology',
      description: 'Comprehensive eye care and vision correction services',
      color: 'bg-blue-100 text-blue-500'
    },
    {
      icon: Stethoscope,
      title: 'General Medicine',
      description: 'Primary healthcare services for all your medical needs',
      color: 'bg-green-100 text-green-500'
    },
    {
      icon: Activity,
      title: 'Emergency Care',
      description: '24/7 emergency medical services with rapid response',
      color: 'bg-orange-100 text-orange-500'
    },
    {
      icon: Users,
      title: 'Pediatrics',
      description: 'Specialized medical care for infants, children, and adolescents',
      color: 'bg-pink-100 text-pink-500'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Medical Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive healthcare solutions tailored to meet your needs with 
            state-of-the-art facilities and expert medical professionals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className={`${service.color} p-4 rounded-lg w-fit mb-6`}>
                <service.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <button className="text-sky-500 font-semibold hover:text-sky-600 transition-colors duration-200 flex items-center group">
                Learn More
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};