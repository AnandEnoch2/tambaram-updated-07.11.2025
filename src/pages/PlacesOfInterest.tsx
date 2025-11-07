import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Camera, Navigation, Clock, Star } from 'lucide-react';

const PlacesOfInterest = ({ isEnglish }: { isEnglish: boolean }) => {
  const places = [
    {
      name: "VGP Golden Beach",
      distance: "45 km",
      type: isEnglish ? "Beach" : <span className="tamil">கடற்கரை</span>,
      description: isEnglish 
        ? "Popular beach destination with golden sand and recreational activities" 
        : <span className="tamil">பொன்னிற மணல் மற்றும் பொழுதுபோக்கு நடவடிக்கைகளுடன் கூடிய பிரபலமான கடற்கரை இடம்</span>,
      icon: "🏖️",
      color: "bg-blue-500"
    },
    {
      name: "Kancheepuram",
      distance: "45 km",
      type: isEnglish ? "Temple City" : <span className="tamil">கோவில் நகரம்</span>,
      description: isEnglish 
        ? "Ancient temple city famous for silk sarees and historic temples" 
        : <span className="tamil">பட்டு புடவைகள் மற்றும் வரலாற்று கோவில்களுக்கு பிரபலமான பண்டைய கோவில் நகரம்</span>,
      icon: "🏛️",
      color: "bg-orange-500"
    },
    {
      name: "Muttukadu",
      distance: "30 km",
      type: isEnglish ? "Backwaters" : <span className="tamil">கழிமுகம்</span>,
      description: isEnglish 
        ? "Scenic backwater destination perfect for boating and water sports" 
        : <span className="tamil">படகு சவாரி மற்றும் நீர் விளையாட்டுகளுக்கு ஏற்ற அழகான கழிமுக இடம்</span>,
      icon: "🚤",
      color: "bg-cyan-500"
    },
    {
      name: "M.E.P.Z",
      distance: "1 km",
      type: isEnglish ? "Export Zone" : <span className="tamil">ஏற்றுமதி மண்டலம்</span>,
      description: isEnglish 
        ? "Madras Export Processing Zone - Industrial and commercial hub" 
        : <span className="tamil">மெட்ராஸ் ஏற்றுமதி செயலாக்க மண்டலம் - தொழில்துறை மற்றும் வணிக மையம்</span>,
      icon: "🏭",
      color: "bg-gray-500"
    },
    {
      name: "Kovalam",
      distance: "20 km",
      type: isEnglish ? "Beach Resort" : <span className="tamil">கடற்கரை ரிசார்ட்</span>,
      description: isEnglish 
        ? "Beautiful coastal town with pristine beaches and resorts" 
        : <span className="tamil">அழகான கடற்கரைகள் மற்றும் ரிசார்ட்டுகளுடன் கூடிய அழகான கடலோர நகரம்</span>,
      icon: "🌊",
      color: "bg-teal-500"
    },
    {
      name: "Bus Stand",
      distance: "100 m",
      type: isEnglish ? "Transport Hub" : <span className="tamil">போக்குவரத்து மையம்</span>,
      description: isEnglish 
        ? "Main bus terminal connecting to various destinations" 
        : <span className="tamil">பல்வேறு இடங்களுக்கு இணைக்கும் முக்கிய பேருந்து நிலையம்</span>,
      icon: "🚌",
      color: "bg-green-500"
    },
    {
      name: "Mamallapuram",
      distance: "50 km",
      type: isEnglish ? "UNESCO Heritage" : <span className="tamil">யுனெஸ்கோ பாரம்பரியம்</span>,
      description: isEnglish 
        ? "UNESCO World Heritage site with ancient rock-cut temples" 
        : <span className="tamil">பண்டைய பாறை வெட்டு கோவில்களுடன் கூடிய யுனெஸ்கோ உலக பாரம்பரிய தளம்</span>,
      icon: "🗿",
      color: "bg-amber-500"
    },
    {
      name: "Railway Station",
      distance: "100 m",
      type: isEnglish ? "Transport Hub" : <span className="tamil">போக்குவரத்து மையம்</span>,
      description: isEnglish 
        ? "Major railway junction connecting Chennai with southern districts" 
        : <span className="tamil">சென்னையை தென் மாவட்டங்களுடன் இணைக்கும் முக்கிய ரயில் சந்திப்பு</span>,
      icon: "🚂",
      color: "bg-indigo-500"
    },
    {
      name: "Vandaloor Zoo",
      distance: "3 km",
      type: isEnglish ? "Wildlife Park" : <span className="tamil">வனவிலங்கு பூங்கா</span>,
      description: isEnglish 
        ? "One of the largest zoological parks in India with diverse wildlife" 
        : <span className="tamil">பல்வேறு வனவிலங்குகளுடன் கூடிய இந்தியாவின் மிகப்பெரிய விலங்கியல் பூங்காக்களில் ஒன்று</span>,
      icon: "🦁",
      color: "bg-emerald-500"
    },
    {
      name: "Airport",
      distance: "5 km",
      type: isEnglish ? "International Airport" : <span className="tamil">சர்வதேச விமான நிலையம்</span>,
      description: isEnglish 
        ? "Chennai International Airport - Major aviation hub" 
        : <span className="tamil">சென்னை சர்வதேச விமான நிலையம் - முக்கிய விமான மையம்</span>,
      icon: "✈️",
      color: "bg-sky-500"
    },
    {
      name: "Sriperumbudur",
      distance: "43 km",
      type: isEnglish ? "Industrial Town" : <span className="tamil">தொழில்துறை நகரம்</span>,
      description: isEnglish 
        ? "Major industrial hub and birthplace of philosopher Ramanuja" 
        : <span className="tamil">முக்கிய தொழில்துறை மையம் மற்றும் தத்துவஞானி ராமானுஜரின் பிறப்பிடம்</span>,
      icon: "🏭",
      color: "bg-purple-500"
    },
    {
      name: "Hospitals",
      distance: "1 km",
      type: isEnglish ? "Healthcare" : <span className="tamil">சுகாதாரம்</span>,
      description: isEnglish 
        ? "Multi-specialty hospitals and healthcare facilities" 
        : <span className="tamil">பல சிறப்பு மருத்துவமனைகள் மற்றும் சுகாதார வசதிகள்</span>,
      icon: "🏥",
      color: "bg-red-500"
    },
    {
      name: "Vedanthangal",
      distance: "43 km",
      type: isEnglish ? "Bird Sanctuary" : <span className="tamil">பறவைகள் சரணாலயம்</span>,
      description: isEnglish 
        ? "Famous bird sanctuary and wetland ecosystem" 
        : <span className="tamil">பிரபலமான பறவைகள் சரணாலயம் மற்றும் ஈரநில சுற்றுச்சூழல் அமைப்பு</span>,
      icon: "🦅",
      color: "bg-lime-500"
    },
    {
      name: "Starls",
      distance: "100 m",
      type: isEnglish ? "Shopping" : <span className="tamil">ஷாப்பிங்</span>,
      description: isEnglish 
        ? "Local shopping complex and commercial area" 
        : <span className="tamil">உள்ளூர் ஷாப்பிங் வளாகம் மற்றும் வணிக பகுதி</span>,
      icon: "🛍️",
      color: "bg-pink-500"
    }
  ];

  const getDistanceCategory = (distance: string) => {
    const numDistance = parseInt(distance);
    if (numDistance <= 1) return isEnglish ? "Very Close" : <span className="tamil">மிக அருகில்</span>;
    if (numDistance <= 5) return isEnglish ? "Nearby" : <span className="tamil">அருகில்</span>;
    if (numDistance <= 20) return isEnglish ? "Short Distance" : <span className="tamil">குறுகிய தூரம்</span>;
    if (numDistance <= 50) return isEnglish ? "Medium Distance" : <span className="tamil">நடுத்தர தூரம்</span>;
    return isEnglish ? "Far" : <span className="tamil">தூரம்</span>;
  };

  const groupedPlaces = places.reduce((acc, place) => {
    const category = getDistanceCategory(place.distance);
    const categoryKey = typeof category === 'string' ? category : 'category';
    if (!acc[categoryKey]) {
      acc[categoryKey] = { label: category, places: [] };
    }
    acc[categoryKey].places.push(place);
    return acc;
  }, {} as Record<string, { label: React.ReactNode; places: typeof places }>);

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
            <Camera className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Places of Interest" : <span className="tamil">ஆர்வமுள்ள இடங்கள்</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Discover fascinating destinations and attractions around Tambaram, from ancient temples to modern industrial hubs." 
                : <span className="tamil">பண்டைய கோவில்கள் முதல் நவீன தொழில்துறை மையங்கள் வரை தாம்பரத்தைச் சுற்றியுள்ள கவர்ச்சிகரமான இடங்கள் மற்றும் ஈர்ப்புகளைக் கண்டறியுங்கள்.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          {/* All Places Grid */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-primary-800 mb-8 text-center">
              {isEnglish ? "All Places of Interest" : <span className="tamil">அனைத்து ஆர்வமுள்ள இடங்கள்</span>}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {places.map((place, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
                >
                  <div className={`${place.color} text-white p-4 text-center`}>
                    <div className="text-3xl mb-2">{place.icon}</div>
                    <h3 className="font-bold text-lg">{place.name}</h3>
                    <div className="flex items-center justify-center mt-2">
                      <Navigation size={14} className="mr-1" />
                      <span className="text-sm">{place.distance}</span>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-center mb-2">
                      <MapPin size={16} className="text-primary-600 mr-2" />
                      <span className="text-sm font-medium text-primary-600">{place.type}</span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {place.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Grouped by Distance */}
          <div className="space-y-12">
            {Object.entries(groupedPlaces).map(([key, group], groupIndex) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: groupIndex * 0.2 }}
              >
                <h3 className="text-2xl font-bold text-primary-800 mb-6 flex items-center">
                  <Star className="mr-2" />
                  {group.label}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.places.map((place, placeIndex) => (
                    <motion.div
                      key={placeIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: placeIndex * 0.1 }}
                      className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-primary-800">{place.name}</h4>
                        <span className="text-2xl">{place.icon}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{place.type}</span>
                        <div className="flex items-center text-primary-600">
                          <Navigation size={12} className="mr-1" />
                          <span className="font-medium">{place.distance}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Travel Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-16 bg-white rounded-xl shadow-lg p-8"
          >
            <h3 className="text-2xl font-bold text-primary-800 mb-6 text-center">
              {isEnglish ? "Travel Information" : <span className="tamil">பயண தகவல்</span>}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <Clock className="text-blue-600 mx-auto mb-2" size={32} />
                <h4 className="font-bold text-blue-800 mb-2">
                  {isEnglish ? "Best Time to Visit" : <span className="tamil">பார்வையிட சிறந்த நேரம்</span>}
                </h4>
                <p className="text-blue-700 text-sm">
                  {isEnglish 
                    ? "October to March for pleasant weather" 
                    : <span className="tamil">இனிமையான காலநிலைக்கு அக்டோபர் முதல் மார்ச் வரை</span>}
                </p>
              </div>

              <div className="text-center p-4 bg-green-50 rounded-lg">
                <Navigation className="text-green-600 mx-auto mb-2" size={32} />
                <h4 className="font-bold text-green-800 mb-2">
                  {isEnglish ? "Transportation" : <span className="tamil">போக்குவரத்து</span>}
                </h4>
                <p className="text-green-700 text-sm">
                  {isEnglish 
                    ? "Local buses, trains, and taxis available" 
                    : <span className="tamil">உள்ளூர் பேருந்துகள், ரயில்கள் மற்றும் டாக்சிகள் கிடைக்கும்</span>}
                </p>
              </div>

              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <MapPin className="text-purple-600 mx-auto mb-2" size={32} />
                <h4 className="font-bold text-purple-800 mb-2">
                  {isEnglish ? "Distance Guide" : <span className="tamil">தூர வழிகாட்டி</span>}
                </h4>
                <p className="text-purple-700 text-sm">
                  {isEnglish 
                    ? "Distances measured from Tambaram center" 
                    : <span className="tamil">தாம்பரம் மையத்திலிருந்து அளவிடப்பட்ட தூரங்கள்</span>}
                </p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-yellow-50 rounded-lg border-l-4 border-l-yellow-400">
              <h4 className="font-bold text-yellow-800 mb-2">
                {isEnglish ? "Travel Tips" : <span className="tamil">பயண குறிப்புகள்</span>}
              </h4>
              <ul className="text-yellow-700 text-sm space-y-1">
                <li>• {isEnglish ? "Plan your visits during weekdays to avoid crowds" : <span className="tamil">கூட்டத்தைத் தவிர்க்க வார நாட்களில் உங்கள் பயணத்தைத் திட்டமிடுங்கள்</span>}</li>
                <li>• {isEnglish ? "Carry water and snacks for longer trips" : <span className="tamil">நீண்ட பயணங்களுக்கு தண்ணீர் மற்றும் சிற்றுண்டிகளை எடுத்துச் செல்லுங்கள்</span>}</li>
                <li>• {isEnglish ? "Check opening hours before visiting temples and parks" : <span className="tamil">கோவில்கள் மற்றும் பூங்காக்களைப் பார்வையிடும் முன் திறந்திருக்கும் நேரங்களைச் சரிபார்க்கவும்</span>}</li>
                <li>• {isEnglish ? "Use public transport for eco-friendly travel" : <span className="tamil">சுற்றுச்சூழல் நட்பு பயணத்திற்கு பொது போக்குவரத்தைப் பயன்படுத்துங்கள்</span>}</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PlacesOfInterest;