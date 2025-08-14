import React from 'react';
import { Calendar, MessageCircle, Shield, Clock } from 'lucide-react';

interface HeroProps {
  onBookAppointment: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookAppointment }) => {
  return (
    <section id="home" className="bg-gradient-to-br from-sky-50 to-teal-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Your Health,
                <span className="text-sky-500 block">Our Priority</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Experience world-class healthcare with MasterCare. Book appointments, 
                chat with certified doctors, and take control of your health journey.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onBookAppointment}
                className="bg-sky-500 text-white px-8 py-4 rounded-lg hover:bg-sky-600 transition-all duration-200 transform hover:scale-105 font-semibold text-lg shadow-lg"
              >
                Book Appointment
              </button>
              <button className="border-2 border-sky-500 text-sky-500 px-8 py-4 rounded-lg hover:bg-sky-500 hover:text-white transition-all duration-200 transform hover:scale-105 font-semibold text-lg">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-sky-500">500+</div>
                <div className="text-gray-600">Expert Doctors</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-500">50k+</div>
                <div className="text-gray-600">Happy Patients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-500">24/7</div>
                <div className="text-gray-600">Available</div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-sky-100 p-3 rounded-lg w-fit mb-4">
                <Calendar className="h-6 w-6 text-sky-500" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Easy Booking</h3>
              <p className="text-gray-600 text-sm">Schedule appointments with your preferred doctors instantly</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-teal-100 p-3 rounded-lg w-fit mb-4">
                <MessageCircle className="h-6 w-6 text-teal-500" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Online Chat</h3>
              <p className="text-gray-600 text-sm">Connect with doctors through secure messaging</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-emerald-100 p-3 rounded-lg w-fit mb-4">
                <Shield className="h-6 w-6 text-emerald-500" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Secure & Safe</h3>
              <p className="text-gray-600 text-sm">Your medical data is protected with enterprise-grade security</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-orange-100 p-3 rounded-lg w-fit mb-4">
                <Clock className="h-6 w-6 text-orange-500" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600 text-sm">Round-the-clock medical assistance when you need it</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};