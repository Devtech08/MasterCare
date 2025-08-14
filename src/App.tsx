import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Doctors } from './components/Doctors';
import { BookingModal } from './components/BookingModal';
import { ChatModal } from './components/ChatModal';
import { LoginModal } from './components/LoginModal';
import { Footer } from './components/Footer';

function App() {
  const [showBooking, setShowBooking] = useState(false);
  const [showChat, setChatShow] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleBookAppointment = (doctor = null) => {
    if (!isLoggedIn) {
      setShowLogin(true);
      return;
    }
    setSelectedDoctor(doctor);
    setShowBooking(true);
  };

  const handleStartChat = (doctor) => {
    if (!isLoggedIn) {
      setShowLogin(true);
      return;
    }
    setSelectedDoctor(doctor);
    setChatShow(true);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header 
        isLoggedIn={isLoggedIn}
        user={user}
        onLogin={() => setShowLogin(true)}
        onLogout={handleLogout}
      />
      
      <Hero onBookAppointment={() => handleBookAppointment()} />
      
      <Services />
      
      <Doctors 
        onBookAppointment={handleBookAppointment}
        onStartChat={handleStartChat}
      />
      
      <Footer />

      {showBooking && (
        <BookingModal
          doctor={selectedDoctor}
          onClose={() => {
            setShowBooking(false);
            setSelectedDoctor(null);
          }}
        />
      )}

      {showChat && (
        <ChatModal
          doctor={selectedDoctor}
          user={user}
          onClose={() => {
            setChatShow(false);
            setSelectedDoctor(null);
          }}
        />
      )}

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  );
}

export default App;