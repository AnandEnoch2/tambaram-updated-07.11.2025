import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Users, Loader as Road, FileText, Building, Lightbulb } from 'lucide-react';

const CorporationInfo = ({ isEnglish }: { isEnglish: boolean }) => {
  const corporationData = [
    {
      icon: <MapPin className="h-6 w-6" />,
      label: isEnglish ? "Area" : <span className="tamil">பரப்பளவு</span>,
      value: "87.64 Sq.Kms",
      color: "text-blue-600"
    },
    {
      icon: <Building className="h-6 w-6" />,
      label: isEnglish ? "No. of Wards" : <span className="tamil">வார்டுகளின் எண்ணிக்கை</span>,
      value: "70",
      color: "text-green-600"
    },
    {
      icon: <Road className="h-6 w-6" />,
      label: isEnglish ? "Total Length of Roads" : <span className="tamil">சாலைகளின் மொத்த நீளம்</span>,
      value: "980.843 Kms",
      color: "text-purple-600"
    },
    {
      icon: <FileText className="h-6 w-6" />,
      label: isEnglish ? "Total No. of Assessments" : <span className="tamil">மொத்த மதிப்பீடுகளின் எண்ணிக்கை</span>,
      value: "2,11,616",
      color: "text-orange-600"
    },
    {
      icon: <Users className="h-6 w-6" />,
      label: isEnglish ? "Population (2011 Census)" : <span className="tamil">மக்கள்தொகை (2011 கணக்கெடுப்பு)</span>,
      value: "7,23,017",
      color: "text-red-600"
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      label: isEnglish ? "No. of Street Lights" : <span className="tamil">தெரு விளக்குகளின் எண்ணிக்கை</span>,
      value: "42,902",
      color: "text-yellow-600"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-primary-50 to-blue-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-800 mb-4">
            {isEnglish ? "About Corporation" : <span className="tamil">நகராட்சி பற்றி</span>}
          </h2>
          <h3 className="text-2xl font-semibold text-primary-700 mb-6">
            {isEnglish ? "Tambaram City Municipal Corporation" : <span className="tamil">தாம்பரம் நகர நகராட்சி</span>}
          </h3>
          <p className="text-gray-600 max-w-3xl mx-auto">
            {isEnglish 
              ? "Serving the citizens of Tambaram with comprehensive municipal services and modern infrastructure development." 
              : <span className="tamil">விரிவான நகராட்சி சேவைகள் மற்றும் நவீன உள்கட்டமைப்பு வளர்ச்சியுடன் தாம்பரம் குடிமக்களுக்கு சேவை செய்கிறது.</span>}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {corporationData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center mb-4">
                <div className={`${item.color} bg-gray-50 p-3 rounded-lg mr-4 group-hover:bg-primary-50 transition-colors`}>
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-600 mb-1">
                    {item.label}
                  </h4>
                  <p className="text-2xl font-bold text-primary-800">
                    {item.value}
                  </p>
                </div>
              </div>
              
              {/* Progress bar for visual appeal */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
                  className={`h-2 rounded-full ${
                    item.color === 'text-blue-600' ? 'bg-blue-600' :
                    item.color === 'text-green-600' ? 'bg-green-600' :
                    item.color === 'text-purple-600' ? 'bg-purple-600' :
                    item.color === 'text-orange-600' ? 'bg-orange-600' :
                    item.color === 'text-red-600' ? 'bg-red-600' :
                    'bg-yellow-600'
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Corporation Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-white rounded-2xl shadow-lg p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-bold text-primary-800 mb-4">
                {isEnglish ? "Corporation Highlights" : <span className="tamil">நகராட்சி சிறப்பம்சங்கள்</span>}
              </h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2 mt-1">•</span>
                  <span>
                    {isEnglish 
                      ? "One of the largest municipal corporations in Tamil Nadu" 
                      : <span className="tamil">தமிழ்நாட்டின் மிகப்பெரிய நகராட்சிகளில் ஒன்று</span>}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2 mt-1">•</span>
                  <span>
                    {isEnglish 
                      ? "Strategic location connecting Chennai with southern districts" 
                      : <span className="tamil">சென்னையை தென் மாவட்டங்களுடன் இணைக்கும் மூலோபாய இருப்பிடம்</span>}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2 mt-1">•</span>
                  <span>
                    {isEnglish 
                      ? "Major educational and commercial hub in Chennai metropolitan area" 
                      : <span className="tamil">சென்னை பெருநகர பகுதியில் முக்கிய கல்வி மற்றும் வணிக மையம்</span>}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2 mt-1">•</span>
                  <span>
                    {isEnglish 
                      ? "Well-connected by railway, road, and upcoming metro connectivity" 
                      : <span className="tamil">ரயில், சாலை மற்றும் வரவிருக்கும் மெட்ரோ இணைப்பு மூலம் நன்கு இணைக்கப்பட்டுள்ளது</span>}
                  </span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold text-primary-800 mb-4">
                {isEnglish ? "Key Services" : <span className="tamil">முக்கிய சேவைகள்</span>}
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-50 p-4 rounded-lg">
                  <h5 className="font-semibold text-primary-800 mb-2">
                    {isEnglish ? "Infrastructure" : <span className="tamil">உள்கட்டமைப்பு</span>}
                  </h5>
                  <p className="text-sm text-gray-600">
                    {isEnglish ? "Roads, Water Supply, Drainage" : <span className="tamil">சாலைகள், நீர் வழங்கல், வடிகால்</span>}
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h5 className="font-semibold text-primary-800 mb-2">
                    {isEnglish ? "Public Health" : <span className="tamil">பொது சுகாதாரம்</span>}
                  </h5>
                  <p className="text-sm text-gray-600">
                    {isEnglish ? "Sanitation, Waste Management" : <span className="tamil">சுகாதாரம், கழிவு மேலாண்மை</span>}
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h5 className="font-semibold text-primary-800 mb-2">
                    {isEnglish ? "Revenue" : <span className="tamil">வருவாய்</span>}
                  </h5>
                  <p className="text-sm text-gray-600">
                    {isEnglish ? "Property Tax, Licenses" : <span className="tamil">சொத்து வரி, உரிமங்கள்</span>}
                  </p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h5 className="font-semibold text-primary-800 mb-2">
                    {isEnglish ? "Civic Services" : <span className="tamil">குடிமை சேவைகள்</span>}
                  </h5>
                  <p className="text-sm text-gray-600">
                    {isEnglish ? "Birth/Death Certificates" : <span className="tamil">பிறப்பு/இறப்பு சான்றிதழ்கள்</span>}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CorporationInfo;