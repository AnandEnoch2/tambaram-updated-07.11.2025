import React from 'react';
import { motion } from 'framer-motion';
import { Download, Shield, MessageSquare, MapPin } from 'lucide-react';

const NULMLinks = ({ isEnglish }: { isEnglish: boolean }) => {
  const links = [
    {
      title: isEnglish ? "NULM HOME Less Shelter Application" : <span className="tamil">NULM வீடற்ற தங்குமிட விண்ணப்பம்</span>,
      description: isEnglish ? "Download application form for homeless shelter under NULM scheme" : <span className="tamil">NULM திட்டத்தின் கீழ் வீடற்றோர் தங்குமிடத்திற்கான விண்ணப்ப படிவத்தைப் பதிவிறக்கவும்</span>,
      icon: <Download className="h-6 w-6" />,
      link: "/Urban-Home-Less.pdf",
      color: "bg-blue-500 hover:bg-blue-600"
    },
    {
      title: isEnglish ? "Tambaram Corporation Flood Relief Shelters" : <span className="tamil">தாம்பரம் நகராட்சி வெள்ள நிவாரண தங்குமிடங்கள்</span>,
      description: isEnglish ? "Information about flood relief shelters and emergency accommodation" : <span className="tamil">வெள்ள நிவாரண தங்குமிடங்கள் மற்றும் அவசர தங்குமிடம் பற்றிய தகவல்</span>,
      icon: <Shield className="h-6 w-6" />,
      link: "/TCMC_relief-shelters1.pdf",
      color: "bg-red-500 hover:bg-red-600"
    },
    {
      title: isEnglish ? "Tambaram Corporation Flood Vulnerable Areas" : <span className="tamil">தாம்பரம் நகராட்சி வெள்ள பாதிப்பு பகுதிகள்</span>,
      description: isEnglish ? "Map and details of flood-prone areas in Tambaram Corporation" : <span className="tamil">தாம்பரம் நகராட்சியில் வெள்ளப் பாதிப்புக்கு உள்ளாகும் பகுதிகளின் வரைபடம் மற்றும் விவரங்கள்</span>,
      icon: <MapPin className="h-6 w-6" />,
      link: "/TCMC_vulnerable-area.pdf",
      color: "bg-orange-500 hover:bg-orange-600"
    },
    {
      title: isEnglish ? "Tambaram Corporation WhatsApp Channel" : <span className="tamil">தாம்பரம் நகராட்சி WhatsApp சேனல்</span>,
      description: isEnglish ? "Join our official WhatsApp channel for updates and notifications" : <span className="tamil">புதுப்பிப்புகள் மற்றும் அறிவிப்புகளுக்கு எங்கள் அதிகாரப்பூர்வ WhatsApp சேனலில் சேருங்கள்</span>,
      icon: <MessageSquare className="h-6 w-6" />,
      link: "https://www.whatsapp.com/channel/0029VaqlOACBadmejYWP7b3T",
      color: "bg-green-500 hover:bg-green-600"
    }
  ];

  return (
    <section className="py-12 bg-gradient-to-r from-primary-50 to-blue-50">
      <div className="container-custom">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-primary-800 mb-4">
            {isEnglish ? "Important Links & Services" : <span className="tamil">முக்கியமான இணைப்புகள் & சேவைகள்</span>}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            {isEnglish 
              ? "Access essential services and stay connected with Tambaram Corporation through these important links." 
              : <span className="tamil">இந்த முக்கியமான இணைப்புகள் மூலம் அத்தியாவசிய சேவைகளை அணுகவும் மற்றும் தாம்பரம் நகராட்சியுடன் தொடர்பில் இருங்கள்.</span>}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {links.map((link, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <a
                href={link.link}
                target={link.link.startsWith('http') ? '_blank' : '_self'}
                rel={link.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="block bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 group-hover:scale-105 h-full"
              >
                <div className={`${link.color} text-white p-3 rounded-lg inline-flex mb-4 transition-colors`}>
                  {link.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-primary-700 transition-colors">
                  {link.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {link.description}
                </p>
                <div className="mt-4 flex items-center text-primary-600 font-medium text-sm">
                  {isEnglish ? "Access Now" : <span className="tamil">இப்போது அணுகவும்</span>}
                  <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NULMLinks;