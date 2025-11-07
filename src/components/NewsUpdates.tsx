import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Bell } from 'lucide-react';

const NewsUpdates = ({ isEnglish }: { isEnglish: boolean }) => {
  const news = [
    {
      date: "2025-01-15",
      title: isEnglish ? "Property Tax Payment Deadline Extended" : <span className="tamil">சொத்து வரி கட்டண காலக்கெடு நீட்டிப்பு</span>,
      description: isEnglish 
        ? "The deadline for property tax payment has been extended to January 31st, 2025 due to technical maintenance." 
        : <span className="tamil">தொழில்நுட்ப பராமரிப்பு காரணமாக சொத்து வரி கட்டணத்திற்கான காலக்கெடு ஜனவரி 31, 2025 வரை நீட்டிக்கப்பட்டுள்ளது.</span>,
      type: "important"
    },
    {
      date: "2025-01-10",
      title: isEnglish ? "New Online Services Launched" : <span className="tamil">புதிய ஆன்லைன் சேவைகள் தொடங்கப்பட்டன</span>,
      description: isEnglish 
        ? "Birth certificate and death certificate applications can now be submitted online through our portal." 
        : <span className="tamil">பிறப்பு சான்றிதழ் மற்றும் இறப்பு சான்றிதழ் விண்ணப்பங்களை இப்போது எங்கள் போர்டல் மூலம் ஆன்லைனில் சமர்ப்பிக்கலாம்.</span>,
      type: "update"
    },
    {
      date: "2025-01-05",
      title: isEnglish ? "Municipal Office Holiday Notice" : <span className="tamil">நகராட்சி அலுவலக விடுமுறை அறிவிப்பு</span>,
      description: isEnglish 
        ? "Municipal offices will remain closed on January 26th (Republic Day). Online services will be available." 
        : <span className="tamil">ஜனவரி 26 (குடியரசு தினம்) அன்று நகராட்சி அலுவலகங்கள் மூடப்பட்டிருக்கும். ஆன்லைன் சேவைகள் கிடைக்கும்.</span>,
      type: "notice"
    },
    {
      date: "2024-12-28",
      title: isEnglish ? "Water Tax Collection Drive" : <span className="tamil">நீர் வரி சேகரிப்பு இயக்கம்</span>,
      description: isEnglish 
        ? "Special water tax collection drive from January 1st to 15th with 10% discount on early payment." 
        : <span className="tamil">ஜனவரி 1 முதல் 15 வரை சிறப்பு நீர் வரி சேகரிப்பு இயக்கம் முன்கூட்டியே கட்டணம் செலுத்துவதற்கு 10% தள்ளுபடியுடன்.</span>,
      type: "announcement"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'important': return 'bg-red-100 text-red-800';
      case 'update': return 'bg-blue-100 text-blue-800';
      case 'notice': return 'bg-yellow-100 text-yellow-800';
      case 'announcement': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title flex items-center justify-center">
            <Bell className="mr-3 text-primary-600" />
            {isEnglish ? "News & Updates" : <span className="tamil">செய்திகள் & புதுப்பிப்புகள்</span>}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            {isEnglish 
              ? "Stay informed with the latest announcements and updates from Tambaram City Municipal Corporation." 
              : <span className="tamil">தாம்பரம் நகர நகராட்சியின் சமீபத்திய அறிவிப்புகள் மற்றும் புதுப்பிப்புகளுடன் தகவலுடன் இருங்கள்.</span>}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {news.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center text-gray-500 text-sm">
                  <Calendar size={16} className="mr-2" />
                  {new Date(item.date).toLocaleDateString('en-IN')}
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(item.type)}`}>
                  {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                </span>
              </div>
              <h3 className="text-lg font-bold text-primary-800 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {item.description}
              </p>
              <button className="text-primary-600 hover:text-primary-800 font-medium flex items-center text-sm">
                {isEnglish ? "Read More" : <span className="tamil">மேலும் படிக்க</span>}
                <ArrowRight size={16} className="ml-1" />
              </button>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <button className="btn btn-outline">
            {isEnglish ? "View All News" : <span className="tamil">அனைத்து செய்திகளையும் பார்க்கவும்</span>}
          </button>
        </div>
      </div>
    </section>
  );
};

export default NewsUpdates;