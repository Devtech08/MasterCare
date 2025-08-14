import React, { useState, useRef, useEffect } from 'react';
import { X, Send, User, Bot } from 'lucide-react';

interface ChatModalProps {
  doctor: any;
  user: any;
  onClose: () => void;
}

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'doctor';
  timestamp: Date;
}

export const ChatModal: React.FC<ChatModalProps> = ({ doctor, user, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: `Hello ${user?.name || 'there'}! I'm ${doctor?.name}. How can I help you today?`,
      sender: 'doctor',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate doctor response
    setTimeout(() => {
      const doctorResponse: Message = {
        id: Date.now() + 1,
        text: getDoctorResponse(inputMessage),
        sender: 'doctor',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, doctorResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getDoctorResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('fever') || message.includes('temperature')) {
      return "I understand you're experiencing fever. How high is your temperature? Also, do you have any other symptoms like headache, body aches, or chills?";
    } else if (message.includes('headache')) {
      return "Headaches can have various causes. How long have you been experiencing this? Is it a dull ache or sharp pain? Any triggers you've noticed?";
    } else if (message.includes('cough')) {
      return "I see you have a cough. Is it dry or are you bringing up phlegm? How long has this been going on? Any fever or chest pain?";
    } else if (message.includes('pain')) {
      return "I'm sorry to hear about your pain. Can you describe the location and intensity on a scale of 1-10? When did it start?";
    } else if (message.includes('thank')) {
      return "You're welcome! Is there anything else I can help you with today? Remember, if symptoms worsen, don't hesitate to book an in-person appointment.";
    } else {
      return "Thank you for sharing that information. Could you provide a bit more detail about your symptoms? This will help me give you better guidance.";
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <img
              src={doctor?.image}
              alt={doctor?.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-bold text-gray-900">{doctor?.name}</h3>
              <p className="text-sm text-gray-500">{doctor?.specialty}</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-xs text-green-600">Online</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className="flex items-start space-x-2 max-w-[80%]">
                {message.sender === 'doctor' && (
                  <img
                    src={doctor?.image}
                    alt={doctor?.name}
                    className="w-8 h-8 rounded-full object-cover mt-1"
                  />
                )}
                
                <div
                  className={`p-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-sky-500 text-white rounded-br-sm'
                      : 'bg-gray-100 text-gray-900 rounded-bl-sm'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-sky-100' : 'text-gray-500'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>

                {message.sender === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center mt-1">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-2 max-w-[80%]">
                <img
                  src={doctor?.image}
                  alt={doctor?.name}
                  className="w-8 h-8 rounded-full object-cover mt-1"
                />
                <div className="bg-gray-100 p-3 rounded-lg rounded-bl-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <form onSubmit={handleSendMessage} className="flex space-x-3">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-200"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim()}
              className="bg-sky-500 text-white p-2 rounded-lg hover:bg-sky-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
          <p className="text-xs text-gray-500 mt-2">
            This is a secure, encrypted conversation with {doctor?.name}
          </p>
        </div>
      </div>
    </div>
  );
};