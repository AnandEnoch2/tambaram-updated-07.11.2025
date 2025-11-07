import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ExternalLink, Users, FileText } from 'lucide-react';

const PublicGrievances = ({ isEnglish }: { isEnglish: boolean }) => {
  const handleGrievanceClick = () => {
    // Replace this URL with the actual grievance portal link
    window.open('https://voiceoftambaram.tcmcpublichealth.in/', '_blank');
  };

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700">
      <div className="container-custom">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <MessageSquare className="text-white mx-auto mb-4" size={48} />
            <h2 className="text-3xl font-bold text-white mb-4">
              {isEnglish ? "Public Grievances" : <span className="tamil">பொது புகார்கள்</span>}
            </h2>
            <p className="text-blue-100 max-w-3xl mx-auto">
              {isEnglish 
                ? "Your voice matters! Submit your grievances and suggestions to help us serve you better." 
                : <span className="tamil">உங்கள் குரல் முக்கியம்! உங்களுக்கு சிறந்த சேவை செய்ய உங்கள் புகார்கள் மற்றும் பரிந்துரைகளை சமர்ப்பிக்கவும்.</span>}
            </p>
          </motion.div>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Voice of Tambaram Logo Section */}
              <div className="relative bg-gradient-to-br from-primary-100 to-blue-100 p-8 flex flex-col items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  {/* Voice of Tambaram Logo */}
                  <div 
                    className="relative mb-6 cursor-pointer group"
                    onClick={handleGrievanceClick}
                  >
                    <div className="w-64 h-64 mx-auto bg-white rounded-full flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105 p-4">
                      <img
                        src="https://voiceoftambaram.tcmcpublichealth.in/assets/VOT_logo-90XeWa0F.jpeg"
                        alt="Voice of Tambaram Logo"
                        className="w-full h-full object-contain rounded-full"
                        onError={(e) => {
                          // Fallback if image fails to load
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const fallback = target.nextElementSibling as HTMLElement;
                          if (fallback) fallback.style.display = 'block';
                        }}
                      />
                      {/* Fallback content */}
                      <div className="text-center text-primary-800" style={{ display: 'none' }}>
                        <Users size={64} className="mx-auto mb-4" />
                        <h3 className="text-2xl font-bold mb-2">
                          {isEnglish ? "Voice of" : <span className="tamil">குரல்</span>}
                        </h3>
                        <h3 className="text-3xl font-bold">
                          {isEnglish ? "Tambaram" : <span className="tamil">தாம்பரம்</span>}
                        </h3>
                      </div>
                    </div>
                    
                    {/* Pulse animation around the circle */}
                    <div className="absolute inset-0 rounded-full border-4 border-primary-400 animate-ping opacity-20"></div>
                    <div className="absolute inset-0 rounded-full border-2 border-primary-300 animate-pulse opacity-30"></div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-primary-800 mb-2">
                      {isEnglish ? "Voice of Tambaram" : <span className="tamil">தாம்பரத்தின் குரல்</span>}
                    </h3>
                    <p className="text-primary-700 font-medium">
                      {isEnglish 
                        ? "Official Public Grievance Portal" 
                        : <span className="tamil">அதிகாரப்பூர்வ பொது புகார் போர்டல்</span>}
                    </p>
                  </div>

                  <p className="text-primary-800 font-medium mb-4">
                    {isEnglish 
                      ? "Click the logo above to submit your grievance" 
                      : <span className="tamil">உங்கள் புகாரை சமர்ப்பிக்க மேலே உள்ள லோகோவை கிளிக் செய்யவும்</span>}
                  </p>

                  {/* Statistics */}
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-white/50 rounded-lg p-3">
                      <p className="text-2xl font-bold text-primary-800">1,247</p>
                      <p className="text-sm text-primary-600">
                        {isEnglish ? "Resolved" : <span className="tamil">தீர்க்கப்பட்டது</span>}
                      </p>
                    </div>
                    <div className="bg-white/50 rounded-lg p-3">
                      <p className="text-2xl font-bold text-primary-800">98%</p>
                      <p className="text-sm text-primary-600">
                        {isEnglish ? "Success Rate" : <span className="tamil">வெற்றி விகிதம்</span>}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Information and Button Section */}
              <div className="p-8">
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-primary-800 mb-6">
                    {isEnglish ? "Submit Your Grievance" : <span className="tamil">உங்கள் புகாரை சமர்ப்பிக்கவும்</span>}
                  </h3>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-start">
                      <FileText className="text-primary-600 mr-3 mt-1 flex-shrink-0" size={20} />
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">
                          {isEnglish ? "Online Grievance Portal" : <span className="tamil">ஆன்லைன் புகார் போர்டல்</span>}
                        </h4>
                        <p className="text-gray-600 text-sm">
                          {isEnglish 
                            ? "Submit complaints about municipal services, infrastructure issues, or suggestions for improvement." 
                            : <span className="tamil">நகராட்சி சேவைகள், உள்கட்டமைப்பு சிக்கல்கள் அல்லது மேம்பாட்டுக்கான பரிந்துரைகள் பற்றிய புகார்களை சமர்ப்பிக்கவும்.</span>}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <MessageSquare className="text-primary-600 mr-3 mt-1 flex-shrink-0" size={20} />
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">
                          {isEnglish ? "Track Your Complaint" : <span className="tamil">உங்கள் புகாரைக் கண்காணிக்கவும்</span>}
                        </h4>
                        <p className="text-gray-600 text-sm">
                          {isEnglish 
                            ? "Get real-time updates on your grievance status and resolution progress." 
                            : <span className="tamil">உங்கள் புகார் நிலை மற்றும் தீர்வு முன்னேற்றம் குறித்த நிகழ்நேர புதுப்பிப்புகளைப் பெறுங்கள்.</span>}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Users className="text-primary-600 mr-3 mt-1 flex-shrink-0" size={20} />
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">
                          {isEnglish ? "Community Feedback" : <span className="tamil">சமூக கருத்து</span>}
                        </h4>
                        <p className="text-gray-600 text-sm">
                          {isEnglish 
                            ? "Your feedback helps us improve our services and build a better Tambaram." 
                            : <span className="tamil">உங்கள் கருத்து எங்கள் சேவைகளை மேம்படுத்தவும் சிறந்த தாம்பரத்தை உருவாக்கவும் உதவுகிறது.</span>}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Click Here Button */}
                  <motion.button
                    onClick={handleGrievanceClick}
                    className="w-full bg-gradient-to-r from-primary-600 to-blue-600 hover:from-primary-700 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-lg mr-3">
                      {isEnglish ? "Click Here to Submit Grievance" : <span className="tamil">புகார் சமர்ப்பிக்க இங்கே கிளிக் செய்யவும்</span>}
                    </span>
                    <ExternalLink size={20} className="group-hover:translate-x-1 transition-transform" />
                  </motion.button>

                  {/* Additional Information */}
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>
                        {isEnglish ? "Response Time:" : <span className="tamil">பதில் நேரம்:</span>}
                      </strong>
                      {isEnglish 
                        ? " We aim to respond to all grievances within 48 hours and resolve them within 7 working days." 
                        : <span className="tamil"> நாங்கள் அனைத்து புகார்களுக்கும் 48 மணி நேரத்திற்குள் பதிலளிக்கவும் 7 வேலை நாட்களுக்குள் தீர்க்கவும் நோக்கமாக கொண்டுள்ளோம்.</span>}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Contact Information for Offline Grievances */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-8 bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
          >
            <h4 className="text-xl font-bold text-white mb-4">
              {isEnglish ? "Alternative Ways to Reach Us" : <span className="tamil">எங்களை அணுகுவதற்கான மாற்று வழிகள்</span>}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
              <div>
                <p className="font-semibold">
                  {isEnglish ? "Phone" : <span className="tamil">தொலைபேசி</span>}
                </p>
                <p>044-22266206</p>
              </div>
              <div>
                <p className="font-semibold">
                  {isEnglish ? "Email" : <span className="tamil">மின்னஞ்சல்</span>}
                </p>
                <p>grievances@tambaram.gov.in</p>
              </div>
              <div>
                <p className="font-semibold">
                  {isEnglish ? "Helpline" : <span className="tamil">உதவி எண்</span>}
                </p>
                <p>18004254355 / 18004251600</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PublicGrievances;