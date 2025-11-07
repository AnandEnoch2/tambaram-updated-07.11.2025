import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator as CalcIcon, Info, Download } from 'lucide-react';

const Calculator = ({ isEnglish }: { isEnglish: boolean }) => {
  const [propertyType, setPropertyType] = useState('residential');
  const [area, setArea] = useState('');
  const [location, setLocation] = useState('');
  const [construction, setConstruction] = useState('');
  const [age, setAge] = useState('');
  const [calculatedTax, setCalculatedTax] = useState<number | null>(null);

  const calculateTax = () => {
    if (!area || !location || !construction || !age) return;
    
    // Mock calculation logic
    const baseRate = propertyType === 'residential' ? 12 : 18;
    const locationMultiplier = location === 'prime' ? 1.5 : location === 'commercial' ? 1.3 : 1;
    const constructionMultiplier = construction === 'rcc' ? 1.2 : construction === 'semi-pucca' ? 0.8 : 1;
    const ageMultiplier = parseInt(age) > 20 ? 0.8 : parseInt(age) > 10 ? 0.9 : 1;
    
    const tax = parseInt(area) * baseRate * locationMultiplier * constructionMultiplier * ageMultiplier;
    setCalculatedTax(Math.round(tax));
  };

  return (
    <div>
      <div className="bg-primary-800 py-12">
        <div className="container-custom">
          <h1 className="text-3xl font-bold text-white flex items-center">
            <CalcIcon className="mr-3" />
            {isEnglish ? "Property Tax Calculator" : <span className="tamil">சொத்து வரி கணிப்பான்</span>}
          </h1>
          <p className="text-white/80 mt-2">
            {isEnglish 
              ? "Calculate your estimated property tax based on property details" 
              : <span className="tamil">சொத்து விவரங்களின் அடிப்படையில் உங்கள் மதிப்பிடப்பட்ட சொத்து வரியை கணக்கிடுங்கள்</span>}
          </p>
        </div>
      </div>
      
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Calculator Form */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-primary-800 mb-6">
                  {isEnglish ? "Property Details" : <span className="tamil">சொத்து விவரங்கள்</span>}
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {isEnglish ? "Property Type" : <span className="tamil">சொத்து வகை</span>}
                    </label>
                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="residential">
                        {isEnglish ? "Residential" : "குடியிருப்பு"}
                      </option>
                      <option value="commercial">
                        {isEnglish ? "Commercial" : "வணிக"}
                      </option>
                      <option value="industrial">
                        {isEnglish ? "Industrial" : "தொழில்துறை"}
                      </option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {isEnglish ? "Built-up Area (sq.ft)" : <span className="tamil">கட்டப்பட்ட பகுதி (சதுர அடி)</span>}
                    </label>
                    <input
                      type="number"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder={isEnglish ? "Enter area in sq.ft" : "சதுர அடியில் பகுதியை உள்ளிடவும்"}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {isEnglish ? "Location Category" : <span className="tamil">இருப்பிட வகை</span>}
                    </label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">
                        {isEnglish ? "Select location category" : "இருப்பிட வகையைத் தேர்ந்தெடுக்கவும்"}
                      </option>
                      <option value="prime">
                        {isEnglish ? "Prime Location" : "முதன்மை இருப்பிடம்"}
                      </option>
                      <option value="commercial">
                        {isEnglish ? "Commercial Area" : "வணிக பகுதி"}
                      </option>
                      <option value="residential">
                        {isEnglish ? "Residential Area" : "குடியிருப்பு பகுதி"}
                      </option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {isEnglish ? "Construction Type" : <span className="tamil">கட்டுமான வகை</span>}
                    </label>
                    <select
                      value={construction}
                      onChange={(e) => setConstruction(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">
                        {isEnglish ? "Select construction type" : "கட்டுமான வகையைத் தேர்ந்தெடுக்கவும்"}
                      </option>
                      <option value="rcc">
                        {isEnglish ? "RCC Structure" : "RCC கட்டமைப்பு"}
                      </option>
                      <option value="pucca">
                        {isEnglish ? "Pucca Construction" : "பக்கா கட்டுமானம்"}
                      </option>
                      <option value="semi-pucca">
                        {isEnglish ? "Semi-Pucca" : "அரை-பக்கா"}
                      </option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {isEnglish ? "Age of Building (years)" : <span className="tamil">கட்டிடத்தின் வயது (ஆண்டுகள்)</span>}
                    </label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder={isEnglish ? "Enter building age" : "கட்டிடத்தின் வயதை உள்ளிடவும்"}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  
                  <button
                    onClick={calculateTax}
                    className="w-full btn btn-primary py-3"
                  >
                    {isEnglish ? "Calculate Tax" : <span className="tamil">வரியை கணக்கிடுங்கள்</span>}
                  </button>
                </div>
              </div>
              
              {/* Results */}
              <div className="space-y-6">
                {calculatedTax && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-lg shadow-md p-6"
                  >
                    <h3 className="text-xl font-bold text-primary-800 mb-4">
                      {isEnglish ? "Calculated Tax" : <span className="tamil">கணக்கிடப்பட்ட வரி</span>}
                    </h3>
                    
                    <div className="bg-primary-50 p-6 rounded-lg text-center">
                      <p className="text-sm text-primary-600 mb-2">
                        {isEnglish ? "Annual Property Tax" : <span className="tamil">வருடாந்திர சொத்து வரி</span>}
                      </p>
                      <p className="text-3xl font-bold text-primary-800">
                        ₹{calculatedTax.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-600 mt-2">
                        {isEnglish ? "Half-yearly: " : <span className="tamil">அரையாண்டு: </span>}
                        ₹{Math.round(calculatedTax / 2).toLocaleString()}
                      </p>
                    </div>
                    
                    <div className="mt-4 flex gap-3">
                      <button className="btn btn-primary flex-1">
                        {isEnglish ? "Pay Now" : <span className="tamil">இப்போது செலுத்துங்கள்</span>}
                      </button>
                      <button className="btn btn-outline flex items-center">
                        <Download size={16} className="mr-2" />
                        {isEnglish ? "Download" : <span className="tamil">பதிவிறக்கம்</span>}
                      </button>
                    </div>
                  </motion.div>
                )}
                
                {/* Information */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center mb-4">
                    <Info className="text-primary-600 mr-2" />
                    <h3 className="text-lg font-bold text-primary-800">
                      {isEnglish ? "Important Information" : <span className="tamil">முக்கியமான தகவல்</span>}
                    </h3>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span>
                        {isEnglish 
                          ? "This is an estimated calculation. Actual tax may vary based on official assessment." 
                          : <span className="tamil">இது ஒரு மதிப்பிடப்பட்ட கணக்கீடு. உத்தியோகபூர்வ மதிப்பீட்டின் அடிப்படையில் உண்மையான வரி மாறுபடலாம்.</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span>
                        {isEnglish 
                          ? "Property tax is calculated based on Annual Rental Value (ARV) method." 
                          : <span className="tamil">சொத்து வரி வருடாந்திர வாடகை மதிப்பு (ARV) முறையின் அடிப்படையில் கணக்கிடப்படுகிறது.</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span>
                        {isEnglish 
                          ? "Early payment discount of 5% is available if paid before due date." 
                          : <span className="tamil">காலக்கெடுவுக்கு முன் செலுத்தினால் 5% முன்கூட்டியே கட்டணம் தள்ளுபடி கிடைக்கும்.</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span>
                        {isEnglish 
                          ? "Penalty of 2% per month applies for late payments." 
                          : <span className="tamil">தாமதமான கட்டணங்களுக்கு மாதத்திற்கு 2% அபராதம் பொருந்தும்.</span>}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Calculator;