import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Users, Database, Settings } from 'lucide-react';

const InformationTechnologySection = ({ isEnglish }: { isEnglish: boolean }) => {
  const itServices = [
    {
      icon: <Database className="h-10 w-10 text-primary-600" />,
      title: isEnglish ? "Data Management" : <span className="tamil">தரவு மேலாண்மை</span>,
      description: isEnglish 
        ? "Comprehensive data entry, processing, and management services for municipal operations" 
        : <span className="tamil">நகராட்சி செயல்பாடுகளுக்கான விரிவான தரவு உள்ளீடு, செயலாக்கம் மற்றும் மேலாண்மை சேவைகள்</span>,
      services: [
        isEnglish ? "Data Entry Operations" : "தரவு உள்ளீடு செயல்பாடுகள்",
        isEnglish ? "Database Management" : "தரவுத்தள மேலாண்மை",
        isEnglish ? "Data Processing" : "தரவு செயலாக்கம்"
      ]
    },
    {
      icon: <Monitor className="h-10 w-10 text-primary-600" />,
      title: isEnglish ? "System Development" : <span className="tamil">அமைப்பு வளர்ச்சி</span>,
      description: isEnglish
        ? "Development and maintenance of municipal software systems and applications" 
        : <span className="tamil">நகராட்சி மென்பொருள் அமைப்புகள் மற்றும் பயன்பாடுகளின் வளர்ச்சி மற்றும் பராமரிப்பு</span>,
      services: [
        isEnglish ? "Software Development" : "மென்பொருள் வளர்ச்சி",
        isEnglish ? "System Maintenance" : "அமைப்பு பராமரிப்பு",
        isEnglish ? "Application Support" : "பயன்பாட்டு ஆதரவு"
      ]
    },
    {
      icon: <Settings className="h-10 w-10 text-primary-600" />,
      title: isEnglish ? "Technical Support" : <span className="tamil">தொழில்நுட்ப ஆதரவு</span>,
      description: isEnglish 
        ? "Comprehensive technical support for all municipal IT infrastructure and services" 
        : <span className="tamil">அனைத்து நகராட்சி IT உள்கட்டமைப்பு மற்றும் சேவைகளுக்கான விரிவான தொழில்நுட்ப ஆதரவு</span>,
      services: [
        isEnglish ? "Hardware Support" : "வன்பொருள் ஆதரவு",
        isEnglish ? "Software Support" : "மென்பொருள் ஆதரவு",
        isEnglish ? "Network Management" : "நெட்வொர்க் மேலாண்மை"
      ]
    },
    {
      icon: <Users className="h-10 w-10 text-primary-600" />,
      title: isEnglish ? "Digital Services" : <span className="tamil">டிஜிட்டல் சேவைகள்</span>,
      description: isEnglish 
        ? "Implementation and coordination of digital municipal services for citizens" 
        : <span className="tamil">குடிமக்களுக்கான டிஜிட்டல் நகராட்சி சேவைகளின் செயல்படுத்தல் மற்றும் ஒருங்கிணைப்பு</span>,
      services: [
        isEnglish ? "Online Service Portal" : "ஆன்லைன் சேவை போர்டல்",
        isEnglish ? "Digital Payment Systems" : "டிஜிட்டல் கட்டண அமைப்புகள்",
        isEnglish ? "E-Governance Solutions" : "மின்-ஆட்சி தீர்வுகள்"
      ]
    }
  ];

  const itStaff = [
    { slNo: 1, name: "Kamaraj P.", designation: "Assistant Programmer" },
    { slNo: 2, name: "R. Kalpana Devi", designation: "Assistant Programmer" },
    { slNo: 3, name: "S. Jemma Santhi", designation: "Data Entry Operator" },
    { slNo: 4, name: "C. K.Padmavathy", designation: "Data Entry Operator" },
    { slNo: 5, name: "Gomathy", designation: "Data Entry Operator" },
    { slNo: 6, name: "Vasanthi", designation: "Data Entry Operator" }
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15 }
    })
  };

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-900 py-16">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Monitor className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-extrabold text-white tracking-tight mb-3">
              {isEnglish ? "Information Technology Section" : <span className="tamil">தகவல் தொழில்நுட்ப பிரிவு</span>}
            </h1>
            <p className="text-white/80 max-w-2xl mx-auto leading-relaxed text-lg">
              {isEnglish
                ? "Responsible for the co-ordination and implementation of all computer and information technology related matters in Tambaram Corporation."
                : <span className="tamil">தாம்பரம் நகராட்சியில் அனைத்து கணினி மற்றும் தகவல் தொழில்நுட்பம் தொடர்பான விஷயங்களின் ஒருங்கிணைப்பு மற்றும் செயல்படுத்தலுக்கு பொறுப்பு.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      {/* IT Services */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-primary-800 text-center mb-12"
          >
            {isEnglish ? "IT Services Offered" : <span className="tamil">IT சேவைகள்</span>}
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {itServices.map((service, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition duration-300 ease-in-out"
              >
                <div className="flex items-center gap-3 mb-4">
                  {service.icon}
                  <h3 className="text-xl font-semibold text-primary-800">{service.title}</h3>
                </div>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  {service.services.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IT Staff Table */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-primary-800 text-center mb-8"
          >
            {isEnglish ? "IT Staff Members" : <span className="tamil">IT பிரிவு ஊழியர்கள்</span>}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="overflow-x-auto shadow rounded-lg"
          >
            <table className="min-w-full bg-white border border-gray-200 rounded-lg">
              <thead className="bg-primary-100 text-primary-800">
                <tr>
                  <th className="px-6 py-3 border">S.No</th>
                  <th className="px-6 py-3 border">{isEnglish ? "Name" : "பெயர்"}</th>
                  <th className="px-6 py-3 border">{isEnglish ? "Designation" : "பதவி"}</th>
                </tr>
              </thead>
              <tbody>
                {itStaff.map((staff) => (
                  <tr key={staff.slNo} className="text-gray-700 text-center">
                    <td className="border px-6 py-3">{staff.slNo}</td>
                    <td className="border px-6 py-3">{staff.name}</td>
                    <td className="border px-6 py-3">{staff.designation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default InformationTechnologySection;
