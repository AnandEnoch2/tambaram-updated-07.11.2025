import React from 'react';
import { motion } from 'framer-motion';
import { Train, Bus, ExternalLink, Clock, MapPin } from 'lucide-react';

const TrainSchedule = ({ isEnglish }: { isEnglish: boolean }) => {
  const transportLinks = [
    {
      title: isEnglish ? "Train Schedule" : <span className="tamil">ரயில் அட்டவணை</span>,
      description: isEnglish 
        ? "Check live train schedules, timings, and availability for all routes" 
        : <span className="tamil">அனைத்து வழித்தடங்களுக்கும் நேரடி ரயில் அட்டவணைகள், நேரங்கள் மற்றும் கிடைக்கும் தன்மையைச் சரிபார்க்கவும்</span>,
      url: "https://etrain.info/in",
      icon: <Train className="h-8 w-8" />,
      color: "bg-blue-500 hover:bg-blue-600"
    },
    {
      title: isEnglish ? "TNSTC Buses" : <span className="tamil">TNSTC பேருந்துகள்</span>,
      description: isEnglish 
        ? "Tamil Nadu State Transport Corporation bus schedules and booking" 
        : <span className="tamil">தமிழ்நாடு மாநில போக்குவரத்து கழக பேருந்து அட்டவणைகள் மற்றும் முன்பதிவு</span>,
      url: "https://www.tnstc.in/TNSTCOnline/",
      icon: <Bus className="h-8 w-8" />,
      color: "bg-green-500 hover:bg-green-600"
    },
    {
      title: isEnglish ? "Chennai Bus Route & Timings" : <span className="tamil">சென்னை பேருந்து வழித்தடம் & நேரங்கள்</span>,
      description: isEnglish 
        ? "Complete Chennai city bus routes, timings, and fare information" 
        : <span className="tamil">முழுமையான சென்னை நகர பேருந்து வழித்தடங்கள், நேரங்கள் மற்றும் கட்டண தகவல்</span>,
      url: "https://chennaicitybus.in/",
      icon: <Bus className="h-8 w-8" />,
      color: "bg-orange-500 hover:bg-orange-600"
    }
  ];

  const transportInfo = [
    {
      icon: <Train className="h-6 w-6" />,
      title: isEnglish ? "Tambaram Railway Station" : <span className="tamil">தாம்பரம் ரயில் நிலையம்</span>,
      description: isEnglish 
        ? "Major suburban railway junction connecting Chennai with southern districts" 
        : <span className="tamil">சென்னையை தென் மாவட்டங்களுடன் இணைக்கும் முக்கிய புறநகர் ரயில் சந்திப்பு</span>,
      details: [
        isEnglish ? "Station Code: TBM" : "நிலைய குறியீடு: TBM",
        isEnglish ? "Platform: 4" : "பிளாட்ஃபார்ம்: 4",
        isEnglish ? "Enquiry: 139" : "விசாரணை: 139"
      ]
    },
    {
      icon: <Bus className="h-6 w-6" />,
      title: isEnglish ? "Bus Services" : <span className="tamil">பேருந்து சேவைகள்</span>,
      description: isEnglish 
        ? "Comprehensive bus connectivity to all parts of Chennai and Tamil Nadu" 
        : <span className="tamil">சென்னை மற்றும் தமிழ்நாட்டின் அனைத்து பகுதிகளுக்கும் விரிவான பேருந்து இணைப்பு</span>,
      details: [
        isEnglish ? "MTC Buses: City connectivity" : "MTC பேருந்துகள்: நகர இணைப்பு",
        isEnglish ? "TNSTC Buses: State connectivity" : "TNSTC பேருந்துகள்: மாநில இணைப்பு",
        isEnglish ? "Private Buses: Various routes" : "தனியார் பேருந்துகள்: பல்வேறு வழித்தடங்கள்"
      ]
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
            <div className="flex items-center justify-center mb-4">
              <Train className="text-white mr-3" size={32} />
              <Bus className="text-white" size={32} />
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Train Schedule and Buses" : <span className="tamil">ரயில் அட்டவணை மற்றும் பேருந்துகள்</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Access comprehensive train schedules and bus route information for convenient travel planning in and around Tambaram." 
                : <span className="tamil">தாம்பரம் மற்றும் அதைச் சுற்றியுள்ள பகுதிகளில் வசதியான பயண திட்டமிடலுக்கான விரிவான ரயில் அட்டவணைகள் மற்றும் பேருந்து வழித்தட தகவல்களை அணுகவும்.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Transport Links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {transportLinks.map((link, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 group-hover:scale-105 h-full"
                  >
                    <div className={`${link.color} text-white p-4 rounded-lg inline-flex mb-6 transition-colors`}>
                      {link.icon}
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-primary-700 transition-colors">
                      {link.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-6">
                      {link.description}
                    </p>
                    
                    <div className="flex items-center text-primary-600 font-medium">
                      {isEnglish ? "Visit Website" : <span className="tamil">வலைத்தளத்தைப் பார்வையிடவும்</span>}
                      <ExternalLink size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Transport Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
            >
              {transportInfo.map((info, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center mb-4">
                    <div className="text-primary-600 mr-3">
                      {info.icon}
                    </div>
                    <h3 className="text-xl font-bold text-primary-800">
                      {info.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    {info.description}
                  </p>
                  <div className="space-y-2">
                    {info.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-center">
                        <span className="w-2 h-2 bg-primary-600 rounded-full mr-3"></span>
                        <span className="text-sm text-gray-700">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Quick Access Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <h3 className="text-2xl font-bold text-primary-800 mb-6 text-center">
                {isEnglish ? "Quick Access Links" : <span className="tamil">விரைவு அணுகல் இணைப்புகள்</span>}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Train className="text-blue-600 mx-auto mb-3" size={32} />
                  <h4 className="font-bold text-blue-800 mb-2">
                    {isEnglish ? "Train Schedule" : <span className="tamil">ரயில் அட்டவணை</span>}
                  </h4>
                  <a 
                    href="https://etrain.info/in" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center justify-center"
                  >
                    {isEnglish ? "Check Schedules" : <span className="tamil">அட்டவணைகளைச் சரிபார்க்கவும்</span>}
                    <ExternalLink size={14} className="ml-1" />
                  </a>
                </div>
                
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <Bus className="text-green-600 mx-auto mb-3" size={32} />
                  <h4 className="font-bold text-green-800 mb-2">
                    {isEnglish ? "TNSTC Buses" : <span className="tamil">TNSTC பேருந்துகள்</span>}
                  </h4>
                  <a 
                    href="https://www.tnstc.in/TNSTCOnline/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-800 font-medium text-sm flex items-center justify-center"
                  >
                    {isEnglish ? "Book Tickets" : <span className="tamil">டிக்கெட் முன்பதிவு</span>}
                    <ExternalLink size={14} className="ml-1" />
                  </a>
                </div>
                
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <Bus className="text-orange-600 mx-auto mb-3" size={32} />
                  <h4 className="font-bold text-orange-800 mb-2">
                    {isEnglish ? "Chennai Buses" : <span className="tamil">சென்னை பேருந்துகள்</span>}
                  </h4>
                  <a 
                    href="https://chennaicitybus.in/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-orange-600 hover:text-orange-800 font-medium text-sm flex items-center justify-center"
                  >
                    {isEnglish ? "Route Info" : <span className="tamil">வழித்தட தகவல்</span>}
                    <ExternalLink size={14} className="ml-1" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Additional Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-8 bg-white rounded-lg shadow-md p-6"
            >
              <h3 className="text-xl font-bold text-primary-800 mb-4">
                {isEnglish ? "Travel Information" : <span className="tamil">பயண தகவல்</span>}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "Important Numbers:" : <span className="tamil">முக்கியமான எண்கள்:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish ? "Railway Enquiry: 139" : <span className="tamil">ரயில் விசாரணை: 139</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish ? "Tambaram Station: 044-22368867" : <span className="tamil">தாம்பரம் நிலையம்: 044-22368867</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish ? "Bus Enquiry: 044-23615875" : <span className="tamil">பேருந்து விசாரணை: 044-23615875</span>}
                      </span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "Travel Tips:" : <span className="tamil">பயண குறிப்புகள்:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Book train tickets in advance for long-distance travel" 
                          : <span className="tamil">நீண்ட தூர பயணத்திற்கு முன்கூட்டியே ரயில் டிக்கெட் முன்பதிவு செய்யுங்கள்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Check real-time bus schedules for accurate timings" 
                          : <span className="tamil">துல்லியமான நேரங்களுக்கு நிகழ்நேர பேருந்து அட்டவணைகளைச் சரிபார்க்கவும்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Carry exact change for bus fares" 
                          : <span className="tamil">பேருந்து கட்டணத்திற்கு சரியான மாற்று பணத்தை எடுத்துச் செல்லுங்கள்</span>}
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

export default TrainSchedule;