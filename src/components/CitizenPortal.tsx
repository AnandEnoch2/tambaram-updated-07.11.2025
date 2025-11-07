import React from 'react';
import { motion } from 'framer-motion';
import { FileText, MessageSquare, Search, Download, Clock, CheckCircle } from 'lucide-react';

const CitizenPortal = ({ isEnglish }: { isEnglish: boolean }) => {
  const portalServices = [
    {
      icon: <FileText className="h-6 w-6" />,
      title: isEnglish ? "Apply Online" : <span className="tamil">ஆன்லைனில் விண்ணப்பிக்கவும்</span>,
      description: isEnglish ? "Submit applications for various certificates and licenses" : <span className="tamil">பல்வேறு சான்றிதழ்கள் மற்றும் உரிமங்களுக்கான விண்ணப்பங்களை சமர்ப்பிக்கவும்</span>,
      link: "/apply-online"
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: isEnglish ? "Track Application" : <span className="tamil">விண்ணப்பத்தைக் கண்காணிக்கவும்</span>,
      description: isEnglish ? "Check the status of your submitted applications" : <span className="tamil">உங்கள் சமர்ப்பிக்கப்பட்ட விண்ணப்பங்களின் நிலையைச் சரிபார்க்கவும்</span>,
      link: "/track-application"
    },
    {
      icon: <Download className="h-6 w-6" />,
      title: isEnglish ? "Download Certificate" : <span className="tamil">சான்றிதழைப் பதிவிறக்கவும்</span>,
      description: isEnglish ? "Download approved certificates and documents" : <span className="tamil">அங்கீகரிக்கப்பட்ட சான்றிதழ்கள் மற்றும் ஆவணங்களைப் பதிவிறக்கவும்</span>,
      link: "/download-certificate"
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: isEnglish ? "Grievance Portal" : <span className="tamil">புகார் போர்டல்</span>,
      description: isEnglish ? "Submit and track your complaints and suggestions" : <span className="tamil">உங்கள் புகார்கள் மற்றும் பரிந்துரைகளை சமர்ப்பித்து கண்காணிக்கவும்</span>,
      link: "/grievance"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: isEnglish ? "Service Timeline" : <span className="tamil">சேவை காலக்கெடு</span>,
      description: isEnglish ? "Check expected processing time for services" : <span className="tamil">சேவைகளுக்கான எதிர்பார்க்கப்படும் செயலாக்க நேரத்தைச் சரிபார்க்கவும்</span>,
      link: "/service-timeline"
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: isEnglish ? "Service Status" : <span className="tamil">சேவை நிலை</span>,
      description: isEnglish ? "Real-time status of municipal services in your area" : <span className="tamil">உங்கள் பகுதியில் நகராட்சி சேவைகளின் நிகழ்நேர நிலை</span>,
      link: "/service-status"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">
            {isEnglish ? "Citizen Portal" : <span className="tamil">குடிமக்கள் போர்டல்</span>}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            {isEnglish 
              ? "Access all municipal services online through our comprehensive citizen portal. Apply, track, and manage your municipal services digitally." 
              : <span className="tamil">எங்கள் விரிவான குடிமக்கள் போர்டல் மூலம் அனைத்து நகராட்சி சேவைகளையும் ஆன்லைனில் அணுகவும். உங்கள் நகராட்சி சேவைகளை டிஜிட்டல் முறையில் விண்ணப்பிக்கவும், கண்காணிக்கவும் மற்றும் நிர்வகிக்கவும்.</span>}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portalServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card hover:shadow-lg transition-all duration-300 group"
            >
              <div className="text-primary-600 mb-4 group-hover:text-accent transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-primary-800 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {service.description}
              </p>
              <a 
                href={service.link}
                className="inline-flex items-center text-primary-600 hover:text-primary-800 font-medium text-sm"
              >
                {isEnglish ? "Access Service" : <span className="tamil">சேவையை அணுகவும்</span>}
                <span className="ml-1">→</span>
              </a>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="bg-primary-50 rounded-lg p-8">
            <h3 className="text-xl font-bold text-primary-800 mb-4">
              {isEnglish ? "Need Help?" : <span className="tamil">உதவி தேவையா?</span>}
            </h3>
            <p className="text-gray-700 mb-6">
              {isEnglish 
                ? "Our customer support team is available to assist you with any queries or technical issues." 
                : <span className="tamil">எந்தவொரு கேள்விகள் அல்லது தொழில்நுட்ப சிக்கல்களுக்கும் உங்களுக்கு உதவ எங்கள் வாடிக்கையாளர் ஆதரவு குழு உள்ளது.</span>}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:18004254355" className="btn btn-primary">
                {isEnglish ? "Call Helpline: 18004254355 / 18004251600" : <span className="tamil">உதவி எண்: 18004254355 / 18004251600</span>}
              </a>
              <a href="/contact" className="btn btn-outline">
                {isEnglish ? "Contact Us" : <span className="tamil">எங்களைத் தொடர்பு கொள்ளுங்கள்</span>}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CitizenPortal;