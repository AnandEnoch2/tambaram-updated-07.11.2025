import React, { useState } from 'react';
import { X, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AnnouncementBanner = ({ isEnglish }: { isEnglish: boolean }) => {
  const [isVisible, setIsVisible] = useState(true);

  const announcements = [
    {
      text: isEnglish 
        ? "Property Tax Payment Deadline Extended to January 31st, 2025" 
        : <span className="tamil">சொத்து வரி கட்டண காலக்கெடு ஜனவரி 31, 2025 வரை நீட்டிப்பு</span>,
      urgent: true
    },
    {
      text: isEnglish 
        ? "New Online Services for Birth & Death Certificates Now Available" 
        : <span className="tamil">பிறப்பு & இறப்பு சான்றிதழ்களுக்கான புதிய ஆன்லைன் சேவைகள் இப்போது கிடைக்கின்றன</span>,
      urgent: false
    }
  ];

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="bg-accent text-primary-900 py-2 relative overflow-hidden"
      >
        <div className="container-custom">
          <div className="flex items-center justify-between">
            <div className="flex items-center flex-1">
              <Volume2 size={16} className="mr-2 flex-shrink-0" />
              <div className="flex-1 overflow-hidden">
                <motion.div
                  animate={{ x: [0, -100] }}
                  transition={{ 
                    duration: 20, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                  className="whitespace-nowrap"
                >
                  {announcements.map((announcement, index) => (
                    <span key={index} className="mr-8 font-medium">
                      {announcement.urgent && "🔴 "}
                      {announcement.text}
                    </span>
                  ))}
                </motion.div>
              </div>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="ml-4 hover:bg-primary-800 hover:text-white p-1 rounded transition-colors"
              aria-label="Close announcement"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AnnouncementBanner;