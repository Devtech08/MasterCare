import React from 'react';
import { Star, Calendar, MessageCircle, MapPin } from 'lucide-react';

interface DoctorsProps {
  onBookAppointment: (doctor: any) => void;
  onStartChat: (doctor: any) => void;
}

export const Doctors: React.FC<DoctorsProps> = ({ onBookAppointment, onStartChat }) => {
  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      reviews: 127,
      location: 'New York',
      experience: '15+ years',
      available: true
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Neurologist',
      image: 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      reviews: 98,
      location: 'Los Angeles',
      experience: '12+ years',
      available: true
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialty: 'Pediatrician',
      image: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      reviews: 156,
      location: 'Chicago',
      experience: '10+ years',
      available: false
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      specialty: 'Ophthalmologist',
      image: 'https://images.pexels.com/photos/6749777/pexels-photo-6749777.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      reviews: 89,
      location: 'Miami',
      experience: '8+ years',
      available: true
    },
    {
      id: 5,
      name: 'Dr. Lisa Thompson',
      specialty: 'General Medicine',
      image: 'https://images.pexels.com/photos/5452274/pexels-photo-5452274.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      reviews: 134,
      location: 'Seattle',
      experience: '14+ years',
      available: true
    },
    {
      id: 6,
      name: 'Dr. Robert Davis',
      specialty: 'Emergency Medicine',
      image: 'https://images.pexels.com/photos/6749773/pexels-photo-6749773.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      reviews: 203,
      location: 'Boston',
      experience: '18+ years',
      available: true
    }
  ];

  return (
    <section id="doctors" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Meet Our Expert Doctors
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our team of certified medical professionals is dedicated to providing 
            you with the highest quality healthcare services.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* Doctor Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium ${
                  doctor.available 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {doctor.available ? 'Available' : 'Busy'}
                </div>
              </div>

              {/* Doctor Info */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {doctor.name}
                  </h3>
                  <p className="text-sky-500 font-medium">{doctor.specialty}</p>
                </div>

                {/* Rating and Reviews */}
                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="ml-1 text-gray-900 font-medium">{doctor.rating}</span>
                  </div>
                  <span className="text-gray-500 ml-2">({doctor.reviews} reviews)</span>
                </div>

                {/* Location and Experience */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{doctor.location}</span>
                  </div>
                  <div className="text-gray-600">
                    <span className="font-medium">Experience:</span> {doctor.experience}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => onBookAppointment(doctor)}
                    disabled={!doctor.available}
                    className={`flex-1 flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      doctor.available
                        ? 'bg-sky-500 text-white hover:bg-sky-600 transform hover:scale-105'
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Book
                  </button>
                  <button
                    onClick={() => onStartChat(doctor)}
                    disabled={!doctor.available}
                    className={`flex-1 flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      doctor.available
                        ? 'border-2 border-sky-500 text-sky-500 hover:bg-sky-500 hover:text-white transform hover:scale-105'
                        : 'border-2 border-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Chat
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};