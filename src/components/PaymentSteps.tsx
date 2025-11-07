import React from 'react';
import { motion } from 'framer-motion';
import { Search, CreditCard, CheckCircle, Smartphone } from 'lucide-react';

const PaymentSteps = ({ isEnglish }: { isEnglish: boolean }) => {
  const steps = [
    {
      id: 1,
      icon: <Search className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />,
      title: isEnglish ? "Find Your Property" : <span className="tamil">உங்கள் சொத்தைக் கண்டறியுங்கள்</span>,
      description: isEnglish 
        ? "Enter your property ID or search using your mobile number to locate your tax details." 
        : <span className="tamil">உங்கள் வரி விவரங்களைக் கண்டறிய உங்கள் சொத்து ஐடியை உள்ளிடவும் அல்லது உங்கள் மொபைல் எண்ணைப் பயன்படுத்தி தேடவும்.</span>
    },
    {
      id: 2,
      icon: <Smartphone className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />,
      title: isEnglish ? "Choose Payment Method" : <span className="tamil">கட்டண முறையைத் தேர்ந்தெடுங்கள்</span>,
      description: isEnglish 
        ? "Select your preferred payment option - UPI apps, credit/debit cards, or net banking." 
        : <span className="tamil">உங்கள் விருப்பமான கட்டண விருப்பத்தைத் தேர்ந்தெடுக்கவும் - UPI ஆப்ஸ், கிரெடிட்/டெபிட் கார்டுகள் அல்லது நெட் பேங்கிங்.</span>
    },
    {
      id: 3,
      icon: <CreditCard className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />,
      title: isEnglish ? "Complete Payment" : <span className="tamil">கட்டணத்தை முடிக்கவும்</span>,
      description: isEnglish 
        ? "Follow the simple steps to authenticate and complete your payment securely." 
        : <span className="tamil">அங்கீகரிக்க எளிய படிகளைப் பின்பற்றி உங்கள் கட்டணத்தைப் பாதுகாப்பாக முடிக்கவும்.</span>
    },
    {
      id: 4,
      icon: <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />,
      title: isEnglish ? "Get Receipt" : <span className="tamil">ரசீதைப் பெறுங்கள்</span>,
      description: isEnglish 
        ? "Receive your payment receipt instantly via SMS and email for your records." 
        : <span className="tamil">உங்கள் பதிவுகளுக்காக SMS மற்றும் மின்னஞ்சல் மூலம் உங்கள் கட்டண ரசீதை உடனடியாகப் பெறுங்கள்.</span>
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-white">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary-800 mb-4 sm:mb-6">
            {isEnglish ? "Simple 4-Step Payment Process" : <span className="tamil">எளிய 4-படி கட்டண செயல்முறை</span>}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base px-4">
            {isEnglish 
              ? "Follow these simple steps to complete your property tax payment quickly and securely." 
              : <span className="tamil">உங்கள் சொத்து வரி கட்டணத்தை விரைவாகவும் பாதுகாப்பாகவும் முடிக்க இந்த எளிய படிகளைப் பின்பற்றவும்.</span>}
          </p>
        </div>
        
        <motion.div 
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Progress line - hidden on mobile */}
          <div className="hidden lg:block absolute left-1/2 top-24 bottom-24 w-0.5 bg-primary-200 -translate-x-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-x-12 lg:gap-y-12">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                variants={itemVariants}
                className={`relative ${index % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:pl-16 lg:row-start-auto'}`}
              >
                {/* Step number for mobile */}
                <div className="sm:hidden absolute -left-4 top-0 w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-sm">
                  {step.id}
                </div>
                
                {/* Step number for desktop */}
                <div className={`hidden lg:flex absolute top-4 w-12 h-12 rounded-full bg-primary-600 text-white items-center justify-center font-bold text-xl z-10 shadow-md ${
                  index % 2 === 0 ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'
                }`}>
                  {step.id}
                </div>
                
                <div className="pl-6 sm:pl-0 bg-white rounded-lg shadow-md p-4 sm:p-6">
                  <div className={`flex items-center mb-3 ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
                    <span className={`mr-2 flex-shrink-0 ${index % 2 === 0 ? 'lg:order-2' : ''}`}>{step.icon}</span>
                    <h3 className={`text-lg sm:text-xl font-bold text-primary-800 ${index % 2 === 0 ? 'lg:mr-2 lg:order-1' : ''}`}>
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 text-sm sm:text-base">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PaymentSteps;