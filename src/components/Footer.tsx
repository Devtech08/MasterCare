import React from 'react';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-sky-500 p-2 rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold">MasterCare</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Your trusted healthcare partner, providing world-class medical services 
              with compassion and excellence.
            </p>
            <div className="flex space-x-4">
              <div className="bg-gray-800 p-2 rounded-lg hover:bg-sky-500 transition-colors duration-200 cursor-pointer">
                <Facebook className="h-5 w-5" />
              </div>
              <div className="bg-gray-800 p-2 rounded-lg hover:bg-sky-500 transition-colors duration-200 cursor-pointer">
                <Twitter className="h-5 w-5" />
              </div>
              <div className="bg-gray-800 p-2 rounded-lg hover:bg-sky-500 transition-colors duration-200 cursor-pointer">
                <Instagram className="h-5 w-5" />
              </div>
              <div className="bg-gray-800 p-2 rounded-lg hover:bg-sky-500 transition-colors duration-200 cursor-pointer">
                <Linkedin className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-sky-400 transition-colors duration-200">Home</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-sky-400 transition-colors duration-200">Services</a></li>
              <li><a href="#doctors" className="text-gray-300 hover:text-sky-400 transition-colors duration-200">Doctors</a></li>
              <li><a href="#" className="text-gray-300 hover:text-sky-400 transition-colors duration-200">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-sky-400 transition-colors duration-200">Blog</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-sky-400 transition-colors duration-200">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li><span className="text-gray-300">Cardiology</span></li>
              <li><span className="text-gray-300">Neurology</span></li>
              <li><span className="text-gray-300">Pediatrics</span></li>
              <li><span className="text-gray-300">Emergency Care</span></li>
              <li><span className="text-gray-300">General Medicine</span></li>
              <li><span className="text-gray-300">Ophthalmology</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-sky-400 mt-1" />
                <div>
                  <p className="text-gray-300">
                    123 Medical Center Drive<br />
                    Healthcare District<br />
                    New York, NY 10001
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-sky-400" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-sky-400" />
                <span className="text-gray-300">info@mastercare.com</span>
              </div>
            </div>
            <div className="mt-6">
              <h4 className="font-medium mb-2">Emergency Hotline</h4>
              <p className="text-2xl font-bold text-red-400">911</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">
              © 2025 MasterCare. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors duration-200">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors duration-200">HIPAA Compliance</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};