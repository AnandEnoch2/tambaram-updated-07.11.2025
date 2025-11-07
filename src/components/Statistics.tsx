import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Building, MapPin } from 'lucide-react';

const Statistics = ({ isEnglish }: { isEnglish: boolean }) => {
  const stats = [
    {
      icon: <Building className="h-6 w-6 sm:h-8 sm:w-8" />,
      number: "2,50,000+",
      label: isEnglish ? "Properties Registered" : <span className="tamil">பதிவு செய்யப்பட்ட சொத்துகள்</span>,
      color: "text-blue-600"
    },
    {
      icon: <Users className="h-6 w-6 sm:h-8 sm:w-8" />,
      number: "15,00,000+",
      label: isEnglish ? "Citizens Served" : <span className="tamil">சேவை செய்யப்பட்ட குடிமக்கள்</span>,
      color: "text-green-600"
    },
    {
      icon: <MapPin className="h-6 w-6 sm:h-8 sm:w-8" />,
      number: "200+",
      label: isEnglish ? "Municipalities" : <span className="tamil">நகராட்சிகள்</span>,
      color: "text-purple-600"
    },
    {
      icon: <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8" />,
      number: "₹500 Cr+",
      label: isEnglish ? "Tax Collection (Annual)" : <span className="tamil">வரி சேகரிப்பு (ஆண்டு)</span>,
      color: "text-orange-600"
    }
  ];

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-primary-800 text-white">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            {isEnglish ? "Our Impact in Numbers" : <span className="tamil">எண்களில் எங்கள் தாக்கம்</span>}
          </h2>
          <p className="text-primary-100 max-w-3xl mx-auto text-sm sm:text-base px-4">
            {isEnglish 
              ? "Serving citizens of Tambaram City with efficient municipal services and transparent governance." 
              : <span className="tamil">திறமையான நகராட்சி சேவைகள் மற்றும் வெளிப்படையான ஆட்சியுடன் தாம்பரம் நகர குடிமக்களுக்கு சேவை செய்கிறோம்.</span>}
          </p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="text-center"
            >
              <div className={`${stat.color} mb-3 sm:mb-4 flex justify-center`}>
                {stat.icon}
              </div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                className="text-2xl sm:text-3xl font-bold mb-2"
              >
                {stat.number}
              </motion.div>
              <p className="text-primary-100 text-sm sm:text-base">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;