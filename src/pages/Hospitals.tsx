import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Search, Filter, Download, MapPin, Phone, Building } from 'lucide-react';

const Hospitals = ({ isEnglish }: { isEnglish: boolean }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const hospitals = [
    { name: "RAMANA CHILDRENS HOSPITAL", category: "Pediatric", specialty: "Children's Healthcare" },
    { name: "SANKARA ACADEMY HOSPITAL", category: "Multi-Specialty", specialty: "General Healthcare" },
    { name: "DR. RELA INSTITUTE AND MEDICAL CENTRE", category: "Multi-Specialty", specialty: "Advanced Medical Care" },
    { name: "R V HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "AGASH NURSING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "SREE BALAJI MEDICAL COLLEGE AND HOSPITAL", category: "Medical College", specialty: "Teaching Hospital" },
    { name: "PARVATHY ORTHO HOSPITAL PRIVATE LTD", category: "Orthopedic", specialty: "Bone & Joint Care" },
    { name: "RASE NURSING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "CHENNAI KRISHNA HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "VAITHEESWARA HEALTH CARE", category: "General", specialty: "General Healthcare" },
    { name: "KMS HEALTH CENTER PVT LTD", category: "Health Center", specialty: "Primary Care" },
    { name: "DR. KUMARS HEALTH CARE PRIVATE LIMITED", category: "General", specialty: "General Healthcare" },
    { name: "SHREE EYE AND MATERNITY CENTRE", category: "Specialty", specialty: "Eye Care & Maternity" },
    { name: "KH NURSHING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "SAYEE HOSPITALS", category: "General", specialty: "General Healthcare" },
    { name: "A G HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "KAVITHA ORTHO AND MULTI SPECIALITY HOSPITAL", category: "Multi-Specialty", specialty: "Orthopedic & Multi-Specialty" },
    { name: "SUGAM CHILD CARE CENTRE", category: "Pediatric", specialty: "Children's Healthcare" },
    { name: "B.M. SILVER JUBLIEE MATERNITY AND FERTLITY", category: "Maternity", specialty: "Maternity & Fertility" },
    { name: "DR.S.E.SOLOMONS NURSING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "PCMC HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "SARASWATHI HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "SUDAR HOSPITALS", category: "General", specialty: "General Healthcare" },
    { name: "DEEPAM HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "R.K.NURSING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "ANJAKHA HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "BHS GERIATRICS AND DIABETES CENTRE", category: "Specialty", specialty: "Geriatrics & Diabetes" },
    { name: "GRACE MULTI SPECIALITY HOSPITAL", category: "Multi-Specialty", specialty: "Multi-Specialty Care" },
    { name: "VIJAYAM HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "VAYU SHRI HOSPITAL PVT LTD", category: "General", specialty: "General Healthcare" },
    { name: "SUN HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "SG DIABETIC CENTRE", category: "Specialty", specialty: "Diabetes Care" },
    { name: "SGS NURSING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "SHADITHYA HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "JIP DIABETIC MULTI SPECIALITY HOSPITAL", category: "Specialty", specialty: "Diabetes & Multi-Specialty" },
    { name: "SUGAM HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "DEEPAM HOSPITAL LTD.", category: "General", specialty: "General Healthcare" },
    { name: "BHANU HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "B P JAIN HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "DEVI BALA HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "SUBIKSHAA HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "JIP DIABETIC AND HEART CARE CENTRE", category: "Specialty", specialty: "Diabetes & Cardiac Care" },
    { name: "KASTHURI HEALTH CARE", category: "General", specialty: "General Healthcare" },
    { name: "B S HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "DAISY HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "CHELLAM HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "ATH HOSPITALS", category: "General", specialty: "General Healthcare" },
    { name: "MANUSHREE NURSHING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "SARADHA HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "ANNAI ARUL HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "KARTHIK NURSING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "SRI KAMATCHI NURSING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "JOLEN HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "SHANTHI GENERAL HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "AKSHARA HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "NEW LIFE HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "VANI NURSING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "BETHEL HOSPITAL AND WOMENS CLINIC", category: "Specialty", specialty: "Women's Healthcare" },
    { name: "LAKSHAYA HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "MADHU HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "CHRISTUDAS HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "MALINI NURSING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "TAMBARAM MEDICAL CENTER", category: "Medical Center", specialty: "Medical Services" },
    { name: "SRI.T.S.SANTHANAM CENTRE FOR ELDERLY CARE UNIT OF SCARF", category: "Specialty", specialty: "Elderly Care" },
    { name: "BE WELL HOSPITALS PRIVATE LIMITED", category: "General", specialty: "General Healthcare" },
    { name: "A.G.DIABETIC & MULTI SPECIALITY CENTRE", category: "Specialty", specialty: "Diabetes & Multi-Specialty" },
    { name: "P.K.MULTI SPECIALITY HOSPITAL", category: "Multi-Specialty", specialty: "Multi-Specialty Care" },
    { name: "N.S. HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "SUDAR HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "UNITTAS MULTISPECIALITY HOSPITAL PRIVATE LIMITED", category: "Multi-Specialty", specialty: "Multi-Specialty Care" },
    { name: "BALAJI HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "PHILIPS HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "HINDU MISSION HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "S.K. NURSING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "SUNDAR HEALTH CENTRE", category: "Health Center", specialty: "Primary Care" },
    { name: "KASTHURI HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "BABU MATERNITY HOSPITAL", category: "Maternity", specialty: "Maternity Care" },
    { name: "V.N.HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "DEEPAM HOSPITAL AND WELLNESS ENTERPRISES", category: "General", specialty: "General Healthcare & Wellness" },
    { name: "CADENCE CHILDRENS TRUST HOSPITALS", category: "Pediatric", specialty: "Children's Healthcare" },
    { name: "ARC INTERNATIONAL FERTILITY AND RESEARCH CENTRE", category: "Specialty", specialty: "Fertility & Research" },
    { name: "NIRAM HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "SUSRUTHA INTEGRATED FERTILITY MATERNITY AND SURGICAL CENTRE", category: "Specialty", specialty: "Fertility, Maternity & Surgery" },
    { name: "A.G. HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "SRI KUMARAN HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "BETHESDA MEDICAL MISSION", category: "General", specialty: "General Healthcare" },
    { name: "MANO HOSPITALS", category: "General", specialty: "General Healthcare" },
    { name: "MALINI NURSING HOME", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "N.N. HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "JAWAHAR HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "BHAARATH MEDICAL COLLEGE AND HOSPITAL", category: "Medical College", specialty: "Teaching Hospital" },
    { name: "ISWARYA FERTILITY CENTER", category: "Specialty", specialty: "Fertility Care" },
    { name: "KMS HEALTH CENTER PVT LTD", category: "Health Center", specialty: "Primary Care" },
    { name: "JANANI HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "BETHESDA HOSPITAL & CHILD CARE CENTRE", category: "Pediatric", specialty: "General & Children's Healthcare" },
    { name: "JANANI NURSING HOME PVT LTD", category: "Nursing Home", specialty: "Nursing Care" },
    { name: "SINDU HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "MEDICITY MULTI SPECIALITY HOSPITAL PVT LTD", category: "Multi-Specialty", specialty: "Multi-Specialty Care" },
    { name: "K.K. SURGICAL AND PEDIATRIC CENTRE", category: "Specialty", specialty: "Surgery & Pediatrics" },
    { name: "ANNAI THERESA HOSPITALS PVT.LTD", category: "General", specialty: "General Healthcare" },
    { name: "VELIICHAM MULTISPECIALITY HOSPITAL", category: "Multi-Specialty", specialty: "Multi-Specialty Care" },
    { name: "COSH HOSPITAL", category: "General", specialty: "General Healthcare" },
    { name: "ARVIND MALAR CLINIC", category: "Clinic", specialty: "Clinical Services" },
    { name: "CHRISTUDAS ORTHO SPL HOSPITAL", category: "Orthopedic", specialty: "Orthopedic Care" }
  ];

  const categories = [
    { value: 'all', label: isEnglish ? 'All Categories' : 'அனைத்து வகைகள்' },
    { value: 'General', label: isEnglish ? 'General Hospitals' : 'பொது மருத்துவமனைகள்' },
    { value: 'Multi-Specialty', label: isEnglish ? 'Multi-Specialty' : 'பல சிறப்பு' },
    { value: 'Specialty', label: isEnglish ? 'Specialty Care' : 'சிறப்பு சிகிச்சை' },
    { value: 'Nursing Home', label: isEnglish ? 'Nursing Homes' : 'நர்சிங் ஹோம்கள்' },
    { value: 'Pediatric', label: isEnglish ? 'Pediatric' : 'குழந்தைகள் மருத்துவம்' },
    { value: 'Maternity', label: isEnglish ? 'Maternity' : 'மகப்பேறு' },
    { value: 'Medical College', label: isEnglish ? 'Medical Colleges' : 'மருத்துவ கல்லூரிகள்' }
  ];

  const filteredHospitals = hospitals.filter(hospital => {
    const matchesSearch = hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hospital.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || hospital.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleMunicipalHospitalsPDF = () => {
    window.open('/HOSPITAL-1.pdf', '_blank');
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
            <Heart className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Hospitals" : <span className="tamil">மருத்துவமனைகள்</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Comprehensive list of hospitals and healthcare facilities in Tambaram area" 
                : <span className="tamil">தாம்பரம் பகுதியில் உள்ள மருத்துவமனைகள் மற்றும் சுகாதார வசதிகளின் விரிவான பட்டியல்</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Municipal Hospitals Link */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-blue-50 border-l-4 border-l-blue-500 rounded-lg p-6 mb-8"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-blue-800 mb-2">
                    {isEnglish ? "Municipal Hospitals" : <span className="tamil">நகராட்சி மருத்துவமனைகள்</span>}
                  </h2>
                  <p className="text-blue-700">
                    {isEnglish 
                      ? "Official list of municipal hospitals and healthcare facilities" 
                      : <span className="tamil">நகராட்சி மருத்துவமனைகள் மற்றும் சுகாதார வசதிகளின் அதிகாரப்பூர்வ பட்டியல்</span>}
                  </p>
                </div>
                <button
                  onClick={handleMunicipalHospitalsPDF}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center"
                >
                  <Download size={16} className="mr-2" />
                  {isEnglish ? "View PDF" : <span className="tamil">PDF பார்க்கவும்</span>}
                </button>
              </div>
            </motion.div>

            {/* Search and Filter */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isEnglish ? "Search Hospitals" : <span className="tamil">மருத்துவமனைகளைத் தேடுங்கள்</span>}
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder={isEnglish ? "Search by hospital name or specialty..." : "மருத்துவமனை பெயர் அல்லது சிறப்பு மூலம் தேடுங்கள்..."}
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
              
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  {isEnglish 
                    ? `Showing ${filteredHospitals.length} of ${hospitals.length} hospitals` 
                    : <span className="tamil">{hospitals.length} மருத்துவமனைகளில் {filteredHospitals.length} காட்டப்படுகிறது</span>}
                </p>
              </div>
            </div>

            {/* Hospitals Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredHospitals.map((hospital, index) => (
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
                        {hospital.name}
                      </h3>
                      <div className="flex items-center mb-2">
                        <Building size={16} className="text-primary-600 mr-2" />
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          hospital.category === 'General' ? 'bg-blue-100 text-blue-800' :
                          hospital.category === 'Multi-Specialty' ? 'bg-green-100 text-green-800' :
                          hospital.category === 'Specialty' ? 'bg-purple-100 text-purple-800' :
                          hospital.category === 'Nursing Home' ? 'bg-orange-100 text-orange-800' :
                          hospital.category === 'Pediatric' ? 'bg-pink-100 text-pink-800' :
                          hospital.category === 'Maternity' ? 'bg-rose-100 text-rose-800' :
                          hospital.category === 'Medical College' ? 'bg-indigo-100 text-indigo-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {hospital.category}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">
                        {hospital.specialty}
                      </p>
                    </div>
                    <Heart className="text-red-500 flex-shrink-0 ml-2" size={20} />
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
            {filteredHospitals.length === 0 && (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <Heart size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {isEnglish ? "No Hospitals Found" : <span className="tamil">மருத்துவமனைகள் எதுவும் கிடைக்கவில்லை</span>}
                </h3>
                <p className="text-gray-600">
                  {isEnglish 
                    ? "Try adjusting your search criteria or filter options." 
                    : <span className="tamil">உங்கள் தேடல் அளவுகோல்கள் அல்லது வடிகட்டி விருப்பங்களை சரிசெய்ய முயற்சிக்கவும்.</span>}
                </p>
              </div>
            )}

            {/* Emergency Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-12 bg-red-50 border-l-4 border-l-red-500 rounded-lg p-6"
            >
              <h3 className="text-xl font-bold text-red-800 mb-4">
                {isEnglish ? "Emergency Medical Services" : <span className="tamil">அவசர மருத்துவ சேவைகள்</span>}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <Phone className="text-red-600 mx-auto mb-2" size={24} />
                  <p className="font-bold text-red-800">108</p>
                  <p className="text-red-700 text-sm">
                    {isEnglish ? "Ambulance Service" : <span className="tamil">ஆம்புலன்ஸ் சேவை</span>}
                  </p>
                </div>
                <div className="text-center">
                  <Heart className="text-red-600 mx-auto mb-2" size={24} />
                  <p className="font-bold text-red-800">104</p>
                  <p className="text-red-700 text-sm">
                    {isEnglish ? "Health Helpline" : <span className="tamil">சுகாதார உதவி எண்</span>}
                  </p>
                </div>
                <div className="text-center">
                  <Building className="text-red-600 mx-auto mb-2" size={24} />
                  <p className="font-bold text-red-800">044-22382400</p>
                  <p className="text-red-700 text-sm">
                    {isEnglish ? "Govt. Hospital Chrompet" : <span className="tamil">அரசு மருத்துவமனை குரோம்பேட்</span>}
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Hospitals;