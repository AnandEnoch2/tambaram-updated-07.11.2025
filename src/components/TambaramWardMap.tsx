import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Map, Download, ZoomIn, MapPin, Users, Building, FileText } from 'lucide-react';

const TambaramWardMap = ({ isEnglish }: { isEnglish: boolean }) => {
  const [selectedZone, setSelectedZone] = useState<number | null>(null);

  const zones = [
    {
      id: 1,
      name: isEnglish ? "Zone 1" : <span className="tamil">மண்டலம் 1</span>,
      wards: "1-14",
      population: "~103,000",
      area: "17.5 sq.km",
      color: "bg-red-500 hover:bg-red-600",
      description: isEnglish 
        ? "Includes Tambaram East, Irumbuliyur, and surrounding areas" 
        : <span className="tamil">தாம்பரம் கிழக்கு, இரும்புலியூர் மற்றும் சுற்றியுள்ள பகுதிகளை உள்ளடக்கியது</span>,
      pdfMap: "/zone 1 ward map.pdf"
    },
    {
      id: 2,
      name: isEnglish ? "Zone 2" : <span className="tamil">மண்டலம் 2</span>,
      wards: "15-28",
      population: "~145,000",
      area: "18.2 sq.km",
      color: "bg-blue-500 hover:bg-blue-600",
      description: isEnglish 
        ? "Covers Tambaram West, Selaiyur, and adjacent localities" 
        : <span className="tamil">தாம்பரம் மேற்கு, செலையூர் மற்றும் அருகிலுள்ள பகுதிகளை உள்ளடக்கியது</span>,
      pdfMap: "/zone 2 ward map.pdf"
    },
    {
      id: 3,
      name: isEnglish ? "Zone 3" : <span className="tamil">மண்டலம் 3</span>,
      wards: "29-42",
      population: "~152,000",
      area: "19.8 sq.km",
      color: "bg-green-500 hover:bg-green-600",
      description: isEnglish 
        ? "Encompasses Chitlapakkam, Sembakkam, and neighboring areas" 
        : <span className="tamil">சித்லபாக்கம், செம்பாக்கம் மற்றும் அண்டை பகுதிகளை உள்ளடக்கியது</span>,
      pdfMap: "/zone 3 ward map.pdf"
    },
    {
      id: 4,
      name: isEnglish ? "Zone 4" : <span className="tamil">மண்டலம் 4</span>,
      wards: "43-56",
      population: "~168,000",
      area: "16.3 sq.km",
      color: "bg-purple-500 hover:bg-purple-600",
      description: isEnglish 
        ? "Includes Anakaputhur, Pammal, and surrounding regions" 
        : <span className="tamil">அனகாபுத்தூர், பம்மல் மற்றும் சுற்றியுள்ள பகுதிகளை உள்ளடக்கியது</span>,
      pdfMap: "/zone 4 ward map.pdf"
    },
    {
      id: 5,
      name: isEnglish ? "Zone 5" : <span className="tamil">மண்டலம் 5</span>,
      wards: "57-70",
      population: "~155,000",
      area: "15.8 sq.km",
      color: "bg-orange-500 hover:bg-orange-600",
      description: isEnglish 
        ? "Covers Mudichur, Perungalathur, and adjacent areas" 
        : <span className="tamil">முடிச்சூர், பெருங்களத்தூர் மற்றும் அருகிலுள்ள பகுதிகளை உள்ளடக்கியது</span>,
      pdfMap: "/zone 5 ward map.pdf"
    }
  ];

  const handleDownloadMap = () => {
    window.open('/Tambaram-Municipal-Corporation-Ward-Map_Display-map_compressed.pdf', '_blank');
  };

  const handleZoneClick = (zoneId: number) => {
    setSelectedZone(selectedZone === zoneId ? null : zoneId);
  };

  const handleZoneMapDownload = (pdfPath: string, zoneName: string) => {
    window.open(pdfPath, '_blank');
  };
  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <Map className="text-blue-600 mx-auto mb-4" size={48} />
            <h2 className="text-3xl font-bold text-primary-800 mb-4">
              {isEnglish ? "Tambaram Corporation Ward Map" : <span className="tamil">தாம்பரம் நகராட்சி வார்டு வரைபடம்</span>}
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              {isEnglish 
                ? "Explore the 70 wards across 5 zones of Tambaram City Municipal Corporation. Find your ward and zone information." 
                : <span className="tamil">தாம்பரம் நகர நகராட்சியின் 5 மண்டலங்களில் உள்ள 70 வார்டுகளை ஆராயுங்கள். உங்கள் வார்டு மற்றும் மண்டல தகவலைக் கண்டறியுங்கள்.</span>}
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Zone Information Cards */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {zones.map((zone, index) => (
                <motion.div
                  key={zone.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`${zone.color} text-white rounded-xl p-6 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                    selectedZone === zone.id ? 'ring-4 ring-white shadow-2xl' : 'shadow-lg'
                  }`}
                  onClick={() => handleZoneClick(zone.id)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold">{zone.name}</h3>
                    <MapPin size={24} />
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <Building size={16} className="mr-2" />
                      <span>
                        {isEnglish ? "Wards: " : <span className="tamil">வார்டுகள்: </span>}
                        {zone.wards}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Users size={16} className="mr-2" />
                      <span>
                        {isEnglish ? "Population: " : <span className="tamil">மக்கள்தொகை: </span>}
                        {zone.population}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Map size={16} className="mr-2" />
                      <span>
                        {isEnglish ? "Area: " : <span className="tamil">பரப்பளவு: </span>}
                        {zone.area}
                      </span>
                    </div>
                  </div>
                  
                  {selectedZone === zone.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-4 pt-4 border-t border-white/20"
                    >
                      <p className="text-sm">{zone.description}</p>
                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={() => handleZoneMapDownload(zone.pdfMap, typeof zone.name === 'string' ? zone.name : `Zone ${zone.id}`)}
                          className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg text-xs font-medium transition-colors flex items-center"
                        >
                          <FileText size={14} className="mr-1" />
                          {isEnglish ? "Zone Map PDF" : <span className="tamil">மண்டல வரைபடம் PDF</span>}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Map Preview and Download Section */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-6 sticky top-6"
            >
              <h3 className="text-xl font-bold text-primary-800 mb-4 flex items-center">
                <ZoomIn className="mr-2" />
                {isEnglish ? "Ward Map" : <span className="tamil">வார்டு வரைபடம்</span>}
              </h3>
              
              {/* Map Preview */}
              <div className="bg-gray-100 rounded-lg p-8 mb-6 text-center">
                <Map size={64} className="text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">
                  {isEnglish 
                    ? "Detailed ward map with zone boundaries and ward numbers" 
                    : <span className="tamil">மண்டல எல்லைகள் மற்றும் வார்டு எண்களுடன் விரிவான வார்டு வரைபடம்</span>}
                </p>
                <button
                  onClick={handleDownloadMap}
                  className="btn btn-primary flex items-center justify-center w-full"
                >
                  <Download size={16} className="mr-2" />
                  {isEnglish ? "View Full Map" : <span className="tamil">முழு வரைபடத்தைப் பதிவிறக்கவும்</span>}
                </button>
              </div>

              {/* Quick Stats */}
              <div className="space-y-4">
                <h4 className="font-bold text-primary-800">
                  {isEnglish ? "Quick Statistics" : <span className="tamil">விரைவு புள்ளிவிவரங்கள்</span>}
                </h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-primary-50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-primary-800">70</p>
                    <p className="text-sm text-primary-600">
                      {isEnglish ? "Total Wards" : <span className="tamil">மொத்த வார்டுகள்</span>}
                    </p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-blue-800">5</p>
                    <p className="text-sm text-blue-600">
                      {isEnglish ? "Zones" : <span className="tamil">மண்டலங்கள்</span>}
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-green-800">87.64</p>
                    <p className="text-sm text-green-600">
                      {isEnglish ? "Sq.Kms" : <span className="tamil">சதுர கி.மீ</span>}
                    </p>
                  </div>
                  <div className="bg-orange-50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-orange-800">7.23L</p>
                    <p className="text-sm text-orange-600">
                      {isEnglish ? "Population" : <span className="tamil">மக்கள்தொகை</span>}
                    </p>
                  </div>
                </div>
                
                {/* Download All Zone Maps */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h5 className="font-bold text-blue-800 mb-3">
                    {isEnglish ? "Individual Zone Maps" : <span className="tamil">தனிப்பட்ட மண்டல வரைபடங்கள்</span>}
                  </h5>
                  <div className="grid grid-cols-1 gap-2">
                    {zones.map((zone) => (
                      <button
                        key={zone.id}
                        onClick={() => handleZoneMapDownload(zone.pdfMap, typeof zone.name === 'string' ? zone.name : `Zone ${zone.id}`)}
                        className="flex items-center justify-between p-2 bg-white hover:bg-blue-50 rounded-lg text-sm transition-colors"
                      >
                        <span className="font-medium text-gray-800">{zone.name}</span>
                        <div className="flex items-center text-blue-600">
                          <FileText size={14} className="mr-1" />
                          <span className="text-xs">PDF</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Ward Finder */}
              <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-bold text-yellow-800 mb-2">
                  {isEnglish ? "Find Your Ward" : <span className="tamil">உங்கள் வார்டைக் கண்டறியுங்கள்</span>}
                </h4>
                <p className="text-sm text-yellow-700 mb-3">
                  {isEnglish 
                    ? "Need help finding your ward number? Contact our helpline or visit the municipal office." 
                    : <span className="tamil">உங்கள் வார்டு எண்ணைக் கண்டறிய உதவி தேவையா? எங்கள் உதவி எண்ணைத் தொடர்பு கொள்ளுங்கள் அல்லது நகராட்சி அலுவலகத்தைப் பார்வையிடுங்கள்.</span>}
                </p>
                <div className="flex gap-2">
                  <a href="tel:18004254355" className="btn btn-outline text-xs flex-1 text-center">
                    {isEnglish ? "Call 18004254355 / 18004251600" : <span className="tamil">18004254355 / 18004251600 அழைக்கவும்</span>}
                  </a>
                  <a href="/contact" className="btn btn-outline text-xs flex-1 text-center">
                    {isEnglish ? "Contact" : <span className="tamil">தொடர்பு</span>}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-xl font-bold text-primary-800 mb-4">
            {isEnglish ? "Ward Map Information" : <span className="tamil">வார்டு வரைபட தகவல்</span>}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">
                {isEnglish ? "What is a Ward?" : <span className="tamil">வார்டு என்றால் என்ன?</span>}
              </h4>
              <p className="text-gray-600 text-sm">
                {isEnglish 
                  ? "A ward is the smallest administrative unit in a municipal corporation. Each ward has an elected councillor who represents the residents' interests in the municipal council." 
                  : <span className="tamil">வார்டு என்பது நகராட்சியின் மிகச்சிறிய நிர்வாக அலகு. ஒவ்வொரு வார்டிலும் ஒரு தேர்ந்தெடுக்கப்பட்ட கவுன்சிலர் உள்ளார், அவர் நகராட்சி கவுன்சிலில் குடியிருப்பாளர்களின் நலன்களைப் பிரதிநிதித்துவப்படுத்துகிறார்.</span>}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">
                {isEnglish ? "Why Know Your Ward?" : <span className="tamil">உங்கள் வார்டை ஏன் தெரிந்து கொள்ள வேண்டும்?</span>}
              </h4>
              <p className="text-gray-600 text-sm">
                {isEnglish 
                  ? "Knowing your ward number helps in property tax payments, accessing local services, contacting your councillor, and participating in local governance activities." 
                  : <span className="tamil">உங்கள் வார்டு எண்ணை அறிவது சொத்து வரி கட்டணங்கள், உள்ளூர் சேவைகளை அணுகுதல், உங்கள் கவுன்சிலரைத் தொடர்பு கொள்ளுதல் மற்றும் உள்ளூர் ஆட்சி நடவடிக்கைகளில் பங்கேற்பதில் உதவுகிறது.</span>}
              </p>
            </div>
          </div>
          
          {/* PDF Maps Notice */}
          <div className="mt-6 p-4 bg-yellow-50 rounded-lg border-l-4 border-l-yellow-400">
            <h4 className="font-semibold text-yellow-800 mb-2">
              {isEnglish ? "Zone Map Downloads" : <span className="tamil">மண்டல வரைபட பதிவிறக்கங்கள்</span>}
            </h4>
            <p className="text-yellow-700 text-sm">
              {isEnglish 
                ? "Individual zone maps are available for download in PDF format. Each zone map shows detailed ward boundaries, ward numbers, and important landmarks within that specific zone." 
                : <span className="tamil">தனிப்பட்ட மண்டல வரைபடங்கள் PDF வடிவத்தில் பதிவிறக்கத்திற்கு கிடைக்கின்றன. ஒவ்வொரு மண்டல வரைபடமும் விரிவான வார்டு எல்லைகள், வார்டு எண்கள் மற்றும் அந்த குறிப்பிட்ட மண்டலத்திற்குள் உள்ள முக்கியமான அடையாளங்களைக் காட்டுகிறது.</span>}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TambaramWardMap;