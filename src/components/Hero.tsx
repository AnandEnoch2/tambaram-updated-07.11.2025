import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = ({ isEnglish }: { isEnglish: boolean }) => {
  return (
    <div className="relative bg-gradient-to-r from-primary-900 to-primary-700 text-white py-8 sm:py-12 md:py-16 lg:py-24 w-full">
      {/* Decorative background patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-1/3 bg-accent opacity-10 rounded-bl-full"></div>
        <div className="absolute left-0 bottom-0 w-1/4 h-1/4 bg-accent opacity-10 rounded-tr-full"></div>
      </div>
      
      <div className="w-full max-w-none px-2 sm:px-4 lg:px-6 xl:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6">
              {isEnglish ? (
                <>Tambaram City Municipal <span className="text-accent">Property Tax</span> Portal</>
              ) : (
                <span className="tamil">
                  தாம்பரம் நகர நகராட்சி <span className="text-accent">சொத்து வரி</span> தளம்
                </span>
              )}
            </h1>
            <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 text-gray-100 max-w-xl mx-auto lg:mx-0">
              {isEnglish ? (
                "Pay your property tax easily through multiple online payment options. Quick, secure, and hassle-free."
              ) : (
                <span className="tamil">
                  பல்வேறு ஆன்லைன் கட்டண விருப்பங்கள் மூலம் உங்கள் சொத்து வரியை எளிதாக செலுத்துங்கள். விரைவான, பாதுகாப்பான, மற்றும் தொந்தரவு இல்லாத.
                </span>
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Link to="/payment-methods" className="btn btn-secondary flex items-center justify-center">
                {isEnglish ? "Payment Methods" : <span className="tamil">கட்டண முறைகள்</span>}
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 lg:mt-0"
          >
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Quick Payment Card */}
              <div className="bg-white/95 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/20 relative overflow-hidden">
                {/* Decorative gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-blue-50/50 -z-10"></div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
                
                {/* Header with icon */}
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-3 rounded-xl mr-4 shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-primary-900 font-bold text-xl mb-1">
                      {isEnglish ? "Quick Payment" : <span className="tamil">விரைவு கட்டணம்</span>}
                    </h3>
                    <p className="text-primary-600 text-sm">
                      {isEnglish ? "Secure & Fast Payment Portal" : <span className="tamil">பாதுகாப்பான & வேகமான கட்டண போர்டல்</span>}
                    </p>
                  </div>
                </div>
                
                {/* Features list */}
                <div className="mb-6 space-y-3">
                  <div className="flex items-center text-sm text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span>{isEnglish ? "Multiple Payment Options" : <span className="tamil">பல கட்டண விருப்பங்கள்</span>}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span>{isEnglish ? "Instant Receipt Generation" : <span className="tamil">உடனடி ரசீது உருவாக்கம்</span>}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span>{isEnglish ? "24/7 Available Service" : <span className="tamil">24/7 கிடைக்கும் சேவை</span>}</span>
                  </div>
                </div>
                
                {/* Payment button */}
                <div className="relative">
                  <button className="w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 relative overflow-hidden group">
                    {/* Button shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    
                    <a 
                      href="https://tnurbanepay.tn.gov.in" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center space-x-3 relative z-10"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <span className="text-lg">
                        {isEnglish ? "Pay Now" : <span className="tamil">இப்போது செலுத்துங்கள்</span>}
                      </span>
                      <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </button>
                </div>
                
                {/* Security badge */}
                <div className="mt-4 flex items-center justify-center text-xs text-gray-600">
                  <svg className="w-4 h-4 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>
                    {isEnglish ? "Secured by Government of Tamil Nadu" : <span className="tamil">தமிழ்நாடு அரசால் பாதுகாக்கப்பட்டது</span>}
                  </span>
                </div>
              </div>

              {/* Mobile App Download Card */}
              <div className="bg-white/95 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/20 relative overflow-hidden">
                {/* Decorative gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-accent/10 -z-10"></div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
                
                {/* Header with icon */}
                <div className="flex items-center mb-6">
                  <div className="bg-white p-2 rounded-xl mr-4 shadow-lg">
                    <img 
                      src="https://play-lh.googleusercontent.com/0alvgjxTyAVSfdZOVgBJa1FoSO_wleFhb9mIeqy_Bx4E8RLPyneMYBU5sP48rjHMp78=w240-h480-rw" 
                      alt="TN Urban E-sevai App Icon" 
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-primary-900 font-bold text-xl mb-1">
                      {isEnglish ? "TN Urban E-sevai" : <span className="tamil">TN Urban E-sevai</span>}
                    </h3>
                    <p className="text-primary-600 text-sm">
                      {isEnglish ? "Download This App Now" : <span className="tamil">இந்த ஆப்ஸை இப்போது பதிவிறக்கவும்</span>}
                    </p>
                  </div>
                </div>
                
                {/* Features list */}
                <div className="mb-6 space-y-3">
                  <div className="flex items-center text-sm text-gray-700">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    <span>{isEnglish ? "All Urban Services in Your Pocket" : <span className="tamil">அனைத்து நகர்ப்புற சேவைகளும் உங்கள் பாக்கெட்டில்</span>}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    <span>{isEnglish ? "Property Tax & E-Services" : <span className="tamil">சொத்து வரி & இ-சேவைகள்</span>}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    <span>{isEnglish ? "Secure & Government Verified" : <span className="tamil">பாதுகாப்பான & அரசு சரிபார்க்கப்பட்ட</span>}</span>
                  </div>
                </div>
                
                {/* Download button */}
                <div className="relative">
                  <button className="w-full bg-gradient-to-r from-primary-600 to-accent hover:from-primary-700 hover:to-accent/90 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 relative overflow-hidden group">
                    {/* Button shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    
                    <a 
                      href="https://play.google.com/store/apps/details?id=com.cma_mobile.beta&hl=en_IN&pli=1" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center space-x-3 relative z-10"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                      </svg>
                      <span className="text-lg">
                        {isEnglish ? "Download TN Urban E-sevai" : <span className="tamil">TN Urban E-sevai பதிவிறக்கம்</span>}
                      </span>
                      <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </button>
                </div>
                
                {/* App store badge */}
                <div className="mt-4 flex items-center justify-center text-xs text-gray-600">
                  <svg className="w-4 h-4 mr-2 text-primary-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </svg>
                  <span>
                    {isEnglish ? "Official TN Government App" : <span className="tamil">அதிகாரப்பூர்வ TN அரசு ஆப்</span>}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="mt-8 sm:mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-center">
          <div className="bg-white/10 p-3 sm:p-4 rounded-lg backdrop-blur-sm">
            <div className="text-xl sm:text-2xl font-bold text-accent">3+</div>
            <div className="text-xs sm:text-sm">
              {isEnglish ? "Payment Methods" : <span className="tamil">கட்டண முறைகள்</span>}
            </div>
          </div>
          <div className="bg-white/10 p-3 sm:p-4 rounded-lg backdrop-blur-sm">
            <div className="text-xl sm:text-2xl font-bold text-accent">200+</div>
            <div className="text-xs sm:text-sm">
              {isEnglish ? "Municipalities" : <span className="tamil">நகராட்சிகள்</span>}
            </div>
          </div>
          <div className="bg-white/10 p-3 sm:p-4 rounded-lg backdrop-blur-sm">
            <div className="text-xl sm:text-2xl font-bold text-accent">24/7</div>
            <div className="text-xs sm:text-sm">
              {isEnglish ? "Online Access" : <span className="tamil">ஆன்லைன் அணுகல்</span>}
            </div>
          </div>
          <div className="bg-white/10 p-3 sm:p-4 rounded-lg backdrop-blur-sm">
            <div className="text-xl sm:text-2xl font-bold text-accent">100%</div>
            <div className="text-xs sm:text-sm">
              {isEnglish ? "Secure" : <span className="tamil">பாதுகாப்பான</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;