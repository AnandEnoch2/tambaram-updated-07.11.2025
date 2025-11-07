import React from 'react';
import { motion } from 'framer-motion';
import { User, Phone, Mail, MapPin, Building } from 'lucide-react';

const DeputyMayor1 = ({ isEnglish }: { isEnglish: boolean }) => {
  const deputyMayorData = {
    name: "Thiru. G.Kamaraj",
    designation: isEnglish ? "Deputy Mayor 1" : <span className="tamil">துணை மேயர் 1</span>,
    officeTitle: "Office of Tambaram City Municipal Corporation",
    officeAddress: {
      line1: "No.1, Muthurangam Street",
      line2: "West Tambaram",
      line3: "Chennai -600 045"
    },
    mobileNumber: "9381035552",
    residenceAddress: {
      line1: "1st Pillayar Koil street,",
      line2: "Lakshmipuram",
      line3: "Chrompet, Chennai-600044"
    },
    email: "kamarajstambaram@gmail.com",
    image: "/deputymayor.jpg" // Placeholder image
  };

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
            <User className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Deputy Mayor 1" : <span className="tamil">துணை மேயர் 1</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Meet the Deputy Mayor of Tambaram City Municipal Corporation" 
                : <span className="tamil">தாம்பரம் நகர நகராட்சியின் துணை மேயரைச் சந்திக்கவும்</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Deputy Mayor Profile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="bg-blue-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Building className="mr-3" />
                  {isEnglish ? "Deputy Mayor 1" : <span className="tamil">துணை மேயர் 1</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Profile Information Table */}
                  <div className="lg:col-span-2">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-gray-300">
                        <tbody>
                          <tr>
                            <td className="py-4 px-4 font-semibold text-blue-600 bg-blue-50 border border-gray-300 w-1/3">
                              {isEnglish ? "Name" : <span className="tamil">பெயர்</span>}
                            </td>
                            <td className="py-4 px-4 text-gray-800 border border-gray-300">
                              {deputyMayorData.name}
                            </td>
                          </tr>
                          <tr>
                            <td className="py-4 px-4 font-semibold text-blue-600 bg-blue-50 border border-gray-300 align-top">
                              {isEnglish ? "Office Address" : <span className="tamil">அலுவலக முகவரி</span>}
                            </td>
                            <td className="py-4 px-4 text-gray-800 border border-gray-300">
                              <div className="space-y-1">
                                <div className="font-medium text-blue-800">
                                  {deputyMayorData.officeTitle}
                                </div>
                                <div>{deputyMayorData.officeAddress.line1}</div>
                                <div>{deputyMayorData.officeAddress.line2}</div>
                                <div>{deputyMayorData.officeAddress.line3}</div>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="py-4 px-4 font-semibold text-blue-600 bg-blue-50 border border-gray-300">
                              {isEnglish ? "Mobile Number" : <span className="tamil">மொபைல் எண்</span>}
                            </td>
                            <td className="py-4 px-4 text-gray-800 border border-gray-300">
                              <a 
                                href={`tel:${deputyMayorData.mobileNumber}`} 
                                className="text-blue-600 hover:text-blue-800 flex items-center"
                              >
                                <Phone size={16} className="mr-2" />
                                {deputyMayorData.mobileNumber}
                              </a>
                            </td>
                          </tr>
                          <tr>
                            <td className="py-4 px-4 font-semibold text-blue-600 bg-blue-50 border border-gray-300 align-top">
                              {isEnglish ? "Residence Address" : <span className="tamil">குடியிருப்பு முகவரி</span>}
                            </td>
                            <td className="py-4 px-4 text-gray-800 border border-gray-300">
                              <div className="space-y-1">
                                <div>{deputyMayorData.residenceAddress.line1}</div>
                                <div>{deputyMayorData.residenceAddress.line2}</div>
                                <div>{deputyMayorData.residenceAddress.line3}</div>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="py-4 px-4 font-semibold text-blue-600 bg-blue-50 border border-gray-300">
                              {isEnglish ? "Mail" : <span className="tamil">மின்னஞ்சல்</span>}
                            </td>
                            <td className="py-4 px-4 text-gray-800 border border-gray-300">
                              <a 
                                href={`mailto:${deputyMayorData.email}`} 
                                className="text-blue-600 hover:text-blue-800 flex items-center"
                              >
                                <Mail size={16} className="mr-2" />
                                {deputyMayorData.email}
                              </a>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Profile Image */}
                  <div className="lg:col-span-1">
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 text-center h-full flex flex-col justify-center">
                      <div className="mb-4">
                        <img
                          src={deputyMayorData.image}
                          alt="Deputy Mayor"
                          className="w-48 h-64 mx-auto object-cover border-4 border-white shadow-lg rounded-lg"
                        />
                      </div>
                      <h3 className="text-xl font-bold text-blue-800 mb-2">
                        {deputyMayorData.name}
                      </h3>
                      <p className="text-blue-600 font-semibold">
                        {deputyMayorData.designation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Additional Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* Contact Information */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center">
                  <Phone className="mr-2" size={20} />
                  {isEnglish ? "Contact Information" : <span className="tamil">தொடர்பு தகவல்</span>}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone size={16} className="text-blue-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">
                        {isEnglish ? "Mobile" : <span className="tamil">மொபைல்</span>}
                      </p>
                      <p className="font-medium">{deputyMayorData.mobileNumber}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail size={16} className="text-blue-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">
                        {isEnglish ? "Email" : <span className="tamil">மின்னஞ்சல்</span>}
                      </p>
                      <p className="font-medium break-all">{deputyMayorData.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center">
                  <Building className="mr-2" size={20} />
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
            </motion.div>

            {/* Role and Responsibilities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 bg-white rounded-lg shadow-md p-6"
            >
              <h3 className="text-xl font-bold text-blue-800 mb-4">
                {isEnglish ? "Role and Responsibilities" : <span className="tamil">பங்கு மற்றும் பொறுப்புகள்</span>}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "Key Responsibilities:" : <span className="tamil">முக்கிய பொறுப்புகள்:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Assist the Mayor in municipal administration" 
                          : <span className="tamil">நகராட்சி நிர்வாகத்தில் மேயருக்கு உதவுதல்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Oversee municipal development projects" 
                          : <span className="tamil">நகராட்சி வளர்ச்சி திட்டங்களை மேற்பார்வையிடுதல்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Coordinate with various municipal departments" 
                          : <span className="tamil">பல்வேறு நகராட்சி துறைகளுடன் ஒருங்கிணைத்தல்</span>}
                      </span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "Public Interaction:" : <span className="tamil">பொது தொடர்பு:</span>}
                  </h4>
                  <div className="space-y-2 text-gray-700">
                    <p>
                      <span className="font-medium">
                        {isEnglish ? "Public Meeting Hours:" : <span className="tamil">பொது சந்திப்பு நேரம்:</span>}
                      </span>
                    </p>
                    <p>
                      {isEnglish ? "Every Monday & Wednesday" : "ஒவ்வொரு திங்கள் & புதன்"}
                    </p>
                    <p>
                      {isEnglish ? "10:00 AM - 12:00 PM" : "காலை 10:00 - மதியம் 12:00"}
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      {isEnglish 
                        ? "Prior appointment recommended" 
                        : <span className="tamil">முன் அப்பாயின்ட்மென்ட் பரிந்துரைக்கப்படுகிறது</span>}
                    </p>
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

export default DeputyMayor1;