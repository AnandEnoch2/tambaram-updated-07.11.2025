import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Building, Users, MapPin } from 'lucide-react';

const ImportantContacts = ({ isEnglish }: { isEnglish: boolean }) => {
  const cmaOfficials = [
    {
      name: "Thiru.S.Sivarasu IAS",
      designation: "Director Of Municipal Administration",
      phone: "044-29864457",
      email: "cma.tncma@nic.in"
    },
    {
      name: "Thiru.Simranjeet Singh Kahlon IAS",
      designation: "Joint Commissioner Of Municipal Administration",
      phone: "044-29864443",
      email: "jcma.tncma@nic.in"
    },
    {
      name: "Dr.C.Vijayakumar,Phd.,",
      designation: "Additional Director Of Municipal Administration",
      phone: "044-29864442",
      email: "admam.tncma@gmail.com"
    },
    {
      name: "Thiru.N.Natarajan,B.E.,",
      designation: "Chief Engineer",
      phone: "044-29864580",
      email: "ce.tncma@nic.in"
    },
    {
      name: "Thiru. K.R.Balasubramaniyan",
      designation: "Financial Adviser",
      phone: "044-29864452",
      email: "fa.tncma@nic.in"
    },
    {
      name: "Tmt.P.Saratha",
      designation: "Joint Commissioner (Admin)",
      phone: "044-29864447",
      email: "jcadmin.tncma@nic.in"
    },
    {
      name: "Tmt.S.Lakshmi.M.Com.,",
      designation: "Joint Director (Admin)",
      phone: "044-29864446",
      email: "jda.cma1@gmail.com"
    },
    {
      name: "Tmt.S.Parijatham B.Pharm,MBA.,",
      designation: "Joint Director (Corporation)",
      phone: "044-29864439",
      email: "jdc.tncma@nic.in"
    }
  ];

  const localContacts = [
    {
      slNo: 1,
      name: "மாவட்ட ஆட்சித் தலைவர், செங்கல்பட்டு",
      phone: "27237433"
    },
    {
      slNo: 2,
      name: "வருவாய் கோட்ட அலுவர், செங்கல்பட்டு",
      phone: "27422642/9786986809"
    },
    {
      slNo: 3,
      name: "வட்டாட்சியர், தாம்பரம்",
      phone: "22382210/9384094644"
    },
    {
      slNo: 4,
      name: "அரசு பொது மருத்துவமனை, குரோம்பேட்டை",
      phone: "22382400"
    },
    {
      slNo: 5,
      name: "நிர்வாக பொறியாளர்,தமிழ்நாடு குடிநீர் வடிகால் வாரியம் மறைமலைநகர் பராமரிப்புக் கோட்டம்",
      phone: "27452627"
    },
    {
      slNo: 6,
      name: "உதவிபொறியாளர், தமிழ்நாடு குடிநீர் வடிகால் வாரியம், கடப்பேரி, பராமரிப்பு பகுதி, சென்னை.45",
      phone: "22388208"
    },
    {
      slNo: 7,
      name: "தீயணைப்பு நிலையம், தாம்பரம்",
      phone: "22382204 / 8072270589"
    },
    {
      slNo: 8,
      name: "சார் பதிவாளர், தாம்பரம்",
      phone: "22263267"
    },
    {
      slNo: 9,
      name: "உதவி ஆணையர், காவல் துறை, தாம்பரம்",
      phone: "9498173555"
    },
    {
      slNo: 10,
      name: "மேற்கு, தாம்பரம் காவல் நிலையம்",
      phone: "23452769"
    },
    {
      slNo: 11,
      name: "உதவி ஆணையர், காவல்துறை, சேலையூர்",
      phone: "22397995, 9840937232"
    },
    {
      slNo: 12,
      name: "சேலையூர் காவல் நிலையம்",
      phone: "22396003"
    },
    {
      slNo: 13,
      name: "செயற் பொறியாளர் தமிழ்நாடு மின்சார வாரியம், தாம்பரம்",
      phone: "22266681/9445850227"
    },
    {
      slNo: 14,
      name: "உதவி செயற் பொறியாளர் தமிழ்நாடு மின்சார வாரியம்(மே)",
      phone: "22266200, 22414550"
    },
    {
      slNo: 15,
      name: "உதவி பொறியாளர் தமிழ்நாடு மின்சார வாரியம்(கி)",
      phone: "2290229"
    },
    {
      slNo: 16,
      name: "சார் பதிவாளர், பல்லாவரம்",
      phone: "22413425"
    },
    {
      slNo: 17,
      name: "குரோம்பேட்டை காவல் நிலையம்",
      phone: "23452770"
    },
    {
      slNo: 18,
      name: "சிட்டலப்பாக்கம் காவல் நிலையம்",
      phone: "22232005"
    },
    {
      slNo: 19,
      name: "தமிழ்நாடு மின்சார வாரியம் குரோம்பேட்டை",
      phone: "22654000"
    },
    {
      slNo: 20,
      name: "உதவி பொறியாளர் தமிழ்நாடு மின்சார வாரியம்(மே)",
      phone: "9445850250"
    },
    {
      slNo: 21,
      name: "போக்குவரத்து காவல் துறை",
      phone: "8754548878"
    },
    {
      slNo: 22,
      name: "நீர்ஆதாரத் துறை",
      phone: "8778022574/9443227382"
    },
    {
      slNo: 23,
      name: "METRO/TWAD",
      phone: "8939854473"
    },
    {
      slNo: 24,
      name: "CEO, Chengalpattu",
      phone: "8220738028"
    },
    {
      slNo: 25,
      name: "CMO, GH Chrompet",
      phone: "7358151806"
    },
    {
      slNo: 26,
      name: "போக்குவரத்து கழகம்",
      phone: "9445030569"
    },
    {
      slNo: 27,
      name: "தமிழ்நாடு மாசுக்கட்டுபாட்டு வாரியம்",
      phone: "9994908189/8056042178"
    },
    {
      slNo: 28,
      name: "தமிழ்நாடு குடிசை மாற்று வாரியம்",
      phone: "8248232765"
    },
    {
      slNo: 29,
      name: "தமிழ்நாடு நுகர்பொருள் வணிக கழகம்",
      phone: "9445000164"
    }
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
              {isEnglish ? "Important Contacts" : <span className="tamil">முக்கியமான தொடர்புகள்</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Essential contact information for government officials and municipal services" 
                : <span className="tamil">அரசு அதிகாரிகள் மற்றும் நகராட்சி சேவைகளுக்கான அத்தியாவசிய தொடர்பு தகவல்</span>}
            </p>
            <div className="mt-4 bg-white/10 backdrop-blur-sm rounded-lg p-3 inline-block">
              <p className="text-white font-medium">
                {isEnglish ? "STD Code: 044" : <span className="tamil">STD குறியீடு: 044</span>}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Commissioner of Municipal Administration Officials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md overflow-hidden mb-8"
            >
              <div className="bg-purple-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Users className="mr-3" />
                  {isEnglish ? "Commissioner of Municipal Administration Officials" : <span className="tamil">நகராட்சி நிர்வாக ஆணையர் அதிகாரிகள்</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {cmaOfficials.map((official, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
                    >
                      <h3 className="font-bold text-primary-800 mb-2">{official.name}</h3>
                      <p className="text-primary-600 font-medium mb-3">{official.designation}</p>
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <Phone size={16} className="text-primary-600 mr-2" />
                          <a href={`tel:${official.phone}`} className="text-blue-600 hover:text-blue-800">
                            {official.phone}
                          </a>
                        </div>
                        <div className="flex items-center">
                          <Mail size={16} className="text-primary-600 mr-2" />
                          <a href={`mailto:${official.email}`} className="text-blue-600 hover:text-blue-800 text-sm">
                            {official.email}
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Local Contacts Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="bg-green-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <MapPin className="mr-3" />
                  {isEnglish ? "Local Government & Service Contacts" : <span className="tamil">உள்ளூர் அரசு & சேவை தொடர்புகள்</span>}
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
                          {isEnglish ? "Department / Office" : <span className="tamil">துறை / அலுவலகம்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Phone Number" : <span className="tamil">தொலைபேசி எண்</span>}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {localContacts.map((contact, index) => (
                        <motion.tr
                          key={contact.slNo}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.02 }}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="border border-gray-300 px-4 py-3 text-center font-medium text-gray-800">
                            {contact.slNo}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-gray-800">
                            <span className="tamil">{contact.name}</span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3">
                            <div className="flex flex-wrap gap-2">
                              {contact.phone.split('/').map((phone, phoneIndex) => (
                                <a
                                  key={phoneIndex}
                                  href={`tel:${phone.trim().startsWith('0') ? phone.trim() : '044' + phone.trim()}`}
                                  className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
                                >
                                  <Phone size={12} className="mr-1" />
                                  {phone.trim().length <= 8 && !phone.trim().startsWith('0') ? '044-' : ''}{phone.trim()}
                                </a>
                              ))}
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Emergency Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="bg-red-50 border-l-4 border-l-red-500 rounded-lg p-6">
                <h3 className="text-lg font-bold text-red-800 mb-4">
                  {isEnglish ? "Emergency Services" : <span className="tamil">அவசர சேவைகள்</span>}
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-red-700">
                      {isEnglish ? "Police:" : <span className="tamil">காவல்துறை:</span>}
                    </span>
                    <a href="tel:100" className="font-bold text-red-800">100</a>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-red-700">
                      {isEnglish ? "Fire:" : <span className="tamil">தீயணைப்பு:</span>}
                    </span>
                    <a href="tel:101" className="font-bold text-red-800">101</a>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-red-700">
                      {isEnglish ? "Medical:" : <span className="tamil">மருத்துவ:</span>}
                    </span>
                    <a href="tel:108" className="font-bold text-red-800">108</a>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-l-blue-500 rounded-lg p-6">
                <h3 className="text-lg font-bold text-blue-800 mb-4">
                  {isEnglish ? "Municipal Services" : <span className="tamil">நகராட்சி சேவைகள்</span>}
                </h3>
                <div className="text-center">
                  <p className="text-blue-700 mb-2">
                    {isEnglish ? "24/7 Helpline" : <span className="tamil">24/7 உதவி எண்</span>}
                  </p>
                  <a href="tel:18004254355" className="text-xl font-bold text-blue-800">
                    18004254355
                  </a>
                  <p className="text-blue-700 mt-1">
                    18004251600
                  </p>
                </div>
              </div>

              <div className="bg-green-50 border-l-4 border-l-green-500 rounded-lg p-6">
                <h3 className="text-lg font-bold text-green-800 mb-4">
                  {isEnglish ? "Office Hours" : <span className="tamil">அலுவலக நேரம்</span>}
                </h3>
                <div className="space-y-2 text-green-700 text-sm">
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "Monday - Friday:" : <span className="tamil">திங்கள் - வெள்ளி:</span>}
                    </span>
                    <br />
                    {isEnglish ? "9:00 AM - 5:30 PM" : "காலை 9:00 - மாலை 5:30"}
                  </p>
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "Saturday:" : <span className="tamil">சனி:</span>}
                    </span>
                    <br />
                    {isEnglish ? "9:00 AM - 1:00 PM" : "காலை 9:00 - மதியம் 1:00"}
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

export default ImportantContacts;