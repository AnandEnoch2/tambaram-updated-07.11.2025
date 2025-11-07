import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock, ExternalLink } from 'lucide-react';

const UrgentNotices = ({ isEnglish }: { isEnglish: boolean }) => {
  const urgentNotices = [
    {
      title: isEnglish ? "Property Tax Deadline Extended" : <span className="tamil">சொத்து வரி காலக்கெடு நீட்டிப்பு</span>,
      description: isEnglish 
        ? "Property tax payment deadline has been extended to January 31st, 2025 due to technical maintenance." 
        : <span className="tamil">தொழில்நுட்ப பராமரிப்பு காரணமாக சொத்து வரி கட்டணத்திற்கான காலக்கெடு ஜனவரி 31, 2025 வரை நீட்டிக்கப்பட்டுள்ளது.</span>,
      link: "/tax-extension",
      urgent: true
    },
    {
      title: isEnglish ? "Emergency Water Supply Notice" : <span className="tamil">அவசர நீர் வழங்கல் அறிவிப்பு</span>,
      description: isEnglish 
        ? "Temporary water supply disruption in Zones 3-5 from 10 AM to 4 PM today for pipeline maintenance." 
        : <span className="tamil">குழாய் பராமரிப்புக்காக இன்று காலை 10 மணி முதல் மாலை 4 மணி வரை மண்டலம் 3-5 இல் தற்காலிக நீர் வழங்கல் இடையூறு.</span>,
      link: "/water-notice",
      urgent: true
    }
  ];

  return (
    <section className="py-8 bg-red-50 border-l-4 border-l-red-500">
      <div className="container-custom">
        <div className="flex items-center mb-6">
          <AlertTriangle className="text-red-600 mr-3 animate-pulse" size={28} />
          <h2 className="text-2xl font-bold text-red-800">
            🚨 {isEnglish ? "URGENT NOTICES" : <span className="tamil">அவசர அறிவிப்புகள்</span>}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {urgentNotices.map((notice, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-l-red-500 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold text-red-800">{notice.title}</h3>
                <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                  {isEnglish ? "URGENT" : "அவசரம்"}
                </span>
              </div>
              <p className="text-gray-700 mb-4">{notice.description}</p>
              <a 
                href={notice.link}
                className="inline-flex items-center text-red-600 hover:text-red-800 font-medium"
              >
                {isEnglish ? "Read More" : <span className="tamil">மேலும் படிக்க</span>}
                <ExternalLink size={16} className="ml-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UrgentNotices;