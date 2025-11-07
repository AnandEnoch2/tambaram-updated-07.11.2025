import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Calendar, Clock, Download } from 'lucide-react';

const OfficialNotices = ({ isEnglish }: { isEnglish: boolean }) => {
  const notices = [
    {
      title: isEnglish ? "Republic Day Holiday Notice" : <span className="tamil">குடியரசு தின விடுமுறை அறிவிப்பு</span>,
      description: isEnglish 
        ? "Municipal offices will remain closed on January 26th (Republic Day). Online services will be available." 
        : <span className="tamil">ஜனவரி 26 (குடியரசு தினம்) அன்று நகராட்சி அலுவலகங்கள் மூடப்பட்டிருக்கும். ஆன்லைன் சேவைகள் கிடைக்கும்.</span>,
      date: "January 26, 2025",
      type: "holiday"
    },
    {
      title: isEnglish ? "Office Hours Update" : <span className="tamil">அலுவலக நேர புதுப்பிப்பு</span>,
      description: isEnglish 
        ? "New office hours: Monday to Friday 9:00 AM to 5:30 PM, Saturday 9:00 AM to 1:00 PM." 
        : <span className="tamil">புதிய அலுவலக நேரம்: திங்கள் முதல் வெள்ளி காலை 9:00 முதல் மாலை 5:30, சனி காலை 9:00 முதல் மதியம் 1:00.</span>,
      date: "Effective January 1, 2025",
      type: "update"
    },
    {
      title: isEnglish ? "Annual Budget Meeting" : <span className="tamil">வருடாந்திர பட்ஜெட் கூட்டம்</span>,
      description: isEnglish 
        ? "Public consultation meeting for annual budget planning scheduled for February 15th at Town Hall." 
        : <span className="tamil">வருடாந்திர பட்ஜெட் திட்டமிடலுக்கான பொது ஆலோசனை கூட்டம் பிப்ரவரி 15 அன்று டவுன் ஹாலில் திட்டமிடப்பட்டுள்ளது.</span>,
      date: "February 15, 2025",
      type: "meeting"
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'holiday': return <Calendar className="h-5 w-5" />;
      case 'update': return <Clock className="h-5 w-5" />;
      case 'meeting': return <FileText className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'holiday': return 'text-blue-600 bg-blue-50';
      case 'update': return 'text-purple-600 bg-purple-50';
      case 'meeting': return 'text-indigo-600 bg-indigo-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <section className="py-12 bg-yellow-50">
      <div className="container-custom">
        <div className="flex items-center mb-8">
          <FileText className="text-yellow-600 mr-3" size={28} />
          <h2 className="text-2xl font-bold text-yellow-800">
            📋 {isEnglish ? "OFFICIAL NOTICES" : <span className="tamil">அதிகாரப்பூர்வ அறிவிப்புகள்</span>}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {notices.map((notice, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-4 ${getTypeColor(notice.type)}`}>
                {getTypeIcon(notice.type)}
                <span className="ml-2">
                  {isEnglish ? "NOTICE" : "அறிவிப்பு"}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-yellow-800 mb-3">{notice.title}</h3>
              <p className="text-gray-700 mb-4">{notice.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar size={16} className="mr-2" />
                  <span>{notice.date}</span>
                </div>
                <button className="text-yellow-600 hover:text-yellow-800 font-medium">
                  <Download size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfficialNotices;