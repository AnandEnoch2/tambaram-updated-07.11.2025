import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, FileText, Download, ArrowRight } from 'lucide-react';

const NewServices = ({ isEnglish }: { isEnglish: boolean }) => {
  const newServices = [
    {
      title: isEnglish ? "Online Birth Certificate" : <span className="tamil">ஆன்லைன் பிறப்பு சான்றிதழ்</span>,
      description: isEnglish 
        ? "Apply for birth certificates online with instant verification and digital delivery." 
        : <span className="tamil">உடனடி சரிபார்ப்பு மற்றும் டிஜிட்டல் டெலிவரியுடன் பிறப்பு சான்றிதழ்களுக்கு ஆன்லைனில் விண்ணப்பிக்கவும்.</span>,
      link: "/birth-certificate",
      icon: <FileText className="h-6 w-6" />
    },
    {
      title: isEnglish ? "Digital Trade License" : <span className="tamil">டிஜிட்டல் வர்த்தக உரிமம்</span>,
      description: isEnglish 
        ? "Get your trade license approved digitally with faster processing and online tracking." 
        : <span className="tamil">வேகமான செயலாக்கம் மற்றும் ஆன்லைன் கண்காணிப்புடன் உங்கள் வர்த்தக உரிமத்தை டிஜிட்டல் முறையில் அங்கீகரிக்கவும்.</span>,
      link: "/trade-license",
      icon: <Download className="h-6 w-6" />
    },
    {
      title: isEnglish ? "Mobile App Launch" : <span className="tamil">மொபைல் ஆப் வெளியீடு</span>,
      description: isEnglish 
        ? "Download our new mobile app for all municipal services on your smartphone." 
        : <span className="tamil">உங்கள் ஸ்மார்ட்ஃபோனில் அனைத்து நகராட்சி சேவைகளுக்கும் எங்கள் புதிய மொபைல் ஆப்ஸைப் பதிவிறக்கவும்.</span>,
      link: "/mobile-app",
      icon: <Sparkles className="h-6 w-6" />
    }
  ];

  return (
    <section className="py-12 bg-green-50">
      <div className="container-custom">
        <div className="flex items-center mb-8">
          <Sparkles className="text-green-600 mr-3" size={28} />
          <h2 className="text-2xl font-bold text-green-800">
            🆕 {isEnglish ? "NEW SERVICES" : <span className="tamil">புதிய சேவைகள்</span>}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-center mb-4">
                <div className="text-green-600 mr-3 group-hover:text-green-700 transition-colors">
                  {service.icon}
                </div>
                <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                  {isEnglish ? "NEW" : "புதிய"}
                </span>
              </div>
              <h3 className="text-lg font-bold text-green-800 mb-3">{service.title}</h3>
              <p className="text-gray-700 mb-4">{service.description}</p>
              <a 
                href={service.link}
                className="inline-flex items-center text-green-600 hover:text-green-800 font-medium group-hover:translate-x-1 transition-all"
              >
                {isEnglish ? "Try Now" : <span className="tamil">இப்போது முயற்சிக்கவும்</span>}
                <ArrowRight size={16} className="ml-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewServices;