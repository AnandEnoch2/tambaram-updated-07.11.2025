import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Shield, Zap, Building, Users } from 'lucide-react';

const HelpLine = ({ isEnglish }: { isEnglish: boolean }) => {
  const policeStations = [
    {
      slNo: 1,
      name: "INSPECTOR OF POLICE,TAMBARAM POLICE STATION,TAMBARAM(WEST),CHENNAI-45",
      area: "TAMBARAM(WEST)",
      phone: "22266250"
    },
    {
      slNo: 2,
      name: "INSPECTOR OF POLICE ,SELAIYUR POLICE STATION,VELACHERY ROAD,TAMBARAM(EAST),CHENNAI-54",
      area: "TAMBARAM(EAST)",
      phone: "22376003"
    },
    {
      slNo: 3,
      name: "WOMEN POLICE STATION,ABDUL RAZACK STREET,TAMBARAM,CHENNAI-45",
      area: "TAMBARAM MUNCIPAL AREA",
      phone: "22264726"
    },
    {
      slNo: 4,
      name: "STATION OFFICER,FIRE & RESCUE STATION,TAMBARAM,CHENNAI-47",
      area: "",
      phone: "22382204"
    },
    {
      slNo: 5,
      name: "TAMIL NADU ELECTRICITY BOARD,TAMBARAM WEST SECTION,52,KAKKAN STREET,TAMBARAM(WEST)",
      area: "",
      phone: "22382204"
    }
  ];

  const getServiceIcon = (name: string) => {
    if (name.includes('POLICE')) return <Shield className="h-5 w-5 text-blue-600" />;
    if (name.includes('FIRE')) return <span className="text-red-600">🚒</span>;
    if (name.includes('ELECTRICITY')) return <Zap className="h-5 w-5 text-yellow-600" />;
    return <Building className="h-5 w-5 text-gray-600" />;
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
            <Phone className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Help Line" : <span className="tamil">உதவி எண்</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Emergency contacts and important phone numbers for Tambaram area services" 
                : <span className="tamil">தாம்பரம் பகுதி சேவைகளுக்கான அவசர தொடர்புகள் மற்றும் முக்கியமான தொலைபேசி எண்கள்</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Police Station Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md overflow-hidden mb-8"
            >
              <div className="bg-blue-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Shield className="mr-3" />
                  {isEnglish ? "Police Station" : <span className="tamil">காவல் நிலையம்</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "S.NO" : <span className="tamil">வ.எண்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "NAME & ADDRESS" : <span className="tamil">பெயர் & முகவரி</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "AREA" : <span className="tamil">பகுதி</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "PHONE" : <span className="tamil">தொலைபேசி</span>}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {policeStations.map((station, index) => (
                        <motion.tr
                          key={station.slNo}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 }}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="border border-gray-300 px-4 py-3 text-center font-medium text-gray-800">
                            {station.slNo}
                          </td>
                          <td className="border border-gray-300 px-4 py-3">
                            <div className="flex items-start">
                              <div className="mr-3 mt-1">
                                {getServiceIcon(station.name)}
                              </div>
                              <span className="text-gray-800 text-sm">{station.name}</span>
                            </div>
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-gray-700">
                            {station.area}
                          </td>
                          <td className="border border-gray-300 px-4 py-3">
                            <a
                              href={`tel:044${station.phone}`}
                              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
                            >
                              <Phone size={14} className="mr-1" />
                              044-{station.phone}
                            </a>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Emergency Numbers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="bg-red-50 border-l-4 border-l-red-500 rounded-lg p-6">
                <h3 className="text-lg font-bold text-red-800 mb-4">
                  {isEnglish ? "Emergency Numbers" : <span className="tamil">அவசர எண்கள்</span>}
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
                  {isEnglish ? "Municipal Helpline" : <span className="tamil">நகராட்சி உதவி எண்</span>}
                </h3>
                <div className="space-y-2">
                  <div className="text-center">
                    <p className="text-blue-700 mb-2">
                      {isEnglish ? "24/7 Support" : <span className="tamil">24/7 ஆதரவு</span>}
                    </p>
                    <a href="tel:18004254355" className="text-2xl font-bold text-blue-800">
                      18004254355
                    </a>
                    <p className="text-blue-700 mt-1">
                      18004251600
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border-l-4 border-l-green-500 rounded-lg p-6">
                <h3 className="text-lg font-bold text-green-800 mb-4">
                  {isEnglish ? "Quick Access" : <span className="tamil">விரைவு அணுகல்</span>}
                </h3>
                <div className="space-y-2">
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm transition-colors">
                    {isEnglish ? "File Complaint" : <span className="tamil">புகார் பதிவு</span>}
                  </button>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm transition-colors">
                    {isEnglish ? "Track Status" : <span className="tamil">நிலையைக் கண்காணிக்கவும்</span>}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Additional Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 bg-white rounded-lg shadow-md p-6"
            >
              <h3 className="text-xl font-bold text-primary-800 mb-4">
                {isEnglish ? "Important Notes" : <span className="tamil">முக்கியமான குறிப்புகள்</span>}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "For Emergency Situations:" : <span className="tamil">அவசர சூழ்நிலைகளுக்கு:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Call emergency numbers (100, 101, 108) for immediate assistance" 
                          : <span className="tamil">உடனடி உதவிக்கு அவசர எண்களை (100, 101, 108) அழைக்கவும்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Provide clear location details when calling for help" 
                          : <span className="tamil">உதவிக்கு அழைக்கும்போது தெளிவான இருப்பிட விவரங்களை வழங்கவும்</span>}
                      </span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "For Municipal Services:" : <span className="tamil">நகராட்சி சேவைகளுக்கு:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Use the 24/7 municipal helpline for non-emergency issues" 
                          : <span className="tamil">அவசரமல்லாத பிரச்சினைகளுக்கு 24/7 நகராட்சி உதவி எண்ணைப் பயன்படுத்தவும்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Keep your property ID ready when calling for tax-related queries" 
                          : <span className="tamil">வரி தொடர்பான கேள்விகளுக்கு அழைக்கும்போது உங்கள் சொத்து ஐடியை தயாராக வைத்திருங்கள்</span>}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default HelpLine;