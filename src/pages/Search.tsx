import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search as SearchIcon, FileText, Download, Eye, Calendar } from 'lucide-react';

const Search = ({ isEnglish }: { isEnglish: boolean }) => {
  const [searchType, setSearchType] = useState('property');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      // Mock search results
      const mockResults = [
        {
          id: 'PROP001',
          ownerName: 'John Doe',
          address: '123 Main Street, Tambaram',
          taxAmount: '₹12,500',
          status: 'Paid',
          lastPayment: '2024-12-15'
        },
        {
          id: 'PROP002',
          ownerName: 'Jane Smith',
          address: '456 Oak Avenue, Tambaram',
          taxAmount: '₹8,750',
          status: 'Pending',
          lastPayment: '2024-06-10'
        }
      ];
      
      setSearchResults(mockResults);
      setIsSearching(false);
    }, 1500);
  };

  return (
    <div>
      <div className="bg-primary-800 py-12">
        <div className="container-custom">
          <h1 className="text-3xl font-bold text-white flex items-center">
            <SearchIcon className="mr-3" />
            {isEnglish ? "Property Search" : <span className="tamil">சொத்து தேடல்</span>}
          </h1>
          <p className="text-white/80 mt-2">
            {isEnglish 
              ? "Search for property details, tax information, and payment history" 
              : <span className="tamil">சொத்து விவரங்கள், வரி தகவல் மற்றும் கட்டண வரலாற்றைத் தேடுங்கள்</span>}
          </p>
        </div>
      </div>
      
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* Search Form */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold text-primary-800 mb-6">
                {isEnglish ? "Search Properties" : <span className="tamil">சொத்துகளைத் தேடுங்கள்</span>}
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isEnglish ? "Search By" : <span className="tamil">இதன் மூலம் தேடுங்கள்</span>}
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="property"
                        checked={searchType === 'property'}
                        onChange={(e) => setSearchType(e.target.value)}
                        className="mr-2"
                      />
                      <span>
                        {isEnglish ? "Property ID" : <span className="tamil">சொத்து ஐடி</span>}
                      </span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="owner"
                        checked={searchType === 'owner'}
                        onChange={(e) => setSearchType(e.target.value)}
                        className="mr-2"
                      />
                      <span>
                        {isEnglish ? "Owner Name" : <span className="tamil">உரிமையாளர் பெயர்</span>}
                      </span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="mobile"
                        checked={searchType === 'mobile'}
                        onChange={(e) => setSearchType(e.target.value)}
                        className="mr-2"
                      />
                      <span>
                        {isEnglish ? "Mobile Number" : <span className="tamil">மொபைல் எண்</span>}
                      </span>
                    </label>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {searchType === 'property' && (isEnglish ? "Enter Property ID" : <span className="tamil">சொத்து ஐடியை உள்ளிடவும்</span>)}
                    {searchType === 'owner' && (isEnglish ? "Enter Owner Name" : <span className="tamil">உரிமையாளர் பெயரை உள்ளிடவும்</span>)}
                    {searchType === 'mobile' && (isEnglish ? "Enter Mobile Number" : <span className="tamil">மொபைல் எண்ணை உள்ளிடவும்</span>)}
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={
                        searchType === 'property' 
                          ? (isEnglish ? "e.g., PROP001" : "உதா., PROP001")
                          : searchType === 'owner'
                          ? (isEnglish ? "e.g., John Doe" : "உதா., ஜான் டோ")
                          : (isEnglish ? "e.g., 9876543210" : "உதா., 9876543210")
                      }
                      className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <button
                      onClick={handleSearch}
                      disabled={isSearching || !searchQuery.trim()}
                      className="btn btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSearching ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          {isEnglish ? "Searching..." : <span className="tamil">தேடுகிறது...</span>}
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <SearchIcon size={16} className="mr-2" />
                          {isEnglish ? "Search" : <span className="tamil">தேடுங்கள்</span>}
                        </div>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Search Results */}
            {searchResults.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h3 className="text-xl font-bold text-primary-800 mb-4">
                  {isEnglish ? "Search Results" : <span className="tamil">தேடல் முடிவுகள்</span>}
                  <span className="text-sm font-normal text-gray-600 ml-2">
                    ({searchResults.length} {isEnglish ? "results found" : <span className="tamil">முடிவுகள் கண்டுபிடிக்கப்பட்டன</span>})
                  </span>
                </h3>
                
                {searchResults.map((result, index) => (
                  <motion.div
                    key={result.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-lg shadow-md p-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-1">
                          {isEnglish ? "Property ID" : <span className="tamil">சொத்து ஐடி</span>}
                        </h4>
                        <p className="text-primary-800 font-bold">{result.id}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-1">
                          {isEnglish ? "Owner Name" : <span className="tamil">உரிமையாளர் பெயர்</span>}
                        </h4>
                        <p className="text-gray-800">{result.ownerName}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-1">
                          {isEnglish ? "Address" : <span className="tamil">முகவரி</span>}
                        </h4>
                        <p className="text-gray-800 text-sm">{result.address}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-1">
                          {isEnglish ? "Tax Amount" : <span className="tamil">வரி தொகை</span>}
                        </h4>
                        <p className="text-lg font-bold text-primary-600">{result.taxAmount}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-1">
                          {isEnglish ? "Status" : <span className="tamil">நிலை</span>}
                        </h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          result.status === 'Paid' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {result.status === 'Paid' 
                            ? (isEnglish ? "Paid" : <span className="tamil">செலுத்தப்பட்டது</span>)
                            : (isEnglish ? "Pending" : <span className="tamil">நிலுவையில்</span>)}
                        </span>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-1">
                          {isEnglish ? "Last Payment" : <span className="tamil">கடைசி கட்டணம்</span>}
                        </h4>
                        <div className="flex items-center text-gray-600">
                          <Calendar size={14} className="mr-1" />
                          <span className="text-sm">{result.lastPayment}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-200 flex gap-3">
                      <button className="btn btn-primary flex items-center">
                        <Eye size={16} className="mr-2" />
                        {isEnglish ? "View Details" : <span className="tamil">விவரங்களைப் பார்க்கவும்</span>}
                      </button>
                      <button className="btn btn-outline flex items-center">
                        <FileText size={16} className="mr-2" />
                        {isEnglish ? "Tax Statement" : <span className="tamil">வரி அறிக்கை</span>}
                      </button>
                      <button className="btn btn-outline flex items-center">
                        <Download size={16} className="mr-2" />
                        {isEnglish ? "Download Receipt" : <span className="tamil">ரசீதைப் பதிவிறக்கவும்</span>}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
            
            {/* No Results */}
            {searchResults.length === 0 && searchQuery && !isSearching && (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <SearchIcon size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {isEnglish ? "No Results Found" : <span className="tamil">முடிவுகள் எதுவும் கிடைக்கவில்லை</span>}
                </h3>
                <p className="text-gray-600">
                  {isEnglish 
                    ? "Please check your search criteria and try again." 
                    : <span className="tamil">உங்கள் தேடல் அளவுகோல்களைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.</span>}
                </p>
              </div>
            )}
            
            {/* Search Tips */}
            <div className="bg-white rounded-lg shadow-md p-6 mt-8">
              <h3 className="text-lg font-bold text-primary-800 mb-4">
                {isEnglish ? "Search Tips" : <span className="tamil">தேடல் குறிப்புகள்</span>}
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>
                    {isEnglish 
                      ? "Property ID format: PROP followed by numbers (e.g., PROP001)" 
                      : <span className="tamil">சொத்து ஐடி வடிவம்: PROP அதைத் தொடர்ந்து எண்கள் (உதா., PROP001)</span>}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>
                    {isEnglish 
                      ? "Enter the complete mobile number with 10 digits" 
                      : <span className="tamil">10 இலக்கங்களுடன் முழுமையான மொபைல் எண்ணை உள்ளிடவும்</span>}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>
                    {isEnglish 
                      ? "Owner name search is case-insensitive" 
                      : <span className="tamil">உரிமையாளர் பெயர் தேடல் எழுத்து வகையை பொருட்படுத்தாது</span>}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>
                    {isEnglish 
                      ? "For assistance, contact our helpline at 18004254355" 
                      : <span className="tamil">உதவிக்கு, எங்கள் உதவி எண் 18004254355 ஐ தொடர்பு கொள்ளுங்கள்</span>}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Search;