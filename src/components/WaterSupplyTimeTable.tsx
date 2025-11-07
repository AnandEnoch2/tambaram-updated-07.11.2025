import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Clock, MapPin, Info, Eye } from 'lucide-react';

const WaterSupplyTimeTable = ({ isEnglish }: { isEnglish: boolean }) => {
  const [selectedZone, setSelectedZone] = useState<number | null>(null);

  const zones = [
    {
      id: 1,
      name: isEnglish ? "Zone 1" : <span className="tamil">மண்டலம் 1</span>,
      areas: isEnglish 
        ? ["Tambaram East", "Irumbuliyur", "Perungalathur East"] 
        : ["தாம்பரம் கிழக்கு", "இரும்புலியூர்", "பெருங்களத்தூர் கிழக்கு"],
      timings: [
        { time: "6:00 AM - 8:00 AM", period: isEnglish ? "Morning" : "காலை" },
        { time: "6:00 PM - 8:00 PM", period: isEnglish ? "Evening" : "மாலை" }
      ],
      color: "bg-blue-500 hover:bg-blue-600",
      pdfFile: "/zone 1 water.pdf"
    },
    {
      id: 2,
      name: isEnglish ? "Zone 2" : <span className="tamil">மண்டலம் 2</span>,
      areas: isEnglish 
        ? ["Tambaram West", "Selaiyur", "Chitlapakkam North"] 
        : ["தாம்பரம் மேற்கு", "செலையூர்", "சித்லபாக்கம் வடக்கு"],
      timings: [
        { time: "5:30 AM - 7:30 AM", period: isEnglish ? "Morning" : "காலை" },
        { time: "5:30 PM - 7:30 PM", period: isEnglish ? "Evening" : "மாலை" }
      ],
      color: "bg-green-500 hover:bg-green-600",
      pdfFile: "/zone 2 water.pdf"
    },
    {
      id: 3,
      name: isEnglish ? "Zone 3" : <span className="tamil">மண்டலம் 3</span>,
      areas: isEnglish 
        ? ["Chitlapakkam", "Sembakkam", "Mudichur North"] 
        : ["சித்லபாக்கம்", "செம்பாக்கம்", "முடிச்சூர் வடக்கு"],
      timings: [
        { time: "6:30 AM - 8:30 AM", period: isEnglish ? "Morning" : "காலை" },
        { time: "6:30 PM - 8:30 PM", period: isEnglish ? "Evening" : "மாலை" }
      ],
      color: "bg-purple-500 hover:bg-purple-600",
      pdfFile: "/zone 3 water.pdf"
    },
    {
      id: 4,
      name: isEnglish ? "Zone 4" : <span className="tamil">மண்டலம் 4</span>,
      areas: isEnglish 
        ? ["Anakaputhur", "Pammal", "Pallavaram East"] 
        : ["அனகாபுத்தூர்", "பம்மல்", "பல்லாவரம் கிழக்கு"],
      timings: [
        { time: "5:00 AM - 7:00 AM", period: isEnglish ? "Morning" : "காலை" },
        { time: "5:00 PM - 7:00 PM", period: isEnglish ? "Evening" : "மாலை" }
      ],
      color: "bg-orange-500 hover:bg-orange-600",
      pdfFile: "/zone 4 water.pdf"
    },
    {
      id: 5,
      name: isEnglish ? "Zone 5" : <span className="tamil">மண்டலம் 5</span>,
      areas: isEnglish 
        ? ["Mudichur", "Perungalathur", "Cowl Bazaar"] 
        : ["முடிச்சூர்", "பெருங்களத்தூர்", "கவுல் பஜார்"],
      timings: [
        { time: "7:00 AM - 9:00 AM", period: isEnglish ? "Morning" : "காலை" },
        { time: "7:00 PM - 9:00 PM", period: isEnglish ? "Evening" : "மாலை" }
      ],
      color: "bg-cyan-500 hover:bg-cyan-600",
      pdfFile: "/zone 5 water.pdf"
    }
  ];

  const handleViewDetails = (zone: any) => {
    // Open the PDF file in a new tab
    window.open(zone.pdfFile, '_blank');
  };

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <Droplets className="text-blue-600 mx-auto mb-4" size={48} />
            <h2 className="text-3xl font-bold text-primary-800 mb-4">
              {isEnglish ? "Water Supply Distribution Time Table" : <span className="tamil">நீர் வழங்கல் விநியோக நேர அட்டவணை</span>}
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              {isEnglish 
                ? "Check the water supply timings for your zone. Water is supplied twice daily in all zones across Tambaram Corporation." 
                : <span className="tamil">உங்கள் மண்டலத்திற்கான நீர் வழங்கல் நேரங்களைச் சரிபார்க்கவும். தாம்பரம் நகராட்சியின் அனைத்து மண்டலங்களிலும் தினமும் இரண்டு முறை நீர் வழங்கப்படுகிறது.</span>}
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-6">
          {zones.map((zone, index) => (
            <motion.div
              key={zone.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${zone.color} text-white rounded-xl p-6 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                selectedZone === zone.id ? 'ring-4 ring-white shadow-2xl scale-105' : 'shadow-lg'
              }`}
              onClick={() => setSelectedZone(selectedZone === zone.id ? null : zone.id)}
            >
              <div className="text-center h-full flex flex-col">
                <div className="flex items-center justify-center mb-4">
                  <MapPin size={20} className="mr-2" />
                  <h3 className="text-lg font-bold">{zone.name}</h3>
                </div>
                
                <div className="space-y-2 flex-1">
                  {zone.timings.map((timing, timingIndex) => (
                    <div key={timingIndex} className="bg-white/20 rounded-lg p-2">
                      <div className="flex items-center justify-center mb-2">
                        <Clock size={14} className="mr-1" />
                        <span className="text-xs font-medium">{timing.period}</span>
                      </div>
                      <p className="font-bold text-sm">{timing.time}</p>
                    </div>
                  ))}
                </div>

                {/* View Button */}
                <div className="mt-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewDetails(zone);
                    }}
                    className="w-full bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                  >
                    <Eye size={14} className="mr-2" />
                    {isEnglish ? "View Details" : <span className="tamil">விவரங்களைப் பார்க்கவும்</span>}
                  </button>
                </div>

                {selectedZone === zone.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 pt-4 border-t border-white/20"
                  >
                    <h4 className="font-bold mb-2 text-sm">
                      {isEnglish ? "Coverage Areas:" : <span className="tamil">கவரேஜ் பகுதிகள்:</span>}
                    </h4>
                    <ul className="text-xs space-y-1">
                      {zone.areas.map((area, areaIndex) => (
                        <li key={areaIndex} className="bg-white/10 rounded px-2 py-1">
                          {area}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-white rounded-xl shadow-lg p-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-primary-800 mb-4 flex items-center">
                <Info className="mr-2" />
                {isEnglish ? "Important Information" : <span className="tamil">முக்கியமான தகவல்</span>}
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">•</span>
                  <span>
                    {isEnglish 
                      ? "Water supply timings may vary during maintenance or emergency situations" 
                      : <span className="tamil">பராமரிப்பு அல்லது அவசர சூழ்நிலைகளின் போது நீர் வழங்கல் நேரங்கள் மாறுபடலாம்</span>}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">•</span>
                  <span>
                    {isEnglish 
                      ? "Store adequate water during supply hours for uninterrupted usage" 
                      : <span className="tamil">தடையற்ற பயன்பாட்டிற்காக வழங்கல் நேரங்களில் போதுமான நீரைச் சேமிக்கவும்</span>}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">•</span>
                  <span>
                    {isEnglish 
                      ? "Report water supply issues to our 24/7 helpline: 1913" 
                      : <span className="tamil">நீர் வழங்கல் சிக்கல்களை எங்கள் 24/7 உதவி எண்ணுக்கு தெரிவிக்கவும்: 18004254355 / 18004251600</span>}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 mt-1">•</span>
                  <span>
                    {isEnglish 
                      ? "Water quality is regularly tested and meets all safety standards" 
                      : <span className="tamil">நீரின் தரம் தொடர்ந்து சோதிக்கப்பட்டு அனைத்து பாதுகாப்பு தரங்களையும் பூர்த்தி செய்கிறது</span>}
                  </span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-primary-800 mb-4">
                {isEnglish ? "Emergency Contact" : <span className="tamil">அவசர தொடர்பு</span>}
              </h3>
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">
                    {isEnglish ? "Water Supply Helpline" : <span className="tamil">நீர் வழங்கல் உதவி எண்</span>}
                  </p>
                  <p className="text-2xl font-bold text-blue-600 mb-2">18004254355 / 18004251600</p>
                  <p className="text-sm text-gray-600">
                    {isEnglish ? "Available 24/7" : <span className="tamil">24/7 கிடைக்கும்</span>}
                  </p>
                </div>
                <div className="mt-4 text-center">
                  <a 
                    href="tel:18004254355"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors inline-flex items-center"
                  >
                    <Droplets size={16} className="mr-2" />
                    {isEnglish ? "Call Now" : <span className="tamil">இப்போது அழைக்கவும்</span>}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Click instruction */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-center"
        >
          <p className="text-gray-600 text-sm">
            {isEnglish 
              ? "💡 Click on any zone card or 'View Details' button to see coverage areas" 
              : <span className="tamil">💡 கவரேஜ் பகுதிகளைப் பார்க்க எந்த மண்டல அட்டையையும் அல்லது 'விவரங்களைப் பார்க்கவும்' பொத்தானைக் கிளிக் செய்யவும்</span>}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WaterSupplyTimeTable;