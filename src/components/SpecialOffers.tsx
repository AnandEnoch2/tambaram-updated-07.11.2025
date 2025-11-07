import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Percent, Calendar, Star } from 'lucide-react';

const SpecialOffers = ({ isEnglish }: { isEnglish: boolean }) => {
  const offers = [
    {
      title: isEnglish ? "Early Payment Discount" : <span className="tamil">முன்கூட்டியே கட்டணம் தள்ளுபடி</span>,
      description: isEnglish 
        ? "Get 5% discount on property tax if paid before due date. Valid until March 31st, 2025." 
        : <span className="tamil">காலக்கெடுவுக்கு முன் செலுத்தினால் சொத்து வரியில் 5% தள்ளுபடி. மார்ச் 31, 2025 வரை செல்லுபடியாகும்.</span>,
      discount: "5%",
      validUntil: "March 31, 2025",
      link: "/early-payment"
    },
    {
      title: isEnglish ? "Water Tax Collection Drive" : <span className="tamil">நீர் வரி சேகரிப்பு இயக்கம்</span>,
      description: isEnglish 
        ? "Special 10% discount on water tax arrears during collection drive period." 
        : <span className="tamil">சேகரிப்பு இயக்க காலத்தில் நீர் வரி நிலுவைகளில் சிறப்பு 10% தள்ளுபடி.</span>,
      discount: "10%",
      validUntil: "February 15, 2025",
      link: "/water-tax-drive"
    },
    {
      title: isEnglish ? "Digital Payment Cashback" : <span className="tamil">டிஜிட்டல் கட்டணம் பணம் திரும்பல்</span>,
      description: isEnglish 
        ? "Get ₹50 cashback on digital payments above ₹1000 using UPI or cards." 
        : <span className="tamil">UPI அல்லது கார்டுகளைப் பயன்படுத்தி ₹1000க்கு மேல் டிஜிட்டல் கட்டணங்களில் ₹50 பணம் திரும்பல்.</span>,
      discount: "₹50",
      validUntil: "Ongoing",
      link: "/digital-cashback"
    }
  ];

  return (
    <section className="py-12 bg-orange-50">
      <div className="container-custom">
        <div className="flex items-center mb-8">
          <Gift className="text-orange-600 mr-3" size={28} />
          <h2 className="text-2xl font-bold text-orange-800">
            🎁 {isEnglish ? "SPECIAL OFFERS" : <span className="tamil">சிறப்பு சலுகைகள்</span>}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-300 relative overflow-hidden group"
            >
              {/* Discount Badge */}
              <div className="absolute top-4 right-4 bg-orange-500 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-lg">
                {offer.discount}
                <div className="absolute inset-0 bg-orange-400 rounded-full animate-ping opacity-20"></div>
              </div>
              
              <div className="flex items-center mb-4">
                <Percent className="text-orange-600 mr-2" size={20} />
                <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                  {isEnglish ? "OFFER" : "சலுகை"}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-orange-800 mb-3 pr-20">{offer.title}</h3>
              <p className="text-gray-700 mb-4">{offer.description}</p>
              
              <div className="flex items-center mb-4 text-sm text-gray-600">
                <Calendar size={16} className="mr-2" />
                <span>
                  {isEnglish ? "Valid until: " : <span className="tamil">செல்லுபடியாகும் வரை: </span>}
                  {offer.validUntil}
                </span>
              </div>
              
              <a 
                href={offer.link}
                className="inline-flex items-center bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                <Star size={16} className="mr-2" />
                {isEnglish ? "Claim Offer" : <span className="tamil">சலுகையைப் பெறுங்கள்</span>}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;