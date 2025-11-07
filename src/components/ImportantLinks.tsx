import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FileText, Globe, Phone, Mail } from 'lucide-react';

const ImportantLinks = ({ isEnglish }: { isEnglish: boolean }) => {
  const links = [
    {
      category: isEnglish ? "Government Portals" : <span className="tamil">அரசு போர்டல்கள்</span>,
      items: [
        { name: isEnglish ? "Tamil Nadu Government" : <span className="tamil">தமிழ்நாடு அரசு</span>, url: "https://www.tn.gov.in" },
        { name: isEnglish ? "Municipal Administration" : <span className="tamil">நகராட்சி நிர்வாகம்</span>, url: "https://www.ma.tn.gov.in" },
        { name: isEnglish ? "Urban Development" : <span className="tamil">நகர்ப்புற வளர்ச்சி</span>, url: "https://www.tnudd.gov.in" },
        { name: isEnglish ? "Revenue Department" : <span className="tamil">வருவாய் துறை</span>, url: "https://revenue.tn.gov.in" }
      ]
    },
    {
      category: isEnglish ? "Online Services" : <span className="tamil">ஆன்லைன் சேவைகள்</span>,
      items: [
        { name: isEnglish ? "e-Sevai Portal" : <span className="tamil">இ-சேவை போர்டல்</span>, url: "https://www.esevai.tn.gov.in" },
        { name: isEnglish ? "Webland Portal" : <span className="tamil">வெப்லேண்ட் போர்டல்</span>, url: "https://webland.tn.gov.in" },
        { name: isEnglish ? "Birth & Death Registration" : <span className="tamil">பிறப்பு & இறப்பு பதிவு</span>, url: "#" },
        { name: isEnglish ? "Trade License" : <span className="tamil">வர்த்தக உரிமம்</span>, url: "#" }
      ]
    },
    {
      category: isEnglish ? "Citizen Services" : <span className="tamil">குடிமக்கள் சேவைகள்</span>,
      items: [
        { name: isEnglish ? "Grievance Redressal" : <span className="tamil">புகார் தீர்வு</span>, url: "#" },
        { name: isEnglish ? "RTI Applications" : <span className="tamil">தகவல் அறியும் உரிமை</span>, url: "#" },
        { name: isEnglish ? "Public Distribution" : <span className="tamil">பொது விநியோகம்</span>, url: "#" },
        { name: isEnglish ? "Welfare Schemes" : <span className="tamil">நலத்திட்டங்கள்</span>, url: "#" }
      ]
    }
  ];

  const emergencyContacts = [
    { service: isEnglish ? "Fire Emergency" : <span className="tamil">தீயணைப்பு அவசரம்</span>, number: "101" },
    { service: isEnglish ? "Police Emergency" : <span className="tamil">காவல்துறை அவசரம்</span>, number: "100" },
    { service: isEnglish ? "Medical Emergency" : <span className="tamil">மருத்துவ அவசரம்</span>, number: "108" },
    { service: isEnglish ? "Municipal Helpline" : <span className="tamil">நகராட்சி உதவி எண்</span>, number: "1913" },
    { service: isEnglish ? "Corporation Helpline" : <span className="tamil">நகராட்சி உதவி எண்</span>, number: "18004254355 / 18004251600" }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Important Links */}
          <div className="lg:col-span-2">
            <h2 className="section-title">
              {isEnglish ? "Important Links" : <span className="tamil">முக்கியமான இணைப்புகள்</span>}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {links.map((category, categoryIndex) => (
                <motion.div
                  key={categoryIndex}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: categoryIndex * 0.1 }}
                  className="card"
                >
                  <h3 className="text-lg font-bold text-primary-800 mb-4 border-b border-primary-200 pb-2">
                    {category.category}
                  </h3>
                  <ul className="space-y-3">
                    {category.items.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-gray-700 hover:text-primary-600 transition-colors group"
                        >
                          <ExternalLink size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                          <span className="text-sm">{link.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Emergency Contacts */}
          <div>
            <h2 className="section-title">
              {isEnglish ? "Emergency Contacts" : <span className="tamil">அவசர தொடர்புகள்</span>}
            </h2>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card bg-red-50 border-l-4 border-l-red-500"
            >
              <div className="flex items-center mb-4">
                <Phone className="text-red-600 mr-2" />
                <h3 className="text-lg font-bold text-red-800">
                  {isEnglish ? "Emergency Numbers" : <span className="tamil">அவசர எண்கள்</span>}
                </h3>
              </div>
              
              <div className="space-y-3">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex justify-between items-center p-2 bg-white rounded">
                    <span className="text-sm text-gray-700">{contact.service}</span>
                    <a
                      href={`tel:${contact.number}`}
                      className="text-lg font-bold text-red-600 hover:text-red-800"
                    >
                      {contact.number}
                    </a>
                  </div>
                ))}
              </div>
            </motion.div>
            
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="card mt-6"
            >
              <h3 className="text-lg font-bold text-primary-800 mb-4">
                {isEnglish ? "Contact Information" : <span className="tamil">தொடர்பு தகவல்</span>}
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <Phone size={16} className="text-primary-600 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">
                      {isEnglish ? "Helpline" : <span className="tamil">உதவி எண்</span>}
                    </p>
                    <p className="font-medium">18004254355</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Mail size={16} className="text-primary-600 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">
                      {isEnglish ? "Email" : <span className="tamil">மின்னஞ்சல்</span>}
                    </p>
                    <p className="font-medium text-sm">contact@tnmunicipal.gov.in</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Globe size={16} className="text-primary-600 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">
                      {isEnglish ? "Website" : <span className="tamil">வலைத்தளம்</span>}
                    </p>
                    <p className="font-medium text-sm">www.tnmunicipal.gov.in</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImportantLinks;