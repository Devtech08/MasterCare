import React from 'react';
import { Heart, Menu, User, LogOut } from 'lucide-react';

interface HeaderProps {
  isLoggedIn: boolean;
  user: any;
  onLogin: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isLoggedIn, user, onLogin, onLogout }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-sky-500 p-2 rounded-lg">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">MasterCare</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-sky-500 transition-colors duration-200 font-medium">
              Home
            </a>
            <a href="#services" className="text-gray-700 hover:text-sky-500 transition-colors duration-200 font-medium">
              Services
            </a>
            <a href="#doctors" className="text-gray-700 hover:text-sky-500 transition-colors duration-200 font-medium">
              Doctors
            </a>
            <a href="#contact" className="text-gray-700 hover:text-sky-500 transition-colors duration-200 font-medium">
              Contact
            </a>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-gray-600" />
                  <span className="text-gray-700 font-medium">{user?.name}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors duration-200"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onLogin}
                className="bg-sky-500 text-white px-6 py-2 rounded-lg hover:bg-sky-600 transition-all duration-200 transform hover:scale-105 font-medium"
              >
                Login
              </button>
            )}
            
            {/* Mobile menu button */}
            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <Menu className="h-6 w-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};