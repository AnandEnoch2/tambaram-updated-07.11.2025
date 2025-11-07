import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, FileText, Calculator, Users, Phone, Mail, MapPin, Clock, Building, CreditCard } from 'lucide-react';

const RevenueSection = ({ isEnglish }: { isEnglish: boolean }) => {
  const revenueServices = [
    {
      icon: <Building className="h-8 w-8" />,
      title: isEnglish ? "Property Tax Assessment" : <span className="tamil">சொத்து வரி மதிப்பீடு</span>,
      description: isEnglish 
        ? "Assessment and collection of property taxes based on Annual Rental Value (ARV)" 
        : <span className="tamil">வருடாந்திர வாடகை மதிப்பு (ARV) அடிப்படையில் சொத்து வரி மதிப்பீடு மற்றும் சேகரிப்பு</span>,
      services: [
        isEnglish ? "New Property Assessment" : "புதிய சொத்து மதிப்பீடு",
        isEnglish ? "Property Tax Calculation" : "சொத்து வரி கணக்கீடு",
        isEnglish ? "Tax Collection" : "வரி சேகரிப்பு"
      ]
    },
    {
      icon: <CreditCard className="h-8 w-8" />,
      title: isEnglish ? "Professional Tax" : <span className="tamil">தொழில் வரி</span>,
      description: isEnglish 
        ? "Registration and collection of professional tax from businesses and professionals" 
        : <span className="tamil">வணிகங்கள் மற்றும் தொழில் வல்லுநர்களிடமிருந்து தொழில் வரி பதிவு மற்றும் சேகரிப்பு</span>,
      services: [
        isEnglish ? "Professional Tax Registration" : "தொழில் வரி பதிவு",
        isEnglish ? "Annual Returns" : "வருடாந்திர வருமானம்",
        isEnglish ? "Penalty Assessment" : "அபராத மதிப்பீடு"
      ]
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: isEnglish ? "Trade License" : <span className="tamil">வர்த்தக உரிமம்</span>,
      description: isEnglish 
        ? "Issuance and renewal of trade licenses for commercial establishments" 
        : <span className="tamil">வணிக நிறுவனங்களுக்கு வர்த்தக உரிமங்கள் வழங்குதல் மற்றும் புதுப்பித்தல்</span>,
      services: [
        isEnglish ? "New Trade License" : "புதிய வர்த்தக உரிமம்",
        isEnglish ? "License Renewal" : "உரிம புதுப்பித்தல்",
        isEnglish ? "License Transfer" : "உரிம மாற்றம்"
      ]
    },
    {
      icon: <Calculator className="h-8 w-8" />,
      title: isEnglish ? "Non-Tax Revenue" : <span className="tamil">வரி அல்லாத வருவாய்</span>,
      description: isEnglish 
        ? "Collection of fees, fines, and other non-tax revenues" 
        : <span className="tamil">கட்டணங்கள், அபராதங்கள் மற்றும் பிற வரி அல்லாத வருவாய் சேகரிப்பு</span>,
      services: [
        isEnglish ? "Building Plan Approval Fees" : "கட்டிட திட்ட அனுமதி கட்டணம்",
        isEnglish ? "Advertisement Tax" : "விளம்பர வரி",
        isEnglish ? "Market Fees" : "சந்தை கட்டணம்"
      ]
    }
  ];

  const revenueOfficers = [
    {
      name: "Senthil Kumar Rathinam",
      designation: isEnglish ? "Assistant Commissioner Revenue" : <span className="tamil">உதவி ஆணையர் வருவாய்</span>,
      phone: "9940824564",
      email: "revenue@tambaram.gov.in",
      zone: isEnglish ? "All Zones" : "அனைத்து மண்டலங்கள்"
    }
  ];

  const revenueStaff = [
    { slNo: 1, name: "Thiru.N. Suresh", designation: "Revenue officer (Class II)" },
    { slNo: 2, name: "vacant", designation: "Revenue officer" },
    { slNo: 3, name: "Thiru. S. Prabhakaran", designation: "Spl. Revenue Inspector" },
    { slNo: 4, name: "Thiru. N. Sankaran", designation: "Spl. Revenue Inspector" },
    { slNo: 5, name: "Vacant", designation: "Revenue Inspector" },
    { slNo: 6, name: "Vacant", designation: "Revenue Inspector" },
    { slNo: 7, name: "Thiru.M.S.Ravi", designation: "Revenue Inspector" },
    { slNo: 8, name: "Thiru. K. Om Murugan", designation: "Revenue Inspector" },
    { slNo: 9, name: "vacant", designation: "Revenue Inspector" },
    { slNo: 10, name: "Thiru.Senthil kumar", designation: "Revenue Inspector" },
    { slNo: 11, name: "Thiru. Karthick", designation: "Revenue Assistant" },
    { slNo: 12, name: "vacant", designation: "Revenue Assistant" },
    { slNo: 13, name: "Thiru. Sarathbabu", designation: "Revenue Assistant" },
    { slNo: 14, name: "Thiru V.Ramesh", designation: "Revenue Assistant" },
    { slNo: 15, name: "Vacant", designation: "Revenue Assistant" },
    { slNo: 16, name: "vacant", designation: "Revenue Assistant" },
    { slNo: 17, name: "Thiru. J. Babu", designation: "Revenue Assistant" },
    { slNo: 18, name: "Thiru. A. Janarthanam", designation: "Revenue Assistant" },
    { slNo: 19, name: "vacant", designation: "Revenue Assistant" },
    { slNo: 20, name: "Thiru. M. Sivasubramaniam", designation: "Revenue Assistant" },
    { slNo: 21, name: "Thiru. M. Ramesh Kumar", designation: "Revenue Assistant" },
    { slNo: 22, name: "Tmt.M.Varalakshmi", designation: "Revenue Assistant" },
    { slNo: 23, name: "Thiru. K. Sivagnanasubramani", designation: "Revenue Assistant" },
    { slNo: 24, name: "Thiru. ArulJothi", designation: "Revenue Assistant" },
    { slNo: 25, name: "Thiru. A. Charles", designation: "Revenue Assistant" },
    { slNo: 26, name: "Thiru. V. Rajesh", designation: "Revenue Assistant" },
    { slNo: 27, name: "vacant", designation: "Revenue Assistant" },
    { slNo: 28, name: "Thiru. I Saimon", designation: "Revenue Assistant" },
    { slNo: 29, name: "Thiru. S. Srinivasan", designation: "Revenue Assistant" },
    { slNo: 30, name: "vacant", designation: "Revenue Assistant" },
    { slNo: 31, name: "Vacant", designation: "Revenue Assistant" },
    { slNo: 32, name: "Thiru. Narendran", designation: "Revenue Assistant" },
    { slNo: 33, name: "Selvi. Vaishali", designation: "Revenue Assistant" },
    { slNo: 34, name: "Tmt. B. Indira", designation: "Revenue Assistant" }
  ];

  const zoneOfficers = [
    { zone: "Zone 1", officer: "ARO Zone 1", wards: "1,2,3,4,5,6,7,8,10,11,12,29,30,31", contact: "8056207144" },
    { zone: "Zone 2", officer: "ARO Zone 2", wards: "9,13,14,15,16,17,19,20,21,24,26,27,28", contact: "9003106260" },
    { zone: "Zone 3", officer: "ARO Zone 3", wards: "22,23,25,34,35,36,37,38,39,40,41,42,43,44", contact: "8608049447" },
    { zone: "Zone 4", officer: "ARO Zone 4", wards: "32,33,49,50,51,52,53,54,55,56,57,58,59,60,61", contact: "9843465133" },
    { zone: "Zone 5", officer: "ARO Zone 5", wards: "45,46,47,48,62,63,64,65,66,67,68,69,70", contact: "9843465133" }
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
            <DollarSign className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Revenue Section" : <span className="tamil">வருவாய் பிரிவு</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Responsible for assessment, collection, and management of all municipal revenues including property tax, professional tax, and other fees." 
                : <span className="tamil">சொத்து வரி, தொழில் வரி மற்றும் பிற கட்டணங்கள் உட்பட அனைத்து நகராட்சி வருவாய்களின் மதிப்பீடு, சேகரிப்பு மற்றும் மேலாண்மைக்கு பொறுப்பு.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Revenue Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-primary-800 mb-8 text-center">
                {isEnglish ? "Revenue Services" : <span className="tamil">வருவாய் சேவைகள்</span>}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {revenueServices.map((service, index) => (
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

            {/* Assistant Commissioner Revenue */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-lg shadow-md overflow-hidden mb-8"
            >
              <div className="bg-blue-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Users className="mr-3" />
                  {isEnglish ? "Assistant Commissioner Revenue" : <span className="tamil">உதவி ஆணையர் வருவாய்</span>}
                </h2>
              </div>
              
              <div className="p-6">
                {revenueOfficers.map((officer, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-xl font-bold text-primary-800 mb-2">{officer.name}</h3>
                      <p className="text-primary-600 font-semibold mb-4">{officer.designation}</p>
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <Phone size={16} className="text-primary-600 mr-3" />
                          <span>{officer.phone}</span>
                        </div>
                        <div className="flex items-center">
                          <Mail size={16} className="text-primary-600 mr-3" />
                          <span>{officer.email}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin size={16} className="text-primary-600 mr-3" />
                          <span>{officer.zone}</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-primary-50 rounded-lg p-4">
                      <h4 className="font-semibold text-primary-800 mb-2">
                        {isEnglish ? "Key Responsibilities:" : <span className="tamil">முக்கிய பொறுப்புகள்:</span>}
                      </h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li>• {isEnglish ? "Property Tax Assessment & Collection" : "சொத்து வரி மதிப்பீடு & சேகரிப்பு"}</li>
                        <li>• {isEnglish ? "Professional Tax Management" : "தொழில் வரி மேலாண்மை"}</li>
                        <li>• {isEnglish ? "Revenue Planning & Monitoring" : "வருவாய் திட்டமிடல் & கண்காணிப்பு"}</li>
                        <li>• {isEnglish ? "Zone Coordination" : "மண்டல ஒருங்கிணைப்பு"}</li>
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Zone-wise Revenue Officers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-lg shadow-md overflow-hidden mb-8"
            >
              <div className="bg-green-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <MapPin className="mr-3" />
                  {isEnglish ? "Zone-wise Revenue Officers" : <span className="tamil">மண்டல வாரியான வருவாய் அதிகாரிகள்</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Zone" : <span className="tamil">மண்டலம்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Officer" : <span className="tamil">அதிகாரி</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Ward Numbers" : <span className="tamil">வார்டு எண்கள்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Contact" : <span className="tamil">தொடர்பு</span>}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {zoneOfficers.map((zone, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="border border-gray-300 px-4 py-3 font-medium text-primary-800">
                            {zone.zone}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-gray-800">
                            {zone.officer}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-gray-700 text-sm">
                            {zone.wards}
                          </td>
                          <td className="border border-gray-300 px-4 py-3">
                            <a
                              href={`tel:${zone.contact}`}
                              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
                            >
                              <Phone size={14} className="mr-1" />
                              {zone.contact}
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Revenue Section Staff Directory */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-lg shadow-md overflow-hidden mb-8"
            >
              <div className="bg-purple-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Users className="mr-3" />
                  {isEnglish ? "Revenue Section Staff Directory" : <span className="tamil">வருவாய் பிரிவு ஊழியர் அடைவு</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "S.No" : <span className="tamil">வ.எண்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Name & Designation" : <span className="tamil">பெயர் & பதவி</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Designation" : <span className="tamil">பதவி</span>}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-blue-50">
                        <td colSpan={3} className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-800">
                          {isEnglish ? "REVENUE SECTION" : <span className="tamil">வருவாய் பிரிவு</span>}
                        </td>
                      </tr>
                      <tr className="bg-yellow-50">
                        <td colSpan={3} className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-800">
                          {isEnglish ? "Revenue Section Staff Details" : <span className="tamil">வருவாய் பிரிவு ஊழியர் விவரங்கள்</span>}
                        </td>
                      </tr>
                      <tr className="bg-green-50">
                        <td colSpan={3} className="border border-gray-300 px-4 py-3 text-center font-bold text-green-800">
                          Thiru.Senthil Kumar Rathinam Assistant Commissioner (Revenue)
                        </td>
                      </tr>
                      {revenueStaff.map((staff, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="border border-gray-300 px-4 py-3 text-center font-medium text-gray-800">
                            {staff.slNo}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 font-medium text-gray-800">
                            {staff.name}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-gray-700">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              staff.designation.includes('Revenue officer') ? 'bg-purple-100 text-purple-800' :
                              staff.designation.includes('Spl. Revenue Inspector') ? 'bg-blue-100 text-blue-800' :
                              staff.designation.includes('Revenue Inspector') ? 'bg-green-100 text-green-800' :
                              staff.designation.includes('Revenue Assistant') ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {staff.designation}
                            </span>
                          </td>
                        </tr>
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
                  {isEnglish ? "Contact Revenue Section" : <span className="tamil">வருவாய் பிரிவைத் தொடர்பு கொள்ளுங்கள்</span>}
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
                      <p className="font-medium">revenue@tambaram.gov.in</p>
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

          </div>
        </div>
      </section>
    </div>
  );
};

export default RevenueSection;