import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Search, Filter, MapPin, Building } from 'lucide-react';

const EducationalInstitutions = ({ isEnglish }: { isEnglish: boolean }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const highSchools = [
    "Municipal Middle School, Kannadapalayam, Dargas Road, West Tambaram",
    "Government Adi Dravidar Welfare Middle School, Thirunirmalai Road, West Tambaram",
    "Seventh-day Adventist Matriculation School, GST Road, Kadapperi, West Tambaram",
    "Valluvar Kurukulam Matriculation High School",
    "Jayagopal Corodia National High School, Bharatmata Street, East Tambaram",
    "Sita Devi Corodia High School, East Tambaram",
    "Vidyamandir Matriculation School, Ganapati Colony, East Tambaram",
    "Misrimal Bukraj Bora Government Girls High School, Kalamekam Street, East Tambaram",
    "Municipal High School, Salaiyoor",
    "Venkateswara Matriculation School, 100 ft Road, Salaiyoor",
    "Bharathi Matriculation School, 100 ft Road, Salaiyoor",
    "Municipal Primary School, Salaiyoor",
    "Christuraja Girls High School, East Tambaram",
    "Sita Devi Corodia High School, East Tambaram",
    "Valluvar Kurukulam Primary School, G.S.T. Road, West Copper",
    "Chennai Sevasathan High School, Gandhi Road, West Tambaram",
    "Anand Jain Vidyalaya, Kakkan Road, West Tambaram",
    "Municipal Middle School, Kannadapalayam",
    "Ehil Montessori Nursery and Primary School, CTO Colony, West Tambaram",
    "St. Jacob's Primary School, Arasan Nagar, West Tambaram",
    "MCCRSL High School, Gandhi Road, West Tambaram",
    "Municipal Primary School, Kalyan Nagar, Old Tambaram",
    "Baby High School, Abdul Razak Street, West Tambaram",
    "Christ King Girls High School, East Tambaram",
    "Alvin Memorial Public School, Salaiyoor",
    "ADWPS ANAKAPUTHUR",
    "PANCHAYAT UNION PRIMARY SCHOOL ANAKAPUTHUR",
    "PUMS PASUMPON NAGAR PAMMAL",
    "PANCHAYAT UNION MIDDLE SCHOOL, MOONGILERI",
    "MMS Keelkattalai",
    "MMS URDU PALLAVARAM",
    "MPL PS ESA PALLAVARAM",
    "MPL PS ZAMIN PALLAVARAM",
    "MPS HASTHINAPURAM",
    "ADWPS NAGALKENI",
    "PALLAVAPURAM MUNICIPAL PRIMARY SCHOOL ZAMINROYAPETAI CHROMEPET",
    "ADWMS KADAPERI",
    "MPS Selaiyur",
    "MMS VINOBA NAGAR",
    "MMS IRUMBULIYUR",
    "MPS OLD TAMBARAM",
    "MMS Kannadiyarpalayam",
    "MPS MGR Nagar",
    "PUPS, CHITLAPAKKAM",
    "ADWPS CHITLAPAKKAM",
    "PUPS Sanitoriam",
    "PUPS,Ramakrishnapuram",
    "PUPS MADAMBAKKAM",
    "PUPS PEERKANKARANAI",
    "PUPS East Perungalathur",
    "PUPS OLD PERUNGALATHUR",
    "PUPS LAKHSMIPURAM",
    "PUMS THIRUNEERMALAI",
    "PUPS THIRUNEERMALAI"
  ];

  const categories = [
    { value: 'all', label: isEnglish ? 'All Schools' : 'அனைத்து பள்ளிகள்' },
    { value: 'high', label: isEnglish ? 'High Schools' : 'உயர்நிலைப் பள்ளிகள்' },
    { value: 'middle', label: isEnglish ? 'Middle Schools' : 'நடுநிலைப் பள்ளிகள்' },
    { value: 'primary', label: isEnglish ? 'Primary Schools' : 'ஆரம்பப் பள்ளிகள்' },
    { value: 'matriculation', label: isEnglish ? 'Matriculation Schools' : 'மெட்ரிகுலேஷன் பள்ளிகள்' }
  ];

  const getSchoolType = (schoolName: string) => {
    if (schoolName.toLowerCase().includes('high')) return 'high';
    if (schoolName.toLowerCase().includes('middle') || schoolName.includes('MMS')) return 'middle';
    if (schoolName.toLowerCase().includes('primary') || schoolName.includes('MPS') || schoolName.includes('PUPS')) return 'primary';
    if (schoolName.toLowerCase().includes('matriculation')) return 'matriculation';
    return 'high';
  };

  const filteredSchools = highSchools.filter(school => {
    const matchesSearch = school.toLowerCase().includes(searchTerm.toLowerCase());
    const schoolType = getSchoolType(school);
    const matchesCategory = selectedCategory === 'all' || schoolType === selectedCategory;
    return matchesSearch && matchesCategory;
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
            <GraduationCap className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Educational Institutions" : <span className="tamil">கல்வி நிறுவனங்கள்</span>}
            </h1>
            <h2 className="text-2xl font-semibold text-white/90 mb-4">
              {isEnglish ? "HIGH SCHOOLS & MATRICULATION SCHOOL" : <span className="tamil">உயர்நிலைப் பள்ளிகள் & மெட்ரிகுலேஷன் பள்ளிகள்</span>}
            </h2>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Comprehensive list of educational institutions in Tambaram area including high schools, middle schools, and primary schools." 
                : <span className="tamil">உயர்நிலைப் பள்ளிகள், நடுநிலைப் பள்ளிகள் மற்றும் ஆரம்பப் பள்ளிகள் உட்பட தாம்பரம் பகுதியில் உள்ள கல்வி நிறுவனங்களின் விரிவான பட்டியல்.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Search and Filter */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isEnglish ? "Search Schools" : <span className="tamil">பள்ளிகளைத் தேடுங்கள்</span>}
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder={isEnglish ? "Search by school name or location..." : "பள்ளி பெயர் அல்லது இருப்பிடம் மூலம் தேடுங்கள்..."}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isEnglish ? "Filter by Category" : <span className="tamil">வகை மூலம் வடிகட்டுங்கள்</span>}
                  </label>
                  <div className="relative">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
                    >
                      {categories.map((category) => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="mt-4">
                <p className="text-sm text-gray-600">
                  {isEnglish 
                    ? `Showing ${filteredSchools.length} of ${highSchools.length} schools` 
                    : <span className="tamil">{highSchools.length} பள்ளிகளில் {filteredSchools.length} காட்டப்படுகிறது</span>}
                </p>
              </div>
            </div>

            {/* Schools List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSchools.map((school, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-primary-800 mb-2 line-clamp-2">
                        {school}
                      </h3>
                      <div className="flex items-center mb-2">
                        <Building size={16} className="text-primary-600 mr-2" />
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          getSchoolType(school) === 'high' ? 'bg-blue-100 text-blue-800' :
                          getSchoolType(school) === 'middle' ? 'bg-green-100 text-green-800' :
                          getSchoolType(school) === 'primary' ? 'bg-yellow-100 text-yellow-800' :
                          getSchoolType(school) === 'matriculation' ? 'bg-purple-100 text-purple-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {getSchoolType(school) === 'high' ? (isEnglish ? 'High School' : 'உயர்நிலைப் பள்ளி') :
                           getSchoolType(school) === 'middle' ? (isEnglish ? 'Middle School' : 'நடுநிலைப் பள்ளி') :
                           getSchoolType(school) === 'primary' ? (isEnglish ? 'Primary School' : 'ஆரம்பப் பள்ளி') :
                           getSchoolType(school) === 'matriculation' ? (isEnglish ? 'Matriculation' : 'மெட்ரிகுலேஷன்') :
                           (isEnglish ? 'School' : 'பள்ளி')}
                        </span>
                      </div>
                    </div>
                    <GraduationCap className="text-primary-500 flex-shrink-0 ml-2" size={20} />
                  </div>
                  
                  <div className="flex items-center text-gray-500 text-sm">
                    <MapPin size={14} className="mr-1" />
                    <span>
                      {isEnglish ? "Tambaram Area" : <span className="tamil">தாம்பரம் பகுதி</span>}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* No Results */}
            {filteredSchools.length === 0 && (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <GraduationCap size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {isEnglish ? "No Schools Found" : <span className="tamil">பள்ளிகள் எதுவும் கிடைக்கவில்லை</span>}
                </h3>
                <p className="text-gray-600">
                  {isEnglish 
                    ? "Try adjusting your search criteria or filter options." 
                    : <span className="tamil">உங்கள் தேடல் அளவுகோல்கள் அல்லது வடிகட்டி விருப்பங்களை சரிசெய்ய முயற்சிக்கவும்.</span>}
                </p>
              </div>
            )}

            {/* Additional Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-12 bg-white rounded-lg shadow-md p-6"
            >
              <h3 className="text-xl font-bold text-primary-800 mb-4">
                {isEnglish ? "Educational Information" : <span className="tamil">கல்வி தகவல்</span>}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "School Categories:" : <span className="tamil">பள்ளி வகைகள்:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Municipal Schools - Government funded schools" 
                          : <span className="tamil">நகராட்சி பள்ளிகள் - அரசு நிதியுதவி பள்ளிகள்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Matriculation Schools - Private schools with state board curriculum" 
                          : <span className="tamil">மெட்ரிகுலேஷன் பள்ளிகள் - மாநில பாடத்திட்டத்துடன் கூடிய தனியார் பள்ளிகள்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "ADWPS - Adi Dravidar Welfare Primary Schools" 
                          : <span className="tamil">ADWPS - ஆதி திராவிடர் நல ஆரம்பப் பள்ளிகள்</span>}
                      </span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "Contact Information:" : <span className="tamil">தொடர்பு தகவல்:</span>}
                  </h4>
                  <div className="space-y-2 text-gray-700 text-sm">
                    <p>
                      <span className="font-medium">
                        {isEnglish ? "Education Department:" : <span className="tamil">கல்வித் துறை:</span>}
                      </span>
                    </p>
                    <p>
                      {isEnglish ? "Phone: 044-22266206" : "தொலைபேசி: 044-22266206"}
                    </p>
                    <p>
                      {isEnglish ? "Municipal Office: 044-22266206" : "நகராட்சி அலுவலகம்: 044-22266206"}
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

export default EducationalInstitutions;