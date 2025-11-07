import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, Clock, Headphones } from 'lucide-react';

const HelplineServices = ({ isEnglish }: { isEnglish: boolean }) => {
  const services = [
    {
      title: isEnglish ? "24/7 Municipal Helpline" : <span className="tamil">24/7 நகராட்சி உதவி எண்</span>,
      number: "18004254355 / 18004251600",
      description: isEnglish 
        ? "Round-the-clock assistance for all municipal services and emergency support." 
        : <span className="tamil">அனைத்து நகராட்சி சேவைகள் மற்றும் அவசர ஆதரவுக்கு 24 மணி நேர உதவி.</span>,
      icon: <Phone className="h-6 w-6" />,
      type: "call"
    },
    {
      title: isEnglish ? "WhatsApp Support" : <span className="tamil">WhatsApp ஆதரவு</span>,
      number: "+91 98765 43210",
      description: isEnglish 
        ? "Get instant support via WhatsApp for quick queries and document verification." 
        : <span className="tamil">விரைவான கேள்விகள் மற்றும் ஆவண சரிபார்ப்புக்கு WhatsApp மூலம் உடனடி ஆதரவைப் பெறுங்கள்.</span>,
      icon: <MessageCircle className="h-6 w-6" />,
      type: "whatsapp"
    },
    {
      title: isEnglish ? "Email Support" : <span className="tamil">மின்னஞ்சல் ஆதரவு</span>,
      number: "support@tnmunicipal.gov.in",
      description: isEnglish 
        ? "Send detailed queries and receive comprehensive responses within 24 hours." 
        : <span className="tamil">விரிவான கேள்விகளை அனுப்பி 24 மணி நேரத்திற்குள் விரிவான பதில்களைப் பெறுங்கள்.</span>,
      icon: <Mail className="h-6 w-6" />,
      type: "email"
    }
  ];

  const getContactAction = (service: any) => {
    switch (service.type) {
      case 'call':
        return `tel:${service.number}`;
      case 'whatsapp':
        return `https://wa.me/${service.number.replace(/\s+/g, '').replace('+', '')}`;
      case 'email':
        return `mailto:${service.number}`;
      default:
        return '#';
    }
  };

  return (
    <section className="py-12 bg-blue-50">
      <div className="container-custom">
        <div className="flex items-center mb-8">
          <Headphones className="text-blue-600 mr-3" size={28} />
          <h2 className="text-2xl font-bold text-blue-800">
            📞 {isEnglish ? "HELPLINE SERVICES" : <span className="tamil">உதவி எண் சேவைகள்</span>}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-center mb-4">
                <div className="text-blue-600 mr-3 group-hover:text-blue-700 transition-colors">
                  {service.icon}
                </div>
                <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                  {isEnglish ? "SERVICE" : "சேவை"}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-blue-800 mb-2">{service.title}</h3>
              <div className="text-2xl font-bold text-blue-600 mb-3">{service.number}</div>
              <p className="text-gray-700 mb-4">{service.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-600">
                  <Clock size={16} className="mr-2" />
                  <span>
                    {service.type === 'call' 
                      ? (isEnglish ? "24/7 Available" : "24/7 கிடைக்கும்")
                      : (isEnglish ? "Response in 24hrs" : "24 மணி நேரத்தில் பதில்")}
                  </span>
                </div>
                <a 
                  href={getContactAction(service)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  {isEnglish ? "Contact" : <span className="tamil">தொடர்பு</span>}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-white rounded-lg shadow-md p-6"
        >
          <h3 className="text-lg font-bold text-blue-800 mb-4">
            {isEnglish ? "Service Hours & Languages" : <span className="tamil">சேவை நேரம் & மொழிகள்</span>}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">
                {isEnglish ? "Available Languages:" : <span className="tamil">கிடைக்கும் மொழிகள்:</span>}
              </h4>
              <ul className="text-gray-700 space-y-1">
                <li>• {isEnglish ? "Tamil (Primary)" : "தமிழ் (முதன்மை)"}</li>
                <li>• {isEnglish ? "English" : "ஆங்கிலம்"}</li>
                <li>• {isEnglish ? "Hindi (Limited)" : "இந்தி (வரையறுக்கப்பட்ட)"}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">
                {isEnglish ? "Emergency Numbers:" : <span className="tamil">அவசர எண்கள்:</span>}
              </h4>
              <ul className="text-gray-700 space-y-1">
                <li>• {isEnglish ? "Fire: 101" : "தீயணைப்பு: 101"}</li>
                <li>• {isEnglish ? "Police: 100" : "காவல்துறை: 100"}</li>
                <li>• {isEnglish ? "Medical: 108" : "மருத்துவ: 108"}</li>
                <li>• {isEnglish ? "Municipal: 18004254355 / 18004251600" : "நகராட்சி: 18004254355 / 18004251600"}</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HelplineServices;