import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, FileText, Trash2, Phone, Mail, Clock, MapPin, Shield, Baby } from 'lucide-react';

const PublicHealthSection = ({ isEnglish }: { isEnglish: boolean }) => {
  const healthServices = [
    {
      icon: <Baby className="h-8 w-8" />,
      title: isEnglish ? "Birth & Death Certificates" : <span className="tamil">பிறப்பு & இறப்பு சான்றிதழ்கள்</span>,
      description: isEnglish 
        ? "Registration and issuance of birth and death certificates for all residents" 
        : <span className="tamil">அனைத்து குடியிருப்பாளர்களுக்கும் பிறப்பு மற்றும் இறப்பு சான்றிதழ்களின் பதிவு மற்றும் வழங்கல்</span>,
      services: [
        isEnglish ? "Birth Certificate Registration" : "பிறப்பு சான்றிதழ் பதிவு",
        isEnglish ? "Death Certificate Registration" : "இறப்பு சான்றிதழ் பதிவு",
        isEnglish ? "Certificate Issuance" : "சான்றிதழ் வழங்கல்"
      ]
    },
    {
      icon: <Trash2 className="h-8 w-8" />,
      title: isEnglish ? "Solid Waste Management" : <span className="tamil">திட கழிவு மேலாண்மை</span>,
      description: isEnglish 
        ? "Comprehensive waste collection, segregation, and disposal services" 
        : <span className="tamil">விரிவான கழிவு சேகரிப்பு, பிரித்தல் மற்றும் அகற்றல் சேவைகள்</span>,
      services: [
        isEnglish ? "Door-to-door Waste Collection" : "வீடு வீடாக கழிவு சேகரிப்பு",
        isEnglish ? "Waste Segregation" : "கழிவு பிரித்தல்",
        isEnglish ? "Waste Processing & Disposal" : "கழிவு செயலாக்கம் & அகற்றல்"
      ]
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: isEnglish ? "Sanitation Services" : <span className="tamil">சுகாதார சேவைகள்</span>,
      description: isEnglish 
        ? "Maintaining cleanliness and hygiene standards across the corporation" 
        : <span className="tamil">நகராட்சி முழுவதும் தூய்மை மற்றும் சுகாதார தரங்களை பராமரித்தல்</span>,
      services: [
        isEnglish ? "Street Cleaning" : "தெரு சுத்தம்",
        isEnglish ? "Drain Cleaning" : "வடிகால் சுத்தம்",
        isEnglish ? "Public Toilet Maintenance" : "பொது கழிப்பறை பராமரிப்பு"
      ]
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: isEnglish ? "Public Health Programs" : <span className="tamil">பொது சுகாதார திட்டங்கள்</span>,
      description: isEnglish 
        ? "Health awareness programs and disease prevention initiatives" 
        : <span className="tamil">சுகாதார விழிப்புணர்வு திட்டங்கள் மற்றும் நோய் தடுப்பு முன்முயற்சிகள்</span>,
      services: [
        isEnglish ? "Health Awareness Campaigns" : "சுகாதார விழிப்புணர்வு பிரச்சாரங்கள்",
        isEnglish ? "Disease Prevention Programs" : "நோய் தடுப்பு திட்டங்கள்",
        isEnglish ? "Community Health Initiatives" : "சமூக சுகாதார முன்முயற்சிகள்"
      ]
    }
  ];

  const cityHealthOfficer = {
    name: "Dr. S.Porchelvan",
    designation: isEnglish ? "City Health Officer" : <span className="tamil">நகர சுகாதார அதிகாரி</span>,
    phone: "7358149756",
    email: "health@tambaram.gov.in",
    responsibilities: [
      isEnglish ? "Overall Public Health Administration" : "ஒட்டுமொத்த பொது சுகாதார நிர்வாகம்",
      isEnglish ? "Health Policy Implementation" : "சுகாதார கொள்கை செயல்படுத்தல்",
      isEnglish ? "Disease Control & Prevention" : "நோய் கட்டுப்பாடு & தடுப்பு",
      isEnglish ? "Sanitation Oversight" : "சுகாதார மேற்பார்வை"
    ]
  };

  const publicHealthStaff = [
    { slNo: 1, name: "Dr. S.Porchelvan", designation: "City Health Officer" },
    { slNo: 2, name: "Lakshmi Priya", designation: "Sanitary Officer" },
    { slNo: 3, name: "Marimuthu", designation: "Sanitary Officer" },
    { slNo: 4, name: "R.Sivakumar", designation: "Sanitary Officer" },
    { slNo: 5, name: "N.Sivakumar", designation: "Sanitary Officer" },
    { slNo: 6, name: "Janarthanam", designation: "Sanitary Officer" },
    { slNo: 7, name: "Vacant", designation: "Sanitary Inspector" },
    { slNo: 8, name: "Thiru.R.Govindaraj", designation: "Sanitary Inspector" },
    { slNo: 9, name: "Thiru. R. Nagarajan", designation: "Sanitary Inspector" },
    { slNo: 10, name: "Vacant", designation: "Sanitary Inspector" },
    { slNo: 11, name: "Thiru. B. Ramesh", designation: "Sanitary Inspector" },
    { slNo: 12, name: "Thiru. V.Selvaraju", designation: "Sanitary Inspector" },
    { slNo: 13, name: "Thiru. E.Lakshmi Ganesan", designation: "Sanitary Inspector" },
    { slNo: 14, name: "vacant", designation: "Sanitary Inspector" },
    { slNo: 15, name: "vacant", designation: "Sanitary Inspector" },
    { slNo: 16, name: "vacant", designation: "Sanitary Inspector" },
    { slNo: 17, name: "vacant", designation: "Sanitary Inspector" },
    { slNo: 18, name: "vacant", designation: "Sanitary Inspector" },
    { slNo: 19, name: "Thiru. R. Rajasimhar", designation: "Sanitary Inspector" },
    { slNo: 20, name: "Thiru.A. Samuel", designation: "Sanitary Inspector" },
    { slNo: 21, name: "Thiru. K.V.Senthilkumar", designation: "Sanitary Inspector" },
    { slNo: 22, name: "Thiru. Ravi", designation: "Sanitary Supervisor" },
    { slNo: 23, name: "Thiru. Nagaraj", designation: "Sanitary Supervisor" },
    { slNo: 24, name: "Thiru.Krishnan", designation: "Sanitary Supervisor" },
    { slNo: 25, name: "vacant", designation: "Sanitary Supervisor" },
    { slNo: 26, name: "Thiru.Vivekanandan", designation: "Sanitary Supervisor" },
    { slNo: 27, name: "Thiru. Baskar", designation: "Sanitary Supervisor" },
    { slNo: 28, name: "vacant", designation: "Sanitary Supervisor" },
    { slNo: 29, name: "Thiru. Srinivasan", designation: "Sanitary Supervisor" },
    { slNo: 30, name: "Thiru. Ravikumar", designation: "Sanitary Supervisor" },
    { slNo: 31, name: "Thiru. Jothi", designation: "Sanitary Supervisor" },
    { slNo: 32, name: "Thiru. Ravi", designation: "Sanitary Supervisor" },
    { slNo: 33, name: "Thiru.Jaisankar", designation: "Sanitary Supervisor" },
    { slNo: 34, name: "Thiru.Durairaj", designation: "Sanitary Supervisor" },
    { slNo: 35, name: "Thiru. Gokulakrishnan", designation: "Sanitary Supervisor" }
  ];

  return (
    <div>
      {/* Header */}
      <div className="bg-primary-800 py-12">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Heart className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Public Health Section" : <span className="tamil">பொது சுகாதார பிரிவு</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Dedicated to maintaining public health, sanitation, and environmental hygiene across Tambaram Corporation." 
                : <span className="tamil">தாம்பரம் நகராட்சி முழுவதும் பொது சுகாதாரம், சுகாதாரம் மற்றும் சுற்றுச்சூழல் சுகாதாரத்தை பராமரிப்பதில் அர்ப்பணிப்புடன் உள்ளது.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Public Health Activities Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center">
                <FileText className="mr-3" />
                {isEnglish ? "Public Health Activities" : <span className="tamil">பொது சுகாதார நடவடிக்கைகள்</span>}
              </h2>
              
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p className="text-lg">
                  {isEnglish 
                    ? "The Public Health Section is responsible for:"
                    : <span className="tamil">பொது சுகாதார பிரிவு பொறுப்பு:</span>}
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    {isEnglish 
                      ? "Registration and issue of Birth and death certificates" 
                      : <span className="tamil">பிறப்பு மற்றும் இறப்பு சான்றிதழ்களின் பதிவு மற்றும் வழங்கல்</span>}
                  </li>
                  <li>
                    {isEnglish 
                      ? "Solid waste management" 
                      : <span className="tamil">திட கழிவு மேலாண்மை</span>}
                  </li>
                  <li>
                    {isEnglish 
                      ? "Sanitation" 
                      : <span className="tamil">சுகாதாரம்</span>}
                  </li>
                  <li>
                    {isEnglish 
                      ? "Public Health" 
                      : <span className="tamil">பொது சுகாதாரம்</span>}
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Public Health Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-primary-800 mb-8 text-center">
                {isEnglish ? "Public Health Services" : <span className="tamil">பொது சுகாதார சேவைகள்</span>}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {healthServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-center mb-4">
                      <div className="text-primary-600 mr-4">
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-bold text-primary-800">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-4">
                      {service.description}
                    </p>
                    <div className="space-y-2">
                      {service.services.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center">
                          <span className="w-2 h-2 bg-primary-600 rounded-full mr-3"></span>
                          <span className="text-sm text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* City Health Officer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-lg shadow-md overflow-hidden mb-8"
            >
              <div className="bg-green-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Users className="mr-3" />
                  {isEnglish ? "City Health Officer" : <span className="tamil">நகர சுகாதார அதிகாரி</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-bold text-primary-800 mb-2">{cityHealthOfficer.name}</h3>
                    <p className="text-primary-600 font-semibold mb-4">{cityHealthOfficer.designation}</p>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <Phone size={16} className="text-primary-600 mr-3" />
                        <span>{cityHealthOfficer.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <Mail size={16} className="text-primary-600 mr-3" />
                        <span>{cityHealthOfficer.email}</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-primary-50 rounded-lg p-4">
                    <h4 className="font-semibold text-primary-800 mb-2">
                      {isEnglish ? "Key Responsibilities:" : <span className="tamil">முக்கிய பொறுப்புகள்:</span>}
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-700">
                      {cityHealthOfficer.responsibilities.map((responsibility, respIndex) => (
                        <li key={respIndex}>• {responsibility}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Public Health Staff Directory */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-lg shadow-md overflow-hidden mb-8"
            >
              <div className="bg-red-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Users className="mr-3" />
                  {isEnglish ? "Public Health Section Staff Directory" : <span className="tamil">பொது சுகாதார பிரிவு ஊழியர் அடைவு</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Sl.No" : <span className="tamil">வ.எண்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Name" : <span className="tamil">பெயர்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Designation" : <span className="tamil">பதவி</span>}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-red-50">
                        <td colSpan={3} className="border border-gray-300 px-4 py-3 text-center font-bold text-red-800">
                          {isEnglish ? "PUBLIC HEALTH SECTION GENERAL" : <span className="tamil">பொது சுகாதார பிரிவு பொது</span>}
                        </td>
                      </tr>
                      {publicHealthStaff.map((staff, index) => (
                        <motion.tr
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.02 }}
                          className={`hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                        >
                          <td className="border border-gray-300 px-4 py-3 text-center font-medium text-gray-800">
                            {staff.slNo}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 font-medium text-gray-800">
                            {staff.name}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-gray-700">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              staff.designation.includes('City Health Officer') ? 'bg-purple-100 text-purple-800' :
                              staff.designation.includes('Sanitary Officer') ? 'bg-blue-100 text-blue-800' :
                              staff.designation.includes('Sanitary Inspector') ? 'bg-green-100 text-green-800' :
                              staff.designation.includes('Sanitary Supervisor') ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {staff.designation}
                            </span>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Office Hours and Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-primary-800 mb-4 flex items-center">
                  <Clock className="mr-2" />
                  {isEnglish ? "Office Hours" : <span className="tamil">அலுவலக நேரம்</span>}
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "Monday - Friday:" : <span className="tamil">திங்கள் - வெள்ளி:</span>}
                    </span>
                    {isEnglish ? " 9:00 AM - 5:30 PM" : " காலை 9:00 - மாலை 5:30"}
                  </p>
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "Saturday:" : <span className="tamil">சனி:</span>}
                    </span>
                    {isEnglish ? " 9:00 AM - 1:00 PM" : " காலை 9:00 - மதியம் 1:00"}
                  </p>
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "Sunday:" : <span className="tamil">ஞாயிறு:</span>}
                    </span>
                    {isEnglish ? " Closed" : " மூடப்பட்டது"}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-primary-800 mb-4">
                  {isEnglish ? "Contact Public Health Section" : <span className="tamil">பொது சுகாதார பிரிவைத் தொடர்பு கொள்ளுங்கள்</span>}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone size={16} className="text-primary-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">
                        {isEnglish ? "Phone" : <span className="tamil">தொலைபேசி</span>}
                      </p>
                      <p className="font-medium">044-22266206</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail size={16} className="text-primary-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">
                        {isEnglish ? "Email" : <span className="tamil">மின்னஞ்சல்</span>}
                      </p>
                      <p className="font-medium">health@tambaram.gov.in</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPin size={16} className="text-primary-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">
                        {isEnglish ? "Address" : <span className="tamil">முகவரி</span>}
                      </p>
                      <p className="font-medium text-sm">28, Muthurenga Mudali Street, West Tambaram, Chennai – 600 045</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Emergency Health Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.0 }}
              className="mt-8 bg-white rounded-lg shadow-md p-8"
            >
              <h3 className="text-xl font-bold text-primary-800 mb-6">
                {isEnglish ? "Emergency Health Services" : <span className="tamil">அவசர சுகாதார சேவைகள்</span>}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <h4 className="font-bold text-red-800 mb-2">
                    {isEnglish ? "Medical Emergency" : <span className="tamil">மருத்துவ அவசரம்</span>}
                  </h4>
                  <p className="text-2xl font-bold text-red-600">108</p>
                  <p className="text-sm text-red-700">
                    {isEnglish ? "24/7 Ambulance Service" : <span className="tamil">24/7 ஆம்புலன்ஸ் சேவை</span>}
                  </p>
                </div>
                
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-bold text-blue-800 mb-2">
                    {isEnglish ? "Health Helpline" : <span className="tamil">சுகாதார உதவி எண்</span>}
                  </h4>
                  <p className="text-2xl font-bold text-blue-600">104</p>
                  <p className="text-sm text-blue-700">
                    {isEnglish ? "Health Information Service" : <span className="tamil">சுகாதார தகவல் சேவை</span>}
                  </p>
                </div>
                
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <h4 className="font-bold text-green-800 mb-2">
                    {isEnglish ? "Municipal Health" : <span className="tamil">நகராட்சி சுகாதாரம்</span>}
                  </h4>
                  <p className="text-lg font-bold text-green-600">18004254355</p>
                  <p className="text-sm text-green-700">
                    {isEnglish ? "Municipal Health Services" : <span className="tamil">நகராட்சி சுகாதார சேவைகள்</span>}
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default PublicHealthSection;