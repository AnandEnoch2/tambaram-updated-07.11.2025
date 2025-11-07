import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building, Search, Phone, MapPin, Utensils, Bed } from 'lucide-react';

const Hotels = ({ isEnglish }: { isEnglish: boolean }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const boardingLodging = [
    {
      slNo: 1,
      name: "HOTEL HENKALA",
      address: "60-A, Rajaji Road, Tambaram West, Chennai-45.",
      phone: "Phone: 22266500, 22266367. Fax: 91-44-22266518",
      rooms: "–"
    },
    {
      slNo: 2,
      name: "BHATS HOTEL",
      address: "34, Shanmugam Road, West Tambaram, Chennai-45.",
      phone: "22367587",
      rooms: "–"
    },
    {
      slNo: 3,
      name: "HOTEL PARKWAY",
      address: "52, Rajaji Road, West Tambaram, Chennai – 45.",
      phone: "22266023, 22265768",
      rooms: "16"
    },
    {
      slNo: 4,
      name: "ARUNA NATARAJ LODGE",
      address: "No. 9, Rajaji Road, Tambaram, Chennai-600 045.",
      phone: "22264966",
      rooms: "–"
    }
  ];

  const vegetarianHotels = [
    {
      slNo: 1,
      name: "HOTEL VASANTHA BHAVAN",
      address: "G.S.T. Road, New Post Office, Tambaram West, Chennai – 45.",
      specialty: "High Class Vegetarian Restaurant A/C. For Delicious Food items Outdoor Catering and Party Orders Undertaken.",
      phone: "22264441, 22264442"
    }
  ];

  const nonVegetarianHotels = [
    {
      slNo: 1,
      name: "HOTEL ARASAMPATTI",
      address: "Duraisamy Reddy st.",
      specialty: "High Class Non-Vegetarian Restaurant A/c.",
      phone: "–"
    },
    {
      slNo: 2,
      name: "HOTEL LIONS INDIA",
      address: "MUDICHUR ROAD, TAMBARAM, CHENNAI-45",
      specialty: "High Class Non-Vegetarian Restaurant A/c.",
      phone: "–"
    }
  ];

  const categories = [
    { value: 'all', label: isEnglish ? 'All Categories' : 'அனைத்து வகைகள்' },
    { value: 'boarding', label: isEnglish ? 'Boarding & Lodging' : 'தங்குமிடம் & உணவு' },
    { value: 'vegetarian', label: isEnglish ? 'Vegetarian Restaurants' : 'சைவ உணவகங்கள்' },
    { value: 'non-vegetarian', label: isEnglish ? 'Non-Vegetarian Restaurants' : 'அசைவ உணவகங்கள்' }
  ];

  const allHotels = [
    ...boardingLodging.map(hotel => ({ ...hotel, category: 'boarding', type: 'Boarding & Lodging' })),
    ...vegetarianHotels.map(hotel => ({ ...hotel, category: 'vegetarian', type: 'Vegetarian Restaurant' })),
    ...nonVegetarianHotels.map(hotel => ({ ...hotel, category: 'non-vegetarian', type: 'Non-Vegetarian Restaurant' }))
  ];

  const filteredHotels = allHotels.filter(hotel => {
    const matchesSearch = hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hotel.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || hotel.category === selectedCategory;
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
            <Building className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Hotels & Restaurants" : <span className="tamil">ஹோட்டல்கள் & உணவகங்கள்</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Complete directory of hotels, lodging facilities, and restaurants in Tambaram area" 
                : <span className="tamil">தாம்பரம் பகுதியில் உள்ள ஹோட்டல்கள், தங்குமிட வசதிகள் மற்றும் உணவகங்களின் முழுமையான அடைவு</span>}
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
                    {isEnglish ? "Search Hotels & Restaurants" : <span className="tamil">ஹோட்டல்கள் & உணவகங்களைத் தேடுங்கள்</span>}
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder={isEnglish ? "Search by name or address..." : "பெயர் அல்லது முகவரி மூலம் தேடுங்கள்..."}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isEnglish ? "Filter by Category" : <span className="tamil">வகை மூலம் வடிகட்டுங்கள்</span>}
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    {categories.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="mt-4">
                <p className="text-sm text-gray-600">
                  {isEnglish 
                    ? `Showing ${filteredHotels.length} of ${allHotels.length} establishments` 
                    : <span className="tamil">{allHotels.length} நிறுவனங்களில் {filteredHotels.length} காட்டப்படுகிறது</span>}
                </p>
              </div>
            </div>

            {/* Boarding & Lodging Section */}
            {(selectedCategory === 'all' || selectedCategory === 'boarding') && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center">
                  <Bed className="mr-3" />
                  {isEnglish ? "Boarding & Lodging" : <span className="tamil">தங்குமிடம் & உணவு</span>}
                </h2>
                
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead className="bg-blue-600 text-white">
                        <tr>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "S.No." : <span className="tamil">வ.எண்</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Name Of The Hotel" : <span className="tamil">ஹோட்டலின் பெயர்</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Address" : <span className="tamil">முகவரி</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Telephone Number" : <span className="tamil">தொலைபேசி எண்</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "No.Of Rooms" : <span className="tamil">அறைகளின் எண்ணிக்கை</span>}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {boardingLodging
                          .filter(hotel => 
                            selectedCategory === 'all' || selectedCategory === 'boarding'
                          )
                          .filter(hotel => 
                            hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            hotel.address.toLowerCase().includes(searchTerm.toLowerCase())
                          )
                          .map((hotel, index) => (
                          <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="border border-gray-300 px-4 py-3 text-center font-medium">
                              {hotel.slNo}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 font-medium text-primary-800">
                              {hotel.name}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 text-gray-700">
                              {hotel.address}
                            </td>
                            <td className="border border-gray-300 px-4 py-3">
                              {hotel.phone !== '–' ? (
                                <div className="flex items-center text-blue-600">
                                  <Phone size={14} className="mr-1" />
                                  <span className="text-sm">{hotel.phone}</span>
                                </div>
                              ) : (
                                <span className="text-gray-500">–</span>
                              )}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 text-center">
                              {hotel.rooms}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Vegetarian Restaurants Section */}
            {(selectedCategory === 'all' || selectedCategory === 'vegetarian') && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center">
                  <Utensils className="mr-3" />
                  {isEnglish ? "Vegetarian Restaurants" : <span className="tamil">சைவ உணவகங்கள்</span>}
                </h2>
                
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead className="bg-green-600 text-white">
                        <tr>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "S.No" : <span className="tamil">வ.எண்</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Name of Hotel" : <span className="tamil">ஹோட்டலின் பெயர்</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Address" : <span className="tamil">முகவரி</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Specialty" : <span className="tamil">சிறப்பு</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Telephone Number" : <span className="tamil">தொலைபேசி எண்</span>}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {vegetarianHotels
                          .filter(hotel => 
                            selectedCategory === 'all' || selectedCategory === 'vegetarian'
                          )
                          .filter(hotel => 
                            hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            hotel.address.toLowerCase().includes(searchTerm.toLowerCase())
                          )
                          .map((hotel, index) => (
                          <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="border border-gray-300 px-4 py-3 text-center font-medium">
                              {hotel.slNo}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 font-medium text-primary-800">
                              {hotel.name}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 text-gray-700">
                              {hotel.address}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 text-gray-700 text-sm">
                              {hotel.specialty}
                            </td>
                            <td className="border border-gray-300 px-4 py-3">
                              <div className="flex items-center text-blue-600">
                                <Phone size={14} className="mr-1" />
                                <span className="text-sm">{hotel.phone}</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Non-Vegetarian Restaurants Section */}
            {(selectedCategory === 'all' || selectedCategory === 'non-vegetarian') && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center">
                  <Utensils className="mr-3" />
                  {isEnglish ? "Non-Vegetarian Restaurants" : <span className="tamil">அசைவ உணவகங்கள்</span>}
                </h2>
                
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead className="bg-orange-600 text-white">
                        <tr>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "S.No" : <span className="tamil">வ.எண்</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Name of Hotel" : <span className="tamil">ஹோட்டலின் பெயர்</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Address" : <span className="tamil">முகவரி</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Specialty" : <span className="tamil">சிறப்பு</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Telephone Number" : <span className="tamil">தொலைபேசி எண்</span>}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {nonVegetarianHotels
                          .filter(hotel => 
                            selectedCategory === 'all' || selectedCategory === 'non-vegetarian'
                          )
                          .filter(hotel => 
                            hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            hotel.address.toLowerCase().includes(searchTerm.toLowerCase())
                          )
                          .map((hotel, index) => (
                          <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="border border-gray-300 px-4 py-3 text-center font-medium">
                              {hotel.slNo}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 font-medium text-primary-800">
                              {hotel.name}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 text-gray-700">
                              {hotel.address}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 text-gray-700 text-sm">
                              {hotel.specialty}
                            </td>
                            <td className="border border-gray-300 px-4 py-3">
                              {hotel.phone !== '–' ? (
                                <div className="flex items-center text-blue-600">
                                  <Phone size={14} className="mr-1" />
                                  <span className="text-sm">{hotel.phone}</span>
                                </div>
                              ) : (
                                <span className="text-gray-500">–</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* No Results */}
            {filteredHotels.length === 0 && (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <Building size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {isEnglish ? "No Hotels Found" : <span className="tamil">ஹோட்டல்கள் எதுவும் கிடைக்கவில்லை</span>}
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
                {isEnglish ? "Important Information" : <span className="tamil">முக்கியமான தகவல்</span>}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "For Visitors:" : <span className="tamil">பார்வையாளர்களுக்கு:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "It's recommended to call ahead for room availability and reservations" 
                          : <span className="tamil">அறை கிடைக்கும் தன்மை மற்றும் முன்பதிவுகளுக்கு முன்கூட்டியே அழைக்க பரிந்துரைக்கப்படுகிறது</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Prices and amenities may vary, please confirm directly with the hotel" 
                          : <span className="tamil">விலைகள் மற்றும் வசதிகள் மாறுபடலாம், தயவுசெய்து ஹோட்டலுடன் நேரடியாக உறுதிப்படுத்தவும்</span>}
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
                        {isEnglish ? "Tourism Information:" : <span className="tamil">சுற்றுலா தகவல்:</span>}
                      </span>
                    </p>
                    <p>
                      {isEnglish ? "Phone: 1363 (Tourist Helpline)" : "தொலைபேசி: 1363 (சுற்றுலா உதவி எண்)"}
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

export default Hotels;