import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface IdleScreensaverProps {
  isEnglish: boolean;
}

const IdleScreensaver: React.FC<IdleScreensaverProps> = ({ isEnglish }) => {
  const [isIdle, setIsIdle] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const [lastActivity, setLastActivity] = useState(Date.now());

  // Tambaram city advertisement slides
   const adSlides = [
    {
      image: "https://upload.wikimedia.org/wikipedia/commons/9/90/Tambaram_Railway_Station_Entrance.jpg",
      title: isEnglish ? "Welcome to Tambaram" : <span className="tamil">தாம்பரத்திற்கு வரவேற்கிறோம்</span>,
      subtitle: isEnglish ? "A Modern Municipal Corporation" : <span className="tamil">ஒரு நவீன நகராட்சி</span>,
      description: isEnglish 
        ? "Experience seamless digital services and modern infrastructure in the heart of Chennai's suburban excellence." 
        : <span className="tamil">சென்னையின் புறநகர் சிறப்பின் மையத்தில் தடையற்ற டிஜிட்டல் சேவைகள் மற்றும் நவீன உள்கட்டமைப்பை அனுபவிக்கவும்.</span>
    },
    {
      image: "https://blog.ofbusiness.com/wp-content/uploads/2024/01/standard-quality-control-concept-m.jpg",
      title: isEnglish ? "Digital Municipal Services" : <span className="tamil">டிஜிட்டல் நகராட்சி சேவைகள்</span>,
      subtitle: isEnglish ? "Pay Taxes Online 24/7" : <span className="tamil">24/7 ஆன்லைனில் வரி செலுத்துங்கள்</span>,
      description: isEnglish 
        ? "Quick, secure, and hassle-free property tax payments with instant receipts and multiple payment options." 
        : <span className="tamil">உடனடி ரசீதுகள் மற்றும் பல கட்டண விருப்பங்களுடன் விரைவான, பாதுகாப்பான மற்றும் தொந்தரவு இல்லாத சொத்து வரி கட்டணங்கள்.</span>
    },
    {
      image: "https://tvh.in/wp-content/uploads/2021/11/Planning-to-Buy-a-Home-in-Tambaram-Heres-What-you-Need-to-Know-2-scaled.jpg",
      title: isEnglish ? "Smart City Infrastructure" : <span className="tamil">ஸ்மார்ட் சிட்டி உள்கட்டமைப்பு</span>,
      subtitle: isEnglish ? "Building Tomorrow Today" : <span className="tamil">நாளையை இன்றே கட்டமைக்கிறோம்</span>,
      description: isEnglish 
        ? "Modern roads, efficient waste management, reliable water supply, and sustainable urban development." 
        : <span className="tamil">நவீன சாலைகள், திறமையான கழிவு மேலாண்மை, நம்பகமான நீர் வழங்கல் மற்றும் நிலையான நகர்ப்புற வளர்ச்சி.</span>
    },
    {
      image: "https://yellowslate-blog.blr1.cdn.digitaloceanspaces.com/2023/05/scrnli_4_25_2024_3-44-22-PM.png",
      title: isEnglish ? "Educational Excellence" : <span className="tamil">கல்வி சிறப்பு</span>,
      subtitle: isEnglish ? "Quality Education for All" : <span className="tamil">அனைவருக்கும் தரமான கல்வி</span>,
      description: isEnglish 
        ? "Top-rated schools, colleges, and educational institutions making Tambaram a preferred destination for families." 
        : <span className="tamil">உயர்தர பள்ளிகள், கல்லூரிகள் மற்றும் கல்வி நிறுவனங்கள் தாம்பரத்தை குடும்பங்களுக்கு விருப்பமான இடமாக ஆக்குகின்றன.</span>
    },
    {
      image: "https://content.jdmagicbox.com/v2/comp/chennai/f2/044pxx44.xx44.110113111147.g4f2/catalogue/ambit-it-park-ambattur-industrial-estate-chennai-business-centres-wvdtimexvj.jpg",
      title: isEnglish ? "Business Hub" : <span className="tamil">வணிக மையம்</span>,
      subtitle: isEnglish ? "Thriving Commercial District" : <span className="tamil">செழிப்பான வணிக மாவட்டம்</span>,
      description: isEnglish 
        ? "Strategic location with excellent connectivity, making it ideal for businesses and commercial ventures." 
        : <span className="tamil">சிறந்த இணைப்புடன் கூடிய மூலோபாய இருப்பிடம், வணிகங்கள் மற்றும் வணிக முயற்சிகளுக்கு ஏற்றதாக அமைகிறது.</span>
    },
    {
      image: "https://asvini.com/blog/wp-content/uploads/2015/04/cropped-omr1.jpg",
      title: isEnglish ? "Green Tambaram" : <span className="tamil">பசுமை தாம்பரம்</span>,
      subtitle: isEnglish ? "Sustainable Living" : <span className="tamil">நிலையான வாழ்க்கை</span>,
      description: isEnglish 
        ? "Parks, green spaces, and environmental initiatives creating a healthier and more livable community." 
        : <span className="tamil">பூங்காக்கள், பசுமையான இடங்கள் மற்றும் சுற்றுச்சூழல் முன்முயற்சிகள் ஆரோக்கியமான மற்றும் வாழக்கூடிய சமுதாயத்தை உருவாக்குகின்றன.</span>
    },
    {
      image: "https://content.jdmagicbox.com/v2/comp/sivaganga/a8/9999p4575.4575.231119145146.b5a8/catalogue/si-su-rama-lena-house-kothamangalam-sivaganga-tourist-attraction-b14q1nj1lt.jpg",
      title: isEnglish ? "Cultural Heritage" : <span className="tamil">கலாச்சார பாரம்பரியம்</span>,
      subtitle: isEnglish ? "Rich Traditions & Arts" : <span className="tamil">வளமான பாரம்பரியம் & கலைகள்</span>,
      description: isEnglish 
        ? "Experience the vibrant cultural heritage of Tambaram with traditional festivals, classical arts, and community celebrations that bring people together." 
        : <span className="tamil">பாரம்பரிய திருவிழாக்கள், கிளாசிக்கல் கலைகள் மற்றும் மக்களை ஒன்றிணைக்கும் சமூக கொண்டாட்டங்களுடன் தாம்பரத்தின் துடிப்பான கலாச்சார பாரம்பரியத்தை அனுபவிக்கவும்.</span>
    },
    {
      image: "https://cdn-v2.theculturetrip.com/1200x675/wp-content/uploads/2017/11/liveliness_at_semmozhi_poonga.webp",
      title: isEnglish ? "Natural Beauty" : <span className="tamil">இயற்கை அழகு</span>,
      subtitle: isEnglish ? "Green Spaces & Parks" : <span className="tamil">பசுமையான இடங்கள் & பூங்காக்கள்</span>,
      description: isEnglish 
        ? "Discover serene parks, tree-lined streets, and beautiful gardens that make Tambaram a green oasis in the urban landscape." 
        : <span className="tamil">அமைதியான பூங்காக்கள், மரங்கள் நிறைந்த தெருக்கள் மற்றும் அழகான தோட்டங்களைக் கண்டறியுங்கள், அவை தாம்பரத்தை நகர்ப்புற நிலப்பரப்பில் ஒரு பசுமையான சோலையாக ஆக்குகின்றன.</span>
    },
    {
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/73/56/51/the-marina-mall.jpg?w=1200&h=-1&s=1",
      title: isEnglish ? "Shopping Paradise" : <span className="tamil">ஷாப்பிங் சொர்க்கம்</span>,
      subtitle: isEnglish ? "Markets & Malls" : <span className="tamil">சந்தைகள் & மால்கள்</span>,
      description: isEnglish 
        ? "From traditional markets to modern shopping centers, Tambaram offers diverse shopping experiences for every taste and budget." 
        : <span className="tamil">பாரம்பரிய சந்தைகள் முதல் நவீன ஷாப்பிங் மையங்கள் வரை, தாம்பரம் ஒவ்வொரு ரசனை மற்றும் பட்ஜெட்டுக்கும் பல்வேறு ஷாப்பிங் அனுபவங்களை வழங்குகிறது.</span>
    },
    {
      image: "https://img.hexahome.in/media/blogs/hexahome-blogs/chennai-metro/me01tro.webp",
      title: isEnglish ? "Excellent Connectivity" : <span className="tamil">சிறந்த இணைப்பு</span>,
      subtitle: isEnglish ? "Transportation Hub" : <span className="tamil">போக்குவரத்து மையம்</span>,
      description: isEnglish 
        ? "Strategic location with railway, bus, and metro connectivity linking Tambaram to Chennai and beyond, making commuting effortless." 
        : <span className="tamil">ரயில், பேருந்து மற்றும் மெட்ரோ இணைப்புடன் கூடிய மூலோபாய இருப்பிடம் தாம்பரத்தை சென்னை மற்றும் அதற்கு அப்பால் இணைக்கிறது, பயணத்தை எளிதாக்குகிறது.</span>
    },
    {
      image: "https://www.treebo.com/blog/wp-content/uploads/2018/05/Webp.net-compress-image-14-1.jpg",
      title: isEnglish ? "Spiritual Sanctuaries" : <span className="tamil">ஆன்மீக புனித இடங்கள்</span>,
      subtitle: isEnglish ? "Temples & Devotion" : <span className="tamil">கோவில்கள் & பக்தி</span>,
      description: isEnglish 
        ? "Ancient temples and spiritual centers that preserve Tamil heritage and provide peaceful spaces for prayer and meditation." 
        : <span className="tamil">தமிழ் பாரம்பரியத்தைப் பாதுகாக்கும் மற்றும் பிரார்த்தனை மற்றும் தியானத்திற்கான அமைதியான இடங்களை வழங்கும் பண்டைய கோவில்கள் மற்றும் ஆன்மீக மையங்கள்.</span>
    }
  ];

  // Track user activity
  const resetIdleTimer = useCallback(() => {
    setLastActivity(Date.now());
    setIsIdle(false);
  }, []);

  // Activity event listeners
  useEffect(() => {
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    const handleActivity = () => {
      resetIdleTimer();
    };

    events.forEach(event => {
      document.addEventListener(event, handleActivity, true);
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleActivity, true);
      });
    };
  }, [resetIdleTimer]);

  // Check for idle state - Changed from 30000 to 15000 (15 seconds)
  useEffect(() => {
    const checkIdle = () => {
      const now = Date.now();
      const timeSinceLastActivity = now - lastActivity;
      
      if (timeSinceLastActivity >= 15000 && !isIdle) { // Changed to 15 seconds
        setIsIdle(true);
        setCurrentSlide(0);
        setIsPlaying(true);
      }
    };

    const interval = setInterval(checkIdle, 1000);
    return () => clearInterval(interval);
  }, [lastActivity, isIdle]);

  // Auto-advance slides when playing
  useEffect(() => {
    if (!isIdle || !isPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % adSlides.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [isIdle, isPlaying, adSlides.length]);

  const exitScreensaver = () => {
    setIsIdle(false);
    resetIdleTimer();
  };

  if (!isIdle) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-black cursor-none"
      onMouseMove={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Main Slideshow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={adSlides[currentSlide].image}
            alt="Tambaram City"
            className="w-full h-full object-cover"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
          
          {/* Content Overlay */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute inset-0 flex items-center justify-center text-center text-white p-8"
          >
            <div className="max-w-4xl">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4"
              >
                {adSlides[currentSlide].title}
              </motion.h1>
              
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="text-xl md:text-2xl lg:text-3xl text-yellow-300 mb-6"
              >
                {adSlides[currentSlide].subtitle}
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="text-lg md:text-xl lg:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed"
              >
                {adSlides[currentSlide].description}
              </motion.p>
              
              {/* Call to Action */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.6 }}
                className="mt-8"
              >
                <button
                  onClick={exitScreensaver}
                  className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-lg text-xl font-bold transition-colors duration-300 cursor-pointer"
                >
                  {isEnglish ? "Explore Services" : <span className="tamil">சேவைகளை ஆராயுங்கள்</span>}
                </button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Controls Overlay */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Top Controls */}
            <div className="absolute top-6 left-6 right-6 flex justify-between items-center pointer-events-auto">
              <div className="flex items-center space-x-4">
                <div className="bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2">
                  <span className="text-white text-sm">
                    {isEnglish ? "Tambaram City Municipal Corporation" : <span className="tamil">தாம்பரம் நகர நகராட்சி</span>}
                  </span>
                </div>
                <div className="bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2">
                  <span className="text-white text-sm">
                    {currentSlide + 1} / {adSlides.length}
                  </span>
                </div>
              </div>
              
              <button
                onClick={exitScreensaver}
                className="bg-black/50 hover:bg-black/70 backdrop-blur-sm text-white p-3 rounded-full transition-colors cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            {/* Progress Indicators */}
            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-2 pointer-events-auto">
              {adSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                    index === currentSlide 
                      ? 'bg-yellow-400 scale-125' 
                      : 'bg-white/50 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            {/* Auto-play indicator */}
            {isPlaying && (
              <div className="absolute top-6 left-1/2 transform -translate-x-1/2">
                <div className="bg-green-500 w-2 h-2 rounded-full animate-pulse" />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default IdleScreensaver;