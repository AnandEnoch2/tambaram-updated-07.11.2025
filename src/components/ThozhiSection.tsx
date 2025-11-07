import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Download, FileText, Image, Users, Home, Heart } from 'lucide-react';

const ThozhiSection = ({ isEnglish }: { isEnglish: boolean }) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const resources = [
    {
      type: 'video',
      title: isEnglish ? "Thozhi Hostels Overview Video" : <span className="tamil">தோழி விடுதிகள் அறிமுக வீடியோ</span>,
      description: isEnglish 
        ? "Watch this informative video about working women's hostel facilities and amenities" 
        : <span className="tamil">பணிபுரியும் மகளிர் விடுதி வசதிகள் மற்றும் சௌகரியங்கள் பற்றிய தகவல் வீடியோவைப் பார்க்கவும்</span>,
      icon: <Play className="h-6 w-6" />,
      action: () => window.open('/THOZHI Video.mp4', '_blank'),
        
      buttonText: isEnglish ? "Watch Video" : <span className="tamil">வீடியோ பார்க்கவும்</span>,
      color: "bg-red-500 hover:bg-red-600"
    },
    {
      type: 'brochure',
      title: isEnglish ? "Thozhi Hostels Brochure" : <span className="tamil">தோழி விடுதிகள் விளம்பர பிரசுரம்</span>,
      description: isEnglish 
        ? "Download detailed brochure with complete information about facilities, rules, and application process" 
        : <span className="tamil">வசதிகள், விதிகள் மற்றும் விண்ணப்ப செயல்முறை பற்றிய முழுமையான தகவல்களுடன் விரிவான விளம்பர பிரசுரத்தைப் பதிவிறக்கவும்</span>,
      icon: <FileText className="h-6 w-6" />,
      action: () => window.open('/Brochure.pdf', '_blank'),
      buttonText: isEnglish ? "View Brochure" : <span className="tamil">பிரசுரம் பதிவிறக்கம்</span>,
      color: "bg-blue-500 hover:bg-blue-600"
    },
    {
      type: 'pamphlet',
      title: isEnglish ? "Thozhi Hostels Information Pamphlet" : <span className="tamil">தோழி விடுதிகள் தகவல் துண்டுப்பிரசுரம்</span>,
      description: isEnglish 
        ? "View quick reference pamphlet with key information about admission and facilities" 
        : <span className="tamil">சேர்க்கை மற்றும் வசதிகள் பற்றிய முக்கிய தகவல்களுடன் விரைவு குறிப்பு துண்டுப்பிரசுரத்தைப் பார்க்கவும்</span>,
      icon: <Image className="h-6 w-6" />,
      action: () => window.open('/A3-Poster.jpg', '_blank'),
      buttonText: isEnglish ? "View Pamphlet" : <span className="tamil">துண்டுப்பிரசுரம் பார்க்கவும்</span>,
      color: "bg-green-500 hover:bg-green-600"
    }
  ];

  const features = [
    {
      icon: <Home className="h-6 w-6" />,
      title: isEnglish ? "Safe Accommodation" : <span className="tamil">பாதுகாப்பான தங்குமிடம்</span>,
      description: isEnglish ? "Secure and comfortable living spaces for working women" : <span className="tamil">பணிபுரியும் மகளிருக்கு பாதுகாப்பான மற்றும் வசதியான வாழ்க்கை இடங்கள்</span>
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: isEnglish ? "Community Living" : <span className="tamil">சமூக வாழ்க்கை</span>,
      description: isEnglish ? "Supportive community environment with shared facilities" : <span className="tamil">பகிரப்பட்ட வசதிகளுடன் ஆதரவான சமூக சூழல்</span>
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: isEnglish ? "Women Empowerment" : <span className="tamil">மகளிர் அதிகாரமளித்தல்</span>,
      description: isEnglish ? "Empowering working women with affordable housing solutions" : <span className="tamil">மலிவு விலை வீட்டு தீர்வுகளுடன் பணிபுரியும் மகளிருக்கு அதிகாரமளித்தல்</span>
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <div className="flex items-center justify-center mb-4">
              <Users className="text-pink-600 mr-3" size={32} />
              <h2 className="text-3xl font-bold text-pink-800">
                <span className="tamil">தோழி, பணிபுரியும் மகளிர் விடுதிகள்</span>
              </h2>
            </div>
            {isEnglish && (
              <h3 className="text-2xl font-semibold text-pink-700 mb-4">
                Thozhi - Working Women's Hostels
              </h3>
            )}
            <p className="text-gray-600 max-w-3xl mx-auto">
              {isEnglish 
                ? "Providing safe, affordable, and comfortable accommodation for working women in Tambaram. Empowering women through secure housing solutions." 
                : <span className="tamil">தாம்பரத்தில் பணிபுரியும் மகளிருக்கு பாதுகாப்பான, மலிவு விலை மற்றும் வசதியான தங்குமிடம் வழங்குதல். பாதுகாப்பான வீட்டு தீர்வுகள் மூலம் மகளிருக்கு அதிகாரமளித்தல்.</span>}
            </p>
          </motion.div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-pink-600 mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-pink-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Resources Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 group"
            >
              <div className={`${resource.color} text-white p-3 rounded-lg inline-flex mb-4 transition-colors`}>
                {resource.icon}
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-pink-700 transition-colors">
                {resource.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-6">
                {resource.description}
              </p>
              
              <button
                onClick={resource.action}
                className={`w-full ${resource.color} text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center`}
              >
                {resource.icon}
                <span className="ml-2">{resource.buttonText}</span>
              </button>
            </motion.div>
          ))}
        </div>

    

        {/* Video Modal */}
        {isVideoPlaying && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setIsVideoPlaying(false);
              }
            }}
          >
            <div className="bg-white rounded-lg p-4 max-w-4xl w-full max-h-[90vh] overflow-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">
                  {isEnglish ? "Thozhi Hostels Overview" : <span className="tamil">தோழி விடுதிகள் அறிமுகம்</span>}
                </h3>
                <button
                  onClick={() => setIsVideoPlaying(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                >
                  ✕
                </button>
              </div>
              
              <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                {!videoError ? (
                  <video
                    controls
                    autoPlay
                    className="w-full h-full rounded-lg object-contain"
                    src="/thozhi-overview.mp4"
                    onError={() => setVideoError(true)}
                    onLoadStart={() => setVideoError(false)}
                  >
                    <p className="text-white">
                      {isEnglish 
                        ? "Your browser does not support the video tag." 
                        : <span className="tamil">உங்கள் உலாவி வீடியோ டேக்கை ஆதரிக்கவில்லை.</span>}
                    </p>
                  </video>
                ) : (
                  <div className="text-center text-white p-8">
                    <Play size={64} className="mx-auto mb-4 opacity-50" />
                    <h4 className="text-xl font-bold mb-2">
                      {isEnglish ? "Video Not Available" : <span className="tamil">வீடியோ கிடைக்கவில்லை</span>}
                    </h4>
                    <p className="text-gray-300 mb-4">
                      {isEnglish 
                        ? "The video file could not be loaded. Please check if the file exists at /public/thozhi-overview.mp4" 
                        : <span className="tamil">வீடியோ கோப்பு ஏற்ற முடியவில்லை. /public/thozhi-overview.mp4 இல் கோப்பு உள்ளதா என்று சரிபார்க்கவும்</span>}
                    </p>
                    <button
                      onClick={() => {
                        setVideoError(false);
                        // Try to reload the video
                        const video = document.querySelector('video');
                        if (video) {
                          video.load();
                        }
                      }}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      {isEnglish ? "Retry" : <span className="tamil">மீண்டும் முயற்சிக்கவும்</span>}
                    </button>
                  </div>
                )}
              </div>
              
              <div className="mt-4 text-center text-gray-600 text-sm">
                <p>
                  {isEnglish 
                    ? "Click outside the modal or the × button to close" 
                    : <span className="tamil">மூடுவதற்கு மாடலுக்கு வெளியே அல்லது × பொத்தானைக் கிளிக் செய்யவும்</span>}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ThozhiSection;