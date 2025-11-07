import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, User, Building } from 'lucide-react';

const Contact = ({ isEnglish }: { isEnglish: boolean }) => {
  const contactInfo = {
    commissioner: {
      title: isEnglish ? "Municipal Commissioner" : <span className="tamil">நகராட்சி ஆணையர்</span>,
      address: isEnglish ? "28, Muthurangam Street, Tambaram West, Chennai - 600 045" : <span className="tamil">28, முத்துரங்கம் தெரு, தாம்பரம் மேற்கு, சென்னை - 600 045</span>,
      whatsapp: "918438353355",
      tollFree: "1800 425 4355, 1800 425 1600",
      email: "commr.tambaram@tn.gov.in"
    }
  };

  const zoneOfficers = [
    {
      zone: "ZONE - 1",
      officers: [
        { name: "Sornalatha", designation: "Assistant Commissioner", mobile: "9500877977", section: "GENERAL" },
        { name: "P.SURESH", designation: "Superintendent", mobile: "8056207144", section: "GENERAL" },
        { name: "GNANAVEL T", designation: "Executive Engineer", mobile: "8248888577", section: "ENGINEERING" },
        { name: "Sathyaseelan", designation: "Assistant Executive Engineer", mobile: "9789901184", section: "ENGINEERING" },
        { name: "Chinnakutty", designation: "ASST. REVENUE OFFICER", mobile: "8056207144", section: "REVENUE" },
        { name: "Marimuthu", designation: "SANITARY OFFICER", mobile: "8608398902", section: "PUBLIC HEALTH" },
        { name: "B.Ramesh", designation: "SANITARY INSPECTOR", mobile: "9841626977", section: "PUBLIC HEALTH" },
        { name: "G SIVAKUMAR", designation: "TOWN PLANNING OFFICER", mobile: "9444030586", section: "TOWN PLANNING" }
      ]
    },
    {
      zone: "ZONE - 2",
      officers: [
        { name: "Sornalatha", designation: "Assistant Commissioner", mobile: "9500877977", section: "GENERAL" },
        { name: "S RAJU", designation: "Superintendent", mobile: "8608398373", section: "GENERAL" },
        { name: "M SHANKAR", designation: "Assistant Executive Engineer", mobile: "9499012767", section: "ENGINEERING" },
        { name: "R.Sivakumar", designation: "SANITARY Inspector", mobile: "7401540002", section: "PUBLIC HEALTH" },
        { name: "Abdul Jamal Mannan", designation: "ASST. REVENUE OFFICER", mobile: "9003106260", section: "REVENUE" },
        { name: "V SELVARAJU", designation: "SANITARY INSPECTOR", mobile: "9842678323", section: "PUBLIC HEALTH" },
        { name: "N. MARIMUTHU", designation: "SANITARY OFFICER", mobile: "8754033760", section: "PUBLIC HEALTH" },
        { name: "G SIVAKUMAR", designation: "TOWN PLANNING OFFICER", mobile: "9444030586", section: "TOWN PLANNING" }
      ]
    },
    {
      zone: "ZONE - 3",
      officers: [
        { name: "Rajalakshmi", designation: "Assistant commissioner", mobile: "7397382213", section: "GENERAL" },
        { name: "P SELVARANI", designation: "Administrative Officer", mobile: "9841607135", section: "GENERAL" },
        { name: "M DEVAKUMAR", designation: "Superintendent", mobile: "8608049447", section: "GENERAL" },
        { name: "RAGUPATHI R", designation: "Assistant Executive Engineer", mobile: "8637474953", section: "ENGINEERING" },
        { name: "M DEVAKUMAR", designation: "ASST. REVENUE OFFICER", mobile: "8608049447", section: "REVENUE" },
        { name: "Janarathanan", designation: "SANITARY OFFICER", mobile: "9444248578", section: "PUBLIC HEALTH" },
        { name: "RAJA SIMHAR R", designation: "SANITARY INSPECTOR", mobile: "8608398467", section: "PUBLIC HEALTH" },
        { name: "SANTHOSH KUMAR K", designation: "TOWN PLANNING INSPECTOR", mobile: "7502940342", section: "TOWN PLANNING" }
      ]
    },
    {
      zone: "ZONE - 4",
      officers: [
        { name: "SHAKILA S", designation: "Assistant Commissioner", mobile: "9445665985", section: "GENERAL" },
        { name: "Abdul Jamal Mannan", designation: "MANAGER", mobile: "9003106260", section: "GENERAL" },
        { name: "V THANGADURAI", designation: "Assistant Executive Engineer", mobile: "9445228590", section: "ENGINEERING" },
        { name: "Arunachalam", designation: "Work Inspector", mobile: "9944901040", section: "ENGINEERING" },
        { name: "SURESH N", designation: "REVENUE OFFICER", mobile: "9843465133", section: "REVENUE" },
        { name: "N.SIVAKUMAR", designation: "SANITARY OFFICER", mobile: "9843814055", section: "PUBLIC HEALTH" },
        { name: "K V SENTHILKUMAR", designation: "SANITARY INSPECTOR", mobile: "7305530304", section: "PUBLIC HEALTH" },
        { name: "Lakshmi Ganesan", designation: "SANITARY INSPECTOR", mobile: "8754029281", section: "PUBLIC HEALTH" },
        { name: "G SIVAKUMAR", designation: "TOWN PLANNING OFFICER", mobile: "9444030586", section: "TOWN PLANNING" }
      ]
    },
    {
      zone: "ZONE - 5",
      officers: [
        { name: "Rajalakshmi", designation: "Assistant commissioner", mobile: "7397382213", section: "GENERAL" },
        { name: "D.GAJENDRAN", designation: "Superintendent", mobile: "9841554677", section: "GENERAL" },
        { name: "KUMAR", designation: "Assistant Executive Engineer", mobile: "9840627106", section: "ENGINEERING" },
        { name: "PRATHAPA CHANDRAN R", designation: "JUNIOR ENGINEER", mobile: "9382121509", section: "ENGINEERING" },
        { name: "SURESH N", designation: "REVENUE OFFICER", mobile: "9843465133", section: "REVENUE" },
        { name: "A SAMUEL", designation: "SANITARY INSPECTOR", mobile: "9840276963", section: "PUBLIC HEALTH" },
        { name: "NAGARAJAN R", designation: "SANITARY INSPECTOR", mobile: "9962720153", section: "PUBLIC HEALTH" },
        { name: "M CHELLAPANDI", designation: "TOWN PLANNING INSPECTOR", mobile: "9790593017", section: "TOWN PLANNING" }
      ]
    }
  ];

  return (
    <div>
      {/* Header */}
      <div className="bg-primary-800 py-12">
        <div className="container-custom">
          <h1 className="text-3xl font-bold text-white flex items-center">
            <Phone className="mr-3" />
            {isEnglish ? "Contact Us" : <span className="tamil">எங்களைத் தொடர்பு கொள்ளுங்கள்</span>}
          </h1>
          <p className="text-white/80 mt-2">
            {isEnglish 
              ? "Get in touch with Tambaram City Municipal Corporation officials" 
              : <span className="tamil">தாம்பரம் நகர நகராட்சி அதிகாரிகளுடன் தொடர்பு கொள்ளுங்கள்</span>}
          </p>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            {/* Commissioner Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center">
                <Building className="mr-3" />
                {contactInfo.commissioner.title}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPin className="text-primary-600 mr-3 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">
                        {isEnglish ? "Office Address" : <span className="tamil">அலுவலக முகவரி</span>}
                      </h4>
                      <p className="text-gray-600">{contactInfo.commissioner.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Phone className="text-primary-600 mr-3" size={20} />
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">
                        {isEnglish ? "WhatsApp Complaint" : <span className="tamil">WhatsApp புகார்</span>}
                      </h4>
                      <a href={`https://wa.me/${contactInfo.commissioner.whatsapp}`} className="text-green-600 hover:text-green-800 font-medium">
                        +{contactInfo.commissioner.whatsapp}
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Phone className="text-primary-600 mr-3" size={20} />
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">
                        {isEnglish ? "Toll Free Numbers" : <span className="tamil">இலவச எண்கள்</span>}
                      </h4>
                      <p className="text-gray-600">{contactInfo.commissioner.tollFree}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Mail className="text-primary-600 mr-3" size={20} />
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">
                        {isEnglish ? "Email" : <span className="tamil">மின்னஞ்சல்</span>}
                      </h4>
                      <a href={`mailto:${contactInfo.commissioner.email}`} className="text-blue-600 hover:text-blue-800">
                        {contactInfo.commissioner.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Zone Officers Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="bg-primary-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <User className="mr-3" />
                  {isEnglish ? "Zone Officers Contact Details" : <span className="tamil">மண்டல அதிகாரிகள் தொடர்பு விவரங்கள்</span>}
                </h2>
              </div>
              
              {zoneOfficers.map((zone, zoneIndex) => (
                <div key={zoneIndex} className="p-6">
                  <h3 className="text-xl font-bold text-primary-800 mb-4 bg-primary-50 p-3 rounded-lg">
                    {zone.zone}
                  </h3>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                            {isEnglish ? "NAME" : <span className="tamil">பெயர்</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                            {isEnglish ? "DESIGNATION" : <span className="tamil">பதவி</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                            {isEnglish ? "MOBILE NO" : <span className="tamil">மொபைல் எண்</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                            {isEnglish ? "SECTION" : <span className="tamil">பிரிவு</span>}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {zone.officers.map((officer, officerIndex) => (
                          <motion.tr
                            key={officerIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: officerIndex * 0.05 }}
                            className="hover:bg-gray-50 transition-colors"
                          >
                            <td className="border border-gray-300 px-4 py-3 font-medium text-gray-800">
                              {officer.name}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 text-gray-700">
                              {officer.designation}
                            </td>
                            <td className="border border-gray-300 px-4 py-3">
                              <a
                                href={`tel:${officer.mobile}`}
                                className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
                              >
                                <Phone size={14} className="mr-1" />
                                {officer.mobile}
                              </a>
                            </td>
                            <td className="border border-gray-300 px-4 py-3">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                officer.section === 'GENERAL' ? 'bg-blue-100 text-blue-800' :
                                officer.section === 'ENGINEERING' ? 'bg-green-100 text-green-800' :
                                officer.section === 'REVENUE' ? 'bg-purple-100 text-purple-800' :
                                officer.section === 'PUBLIC HEALTH' ? 'bg-red-100 text-red-800' :
                                officer.section === 'TOWN PLANNING' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {officer.section}
                              </span>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Office Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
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
                  {isEnglish ? "Emergency Contacts" : <span className="tamil">அவசர தொடர்புகள்</span>}
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "Fire Emergency:" : <span className="tamil">தீயணைப்பு அவசரம்:</span>}
                    </span>
                    <a href="tel:101" className="text-red-600 hover:text-red-800 ml-2">101</a>
                  </p>
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "Police Emergency:" : <span className="tamil">காவல்துறை அவசரம்:</span>}
                    </span>
                    <a href="tel:100" className="text-blue-600 hover:text-blue-800 ml-2">100</a>
                  </p>
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "Medical Emergency:" : <span className="tamil">மருத்துவ அவசரம்:</span>}
                    </span>
                    <a href="tel:108" className="text-green-600 hover:text-green-800 ml-2">108</a>
                  </p>
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "Municipal Helpline:" : <span className="tamil">நகராட்சி உதவி எண்:</span>}
                    </span>
                    <a href="tel:18004254355" className="text-primary-600 hover:text-primary-800 ml-2">18004254355</a>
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

export default Contact;