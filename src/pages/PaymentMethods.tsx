import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Ban as Bank, Check, Shield, Clock, ArrowRight } from 'lucide-react';

const PaymentMethods = ({ isEnglish }: { isEnglish: boolean }) => {
  const paymentMethods = [
    {
      id: 1,
      icon: <Smartphone className="h-12 w-12 text-primary-600" />,
      title: isEnglish ? "Mobile Payment Apps" : <span className="tamil">மொபைல் பணம் செலுத்தும் ஆப்ஸ்</span>,
      description: isEnglish 
        ? "Pay using popular UPI apps like Google Pay, PhonePe, Paytm, and more." 
        : <span className="tamil">Google Pay, PhonePe, Paytm போன்ற பிரபலமான UPI ஆப்ஸ்களைப் பயன்படுத்தி பணம் செலுத்தலாம்.</span>,
      apps: ["Google Pay", "PhonePe", "Paytm", "BHIM UPI", "Amazon Pay", "Mobikwik"],
      features: [
        isEnglish ? "Instant payment confirmation" : "உடனடி கட்டண உறுதிப்படுத்தல்",
        isEnglish ? "No additional charges" : "கூடுதல் கட்டணம் இல்லை",
        isEnglish ? "24/7 availability" : "24/7 கிடைக்கும்"
      ]
    },
    {
      id: 2,
      icon: <CreditCard className="h-12 w-12 text-primary-600" />,
      title: isEnglish ? "Credit/Debit Cards" : <span className="tamil">கிரெடிட்/டெபிட் கார்டுகள்</span>,
      description: isEnglish 
        ? "Securely pay using any major credit or debit card issued in India." 
        : <span className="tamil">இந்தியாவில் வழங்கப்பட்ட எந்த முக்கிய கிரெடிட் அல்லது டெபிட் கார்டைப் பயன்படுத்தி பாதுகாப்பாக பணம் செலுத்தலாம்.</span>,
      cards: ["Visa", "Mastercard", "RuPay", "Maestro", "American Express", "Diners Club"],
      features: [
        isEnglish ? "Bank-grade security" : "வங்கி தர பாதுகாப்பு",
        isEnglish ? "EMI options available" : "EMI விருப்பங்கள் கிடைக்கும்",
        isEnglish ? "International cards accepted" : "சர்வதேச கார்டுகள் ஏற்கப்படும்"
      ]
    },
    {
      id: 3,
      icon: <Bank className="h-12 w-12 text-primary-600" />,
      title: isEnglish ? "Net Banking" : <span className="tamil">நெட் பேங்கிங்</span>,
      description: isEnglish 
        ? "Direct payment through your bank's online portal with instant confirmation." 
        : <span className="tamil">உங்கள் வங்கியின் ஆன்லைன் போர்டல் மூலம் உடனடி உறுதிப்படுத்தலுடன் நேரடி பணம் செலுத்தல்.</span>,
      banks: ["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "Indian Bank", "Canara Bank", "PNB", "BOB", "Union Bank", "Kotak Mahindra"],
      features: [
        isEnglish ? "Direct bank transfer" : "நேரடி வங்கி பரிமாற்றம்",
        isEnglish ? "No wallet required" : "வாலட் தேவையில்லை",
        isEnglish ? "Higher transaction limits" : "அதிக பரிவர்த்தனை வரம்புகள்"
      ]
    },
    {
      id: 4,
      icon: <Check className="h-12 w-12 text-primary-600" />,
      title: isEnglish ? "Offline Methods" : <span className="tamil">ஆஃப்லைன் முறைகள்</span>,
      description: isEnglish 
        ? "Visit your nearest municipal office to pay by cash or cheque." 
        : <span className="tamil">பணம் அல்லது காசோலை மூலம் பணம் செலுத்த உங்களுக்கு அருகிலுள்ள நகராட்சி அலுவலகத்தைப் பார்வையிடவும்.</span>,
      options: [
        isEnglish ? "Cash payment at municipal office" : "நகராட்சி அலுவலகத்தில் ரொக்கம் செலுத்தல்", 
        isEnglish ? "Cheque deposit" : "காசோலை டெபாசிட்",
        isEnglish ? "Demand Draft" : "டிமாண்ட் டிராஃப்ட்"
      ],
      features: [
        isEnglish ? "Personal assistance available" : "தனிப்பட்ட உதவி கிடைக்கும்",
        isEnglish ? "Receipt on the spot" : "உடனடி ரசீது",
        isEnglish ? "No internet required" : "இணையம் தேவையில்லை"
      ]
    }
  ];

  const securityFeatures = [
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: isEnglish ? "256-bit SSL Encryption" : <span className="tamil">256-பிட் SSL குறியாக்கம்</span>,
      description: isEnglish ? "Bank-grade security for all transactions" : <span className="tamil">அனைத்து பரிவர்த்தனைகளுக்கும் வங்கி தர பாதுகாப்பு</span>
    },
    {
      icon: <Clock className="h-8 w-8 text-blue-600" />,
      title: isEnglish ? "24/7 Monitoring" : <span className="tamil">24/7 கண்காணிப்பு</span>,
      description: isEnglish ? "Continuous fraud detection and prevention" : <span className="tamil">தொடர்ச்சியான மோசடி கண்டறிதல் மற்றும் தடுப்பு</span>
    },
    {
      icon: <Check className="h-8 w-8 text-purple-600" />,
      title: isEnglish ? "PCI DSS Compliant" : <span className="tamil">PCI DSS இணக்கம்</span>,
      description: isEnglish ? "Meets international security standards" : <span className="tamil">சர்வதேச பாதுகாப்பு தரங்களை பூர்த்தி செய்கிறது</span>
    }
  ];

  return (
    <div>
      {/* Header */}
      <div className="bg-primary-800 py-12">
        <div className="container-custom">
          <h1 className="text-3xl font-bold text-white flex items-center">
            <CreditCard className="mr-3" />
            {isEnglish ? "Payment Methods" : <span className="tamil">கட்டண முறைகள்</span>}
          </h1>
          <p className="text-white/80 mt-2">
            {isEnglish 
              ? "Choose from multiple secure payment options for your convenience" 
              : <span className="tamil">உங்கள் வசதிக்காக பல பாதுகாப்பான கட்டண விருப்பங்களில் இருந்து தேர்வு செய்யவும்</span>}
          </p>
        </div>
      </div>

      {/* Payment Methods Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">
              {isEnglish ? "Available Payment Options" : <span className="tamil">கிடைக்கும் கட்டண விருப்பங்கள்</span>}
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              {isEnglish 
                ? "We support multiple payment methods to make it easy for you to pay your municipal taxes anytime, anywhere." 
                : <span className="tamil">எங்கும், எப்போதும் உங்கள் நகராட்சி வரிகளை செலுத்துவதை எளிதாக்க நாங்கள் பல கட்டண முறைகளை ஆதரிக்கிறோம்.</span>}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {paymentMethods.map((method, index) => (
              <motion.div
                key={method.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <div className="mr-4">{method.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-primary-800">{method.title}</h3>
                  </div>
                </div>

                <p className="text-gray-600 mb-6">{method.description}</p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">
                    {isEnglish ? "Key Features:" : <span className="tamil">முக்கிய அம்சங்கள்:</span>}
                  </h4>
                  <ul className="space-y-2">
                    {method.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <Check size={16} className="text-green-600 mr-2" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Supported Options */}
                {method.apps && (
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">
                      {isEnglish ? "Supported Apps:" : <span className="tamil">ஆதரிக்கப்படும் ஆப்ஸ்:</span>}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {method.apps.map((app) => (
                        <span key={app} className="bg-primary-100 text-primary-800 text-xs px-3 py-1 rounded-full">
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {method.cards && (
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">
                      {isEnglish ? "Accepted Cards:" : <span className="tamil">ஏற்கப்படும் அட்டைகள்:</span>}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {method.cards.map((card) => (
                        <span key={card} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                          {card}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {method.banks && (
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">
                      {isEnglish ? "Supported Banks:" : <span className="tamil">ஆதரிக்கப்படும் வங்கிகள்:</span>}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {method.banks.slice(0, 6).map((bank) => (
                        <span key={bank} className="bg-purple-100 text-purple-800 text-xs px-3 py-1 rounded-full">
                          {bank}
                        </span>
                      ))}
                      {method.banks.length > 6 && (
                        <span className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-full">
                          +{method.banks.length - 6} {isEnglish ? "more" : <span className="tamil">மேலும்</span>}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {method.options && (
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">
                      {isEnglish ? "Available Options:" : <span className="tamil">கிடைக்கும் விருப்பங்கள்:</span>}
                    </h4>
                    <ul className="space-y-2">
                      {method.options.map((option, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <ArrowRight size={16} className="text-primary-600 mr-2" />
                          <span className="text-sm">{option}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">
              {isEnglish ? "Security & Trust" : <span className="tamil">பாதுகாப்பு & நம்பிக்கை</span>}
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              {isEnglish 
                ? "Your payment security is our top priority. We use industry-leading security measures to protect your transactions." 
                : <span className="tamil">உங்கள் கட்டண பாதுகாப்பு எங்கள் முதன்மை முன்னுரிமை. உங்கள் பரிவர்த்தனைகளைப் பாதுகாக்க நாங்கள் தொழில்துறையின் முன்னணி பாதுகாப்பு நடவடிக்கைகளைப் பயன்படுத்துகிறோம்.</span>}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {securityFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-gray-50 rounded-lg"
              >
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Process */}
      <section className="py-16 bg-primary-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">
              {isEnglish ? "How to Make Payment" : <span className="tamil">கட்டணம் எவ்வாறு செலுத்துவது</span>}
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: "1",
                  title: isEnglish ? "Find Property" : <span className="tamil">சொத்தைக் கண்டறியுங்கள்</span>,
                  description: isEnglish ? "Enter your property ID or mobile number" : <span className="tamil">உங்கள் சொத்து ஐடி அல்லது மொபைல் எண்ணை உள்ளிடவும்</span>
                },
                {
                  step: "2",
                  title: isEnglish ? "Verify Details" : <span className="tamil">விவரங்களைச் சரிபார்க்கவும்</span>,
                  description: isEnglish ? "Check property details and tax amount" : <span className="tamil">சொத்து விவரங்கள் மற்றும் வரித் தொகையைச் சரிபார்க்கவும்</span>
                },
                {
                  step: "3",
                  title: isEnglish ? "Choose Method" : <span className="tamil">முறையைத் தேர்ந்தெடுக்கவும்</span>,
                  description: isEnglish ? "Select your preferred payment method" : <span className="tamil">உங்கள் விருப்பமான கட்டண முறையைத் தேர்ந்தெடுக்கவும்</span>
                },
                {
                  step: "4",
                  title: isEnglish ? "Complete Payment" : <span className="tamil">கட்டணத்தை முடிக்கவும்</span>,
                  description: isEnglish ? "Make payment and get instant receipt" : <span className="tamil">கட்டணம் செலுத்தி உடனடி ரசீதைப் பெறுங்கள்</span>
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-primary-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <a 
              href="https://tnurbanepay.tn.gov.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary inline-flex items-center"
            >
              {isEnglish ? "Start Payment Process" : <span className="tamil">கட்டண செயல்முறையைத் தொடங்குங்கள்</span>}
              <ArrowRight size={18} className="ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">
              {isEnglish ? "Frequently Asked Questions" : <span className="tamil">அடிக்கடி கேட்கப்படும் கேள்விகள்</span>}
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: isEnglish ? "Are there any additional charges for online payments?" : <span className="tamil">ஆன்லைன் கட்டணங்களுக்கு கூடுதல் கட்டணம் உள்ளதா?</span>,
                answer: isEnglish ? "No, there are no additional charges for UPI payments. Minimal convenience fees may apply for credit card payments." : <span className="tamil">இல்லை, UPI கட்டணங்களுக்கு கூடுதல் கட்டணம் இல்லை. கிரெடிட் கார்டு கட்டணங்களுக்கு குறைந்தபட்ச வசதி கட்டணம் பொருந்தும்.</span>
              },
              {
                question: isEnglish ? "How long does it take for payment confirmation?" : <span className="tamil">கட்டண உறுதிப்படுத்தல் எவ்வளவு நேரம் ஆகும்?</span>,
                answer: isEnglish ? "Payment confirmation is instant for all online methods. You will receive SMS and email confirmation immediately." : <span className="tamil">அனைத்து ஆன்லைன் முறைகளுக்கும் கட்டண உறுதிப்படுத்தல் உடனடியானது. நீங்கள் உடனடியாக SMS மற்றும் மின்னஞ்சல் உறுதிப்படுத்தலைப் பெறுவீர்கள்.</span>
              },
              {
                question: isEnglish ? "What if my payment fails?" : <span className="tamil">எனது கட்டணம் தோல்வியுற்றால் என்ன செய்வது?</span>,
                answer: isEnglish ? "If payment fails, the amount will be automatically refunded to your account within 3-5 business days. You can retry the payment immediately." : <span className="tamil">கட்டணம் தோல்வியுற்றால், தொகை 3-5 வணிக நாட்களுக்குள் உங்கள் கணக்கில் தானாகவே திரும்பப் பெறப்படும். நீங்கள் உடனடியாக கட்டணத்தை மீண்டும் முயற்சி செய்யலாம்.</span>
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-lg p-6"
              >
                <h3 className="font-bold text-primary-800 mb-3">{faq.question}</h3>
                <p className="text-gray-700">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PaymentMethods;