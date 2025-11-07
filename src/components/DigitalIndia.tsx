import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Wifi, Shield, Zap } from 'lucide-react';

const DigitalIndia = ({ isEnglish }: { isEnglish: boolean }) => {
  const initiatives = [
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: isEnglish ? "Mobile First" : <span className="tamil">மொபைல் முதல்</span>,
      description: isEnglish ? "All services optimized for mobile devices" : <span className="tamil">அனைத்து சேவைகளும் மொபைல் சாதனங்களுக்கு உகந்தவை</span>
    },
    {
      icon: <Wifi className="h-8 w-8" />,
      title: isEnglish ? "Digital Connectivity" : <span className="tamil">டிஜிட்டல் இணைப்பு</span>,
      description: isEnglish ? "24/7 online access to municipal services" : <span className="tamil">நகராட்சி சேவைகளுக்கு 24/7 ஆன்லைன் அணுகல்</span>
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: isEnglish ? "Secure Transactions" : <span className="tamil">பாதுகாப்பான பரிவர்த்தனைகள்</span>,
      description: isEnglish ? "Bank-grade security for all payments" : <span className="tamil">அனைத்து கட்டணங்களுக்கும் வங்கி தர பாதுகாப்பு</span>
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: isEnglish ? "Instant Processing" : <span className="tamil">உடனடி செயலாக்கம்</span>,
      description: isEnglish ? "Real-time processing and confirmations" : <span className="tamil">நிகழ்நேர செயலாக்கம் மற்றும் உறுதிப்படுத்தல்கள்</span>
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <img 
              src="https://upload.wikimedia.org/wikipedia/en/thumb/c/ca/Digital_India_logo.svg/1200px-Digital_India_logo.svg.png" 
              alt="Digital India" 
              className="h-16 mx-auto mb-4"
            />
          </motion.div>
          <h2 className="text-3xl font-bold mb-4">
            {isEnglish ? "Digital India Initiative" : <span className="tamil">டிஜிட்டல் இந்தியா முன்முயற்சி</span>}
          </h2>
          <p className="text-blue-100 max-w-3xl mx-auto">
            {isEnglish 
              ? "Empowering citizens through digital transformation of municipal services. Building a digitally empowered society and knowledge economy." 
              : <span className="tamil">நகராட்சி சேவைகளின் டிஜிட்டல் மாற்றத்தின் மூலம் குடிமக்களை அதிகாரப்படுத்துதல். டிஜிட்டல் முறையில் அதிகாரமளிக்கப்பட்ட சமுதாயம் மற்றும் அறிவு பொருளாதாரத்தை உருவாக்குதல்.</span>}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {initiatives.map((initiative, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-6"
            >
              <div className="text-yellow-300 mb-4 flex justify-center">
                {initiative.icon}
              </div>
              <h3 className="text-lg font-bold mb-2">
                {initiative.title}
              </h3>
              <p className="text-blue-100 text-sm">
                {initiative.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-sm rounded-lg p-8 max-w-2xl mx-auto"
          >
            <h3 className="text-xl font-bold mb-4">
              {isEnglish ? "Join the Digital Revolution" : <span className="tamil">டிஜிட்டல் புரட்சியில் சேருங்கள்</span>}
            </h3>
            <p className="text-blue-100 mb-6">
              {isEnglish 
                ? "Experience the convenience of digital municipal services. Fast, secure, and available 24/7." 
                : <span className="tamil">டிஜிட்டல் நகராட்சி சேவைகளின் வசதியை அனுபவிக்கவும். வேகமான, பாதுகாப்பான மற்றும் 24/7 கிடைக்கும்.</span>}
            </p>
            <button className="btn bg-yellow-400 text-blue-900 hover:bg-yellow-300 font-bold">
              {isEnglish ? "Get Started" : <span className="tamil">தொடங்குங்கள்</span>}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DigitalIndia;