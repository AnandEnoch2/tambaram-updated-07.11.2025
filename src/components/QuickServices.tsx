import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, FileText, Search, Download, Phone, MapPin, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const QuickServices = ({ isEnglish }: { isEnglish: boolean }) => {
  const services = [
    {
      icon: <Calculator className="h-6 w-6 sm:h-8 sm:w-8" />,
      title: isEnglish ? "Tax Calculator" : <span className="tamil">வரி கணிப்பான்</span>,
      description: isEnglish ? "Calculate your property tax" : <span className="tamil">உங்கள் சொத்து வரியை கணக்கிடுங்கள்</span>,
      link: "/calculator"
    },
    {
      icon: <Search className="h-6 w-6 sm:h-8 sm:w-8" />,
      title: isEnglish ? "Property Search" : <span className="tamil">சொத்து தேடல்</span>,
      description: isEnglish ? "Search property details" : <span className="tamil">சொத்து விவரங்களைத் தேடுங்கள்</span>,
      link: "/search"
    },
    {
      icon: <FileText className="h-6 w-6 sm:h-8 sm:w-8" />,
      title: isEnglish ? "Tax Receipt" : <span className="tamil">வரி ரசீது</span>,
      description: isEnglish ? "Download tax receipts" : <span className="tamil">வரி ரசீதுகளை பதிவிறக்கவும்</span>,
      link: "/receipts"
    },
    {
      icon: <Download className="h-6 w-6 sm:h-8 sm:w-8" />,
      title: isEnglish ? "Forms & Downloads" : <span className="tamil">படிவங்கள் & பதிவிறக்கங்கள்</span>,
      description: isEnglish ? "Download application forms" : <span className="tamil">விண்ணப்ப படிவங்களை பதிவிறக்கவும்</span>,
      link: "/downloads"
    },
    {
      icon: <Phone className="h-6 w-6 sm:h-8 sm:w-8" />,
      title: isEnglish ? "Grievance" : <span className="tamil">புகார்</span>,
      description: isEnglish ? "Submit complaints online" : <span className="tamil">ஆன்லைனில் புகார்களை சமர்ப்பிக்கவும்</span>,
      link: "/grievance"
    },
    {
      icon: <MapPin className="h-6 w-6 sm:h-8 sm:w-8" />,
      title: isEnglish ? "Ward Information" : <span className="tamil">வார்டு தகவல்</span>,
      description: isEnglish ? "Find your ward details" : <span className="tamil">உங்கள் வார்டு விவரங்களைக் கண்டறியுங்கள்</span>,
      link: "/ward-info"
    },
    {
      icon: <Clock className="h-6 w-6 sm:h-8 sm:w-8" />,
      title: isEnglish ? "Office Hours" : <span className="tamil">அலுவலக நேரம்</span>,
      description: isEnglish ? "Check office timings" : <span className="tamil">அலுவலக நேரங்களைச் சரிபார்க்கவும்</span>,
      link: "/office-hours"
    },
    {
      icon: <Users className="h-6 w-6 sm:h-8 sm:w-8" />,
      title: isEnglish ? "Officials" : <span className="tamil">அதிகாரிகள்</span>,
      description: isEnglish ? "Contact municipal officials" : <span className="tamil">நகராட்சி அதிகாரிகளைத் தொடர்பு கொள்ளுங்கள்</span>,
      link: "/officials"
    }
  ];

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-white">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary-800 mb-4 sm:mb-6">
            {isEnglish ? "Quick Services" : <span className="tamil">விரைவு சேவைகள்</span>}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base px-4">
            {isEnglish 
              ? "Access essential municipal services quickly and efficiently through our online portal." 
              : <span className="tamil">எங்கள் ஆன்லைன் போர்டல் மூலம் அத்தியாவசிய நகராட்சி சேவைகளை விரைவாகவும் திறமையாகவும் அணுகவும்.</span>}
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link to={service.link} className="block">
                <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 lg:p-6 text-center hover:shadow-xl transition-all duration-300 group-hover:scale-105 h-full">
                  <div className="text-primary-600 mb-2 sm:mb-4 flex justify-center group-hover:text-accent transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-sm sm:text-base lg:text-lg font-bold text-primary-800 mb-1 sm:mb-2 group-hover:text-primary-900">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    {service.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickServices;