import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Search, MapPin, Store } from 'lucide-react';

const ShoppingCenter = ({ isEnglish }: { isEnglish: boolean }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const stores = [
    { name: "Rajan Fancy Store", address: "Shanmugam Road, Tambaram", category: "stores" },
    { name: "Roja Store", address: "Rajajai Road, Tambaram", category: "stores" },
    { name: "Food World", address: "MK Reddy Street, Tambaram", category: "stores" },
    { name: "Sriram Cards", address: "13-Rajaji Road, Tambaram", category: "stores" },
    { name: "Trinethra Departmental Store", address: "Rajaji Road, Tambaram", category: "stores" },
    { name: "Win To Win Departmental", address: "Rajaji Road, Tambaram", category: "stores" },
    { name: "Furn City Furniture", address: "Shivashanmugam Street, Tambaram", category: "stores" },
    { name: "PRR and Sons", address: "MK Reddy Street, Tambaram", category: "stores" }
  ];

  const textiles = [
    { name: "Raja Store", address: "Shanmugam Road, Tambaram", category: "textiles" },
    { name: "Jeans Park", address: "Rajaji Road, Tambaram", category: "textiles" },
    { name: "Latha Textiles", address: "Shanmugam Road, Tambaram", category: "textiles" },
    { name: "Tamil Nadu Textiles", address: "Shanmugam Road, Tambaram", category: "textiles" },
    { name: "Kishkintha Textiles", address: "Shanmugam Road, Tambaram", category: "textiles" },
    { name: "Poompukar Textiles", address: "Ramasamy Street, Tambaram", category: "textiles" },
    { name: "Santhosh Textile", address: "Velachery Road, Tambaram East", category: "textiles" },
    { name: "Dolphine Textile", address: "Rajaji Road, Tambaram", category: "textiles" },
    { name: "LNC Textile", address: "Mudichur Road, Tambaram", category: "textiles" }
  ];

  const allShops = [...stores, ...textiles];

  const categories = [
    { value: 'all', label: isEnglish ? 'All Categories' : 'அனைத்து வகைகள்' },
    { value: 'stores', label: isEnglish ? 'Stores' : 'கடைகள்' },
    { value: 'textiles', label: isEnglish ? 'Textiles' : 'ஜவுளி' }
  ];

  const filteredShops = allShops.filter(shop => {
    const matchesSearch = shop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         shop.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || shop.category === selectedCategory;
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
            <ShoppingBag className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Shopping Center" : <span className="tamil">ஷாப்பிங் சென்டர்</span>}
            </h1>
            <h2 className="text-2xl font-semibold text-white/90 mb-4">
              {isEnglish ? "Shopping Centers, Markets" : <span className="tamil">ஷாப்பிங் சென்டர்கள், சந்தைகள்</span>}
            </h2>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Discover the best shopping destinations in Tambaram including departmental stores, textiles, and specialty shops." 
                : <span className="tamil">டிபார்ட்மென்டல் ஸ்டோர்கள், ஜவுளி மற்றும் சிறப்பு கடைகள் உட்பட தாம்பரத்தில் உள்ள சிறந்த ஷாப்பிங் இடங்களைக் கண்டறியுங்கள்.</span>}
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
                    {isEnglish ? "Search Shops" : <span className="tamil">கடைகளைத் தேடுங்கள்</span>}
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder={isEnglish ? "Search by shop name or address..." : "கடை பெயர் அல்லது முகவரி மூலம் தேடுங்கள்..."}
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
                    ? `Showing ${filteredShops.length} of ${allShops.length} shops` 
                    : <span className="tamil">{allShops.length} கடைகளில் {filteredShops.length} காட்டப்படுகிறது</span>}
                </p>
              </div>
            </div>

            {/* Stores Section */}
            {(selectedCategory === 'all' || selectedCategory === 'stores') && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center">
                  <Store className="mr-3" />
                  {isEnglish ? "Name of the Stores" : <span className="tamil">கடைகளின் பெயர்</span>}
                </h2>
                
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead className="bg-blue-600 text-white">
                        <tr>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Name of the Stores" : <span className="tamil">கடைகளின் பெயர்</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Address" : <span className="tamil">முகவரி</span>}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {stores
                          .filter(store => 
                            selectedCategory === 'all' || selectedCategory === 'stores'
                          )
                          .filter(store => 
                            store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            store.address.toLowerCase().includes(searchTerm.toLowerCase())
                          )
                          .map((store, index) => (
                          <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="border border-gray-300 px-4 py-3 font-medium text-primary-800">
                              {store.name}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 text-gray-700">
                              {store.address}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Textiles Section */}
            {(selectedCategory === 'all' || selectedCategory === 'textiles') && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center">
                  <ShoppingBag className="mr-3" />
                  {isEnglish ? "Textiles" : <span className="tamil">ஜவுளி</span>}
                </h2>
                
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead className="bg-green-600 text-white">
                        <tr>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Textiles" : <span className="tamil">ஜவுளி</span>}
                          </th>
                          <th className="border border-gray-300 px-4 py-3 text-left">
                            {isEnglish ? "Address" : <span className="tamil">முகவரி</span>}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {textiles
                          .filter(textile => 
                            selectedCategory === 'all' || selectedCategory === 'textiles'
                          )
                          .filter(textile => 
                            textile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            textile.address.toLowerCase().includes(searchTerm.toLowerCase())
                          )
                          .map((textile, index) => (
                          <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="border border-gray-300 px-4 py-3 font-medium text-primary-800">
                              {textile.name}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 text-gray-700">
                              {textile.address}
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
            {filteredShops.length === 0 && (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <ShoppingBag size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {isEnglish ? "No Shops Found" : <span className="tamil">கடைகள் எதுவும் கிடைக்கவில்லை</span>}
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
                {isEnglish ? "Shopping Information" : <span className="tamil">ஷாப்பிங் தகவல்</span>}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "Shopping Areas:" : <span className="tamil">ஷாப்பிங் பகுதிகள்:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Rajaji Road - Main shopping street with various stores" 
                          : <span className="tamil">ராஜாஜி சாலை - பல்வேறு கடைகளுடன் கூடிய முக்கிய ஷாப்பிங் தெரு</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Shanmugam Road - Textile and clothing stores" 
                          : <span className="tamil">ஷண்முகம் சாலை - ஜவுளி மற்றும் ஆடை கடைகள்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "MK Reddy Street - Departmental stores and food outlets" 
                          : <span className="tamil">MK ரெட்டி தெரு - டிபார்ட்மென்டல் ஸ்டோர்கள் மற்றும் உணவு விற்பனை நிலையங்கள்</span>}
                      </span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "Shopping Tips:" : <span className="tamil">ஷாப்பிங் குறிப்புகள்:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Most shops are open from 10 AM to 9 PM" 
                          : <span className="tamil">பெரும்பாலான கடைகள் காலை 10 மணி முதல் இரவு 9 மணி வரை திறந்திருக்கும்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Bargaining is common in local markets" 
                          : <span className="tamil">உள்ளூர் சந்தைகளில் பேரம் பேசுவது பொதுவானது</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Many stores accept digital payments" 
                          : <span className="tamil">பல கடைகள் டிஜிட்டல் கட்டணங்களை ஏற்றுக்கொள்கின்றன</span>}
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

export default ShoppingCenter;