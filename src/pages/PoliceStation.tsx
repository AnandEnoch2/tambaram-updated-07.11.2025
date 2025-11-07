import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Search, Phone, MapPin, Zap, Truck } from 'lucide-react';

const PoliceStation = ({ isEnglish }: { isEnglish: boolean }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const policeStations = [
    {
      slNo: 1,
      name: "INSPECTOR OF POLICE,TAMBARAM POLICE STATION,TAMBARAM(WEST),CHENNAI-45",
      area: "TAMBARAM(WEST)",
      phone: "22266250",
      type: "Police Station"
    },
    {
      slNo: 2,
      name: "INSPECTOR OF POLICE ,SELAIYUR POLICE STATION,VELACHERY ROAD,TAMBARAM(EAST),CHENNAI-54",
      area: "TAMBARAM(EAST)",
      phone: "22376003",
      type: "Police Station"
    },
    {
      slNo: 3,
      name: "WOMEN POLICE STATION,ABDUL RAZACK STREET,TAMBARAM,CHENNAI-45",
      area: "TAMBARAM MUNCIPAL AREA",
      phone: "22264726",
      type: "Women Police Station"
    },
    {
      slNo: 4,
      name: "STATION OFFICER,FIRE & RESCUE STATION,TAMBARAM,CHENNAI-47",
      area: "",
      phone: "22382204",
      type: "Fire & Rescue"
    },
    {
      slNo: 5,
      name: "TAMIL NADU ELECTRICITY BOARD,TAMBARAM WEST SECTION,52,KAKKAN STREET,TAMBARAM(WEST)",
      area: "",
      phone: "22382204",
      type: "Electricity Board"
    }
  ];

  const getServiceIcon = (type: string) => {
    if (type.includes('Police')) return <Shield className="h-5 w-5 text-blue-600" />;
    if (type.includes('Fire')) return <Truck className="h-5 w-5 text-red-600" />;
    if (type.includes('Electricity')) return <Zap className="h-5 w-5 text-yellow-600" />;
    return <Shield className="h-5 w-5 text-gray-600" />;
  };

  const getServiceColor = (type: string) => {
    if (type.includes('Police')) return 'bg-blue-100 text-blue-800';
    if (type.includes('Fire')) return 'bg-red-100 text-red-800';
    if (type.includes('Electricity')) return 'bg-yellow-100 text-yellow-800';
    return 'bg-gray-100 text-gray-800';
  };

  const filteredStations = policeStations.filter(station => {
    return station.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           station.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
           station.type.toLowerCase().includes(searchTerm.toLowerCase());
  });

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
            <Shield className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Police Station" : <span className="tamil">காவல் நிலையம்</span>}
            </h1>
            <h2 className="text-2xl font-semibold text-white/90 mb-4">
              {isEnglish ? "Police Station, Fire Service, Rescue" : <span className="tamil">காவல் நிலையம், தீயணைப்பு சேவை, மீட்பு</span>}
            </h2>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Emergency services and safety contacts for Tambaram area including police stations, fire services, and rescue operations." 
                : <span className="tamil">காவல் நிலையங்கள், தீயணைப்பு சேவைகள் மற்றும் மீட்பு நடவடிக்கைகள் உட்பட தாம்பரம் பகுதிக்கான அவசர சேவைகள் மற்றும் பாதுகாப்பு தொடர்புகள்.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Search */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <div className="max-w-md">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isEnglish ? "Search Services" : <span className="tamil">சேவைகளைத் தேடுங்கள்</span>}
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={isEnglish ? "Search by name, area, or service type..." : "பெயர், பகுதி அல்லது சேவை வகை மூலம் தேடுங்கள்..."}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
              
              <div className="mt-4">
                <p className="text-sm text-gray-600">
                  {isEnglish 
                    ? `Showing ${filteredStations.length} of ${policeStations.length} services` 
                    : <span className="tamil">{policeStations.length} சேவைகளில் {filteredStations.length} காட்டப்படுகிறது</span>}
                </p>
              </div>
            </div>

            {/* Services Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="bg-blue-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Shield className="mr-3" />
                  {isEnglish ? "Police Station, Fire Service, Rescue" : <span className="tamil">காவல் நிலையம், தீயணைப்பு சேவை, மீட்பு</span>}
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
                      {filteredStations.map((station, index) => (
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
                                {getServiceIcon(station.type)}
                              </div>
                              <div>
                                <span className="text-gray-800 text-sm font-medium">{station.name}</span>
                                <div className="mt-1">
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getServiceColor(station.type)}`}>
                                    {station.type}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-gray-700">
                            {station.area && (
                              <div className="flex items-center">
                                <MapPin size={14} className="mr-1 text-primary-600" />
                                <span className="text-sm">{station.area}</span>
                              </div>
                            )}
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

            {/* No Results */}
            {filteredStations.length === 0 && (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <Shield size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {isEnglish ? "No Services Found" : <span className="tamil">சேவைகள் எதுவும் கிடைக்கவில்லை</span>}
                </h3>
                <p className="text-gray-600">
                  {isEnglish 
                    ? "Try adjusting your search criteria." 
                    : <span className="tamil">உங்கள் தேடல் அளவுகோல்களை சரிசெய்ய முயற்சிக்கவும்.</span>}
                </p>
              </div>
            )}

            {/* Emergency Numbers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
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
                <div className="text-center">
                  <p className="text-blue-700 mb-2">
                    {isEnglish ? "24/7 Support" : <span className="tamil">24/7 ஆதரவு</span>}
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
                  {isEnglish ? "Important Tips" : <span className="tamil">முக்கியமான குறிப்புகள்</span>}
                </h3>
                <ul className="space-y-2 text-green-700 text-sm">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Keep emergency numbers handy" 
                        : <span className="tamil">அவசர எண்களை கையில் வைத்திருங்கள்</span>}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Provide clear location details" 
                        : <span className="tamil">தெளிவான இருப்பிட விவரங்களை வழங்கவும்</span>}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Stay calm during emergencies" 
                        : <span className="tamil">அவசர நேரங்களில் அமைதியாக இருங்கள்</span>}
                    </span>
                  </li>
                </ul>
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
                {isEnglish ? "Service Areas & Jurisdiction" : <span className="tamil">சேவை பகுதிகள் & அதிகார வரம்பு</span>}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "Police Stations Coverage:" : <span className="tamil">காவல் நிலையங்கள் கவரேஜ்:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Tambaram West Police Station covers western areas" 
                          : <span className="tamil">தாம்பரம் மேற்கு காவல் நிலையம் மேற்கு பகுதிகளை உள்ளடக்கியது</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Selaiyur Police Station covers eastern areas" 
                          : <span className="tamil">செலையூர் காவல் நிலையம் கிழக்கு பகுதிகளை உள்ளடக்கியது</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Women Police Station for women-related issues" 
                          : <span className="tamil">பெண்கள் தொடர்பான பிரச்சினைகளுக்கு மகளிர் காவல் நிலையம்</span>}
                      </span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "Service Hours:" : <span className="tamil">சேவை நேரம்:</span>}
                  </h4>
                  <div className="space-y-2 text-gray-700 text-sm">
                    <p>
                      <span className="font-medium">
                        {isEnglish ? "Police Stations:" : <span className="tamil">காவல் நிலையங்கள்:</span>}
                      </span>
                      {isEnglish ? " 24/7 Service" : " 24/7 சேவை"}
                    </p>
                    <p>
                      <span className="font-medium">
                        {isEnglish ? "Fire & Rescue:" : <span className="tamil">தீயணைப்பு & மீட்பு:</span>}
                      </span>
                      {isEnglish ? " 24/7 Emergency Response" : " 24/7 அவசர பதில்"}
                    </p>
                    <p>
                      <span className="font-medium">
                        {isEnglish ? "Electricity Board:" : <span className="tamil">மின்சார வாரியம்:</span>}
                      </span>
                      {isEnglish ? " Office Hours & Emergency" : " அலுவலக நேரம் & அவசரம்"}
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

export default PoliceStation;