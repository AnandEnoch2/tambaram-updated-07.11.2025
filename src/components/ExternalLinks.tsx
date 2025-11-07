import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Globe, Building, FileText, Users } from 'lucide-react';

const ExternalLinks = ({ isEnglish }: { isEnglish: boolean }) => {
  const externalLinks = [
    {
      title: isEnglish ? "Tamil Nadu Government Portal" : <span className="tamil">தமிழ்நாடு அரசு போர்டல்</span>,
      description: isEnglish 
        ? "Official portal for all Tamil Nadu government services and information." 
        : <span className="tamil">அனைத்து தமிழ்நாடு அரசு சேவைகள் மற்றும் தகவல்களுக்கான அதிகாரப்பூர்வ போர்டல்.</span>,
      url: "https://www.tn.gov.in",
      icon: <Building className="h-6 w-6" />,
      category: "Government"
    },
    {
      title: isEnglish ? "e-Sevai Portal" : <span className="tamil">இ-சேவை போர்டல்</span>,
      description: isEnglish 
        ? "Online platform for various government certificates and services." 
        : <span className="tamil">பல்வேறு அரசு சான்றிதழ்கள் மற்றும் சேவைகளுக்கான ஆன்லைன் தளம்.</span>,
      url: "https://www.esevai.tn.gov.in",
      icon: <FileText className="h-6 w-6" />,
      category: "Services"
    },
    {
      title: isEnglish ? "Digital India Portal" : <span className="tamil">டிஜிட்டல் இந்தியா போர்டல்</span>,
      description: isEnglish 
        ? "National portal for digital governance and citizen services." 
        : <span className="tamil">டிஜிட்டல் ஆட்சி மற்றும் குடிமக்கள் சேவைகளுக்கான தேசிய போர்டல்.</span>,
      url: "https://www.digitalindia.gov.in",
      icon: <Globe className="h-6 w-6" />,
      category: "National"
    },
    {
      title: isEnglish ? "Municipal Administration Dept" : <span className="tamil">நகராட்சி நிர்வாகத் துறை</span>,
      description: isEnglish 
        ? "Official website of Tamil Nadu Municipal Administration Department." 
        : <span className="tamil">தமிழ்நாடு நகராட்சி நிர்வாகத் துறையின் அதிகாரப்பூர்வ வலைத்தளம்.</span>,
      url: "https://www.ma.tn.gov.in",
      icon: <Users className="h-6 w-6" />,
      category: "Department"
    },
    {
      title: isEnglish ? "Webland Portal" : <span className="tamil">வெப்லேண்ட் போர்டல்</span>,
      description: isEnglish 
        ? "Land records and property registration services online." 
        : <span className="tamil">நில பதிவுகள் மற்றும் சொத்து பதிவு சேவைகள் ஆன்லைன்.</span>,
      url: "https://webland.tn.gov.in",
      icon: <FileText className="h-6 w-6" />,
      category: "Land Records"
    },
    {
      title: isEnglish ? "Chief Minister's Portal" : <span className="tamil">முதலமைச்சர் போர்டல்</span>,
      description: isEnglish 
        ? "Direct communication channel with the Chief Minister's office." 
        : <span className="tamil">முதலமைச்சர் அலுவலகத்துடன் நேரடி தொடர்பு சேனல்.</span>,
      url: "https://cm.tn.gov.in",
      icon: <Building className="h-6 w-6" />,
      category: "Government"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Government': return 'bg-purple-100 text-purple-800';
      case 'Services': return 'bg-blue-100 text-blue-800';
      case 'National': return 'bg-green-100 text-green-800';
      case 'Department': return 'bg-orange-100 text-orange-800';
      case 'Land Records': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section className="py-12 bg-purple-50">
      <div className="container-custom">
        <div className="flex items-center mb-8">
          <Globe className="text-purple-600 mr-3" size={28} />
          <h2 className="text-2xl font-bold text-purple-800">
            🔗 {isEnglish ? "EXTERNAL PORTALS" : <span className="tamil">வெளிப்புற போர்டல்கள்</span>}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {externalLinks.map((link, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-purple-600 group-hover:text-purple-700 transition-colors">
                  {link.icon}
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(link.category)}`}>
                  {link.category}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-purple-800 mb-3">{link.title}</h3>
              <p className="text-gray-700 mb-4">{link.description}</p>
              
              <a 
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition-colors group-hover:translate-x-1 duration-300"
              >
                {isEnglish ? "Visit Portal" : <span className="tamil">போர்டலைப் பார்வையிடவும்</span>}
                <ExternalLink size={16} className="ml-2" />
              </a>
            </motion.div>
          ))}
        </div>
        
        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-8 bg-white rounded-lg shadow-md p-6 border-l-4 border-l-purple-500"
        >
          <h3 className="text-lg font-bold text-purple-800 mb-3">
            {isEnglish ? "Important Notice" : <span className="tamil">முக்கியமான அறிவிப்பு</span>}
          </h3>
          <p className="text-gray-700">
            {isEnglish 
              ? "These external links will redirect you to official government portals. Please ensure you are on the correct website before entering any personal information. The Tambaram City Municipal Corporation is not responsible for the content or security of external websites." 
              : <span className="tamil">இந்த வெளிப்புற இணைப்புகள் உங்களை அதிகாரப்பூர்வ அரசு போர்டல்களுக்கு திருப்பி விடும். எந்தவொரு தனிப்பட்ட தகவலையும் உள்ளிடுவதற்கு முன் நீங்கள் சரியான வலைத்தளத்தில் இருப்பதை உறுதிப்படுத்திக் கொள்ளுங்கள். வெளிப்புற வலைத்தளங்களின் உள்ளடக்கம் அல்லது பாதுகாப்புக்கு தாம்பரம் நகர நகராட்சி பொறுப்பல்ல.</span>}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ExternalLinks;