import React from 'react';
import { motion } from 'framer-motion';
import { Building, Users, FileText, MapPin, Phone, Mail } from 'lucide-react';

const GeneralSection = ({ isEnglish }: { isEnglish: boolean }) => {
  const assistantCommissioners = [
    {
      name: "Vacant",
      designation: isEnglish ? "Assistant Commissioner" : <span className="tamil">உதவி ஆணையர்</span>
    },
    {
      name: "Tmt Shakila",
      designation: isEnglish ? "Assistant Commissioner" : <span className="tamil">உதவி ஆணையர்</span>
    }
  ];

  const zones = [
    { id: 1, name: isEnglish ? "Zone 1" : <span className="tamil">மண்டலம் 1</span> },
    { id: 2, name: isEnglish ? "Zone 2" : <span className="tamil">மண்டலம் 2</span> },
    { id: 3, name: isEnglish ? "Zone 3" : <span className="tamil">மண்டலம் 3</span> },
    { id: 4, name: isEnglish ? "Zone 4" : <span className="tamil">மண்டலம் 4</span> },
    { id: 5, name: isEnglish ? "Zone 5" : <span className="tamil">மண்டலம் 5</span> }
  ];

  const generalSectionStaff = [
    { slNo: 1, name: "P.Selvarani", designation: "Administrative officer" },
    { slNo: 2, name: "A. Rajkumar", designation: "Accountant (Class II)" },
    { slNo: 3, name: "Abdul Jamal Mannan", designation: "Manager (Class IV)" },
    { slNo: 4, name: "Vacant", designation: "Manager (Class IV)" },
    { slNo: 5, name: "N. Vijayalakshmi", designation: "Manager (Class IV)" },
    { slNo: 6, name: "B. Veeramani", designation: "Accountant (Class IV)" },
    { slNo: 7, name: "S.Raju", designation: "Superintendent" },
    { slNo: 8, name: "K.Saravanan", designation: "Superintendent" },
    { slNo: 9, name: "P. Hemalatha", designation: "Superintendent" },
    { slNo: 10, name: "D. Gajendran", designation: "Superintendent" },
    { slNo: 11, name: "R Hemamalini", designation: "Superintendent" },
    { slNo: 12, name: "P. Suresh", designation: "Superintendent" },
    { slNo: 13, name: "Vacant", designation: "Superintendent" },
    { slNo: 14, name: "M. Devakumar", designation: "Superintendent" },
    { slNo: 15, name: "V. Muthukumar", designation: "Assistant" },
    { slNo: 16, name: "C Geetha", designation: "Assistant" },
    { slNo: 17, name: "L.Sakthivel", designation: "Assistant" },
    { slNo: 18, name: "R. Sangeetha", designation: "Assistant" },
    { slNo: 19, name: "T. Ankaiah", designation: "Assistant" },
    { slNo: 20, name: "P Subash Chandra Bose", designation: "Assistant" },
    { slNo: 21, name: "G. Raja", designation: "Assistant" },
    { slNo: 22, name: "Suguna", designation: "Assistant" },
    { slNo: 23, name: "Nagaraj", designation: "Assistant" },
    { slNo: 24, name: "Ponraj", designation: "Assistant" },
    { slNo: 25, name: "Amalarasi", designation: "Assistant" },
    { slNo: 26, name: "Lalitha Mary", designation: "Assistant" },
    { slNo: 27, name: "S.Abirameesawari", designation: "Assistant" },
    { slNo: 28, name: "N.Kameshwaran", designation: "Assistant" },
    { slNo: 29, name: "M.Vignesh", designation: "Assistant" },
    { slNo: 30, name: "S.Saritha", designation: "Assistant" },
    { slNo: 31, name: "G. Dhanalakshmi", designation: "Junior Assistant" },
    { slNo: 32, name: "R. Sangeetha", designation: "Junior Assistant" },
    { slNo: 33, name: "S Venkatasamy", designation: "Junior Assistant" },
    { slNo: 34, name: "Jain Arokia Suweetha", designation: "Junior Assistant" },
    { slNo: 35, name: "Rajeswari", designation: "Junior Assistant" },
    { slNo: 36, name: "Manickavasagam", designation: "Junior Assistant" },
    { slNo: 37, name: "Lydia Selva kumari", designation: "Junior Assistant" },
    { slNo: 38, name: "Jagan", designation: "Junior Assistant" },
    { slNo: 39, name: "Premkumar", designation: "Junior Assistant" },
    { slNo: 40, name: "Nandhini Devi", designation: "Junior Assistant" },
    { slNo: 41, name: "Meenatchi", designation: "Junior Assistant" },
    { slNo: 42, name: "Soloman", designation: "Junior Assistant" },
    { slNo: 43, name: "Prabu", designation: "Junior Assistant" },
    { slNo: 44, name: "A.J. Jaisankar", designation: "Junior Assistant" },
    { slNo: 45, name: "Nancy Rani", designation: "Junior Assistant" },
    { slNo: 46, name: "A. Dhanalakshmi", designation: "Junior Assistant" },
    { slNo: 47, name: "J. Pangajam", designation: "Junior Assistant" },
    { slNo: 48, name: "M. Vijayakumar", designation: "Junior Assistant" },
    { slNo: 49, name: "Anand", designation: "Junior Assistant" },
    { slNo: 50, name: "R. Muthukumar", designation: "Junior Assistant" },
    { slNo: 51, name: "R.Saravanrao", designation: "Junior Assistant" },
    { slNo: 52, name: "S. Santhosh", designation: "Junior Assistant" },
    { slNo: 53, name: "Vacant", designation: "Junior Assistant" },
    { slNo: 54, name: "Ravichandran", designation: "Junior Assistant" },
    { slNo: 55, name: "K. Kumaran", designation: "Junior Assistant" },
    { slNo: 56, name: "S. Venkatraman", designation: "Junior Assistant" },
    { slNo: 57, name: "R. Murali", designation: "Junior Assistant" },
    { slNo: 58, name: "Thangam", designation: "Junior Assistant" },
    { slNo: 59, name: "Srinivasan", designation: "Junior Assistant" },
    { slNo: 60, name: "Vacant", designation: "Typist" },
    { slNo: 61, name: "Anbazhagan", designation: "Typist" },
    { slNo: 62, name: "M. Dhanasekar", designation: "Record Clerk" },
    { slNo: 63, name: "Ilaiyaraja", designation: "Record Clerk" },
    { slNo: 64, name: "Annapoorani", designation: "Record Clerk" },
    { slNo: 65, name: "Suresh", designation: "Record Clerk" },
    { slNo: 66, name: "S. Parthiban", designation: "Office Assistant" },
    { slNo: 67, name: "Vacant", designation: "Office Assistant" },
    { slNo: 68, name: "R. Anandababu", designation: "Office Assistant" },
    { slNo: 69, name: "Veeramani", designation: "Office Assistant" },
    { slNo: 70, name: "M. Ramachandran", designation: "Office Assistant" },
    { slNo: 71, name: "R. Boopalan", designation: "Office Assistant" },
    { slNo: 72, name: "Devi", designation: "Office Assistant" },
    { slNo: 73, name: "T.K.S. Neethipathi", designation: "Office Assistant" },
    { slNo: 74, name: "Rajesh", designation: "Office Assistant" },
    { slNo: 75, name: "Babu", designation: "Office Assistant" },
    { slNo: 76, name: "Jayaraman", designation: "Office Assistant" },
    { slNo: 77, name: "Ravi", designation: "Office Assistant" },
    { slNo: 78, name: "Elumalai", designation: "Office Assistant" },
    { slNo: 79, name: "Manivannan", designation: "Office Assistant" },
    { slNo: 80, name: "R. Sridhar", designation: "Night Watchman" },
    { slNo: 81, name: "D. Sathish", designation: "Night Watchman" },
    { slNo: 82, name: "S. Gokulakrishnan", designation: "Night Watchman" },
    { slNo: 83, name: "P.Prabhu", designation: "Public Relation Officer" }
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
            <Building className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "General Section" : <span className="tamil">பொது பிரிவு</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Administrative backbone of Tambaram City Municipal Corporation" 
                : <span className="tamil">தாம்பரம் நகர நகராட்சியின் நிர்வாக முதுகெலும்பு</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* General Section Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center">
                <FileText className="mr-3" />
                {isEnglish ? "GENERAL SECTION" : <span className="tamil">பொது பிரிவு</span>}
              </h2>
              
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p>
                  {isEnglish 
                    ? "The Commissioner is the executive authority and the head of administration of Tambaram City Corporation. The Commissioner is assisted by the City Engineer, City Health Officer, Assistant Commissioners of ward offices, Executive Engineer (Planning), Assistant Commissioner (Personnel), Assistant Commissioner (Revenue) and Assistant Commissioner (Accounts)."
                    : <span className="tamil">ஆணையர் தாம்பரம் நகர நகராட்சியின் நிர்வாக அதிகாரம் மற்றும் நிர்வாகத் தலைவர் ஆவார். ஆணையருக்கு நகர பொறியாளர், நகர சுகாதார அதிகாரி, வார்டு அலுவலகங்களின் உதவி ஆணையர்கள், நிர்வாக பொறியாளர் (திட்டமிடல்), உதவி ஆணையர் (பணியாளர்), உதவி ஆணையர் (வருவாய்) மற்றும் உதவி ஆணையர் (கணக்குகள்) உதவி செய்கின்றனர்.</span>}
                </p>
                
                <p>
                  {isEnglish 
                    ? "The personnel department looks after general administration of the Corporation including establishment matters such as appointments, transfers, pay and allowances, housing employee welfare schemes etc., correspondence with Government and other departments, public relations, redressal of public grievances, legal matters and lawsuits and all matters related to office administration. For administrative convenience, the Corporation has been divided into Five zones, namely"
                    : <span className="tamil">பணியாளர் துறை நியமனங்கள், இடமாற்றங்கள், சம்பளம் மற்றும் படிகள், வீட்டுவசதி ஊழியர் நலத்திட்டங்கள் போன்ற ஸ்தாபன விஷயங்கள், அரசு மற்றும் பிற துறைகளுடனான கடிதப் பரிமாற்றம், மக்கள் தொடர்பு, பொது புகார்களின் தீர்வு, சட்ட விஷயங்கள் மற்றும் வழக்குகள் மற்றும் அலுவலக நிர்வாகம் தொடர்பான அனைத்து விஷயங்கள் உட்பட நகராட்சியின் பொது நிர்வாகத்தைப் பார்த்துக் கொள்கிறது. நிர்வாக வசதிக்காக, நகராட்சி ஐந்து மண்டலங்களாகப் பிரிக்கப்பட்டுள்ளது</span>}
                </p>
              </div>
            </motion.div>

            {/* Zones List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-lg shadow-md p-8 mb-8"
            >
              <h3 className="text-xl font-bold text-primary-800 mb-6 flex items-center">
                <MapPin className="mr-3" />
                {isEnglish ? "Administrative Zones" : <span className="tamil">நிர்வாக மண்டலங்கள்</span>}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {zones.map((zone, index) => (
                  <motion.div
                    key={zone.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-primary-50 rounded-lg p-4 text-center hover:bg-primary-100 transition-colors"
                  >
                    <div className="text-primary-600 font-bold text-lg mb-2">
                      {zone.name}
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <p className="mt-6 text-gray-600 text-center">
                {isEnglish 
                  ? "Each zone is headed by an Assistant Commissioner"
                  : <span className="tamil">ஒவ்வொரு மண்டலமும் ஒரு உதவி ஆணையரால் வழிநடத்தப்படுகிறது</span>}
              </p>
            </motion.div>

            {/* Assistant Commissioners */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-lg shadow-md overflow-hidden mb-8"
            >
              <div className="bg-primary-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Users className="mr-3" />
                  {isEnglish ? "Assistant Commissioners" : <span className="tamil">உதவி ஆணையர்கள்</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <tbody>
                      {assistantCommissioners.map((commissioner, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                          <td className="border border-gray-300 px-6 py-4 font-medium text-gray-800 w-1/2">
                            {commissioner.name}
                          </td>
                          <td className="border border-gray-300 px-6 py-4 font-medium text-gray-800 w-1/2">
                            {commissioner.name}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-blue-50">
                        <td className="border border-gray-300 px-6 py-4 font-semibold text-blue-800">
                          {assistantCommissioners[0].designation}
                        </td>
                        <td className="border border-gray-300 px-6 py-4 font-semibold text-blue-800">
                          {assistantCommissioners[1].designation}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* General Section Staff Table */}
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
                  {isEnglish ? "General Section Staff Directory" : <span className="tamil">பொது பிரிவு ஊழியர் அடைவு</span>}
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
                          {isEnglish ? "Name" : <span className="tamil">பெயர்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Designation" : <span className="tamil">பதவி</span>}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {generalSectionStaff.map((staff, index) => (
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
                              staff.designation.includes('Administrative') || staff.designation.includes('Manager') ? 'bg-purple-100 text-purple-800' :
                              staff.designation.includes('Superintendent') ? 'bg-blue-100 text-blue-800' :
                              staff.designation.includes('Assistant') && !staff.designation.includes('Junior') ? 'bg-green-100 text-green-800' :
                              staff.designation.includes('Junior Assistant') ? 'bg-yellow-100 text-yellow-800' :
                              staff.designation.includes('Typist') ? 'bg-indigo-100 text-indigo-800' :
                              staff.designation.includes('Record Clerk') ? 'bg-pink-100 text-pink-800' :
                              staff.designation.includes('Office Assistant') ? 'bg-cyan-100 text-cyan-800' :
                              staff.designation.includes('Night Watchman') ? 'bg-gray-100 text-gray-800' :
                              staff.designation.includes('Public Relation') ? 'bg-orange-100 text-orange-800' :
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

            {/* Key Functions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="bg-white rounded-lg shadow-md p-8"
            >
              <h3 className="text-xl font-bold text-primary-800 mb-6">
                {isEnglish ? "Key Functions of General Section" : <span className="tamil">பொது பிரிவின் முக்கிய செயல்பாடுகள்</span>}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">
                    {isEnglish ? "Administrative Functions:" : <span className="tamil">நிர்வாக செயல்பாடுகள்:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Employee appointments and transfers" 
                          : <span className="tamil">ஊழியர் நியமனங்கள் மற்றும் இடமாற்றங்கள்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Pay and allowances administration" 
                          : <span className="tamil">சம்பளம் மற்றும் படிகள் நிர்வாகம்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Employee welfare schemes" 
                          : <span className="tamil">ஊழியர் நலத்திட்டங்கள்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Correspondence with government departments" 
                          : <span className="tamil">அரசு துறைகளுடன் கடிதப் பரிமாற்றம்</span>}
                      </span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">
                    {isEnglish ? "Public Services:" : <span className="tamil">பொது சேவைகள்:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Public relations and grievance redressal" 
                          : <span className="tamil">மக்கள் தொடர்பு மற்றும் புகார் தீர்வு</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Legal matters and lawsuits" 
                          : <span className="tamil">சட்ட விஷயங்கள் மற்றும் வழக்குகள்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Office administration" 
                          : <span className="tamil">அலுவலக நிர்வாகம்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Zone-wise administrative coordination" 
                          : <span className="tamil">மண்டல வாரியான நிர்வாக ஒருங்கிணைப்பு</span>}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Contact Information */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-4">
                  {isEnglish ? "Contact General Section:" : <span className="tamil">பொது பிரிவைத் தொடர்பு கொள்ளுங்கள்:</span>}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                      <p className="font-medium">commr.tambaram@tn.gov.in</p>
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

export default GeneralSection;