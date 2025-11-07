import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Droplets, Building, Heart, ExternalLink, Download } from 'lucide-react';

const MunicipalCards = ({ isEnglish }: { isEnglish: boolean }) => {
  const cards = [
    {
      icon: <Building className="h-6 w-6" />,
      title: isEnglish 
        ? "Organization Chart G.O.152" 
        : <span className="tamil">அமைப்பு விளக்கப்படம் G.O.152</span>,
      description: isEnglish 
        ? "Tambaram City Municipal Corporation Organization Chart as per G.O.152 updated on 20.09.2024, uploaded on 22.09.2024" 
        : <span className="tamil">தாம்பரம் நகர நகராட்சி அமைப்பு விளக்கப்படம் G.O.152 படி 20.09.2024 அன்று புதுப்பிக்கப்பட்டு 22.09.2024 அன்று பதிவேற்றப்பட்டது</span>,
      link: "/TambaramOrgChart_0001.pdf",
      color: "bg-blue-500 hover:bg-blue-600",
      type: "internal"
    },
    {
      icon: <Droplets className="h-6 w-6" />,
      title: isEnglish 
        ? "Temporary Water Supply Disruption" 
        : <span className="tamil">தற்காலிக குடிநீர் விநியோக நிறுத்தம் விபரம்</span>,
      description: isEnglish 
        ? "Details about temporary water supply disruption in various areas" 
        : <span className="tamil">பல்வேறு பகுதிகளில் தற்காலிக குடிநீர் விநியோக நிறுத்தம் பற்றிய விவரங்கள்</span>,
      link: "/water-supply_0001.pdf",
      color: "bg-cyan-500 hover:bg-cyan-600",
      type: "internal"
    },
    {
      icon: <Building className="h-6 w-6" />,
      title: isEnglish 
        ? "Daily Market Shop Tender Notice" 
        : <span className="tamil">தினசரி அங்காடி கட்டிட கடைகளுக்கான ஏல அறிவிப்பு</span>,
      description: isEnglish 
        ? "Tender notice for new daily market building shops in Anakaputhur Bazaar Temple Street, Zone-1" 
        : <span className="tamil">மண்டலம் – 1 க்குப்பட்ட அனகாபுத்ததூர் பஜார் கோயில் தெருவில் உள்ள புதிய தினசரி அங்காடி கட்டிட கடைகளுக்கான ஏல அறிவிப்பு</span>,
      link: "/Tender-notice-zone-11.pdf",
      color: "bg-orange-500 hover:bg-orange-600",
      type: "internal"
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: isEnglish 
        ? "Corporation Permitted Sewage Vehicles" 
        : <span className="tamil">நகராட்சி அனுமதிக்கப்பட்ட கழிவுநீர் வாகனங்கள்</span>,
      description: isEnglish 
        ? "List of authorized sewage lorry operators and permitted vehicles for waste collection services" 
        : <span className="tamil">கழிவு சேகரிப்பு சேவைகளுக்கான அங்கீகரிக்கப்பட்ட கழிவுநீர் லாரி ஆபரேட்டர்கள் மற்றும் அனுமதிக்கப்பட்ட வாகனங்களின் பட்டியல்</span>,
      link: "/Corporation-Permitted-Sewage-Vehicles.pdf",
      color: "bg-amber-600 hover:bg-amber-700",
      type: "internal"
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: isEnglish 
        ? "Pet Animal Registration" 
        : <span className="tamil">செல்லப்பிராணிகள் பதிவு</span>,
      description: isEnglish 
        ? "Register your pet animals using this web portal. Complete registration process for pet animals." 
        : <span className="tamil">செல்லப்பிராணிகளின் தகவல்களை பதிவிட இந்த இணைய தளத்தை பயன்படுத்தவும்</span>,
      link: "https://tcmcpublichealth.in/",
      color: "bg-pink-500 hover:bg-pink-600",
      type: "external"
    },
    {
      icon: <FileText className="h-6 w-6" />,
      title: isEnglish 
        ? "SOP for Pet Registration" 
        : <span className="tamil">செல்லப்பிராணி பதிவுக்கான SOP</span>,
      description: isEnglish 
        ? "Standard Operating Procedure for Pet Registration - Guidelines and requirements" 
        : <span className="tamil">செல்லப்பிராணி பதிவுக்கான நிலையான செயல்பாட்டு நடைமுறை - வழிகாட்டுதல்கள் மற்றும் தேவைகள்</span>,
      link: "https://tcmcpublichealth.in/",
      color: "bg-purple-500 hover:bg-purple-600",
      type: "internal"
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: isEnglish 
        ? "Public Health Portal" 
        : <span className="tamil">பொது சுகாதார போர்டல்</span>,
      description: isEnglish 
        ? "Access Tambaram Corporation Public Health services and information portal" 
        : <span className="tamil">தாம்பரம் நகராட்சி பொது சுகாதார சேவைகள் மற்றும் தகவல் போர்டலை அணுகவும்</span>,
      link: "https://tcmcpublichealth.in/",
      color: "bg-green-500 hover:bg-green-600",
      type: "external"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-800 mb-4">
            {isEnglish ? "Municipal Services & Information" : <span className="tamil">நகராட்சி சேவைகள் & தகவல்கள்</span>}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            {isEnglish 
              ? "Access important municipal documents, services, and information portals for Tambaram City Corporation." 
              : <span className="tamil">தாம்பரம் நகர நகராட்சிக்கான முக்கியமான நகராட்சி ஆவணங்கள், சேவைகள் மற்றும் தகவல் போர்டல்களை அணுகவும்.</span>}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <a
                href={card.link}
                target={card.type === 'external' ? '_blank' : '_self'}
                rel={card.type === 'external' ? 'noopener noreferrer' : undefined}
                className="block bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 group-hover:scale-105 h-full"
              >
                <div className={`${card.color} text-white p-3 rounded-lg inline-flex mb-4 transition-colors`}>
                  {card.icon}
                </div>
                
                <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-primary-700 transition-colors line-clamp-2">
                  {card.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {card.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-primary-600 font-medium text-sm">
                    {card.type === 'external' ? (
                      <>
                        {isEnglish ? "Visit Portal" : <span className="tamil">போர்டலைப் பார்வையிடவும்</span>}
                        <ExternalLink size={16} className="ml-1" />
                      </>
                    ) : (
                      <>
                        {isEnglish ? "View Details" : <span className="tamil">விவரங்களைப் பார்க்கவும்</span>}
                        <Download size={16} className="ml-1" />
                      </>
                    )}
                  </div>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                    {card.type === 'external' 
                      ? (isEnglish ? "External" : "வெளிப்புற")
                      : (isEnglish ? "Document" : "ஆவணம்")}
                  </span>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
        
        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-white rounded-xl shadow-lg p-6 border-l-4 border-l-primary-600"
        >
          <h3 className="text-xl font-bold text-primary-800 mb-4">
            {isEnglish ? "Important Notice" : <span className="tamil">முக்கியமான அறிவிப்பு</span>}
          </h3>
          <p className="text-gray-700">
            {isEnglish 
              ? "All documents and information are regularly updated. For the most current information, please check the respective portals or contact our municipal office directly. External links will open in a new window." 
              : <span className="tamil">அனைத்து ஆவணங்கள் மற்றும் தகவல்களும் தொடர்ந்து புதுப்பிக்கப்படுகின்றன. மிக சமீபத்திய தகவலுக்கு, தயவுசெய்து அந்தந்த போர்டல்களைச் சரிபார்க்கவும் அல்லது எங்கள் நகராட்சி அலுவலகத்தை நேரடியாகத் தொடர்பு கொள்ளவும். வெளிப்புற இணைப்புகள் புதிய சாளரத்தில் திறக்கும்.</span>}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default MunicipalCards;