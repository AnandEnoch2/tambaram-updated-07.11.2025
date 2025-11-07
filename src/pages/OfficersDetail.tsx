import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Phone, Search, Filter, Download, Mail } from 'lucide-react';

const OfficersDetail = ({ isEnglish }: { isEnglish: boolean }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState('all');

  const officersData = [
    {
      slNo: 1,
      services: [
        "Road – Complaints",
        "New House service connection water supply", 
        "Repairs to House service connection water supply"
      ],
      section: isEnglish ? "Engineering sec." : "பொறியியல் பிரிவு",
      officer: isEnglish ? "Assistant Executive Engineer Zone 1" : "உதவி நிர்வாக பொறியாளர் மண்டலம் 1",
      wards: "1,2,3,4,5,6,7,8,10,11,12,29,30,31",
      contact: "9344176849"
    },
    {
      slNo: 2,
      services: [
        "Sewerage service problem"
      ],
      section: isEnglish ? "Engineering sec." : "பொறியியல் பிரிவு",
      officer: isEnglish ? "Assistant Executive Engineer Zone 2" : "உதவி நிர்வாக பொறியாளர் மண்டலம் 2",
      wards: "9,13,14,15,16,17,18,19,20,21,24,26,27,28",
      contact: "9499012767"
    },
    {
      slNo: 2,
      services: [
        "Water supply service problem"
      ],
      section: isEnglish ? "Engineering sec." : "பொறியியல் பிரிவு",
      officer: isEnglish ? "Assistant Executive Engineer Zone 3" : "உதவி நிர்வாக பொறியாளர் மண்டலம் 3",
      wards: "22,23,25,34,35,36,37,38,39,40,41,42,43,44",
      contact: "8637474953"
    },
    {
      slNo: 3,
      services: [
        "Street Lights Service complaints"
      ],
      section: isEnglish ? "Engineering sec." : "பொறியியல் பிரிவு",
      officer: isEnglish ? "Assistant Executive Engineer Zone 4" : "உதவி நிர்வாக பொறியாளர் மண்டலம் 4",
      wards: "32,33,49,50,51,52,53,54,55,56,57,58,59,60,61",
      contact: "6381068605"
    },
    {
      slNo: 4,
      services: [
        "Drainage Service – complaints"
      ],
      section: isEnglish ? "Engineering sec." : "பொறியியல் பிரிவு",
      officer: isEnglish ? "Assistant Executive Engineer Zone 5" : "உதவி நிர்வாக பொறியாளர் மண்டலம் 5",
      wards: "45,46,47,48,62,63,64,65,66,67,68,69,70",
      contact: "9840627106"
    },
    {
      slNo: 5,
      services: [
        "Building Licence"
      ],
      section: isEnglish ? "Town Planning sec." : "நகர திட்டமிடல் பிரிவு",
      officer: isEnglish ? "Town Planning Officer" : "நகர திட்டமிடல் அதிகாரி",
      wards: "Jan-70",
      contact: "9677257152"
    },
    {
      slNo: 6,
      services: [
        "Birth Certificate"
      ],
      section: isEnglish ? "Public Health Sec." : "பொது சுகாதார பிரிவு",
      officer: isEnglish ? "City Health Officer" : "நகர சுகாதார அதிகாரி",
      wards: "Jan-70",
      contact: "7358149756"
    },
    {
      slNo: 7,
      services: [
        "Death Certificate"
      ],
      section: isEnglish ? "Public Health Sec." : "பொது சுகாதார பிரிவு",
      officer: isEnglish ? "Sanitary officer Zone 1" : "சுகாதார அதிகாரி மண்டலம் 1",
      wards: "1,2,3,4,5,6,7,8,10,11,12,29,30,31",
      contact: "7401540002"
    },
    {
      slNo: 8,
      services: [
        "Trade Licence"
      ],
      section: isEnglish ? "Public Health Sec." : "பொது சுகாதார பிரிவு",
      officer: isEnglish ? "Sanitary Officer Zone 2" : "சுகாதார அதிகாரி மண்டலம் 2",
      wards: "9,13,14,15,16,17,19,20,21,24,26,27,28",
      contact: "8608398902"
    },
    {
      slNo: 9,
      services: [
        "Septic Tank Cleaning"
      ],
      section: isEnglish ? "Public Health Sec." : "பொது சுகாதார பிரிவு",
      officer: isEnglish ? "Sanitary Officer Zone 3" : "சுகாதார அதிகாரி மண்டலம் 3",
      wards: "22,23,25,34,35,36,37,38,39,40,41,42,43,44,",
      contact: "9444248578"
    },
    {
      slNo: 10,
      services: [
        "Sanitation – Rubbish Removal Complaints"
      ],
      section: isEnglish ? "Public Health Sec." : "பொது சுகாதார பிரிவு",
      officer: isEnglish ? "Sanitary Officer Zone 4" : "சுகாதார அதிகாரி மண்டலம் 4",
      wards: "32,33,49,50,51,52,53,54,55,56,57,58,59,60,61",
      contact: "9843814055"
    },
    {
      slNo: 10,
      services: [],
      section: isEnglish ? "Public Health Sec." : "பொது சுகாதார பிரிவு",
      officer: isEnglish ? "Sanitary Officer Zone 5" : "சுகாதார அதிகாரி மண்டலம் 5",
      wards: "45,46,47,48,62,63,64,65,66,67,68,69,70",
      contact: "9944155266"
    },
    {
      slNo: 11,
      services: [
        "Property Tax Assessment"
      ],
      section: isEnglish ? "Revenue Sec." : "வருவாய் பிரிவு",
      officer: isEnglish ? "AC Revenue" : "உதவி ஆணையர் வருவாய்",
      wards: "Jan-70",
      contact: "9940824564"
    },
    {
      slNo: 11,
      services: [],
      section: isEnglish ? "Revenue Sec." : "வருவாய் பிரிவு",
      officer: isEnglish ? "ARO Zone 1" : "ARO மண்டலம் 1",
      wards: "1,2,3,4,5,6,7,8,10,11,12,29,30,31,",
      contact: "8056207144"
    },
    {
      slNo: 11,
      services: [],
      section: isEnglish ? "Revenue Sec." : "வருவாய் பிரிவு",
      officer: isEnglish ? "ARO Zone 2" : "ARO மண்டலம் 2",
      wards: "9,13,14,15,16,17,19,20,21,24,26,27,28",
      contact: "9003106260"
    },
    {
      slNo: 11,
      services: [],
      section: isEnglish ? "Revenue Sec." : "வருவாய் பிரிவு",
      officer: isEnglish ? "ARO Zone 3" : "ARO மண்டலம் 3",
      wards: "22,23,25,34,35,36,37,38,39,40,41,42,43,44,",
      contact: "8608049447"
    },
    {
      slNo: 11,
      services: [],
      section: isEnglish ? "Revenue Sec." : "வருவாய் பிரிவு",
      officer: isEnglish ? "ARO Zone 4" : "ARO மண்டலம் 4",
      wards: "32,33,49,50,51,52,53,54,55,56,57,58,59,60,61",
      contact: "9843465133"
    },
    {
      slNo: 11,
      services: [],
      section: isEnglish ? "Revenue Sec." : "வருவாய் பிரிவு",
      officer: isEnglish ? "ARO Zone 5" : "ARO மண்டலம் 5",
      wards: "45,46,47,48,62,63,64,65,66,67,68,69,70",
      contact: "9843465133"
    },
    {
      slNo: 12,
      services: [
        "Professional Tax Assessment"
      ],
      section: isEnglish ? "Revenue Sec." : "வருவாய் பிரிவு",
      officer: isEnglish ? "AC Revenue" : "உதவி ஆணையர் வருவாய்",
      wards: "Jan-70",
      contact: "9940824564"
    },
    {
      slNo: 12,
      services: [],
      section: isEnglish ? "Revenue Sec." : "வருவாய் பிரிவு",
      officer: isEnglish ? "ARO Zone 1" : "ARO மண்டலம் 1",
      wards: "1,2,3,4,5,6,7,8,10,11,12,29,30,31,",
      contact: "8056207144"
    },
    {
      slNo: 12,
      services: [],
      section: isEnglish ? "Revenue Sec." : "வருவாய் பிரிவு",
      officer: isEnglish ? "ARO Zone 2" : "ARO மண்டலம் 2",
      wards: "9,13,14,15,16,17,19,20,21,24,26,27,28",
      contact: "9003106260"
    },
    {
      slNo: 12,
      services: [],
      section: isEnglish ? "Revenue Sec." : "வருவாய் பிரிவு",
      officer: isEnglish ? "ARO Zone 3" : "ARO மண்டலம் 3",
      wards: "22,23,25,34,35,36,37,38,39,40,41,42,43,44,",
      contact: "8608049447"
    },
    {
      slNo: 12,
      services: [],
      section: isEnglish ? "Revenue Sec." : "வருவாய் பிரிவு",
      officer: isEnglish ? "ARO Zone 4" : "ARO மண்டலம் 4",
      wards: "32,33,49,50,51,52,53,54,55,56,57,58,59,60,61",
      contact: "9843465133"
    },
    {
      slNo: 12,
      services: [],
      section: isEnglish ? "Revenue Sec." : "வருவாய் பிரிவு",
      officer: isEnglish ? "ARO Zone 5" : "ARO மண்டலம் 5",
      wards: "45,46,47,48,62,63,64,65,66,67,68,69,70",
      contact: "9843465133"
    }
  ];

  const sections = [
    { value: 'all', label: isEnglish ? 'All Sections' : 'அனைத்து பிரிவுகள்' },
    { value: 'Engineering sec.', label: isEnglish ? 'Engineering Section' : 'பொறியியல் பிரிவு' },
    { value: 'Town Planning sec.', label: isEnglish ? 'Town Planning Section' : 'நகர திட்டமிடல் பிரிவு' },
    { value: 'Public Health Sec.', label: isEnglish ? 'Public Health Section' : 'பொது சுகாதார பிரிவு' },
    { value: 'Revenue Sec.', label: isEnglish ? 'Revenue Section' : 'வருவாய் பிரிவு' }
  ];

  const filteredOfficers = officersData.filter(officer => {
    const serviceText = officer.services.join(' ').toLowerCase();
    const matchesSearch = serviceText.includes(searchTerm.toLowerCase()) ||
                         officer.officer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         officer.contact.includes(searchTerm);
    const matchesSection = selectedSection === 'all' || officer.section === selectedSection;
    return matchesSearch && matchesSection;
  });

  // Group rows by S.No for proper table structure
  const groupedData = officersData.reduce((acc, officer) => {
    if (!acc[officer.slNo]) {
      acc[officer.slNo] = [];
    }
    acc[officer.slNo].push(officer);
    return acc;
  }, {} as Record<number, typeof officersData>);

  return (
    <div>
      {/* Header */}
      <div className="bg-primary-800 py-12">
        <div className="container-custom">
          <h1 className="text-3xl font-bold text-white flex items-center">
            <Users className="mr-3" />
            {isEnglish ? "Officers Detail" : <span className="tamil">அதிகாரிகள் விவரம்</span>}
          </h1>
          <p className="text-white/80 mt-2">
            {isEnglish 
              ? "Public Grievances and Officers who can be approached" 
              : <span className="tamil">பொது புகார்கள் மற்றும் அணுகக்கூடிய அதிகாரிகள்</span>}
          </p>
          <p className="text-white/70 mt-2 text-sm">
            {isEnglish 
              ? "For various City Municipal Corporation services under the purview of the Tambaram City Municipal Corporation, the name of corporation Officers who can be approached are indicated in the table below together with their contact numbers:" 
              : <span className="tamil">தாம்பரம் நகர நகராட்சியின் கீழ் வரும் பல்வேறு நகர நகராட்சி சேவைகளுக்கு, அணுகக்கூடிய நகராட்சி அதிகாரிகளின் பெயர்கள் அவர்களின் தொடர்பு எண்களுடன் கீழே உள்ள அட்டவணையில் குறிப்பிடப்பட்டுள்ளன:</span>}
          </p>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          {/* Search and Filter Controls */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isEnglish ? "Search Services or Officers" : <span className="tamil">சேவைகள் அல்லது அதிகாரிகளைத் தேடுங்கள்</span>}
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={isEnglish ? "Search by service, officer name, or contact number..." : "சேவை, அதிகாரி பெயர் அல்லது தொடர்பு எண் மூலம் தேடுங்கள்..."}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isEnglish ? "Filter by Section" : <span className="tamil">பிரிவு மூலம் வடிகட்டுங்கள்</span>}
                </label>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <select
                    value={selectedSection}
                    onChange={(e) => setSelectedSection(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
                  >
                    {sections.map((section) => (
                      <option key={section.value} value={section.value}>
                        {section.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                {isEnglish 
                  ? `Showing ${filteredOfficers.length} of ${officersData.length} entries` 
                  : <span className="tamil">{officersData.length} பதிவுகளில் {filteredOfficers.length} காட்டப்படுகிறது</span>}
              </p>
              <button className="btn btn-outline flex items-center text-sm">
                <Download size={16} className="mr-2" />
                {isEnglish ? "Download PDF" : <span className="tamil">PDF பதிவிறக்கம்</span>}
              </button>
            </div>
          </div>

          {/* Officers Table */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium">
                      {isEnglish ? "S.No" : <span className="tamil">வ.எண்</span>}
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium">
                      {isEnglish ? "Details of Municipal Services" : <span className="tamil">நகராட்சி சேவைகளின் விவரங்கள்</span>}
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium">
                      {isEnglish ? "Section" : <span className="tamil">பிரிவு</span>}
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium">
                      {isEnglish ? "Officers" : <span className="tamil">அதிகாரிகள்</span>}
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium">
                      {isEnglish ? "Ward nos" : <span className="tamil">வார்டு எண்கள்</span>}
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium">
                      {isEnglish ? "Contact Numbers" : <span className="tamil">தொடர்பு எண்கள்</span>}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(groupedData).map(([slNo, officers]) => {
                    const firstOfficer = officers[0];
                    const rowSpan = officers.length;
                    
                    return officers.map((officer, index) => (
                      <motion.tr
                        key={`${slNo}-${index}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: parseInt(slNo) * 0.05 }}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        {index === 0 && (
                          <td 
                            className="border border-gray-300 px-4 py-4 text-sm text-gray-900 font-medium bg-blue-50 text-center align-top"
                            rowSpan={rowSpan}
                          >
                            {slNo}
                          </td>
                        )}
                        <td className="border border-gray-300 px-4 py-4 text-sm text-gray-900">
                          {officer.services.length > 0 ? (
                            <div className="space-y-1">
                              {officer.services.map((service, serviceIndex) => (
                                <div key={serviceIndex} className="py-1">
                                  {service}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="py-1">&nbsp;</div>
                          )}
                        </td>
                        {index === 0 && (
                          <td 
                            className="border border-gray-300 px-4 py-4 text-sm text-gray-600 bg-gray-50 align-top"
                            rowSpan={rowSpan}
                          >
                            {firstOfficer.section}
                          </td>
                        )}
                        <td className="border border-gray-300 px-4 py-4 text-sm text-gray-900 font-medium">
                          {officer.officer}
                        </td>
                        <td className="border border-gray-300 px-4 py-4 text-sm text-gray-600">
                          <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                            {officer.wards}
                          </span>
                        </td>
                        <td className="border border-gray-300 px-4 py-4 text-sm">
                          <a
                            href={`tel:${officer.contact}`}
                            className="flex items-center text-blue-600 hover:text-blue-800 font-medium"
                          >
                            <Phone size={14} className="mr-1" />
                            {officer.contact}
                          </a>
                        </td>
                      </motion.tr>
                    ));
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* No Results */}
          {filteredOfficers.length === 0 && (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <Users size={48} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {isEnglish ? "No Officers Found" : <span className="tamil">அதிகாரிகள் எதுவும் கிடைக்கவில்லை</span>}
              </h3>
              <p className="text-gray-600">
                {isEnglish 
                  ? "Try adjusting your search criteria or filter options." 
                  : <span className="tamil">உங்கள் தேடல் அளவுகோல்கள் அல்லது வடிகட்டி விருப்பங்களை சரிசெய்ய முயற்சிக்கவும்.</span>}
              </p>
            </div>
          )}

          {/* Additional Information */}
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-primary-800 mb-4">
              {isEnglish ? "Important Notes" : <span className="tamil">முக்கியமான குறிப்புகள்</span>}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">
                  {isEnglish ? "Contact Guidelines:" : <span className="tamil">தொடர்பு வழிகாட்டுதல்கள்:</span>}
                </h4>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Contact officers during office hours (9:00 AM - 5:30 PM)" 
                        : <span className="tamil">அலுவலக நேரங்களில் (காலை 9:00 - மாலை 5:30) அதிகாரிகளைத் தொடர்பு கொள்ளுங்கள்</span>}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "For urgent matters, contact the 24/7 helpline: 18004254355 / 18004251600" 
                        : <span className="tamil">அவசர விஷயங்களுக்கு, 24/7 உதவி எண்ணைத் தொடர்பு கொள்ளுங்கள்: 18004254355 / 18004251600</span>}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Provide your ward number and complete address when contacting" 
                        : <span className="tamil">தொடர்பு கொள்ளும்போது உங்கள் வார்டு எண் மற்றும் முழு முகவரியை வழங்கவும்</span>}
                    </span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">
                  {isEnglish ? "Service Areas:" : <span className="tamil">சேவை பகுதிகள்:</span>}
                </h4>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Zone-wise officers handle specific ward numbers" 
                        : <span className="tamil">மண்டல வாரியான அதிகாரிகள் குறிப்பிட்ட வார்டு எண்களைக் கையாளுகின்றனர்</span>}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Some services (like certificates) are handled centrally for all wards" 
                        : <span className="tamil">சில சேவைகள் (சான்றிதழ்கள் போன்றவை) அனைத்து வார்டுகளுக்கும் மையமாகக் கையாளப்படுகின்றன</span>}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Contact the appropriate zone officer based on your ward number" 
                        : <span className="tamil">உங்கள் வார்டு எண்ணின் அடிப்படையில் பொருத்தமான மண்டல அதிகாரியைத் தொடர்பு கொள்ளுங்கள்</span>}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OfficersDetail;