import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Train, Bus, MapPin, Phone, Clock } from 'lucide-react';

const HowToReach = ({ isEnglish }: { isEnglish: boolean }) => {
  const transportMethods = [
    {
      icon: <Plane className="h-8 w-8" />,
      title: isEnglish ? "By Air" : <span className="tamil">விமானம் மூலம்</span>,
      color: "bg-blue-500",
      content: {
        description: isEnglish 
          ? "The nearest air-port is at Chennai about 10.8 km away from Tambaraam."
          : <span className="tamil">தாம்பரத்திலிருந்து சுமார் 10.8 கி.மீ தொலைவில் சென்னையில் அருகிலுள்ள விமான நிலையம் உள்ளது.</span>,
        details: [
          {
            label: isEnglish ? "Airport" : <span className="tamil">விமான நிலையம்</span>,
            value: isEnglish ? "Chennai International Airport (MAA)" : <span className="tamil">சென்னை சர்வதேச விமான நிலையம் (MAA)</span>
          },
          {
            label: isEnglish ? "Distance" : <span className="tamil">தூரம்</span>,
            value: "10.8 km"
          },
          {
            label: isEnglish ? "Travel Time" : <span className="tamil">பயண நேரம்</span>,
            value: isEnglish ? "20-30 minutes by car" : <span className="tamil">கார் மூலம் 20-30 நிமிடங்கள்</span>
          }
        ]
      }
    },
    {
      icon: <Train className="h-8 w-8" />,
      title: isEnglish ? "By Railway" : <span className="tamil">ரயில் மூலம்</span>,
      color: "bg-green-500",
      content: {
        description: isEnglish 
          ? "Tambaram is one of the railway terminal of the Chennai Beach-Tambaram section of the Chennai Suburban Railway Network. It is situated at a distance of 6 km from the centre of Tambaram."
          : <span className="tamil">தாம்பரம் சென்னை புறநகர் ரயில் நெட்வொர்க்கின் சென்னை பீச்-தாம்பரம் பிரிவின் ரயில் முனையங்களில் ஒன்றாகும். இது தாம்பரத்தின் மையத்திலிருந்து 6 கி.மீ தொலைவில் அமைந்துள்ளது.</span>,
        details: [
          {
            label: isEnglish ? "Address" : <span className="tamil">முகவரி</span>,
            value: "East Tambaram, Tambaram, Chennai, Tamil Nadu 600045"
          },
          {
            label: isEnglish ? "Railway Station Phone" : <span className="tamil">ரயில் நிலைய தொலைபேசி</span>,
            value: "044-22368867"
          },
          {
            label: isEnglish ? "Computerised Reservation Centre Phone" : <span className="tamil">கணினிமயமாக்கப்பட்ட முன்பதிவு மைய தொலைபேசி</span>,
            value: isEnglish ? "Phone No." : <span className="tamil">தொலைபேசி எண்.</span>
          }
        ]
      }
    },
    {
      icon: <Bus className="h-8 w-8" />,
      title: isEnglish ? "By Road" : <span className="tamil">சாலை மூலம்</span>,
      color: "bg-orange-500",
      content: {
        description: isEnglish 
          ? "Regular bus services are available from all important cities of Tamil Nadu."
          : <span className="tamil">தமிழ்நாட்டின் அனைத்து முக்கிய நகரங்களிலிருந்தும் வழக்கமான பேருந்து சேவைகள் கிடைக்கின்றன.</span>,
        details: [
          {
            label: isEnglish ? "Bus Services" : <span className="tamil">பேருந்து சேவைகள்</span>,
            value: isEnglish ? "State Transport Corporation (STC)" : <span className="tamil">மாநில போக்குவரத்து கழகம் (STC)</span>
          },
          {
            label: isEnglish ? "Private Buses" : <span className="tamil">தனியார் பேருந்துகள்</span>,
            value: isEnglish ? "Available from major cities" : <span className="tamil">முக்கிய நகரங்களிலிருந்து கிடைக்கும்</span>
          },
          {
            label: isEnglish ? "Major Routes" : <span className="tamil">முக்கிய வழித்தடங்கள்</span>,
            value: isEnglish ? "Chennai, Madurai, Coimbatore, Trichy" : <span className="tamil">சென்னை, மதுரை, கோயம்புத்தூர், திருச்சி</span>
          }
        ]
      }
    }
  ];

  const nearbyTransportHubs = [
    {
      name: isEnglish ? "Chennai Central Railway Station" : <span className="tamil">சென்னை சென்ட்ரல் ரயில் நிலையம்</span>,
      distance: "27 km",
      type: isEnglish ? "Major Railway Junction" : <span className="tamil">முக்கிய ரயில் சந்திப்பு</span>
    },
    {
      name: isEnglish ? "Chennai Egmore Railway Station" : <span className="tamil">சென்னை எழும்பூர் ரயில் நிலையம்</span>,
      distance: "25 km",
      type: isEnglish ? "Southern Railway Terminal" : <span className="tamil">தென் ரயில்வே முனையம்</span>
    },
    {
      name: isEnglish ? "Koyambedu Bus Terminus" : <span className="tamil">கோயம்பேடு பேருந்து நிலையம்</span>,
      distance: "22 km",
      type: isEnglish ? "Major Bus Terminal" : <span className="tamil">முக்கிய பேருந்து முனையம்</span>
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
            <MapPin className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "How to Reach" : <span className="tamil">எப்படி வருவது</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Discover the various ways to reach Tambaram, a well-connected city in Chennai with excellent transportation facilities." 
                : <span className="tamil">சிறந்த போக்குவரத்து வசதிகளுடன் சென்னையில் நன்கு இணைக்கப்பட்ட நகரமான தாம்பரத்தை அடைவதற்கான பல்வேறு வழிகளைக் கண்டறியுங்கள்.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">
              {isEnglish ? "To reach Tambaram" : <span className="tamil">தாம்பரத்தை அடைய</span>}
            </h2>
          </div>

          {/* Transportation Methods */}
          <div className="space-y-12">
            {transportMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-0">
                  {/* Icon Section */}
                  <div className={`${method.color} text-white p-8 flex flex-col items-center justify-center`}>
                    <div className="mb-4">
                      {method.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-center">
                      {method.title}
                    </h3>
                  </div>

                  {/* Content Section */}
                  <div className="lg:col-span-3 p-8">
                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                      {method.content.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {method.content.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="bg-gray-50 rounded-lg p-4">
                          <h4 className="font-semibold text-primary-800 mb-2">
                            {detail.label}
                          </h4>
                          <p className="text-gray-700">
                            {detail.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Nearby Transport Hubs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold text-primary-800 mb-8 text-center">
              {isEnglish ? "Nearby Transport Hubs" : <span className="tamil">அருகிலுள்ள போக்குவரத்து மையங்கள்</span>}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {nearbyTransportHubs.map((hub, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <MapPin className="text-primary-600 mx-auto mb-4" size={32} />
                  <h4 className="font-bold text-primary-800 mb-2">
                    {hub.name}
                  </h4>
                  <p className="text-gray-600 mb-2">
                    {hub.type}
                  </p>
                  <div className="bg-primary-50 rounded-full px-3 py-1 inline-block">
                    <span className="text-primary-800 font-semibold">
                      {hub.distance}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Additional Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-16 bg-white rounded-xl shadow-lg p-8"
          >
            <h3 className="text-2xl font-bold text-primary-800 mb-6 text-center">
              {isEnglish ? "Travel Tips" : <span className="tamil">பயண குறிப்புகள்</span>}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-primary-700 mb-4 flex items-center">
                  <Clock className="mr-2" size={20} />
                  {isEnglish ? "Best Time to Travel" : <span className="tamil">பயணிக்க சிறந்த நேரம்</span>}
                </h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Avoid peak hours (8-10 AM, 6-8 PM) for road travel" 
                        : <span className="tamil">சாலை பயணத்திற்கு பீக் ஹவர்ஸ் (காலை 8-10, மாலை 6-8) தவிர்க்கவும்</span>}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Local trains are frequent and economical" 
                        : <span className="tamil">உள்ளூர் ரயில்கள் அடிக்கடி மற்றும் மிதமான விலை</span>}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Book advance tickets for long-distance travel" 
                        : <span className="tamil">நீண்ட தூர பயணத்திற்கு முன்கூட்டியே டிக்கெட் முன்பதிவு செய்யுங்கள்</span>}
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-primary-700 mb-4 flex items-center">
                  <Phone className="mr-2" size={20} />
                  {isEnglish ? "Important Contacts" : <span className="tamil">முக்கியமான தொடர்புகள்</span>}
                </h4>
                <div className="space-y-3 text-gray-700">
                  <div className="flex justify-between">
                    <span>{isEnglish ? "Railway Enquiry:" : <span className="tamil">ரயில் விசாரணை:</span>}</span>
                    <span className="font-semibold">139</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{isEnglish ? "Airport Enquiry:" : <span className="tamil">விமான நிலைய விசாரணை:</span>}</span>
                    <span className="font-semibold">044-22560551</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{isEnglish ? "Bus Enquiry:" : <span className="tamil">பேருந்து விசாரணை:</span>}</span>
                    <span className="font-semibold">044-23615875</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{isEnglish ? "Tourist Helpline:" : <span className="tamil">சுற்றுலா உதவி எண்:</span>}</span>
                    <span className="font-semibold">1363</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HowToReach;