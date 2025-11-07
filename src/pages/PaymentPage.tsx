import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Shield, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PaymentPage = ({ isEnglish }: { isEnglish: boolean }) => {
  const [selectedMethod, setSelectedMethod] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    {
      id: 'upi',
      icon: <Smartphone className="h-6 w-6" />,
      title: isEnglish ? "UPI Payment" : <span className="tamil">UPI கட்டணம்</span>,
      description: isEnglish ? "Pay using Google Pay, PhonePe, Paytm" : <span className="tamil">Google Pay, PhonePe, Paytm பயன்படுத்தி செலுத்துங்கள்</span>
    },
    {
      id: 'card',
      icon: <CreditCard className="h-6 w-6" />,
      title: isEnglish ? "Card Payment" : <span className="tamil">கார்டு கட்டணம்</span>,
      description: isEnglish ? "Credit/Debit cards accepted" : <span className="tamil">கிரெடிட்/டெபிட் கார்டுகள் ஏற்கப்படும்</span>
    },
    {
      id: 'netbanking',
      icon: <Shield className="h-6 w-6" />,
      title: isEnglish ? "Net Banking" : <span className="tamil">நெட் பேங்கிங்</span>,
      description: isEnglish ? "Direct bank transfer" : <span className="tamil">நேரடி வங்கி பரிமாற்றம்</span>
    }
  ];

  const handlePayment = () => {
    if (!propertyId || !amount || !selectedMethod) return;
    
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      // Redirect to external payment portal
      window.open('https://tnurbanepay.tn.gov.in', '_blank');
    }, 2000);
  };

  return (
    <div>
      {/* Header */}
      <div className="bg-primary-800 py-12">
        <div className="container-custom">
          <div className="flex items-center mb-4">
            <Link to="/" className="text-white hover:text-accent mr-4">
              <ArrowLeft size={24} />
            </Link>
            <h1 className="text-3xl font-bold text-white flex items-center">
              <CreditCard className="mr-3" />
              {isEnglish ? "Property Tax Payment" : <span className="tamil">சொத்து வரி கட்டணம்</span>}
            </h1>
          </div>
          <p className="text-white/80">
            {isEnglish 
              ? "Secure and convenient online payment for your property tax" 
              : <span className="tamil">உங்கள் சொத்து வரிக்கு பாதுகாப்பான மற்றும் வசதியான ஆன்லைன் கட்டணம்</span>}
          </p>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Payment Form */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-primary-800 mb-6">
                  {isEnglish ? "Payment Details" : <span className="tamil">கட்டண விவரங்கள்</span>}
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {isEnglish ? "Property ID / Assessment Number" : <span className="tamil">சொத்து ஐடி / மதிப்பீட்டு எண்</span>}
                    </label>
                    <input
                      type="text"
                      value={propertyId}
                      onChange={(e) => setPropertyId(e.target.value)}
                      placeholder={isEnglish ? "Enter your property ID" : "உங்கள் சொத்து ஐடியை உள்ளிடவும்"}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {isEnglish ? "Amount to Pay (₹)" : <span className="tamil">செலுத்த வேண்டிய தொகை (₹)</span>}
                    </label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder={isEnglish ? "Enter amount" : "தொகையை உள்ளிடவும்"}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      {isEnglish ? "Select Payment Method" : <span className="tamil">கட்டண முறையைத் தேர்ந்தெடுக்கவும்</span>}
                    </label>
                    <div className="space-y-3">
                      {paymentMethods.map((method) => (
                        <div
                          key={method.id}
                          onClick={() => setSelectedMethod(method.id)}
                          className={`p-4 border rounded-lg cursor-pointer transition-all ${
                            selectedMethod === method.id
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-gray-300 hover:border-primary-300'
                          }`}
                        >
                          <div className="flex items-center">
                            <div className={`mr-3 ${selectedMethod === method.id ? 'text-primary-600' : 'text-gray-500'}`}>
                              {method.icon}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-medium text-gray-800">{method.title}</h3>
                              <p className="text-sm text-gray-600">{method.description}</p>
                            </div>
                            <div className={`w-4 h-4 rounded-full border-2 ${
                              selectedMethod === method.id
                                ? 'border-primary-500 bg-primary-500'
                                : 'border-gray-300'
                            }`}>
                              {selectedMethod === method.id && (
                                <div className="w-full h-full rounded-full bg-white scale-50"></div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handlePayment}
                    disabled={!propertyId || !amount || !selectedMethod || isProcessing}
                    className="w-full btn btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        {isEnglish ? "Processing..." : <span className="tamil">செயலாக்கம்...</span>}
                      </div>
                    ) : (
                      <>
                        {isEnglish ? "Proceed to Payment" : <span className="tamil">கட்டணத்திற்கு செல்லுங்கள்</span>}
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Security & Information */}
              <div className="space-y-6">
                {/* Security Features */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center mb-4">
                    <Shield className="text-green-600 mr-2" />
                    <h3 className="text-lg font-bold text-primary-800">
                      {isEnglish ? "Secure Payment" : <span className="tamil">பாதுகாப்பான கட்டணம்</span>}
                    </h3>
                  </div>
                  
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <CheckCircle size={16} className="text-green-600 mr-2 mt-1 flex-shrink-0" />
                      <span>
                        {isEnglish 
                          ? "256-bit SSL encryption for all transactions" 
                          : <span className="tamil">அனைத்து பரிவர்த்தனைகளுக்கும் 256-பிட் SSL குறியாக்கம்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle size={16} className="text-green-600 mr-2 mt-1 flex-shrink-0" />
                      <span>
                        {isEnglish 
                          ? "PCI DSS compliant payment gateway" 
                          : <span className="tamil">PCI DSS இணக்கமான கட்டண நுழைவாயில்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle size={16} className="text-green-600 mr-2 mt-1 flex-shrink-0" />
                      <span>
                        {isEnglish 
                          ? "Instant payment confirmation via SMS & Email" 
                          : <span className="tamil">SMS & மின்னஞ்சல் மூலம் உடனடி கட்டண உறுதிப்படுத்தல்</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle size={16} className="text-green-600 mr-2 mt-1 flex-shrink-0" />
                      <span>
                        {isEnglish 
                          ? "Government of Tamil Nadu certified portal" 
                          : <span className="tamil">தமிழ்நாடு அரசு சான்றளிக்கப்பட்ட போர்டல்</span>}
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Payment Steps */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-bold text-primary-800 mb-4">
                    {isEnglish ? "Payment Process" : <span className="tamil">கட்டண செயல்முறை</span>}
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-1">
                        1
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800">
                          {isEnglish ? "Enter Details" : <span className="tamil">விவரங்களை உள்ளிடவும்</span>}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {isEnglish 
                            ? "Fill in your property ID and payment amount" 
                            : <span className="tamil">உங்கள் சொத்து ஐடி மற்றும் கட்டண தொகையை நிரப்பவும்</span>}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-1">
                        2
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800">
                          {isEnglish ? "Choose Method" : <span className="tamil">முறையைத் தேர்ந்தெடுக்கவும்</span>}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {isEnglish 
                            ? "Select your preferred payment method" 
                            : <span className="tamil">உங்கள் விருப்பமான கட்டண முறையைத் தேர்ந்தெடுக்கவும்</span>}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-1">
                        3
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800">
                          {isEnglish ? "Complete Payment" : <span className="tamil">கட்டணத்தை முடிக்கவும்</span>}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {isEnglish 
                            ? "You'll be redirected to secure payment gateway" 
                            : <span className="tamil">நீங்கள் பாதுகாப்பான கட்டண நுழைவாயிலுக்கு திருப்பி விடப்படுவீர்கள்</span>}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Important Notice */}
                <div className="bg-yellow-50 border-l-4 border-l-yellow-400 p-4 rounded-lg">
                  <div className="flex items-start">
                    <AlertCircle className="text-yellow-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <div>
                      <h4 className="font-medium text-yellow-800 mb-1">
                        {isEnglish ? "Important Notice" : <span className="tamil">முக்கியமான அறிவிப்பு</span>}
                      </h4>
                      <p className="text-sm text-yellow-700">
                        {isEnglish 
                          ? "You will be redirected to the official Tamil Nadu Urban E-Pay portal to complete your payment securely." 
                          : <span className="tamil">உங்கள் கட்டணத்தை பாதுகாப்பாக முடிக்க நீங்கள் அதிகாரப்பூர்வ தமிழ்நாடு நகர்ப்புற இ-பே போர்டலுக்கு திருப்பி விடப்படுவீர்கள்.</span>}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PaymentPage;