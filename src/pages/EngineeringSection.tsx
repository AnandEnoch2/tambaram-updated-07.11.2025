import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Building, Users, Phone, Mail, Clock, MapPin, Hammer, Zap, Droplets } from 'lucide-react';

const EngineeringSection = ({ isEnglish }: { isEnglish: boolean }) => {
  const engineeringServices = [
    {
      icon: <Building className="h-8 w-8" />,
      title: isEnglish ? "Road Construction & Maintenance" : <span className="tamil">சாலை கட்டுமானம் & பராமரிப்பு</span>,
      description: isEnglish 
        ? "Construction of new roads, maintenance of existing roads, and street infrastructure development" 
        : <span className="tamil">புதிய சாலைகள் கட்டுமானம், தற்போதுள்ள சாலைகள் பராமரிப்பு மற்றும் தெரு உள்கட்டமைப்பு வளர்ச்சி</span>,
      services: [
        isEnglish ? "New Road Construction" : "புதிய சாலை கட்டுமானம்",
        isEnglish ? "Road Maintenance" : "சாலை பராமரிப்பு",
        isEnglish ? "Street Infrastructure" : "தெரு உள்கட்டமைப்பு"
      ]
    },
    {
      icon: <Droplets className="h-8 w-8" />,
      title: isEnglish ? "Water Supply & Drainage" : <span className="tamil">நீர் வழங்கல் & வடிகால்</span>,
      description: isEnglish 
        ? "Water supply systems, drainage networks, and sewerage infrastructure management" 
        : <span className="tamil">நீர் வழங்கல் அமைப்புகள், வடிகால் நெட்வொர்க்குகள் மற்றும் கழிவுநீர் உள்கட்டமைப்பு மேலாண்மை</span>,
      services: [
        isEnglish ? "Water Supply Systems" : "நீர் வழங்கல் அமைப்புகள்",
        isEnglish ? "Drainage Networks" : "வடிகால் நெட்வொர்க்குகள்",
        isEnglish ? "Sewerage Infrastructure" : "கழிவுநீர் உள்கட்டமைப்பு"
      ]
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: isEnglish ? "Street Lighting" : <span className="tamil">தெரு விளக்குகள்</span>,
      description: isEnglish 
        ? "Installation, maintenance, and modernization of street lighting systems" 
        : <span className="tamil">தெரு விளக்கு அமைப்புகளின் நிறுவல், பராமரிப்பு மற்றும் நவீனமயமாக்கல்</span>,
      services: [
        isEnglish ? "LED Street Light Installation" : "LED தெரு விளக்கு நிறுவல்",
        isEnglish ? "Electrical Maintenance" : "மின் பராமரிப்பு",
        isEnglish ? "Smart Lighting Systems" : "ஸ்மார்ட் விளக்கு அமைப்புகள்"
      ]
    },
    {
      icon: <Hammer className="h-8 w-8" />,
      title: isEnglish ? "Municipal Infrastructure" : <span className="tamil">நகராட்சி உள்கட்டமைப்பு</span>,
      description: isEnglish 
        ? "Development and maintenance of parks, public buildings, and municipal facilities" 
        : <span className="tamil">பூங்காக்கள், பொது கட்டிடங்கள் மற்றும் நகராட்சி வசதிகளின் வளர்ச்சி மற்றும் பராமரிப்பு</span>,
      services: [
        isEnglish ? "Park Development" : "பூங்கா வளர்ச்சி",
        isEnglish ? "Public Buildings" : "பொது கட்டிடங்கள்",
        isEnglish ? "Municipal Facilities" : "நகராட்சி வசதிகள்"
      ]
    }
  ];

  const cityEngineer = {
    name: "Vacant",
    designation: isEnglish ? "City Engineer" : <span className="tamil">நகர பொறியாளர்</span>,
    description: isEnglish 
      ? "The City Engineer is the over-all in-charge of Engineering Section. City Engineer is controlling the Executive Engineer, Assistant Executive Engineer, Assistant Engineer, Junior Engineer, Technical Assistant, Electrical Superintendent, Wireman, Helper and Fitter working in the section. The City Engineer looks after the maintenance, Street lights, Road laying, construction of building and drainage, Maintenance of parks, head works and municipal vehicles. The other subordinate officers are assisting the City Engineer to look after the above work."
      : <span className="tamil">நகர பொறியாளர் பொறியியல் பிரிவின் ஒட்டுமொத்த பொறுப்பாளர். நகர பொறியாளர் பிரிவில் பணிபுரியும் நிர்வாக பொறியாளர், உதவி நிர்வாக பொறியாளர், உதவி பொறியாளர், இளைய பொறியாளர், தொழில்நுட்ப உதவியாளர், மின் கண்காணிப்பாளர், வயர்மேன், உதவியாளர் மற்றும் ஃபிட்டர் ஆகியோரைக் கட்டுப்படுத்துகிறார். நகர பொறியாளர் பராமரிப்பு, தெரு விளக்குகள், சாலை அமைத்தல், கட்டிடம் மற்றும் வடிகால் கட்டுமானம், பூங்காக்களின் பராமரிப்பு, தலைமை வேலைகள் மற்றும் நகராட்சி வாகனங்களைப் பார்த்துக் கொள்கிறார். மேற்கண்ட வேலைகளைப் பார்த்துக் கொள்ள மற்ற கீழ்நிலை அதிகாரிகள் நகர பொறியாளருக்கு உதவி செய்கின்றனர்.</span>
  };

  const engineeringStaff = [
  { slNo: 1, name: "Vacant", designation: "City Engineer" },
  { slNo: 2, name: "Thiru. Gnanavel", designation: "Executive Engineer" },
  { slNo: 3, name: "Thiru.Jayaseelan", designation: "Assistant Executive Engineer" },
  { slNo: 4, name: "Thiru. Shankar", designation: "Assistant Executive Engineer" },
  { slNo: 5, name: "Thiru. Ragupathy", designation: "Assistant Executive Engineer" },
  { slNo: 6, name: "Thiru.Kumar", designation: "Assistant Executive Engineer" },
  { slNo: 7, name: "Thiru. V.Thangadurai", designation: "Assistant Executive Engineer" },
  { slNo: 8, name: "Thiru. B. Venkitesan", designation: "Assistant Engineer" },
  { slNo: 9, name: "Thiru. R. Pratha chandran", designation: "Junior Engineer" },
  { slNo: 10, name: "Thiru. J. Venkatesan", designation: "Junior Engineer" },
  { slNo: 11, name: "Thiru. M.Palani", designation: "Junior Engineer" },
  { slNo: 12, name: "R.Thirumalai", designation: "Technical Assistant Skilled II" },
  { slNo: 13, name: "Thiru.Prakash", designation: "Assistant Engineer" },
  { slNo: 14, name: "Thiru. V.Arunachalam", designation: "Work Inspector" },
  { slNo: 15, name: "Thiru. Narendra Raju", designation: "Work Inspector" },
  { slNo: 16, name: "Thiru.S.Ruthramurthi", designation: "Technical Assistant Skilled II" },
  { slNo: 17, name: "Thiru. R. Nedunchezhian", designation: "Technical Assistant Skilled II" },
  { slNo: 18, name: "Thiru. L. Gopal", designation: "Driver" },
  { slNo: 19, name: "Thiru. V. Baskar Rao", designation: "Driver" },
  { slNo: 20, name: "Thiru. Jayakumar", designation: "Driver" },
  { slNo: 21, name: "Thiru. C. Sathish", designation: "Driver" },
  { slNo: 22, name: "Thiru. K. Vembu", designation: "Driver" },
  { slNo: 23, name: "Thiru. R. Parthasarathy", designation: "Electrician" },
  { slNo: 24, name: "Thiru. J. Mahalingam", designation: "Electrician, Gr 2" },
  { slNo: 25, name: "Thiru. S. Elango", designation: "Electrician, Gr 2" },
  { slNo: 26, name: "Thiru. R. Damodharan", designation: "Wireman" },
  { slNo: 27, name: "Thiru. B. Johnson", designation: "Wireman" },
  { slNo: 28, name: "Thiru. R. Sounder", designation: "Wireman" },
  { slNo: 29, name: "Thiru. R. Velu", designation: "Wireman" },
  { slNo: 30, name: "Thiru. R. Manohar", designation: "Wireman" },
  { slNo: 31, name: "Thiru. S. Kabilan", designation: "Wireman" },
  { slNo: 32, name: "Thiru. E. Kumar", designation: "Wireman helper" },
  { slNo: 33, name: "Thiru. D. Baskar", designation: "Wireman helper" },
  { slNo: 34, name: "Vacant", designation: "Wireman helper" },
  { slNo: 35, name: "Thiru. G. Tamilmani", designation: "Wireman helper" },
  { slNo: 36, name: "Thiru. D. Anbu", designation: "Wireman helper" },
  { slNo: 37, name: "Thiru. A. Elango", designation: "Wireman helper" },
  { slNo: 38, name: "Thiru. K. Srinivasan", designation: "Wireman helper" }
];

  const zoneEngineers = [
    { zone: "Zone 1", engineer: "Assistant Executive Engineer Zone 1", contact: "9344176849", wards: "1,2,3,4,5,6,7,8,10,11,12,29,30,31" },
    { zone: "Zone 2", engineer: "Assistant Executive Engineer Zone 2", contact: "9499012767", wards: "9,13,14,15,16,17,18,19,20,21,24,26,27,28" },
    { zone: "Zone 3", engineer: "Assistant Executive Engineer Zone 3", contact: "8637474953", wards: "22,23,25,34,35,36,37,38,39,40,41,42,43,44" },
    { zone: "Zone 4", engineer: "Assistant Executive Engineer Zone 4", contact: "6381068605", wards: "32,33,49,50,51,52,53,54,55,56,57,58,59,60,61" },
    { zone: "Zone 5", engineer: "Assistant Executive Engineer Zone 5", contact: "9840627106", wards: "45,46,47,48,62,63,64,65,66,67,68,69,70" }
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
            <Wrench className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Engineering Section" : <span className="tamil">பொறியியல் பிரிவு</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Responsible for infrastructure development, maintenance, and engineering services in Tambaram Corporation." 
                : <span className="tamil">தாம்பரம் நகராட்சியில் உள்கட்டமைப்பு வளர்ச்சி, பராமரிப்பு மற்றும் பொறியியல் சேவைகளுக்கு பொறுப்பு.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Engineering Section Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center">
                <Building className="mr-3" />
                {isEnglish ? "Engineering Section" : <span className="tamil">பொறியியல் பிரிவு</span>}
              </h2>
              
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p>{cityEngineer.description}</p>
              </div>
            </motion.div>

            {/* Engineering Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-primary-800 mb-8 text-center">
                {isEnglish ? "Engineering Services" : <span className="tamil">பொறியியல் சேவைகள்</span>}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {engineeringServices.map((service, index) => (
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

            {/* Zone-wise Engineers */}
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
                  {isEnglish ? "Zone-wise Engineers" : <span className="tamil">மண்டல வாரியான பொறியாளர்கள்</span>}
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
                          {isEnglish ? "Engineer" : <span className="tamil">பொறியாளர்</span>}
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
                      {zoneEngineers.map((zone, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="border border-gray-300 px-4 py-3 font-medium text-primary-800">
                            {zone.zone}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-gray-800">
                            {zone.engineer}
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

            {/* Engineering Staff Directory */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-lg shadow-md overflow-hidden mb-8"
            >
              <div className="bg-blue-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Users className="mr-3" />
                  {isEnglish ? "Engineering Section Staff Directory" : <span className="tamil">பொறியியல் பிரிவு ஊழியர் அடைவு</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Sl.No." : <span className="tamil">வ.எண்</span>}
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
                      <tr className="bg-blue-50">
                        <td colSpan={3} className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-800">
                          {isEnglish ? "ENGINEERING SECTION" : <span className="tamil">பொறியியல் பிரிவு</span>}
                        </td>
                      </tr>
                      {engineeringStaff.map((staff, index) => (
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
                              staff.designation.includes('City Engineer') ? 'bg-purple-100 text-purple-800' :
                              staff.designation.includes('Executive Engineer') ? 'bg-blue-100 text-blue-800' :
                              staff.designation.includes('Assistant Executive Engineer') ? 'bg-green-100 text-green-800' :
                              staff.designation.includes('Assistant Engineer') ? 'bg-yellow-100 text-yellow-800' :
                              staff.designation.includes('Junior Engineer') ? 'bg-orange-100 text-orange-800' :
                              staff.designation.includes('Technical Assistant') ? 'bg-indigo-100 text-indigo-800' :
                              staff.designation.includes('Work Inspector') ? 'bg-pink-100 text-pink-800' :
                              staff.designation.includes('Driver') ? 'bg-gray-100 text-gray-800' :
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
                    {isEnglish ? " 9:00 AM - 5:30 PM" : " காலை 9:00 - மால் 5:30"}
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
                  {isEnglish ? "Contact Engineering Section" : <span className="tamil">பொறியியல் பிரிவைத் தொடர்பு கொள்ளுங்கள்</span>}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone size={16} className="text-primary-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">
                        {isEnglish ? "Phone" :   <span className="tamil">தொலைபேசி</span>}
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
                      <p className="font-medium">engineering@tambaram.gov.in</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPin size={16} className="text-primary-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">
                        {isEnglish ? "Address" : <span className="tamil">முகவரி</span>}
                      </p>
                      <p className="font-medium text-sm">28, Muth urenga Mudali Street, West Tambaram, Chennai – 600 045</p>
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

export default EngineeringSection;