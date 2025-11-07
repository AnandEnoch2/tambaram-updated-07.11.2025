import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Camera } from 'lucide-react';

const TambaramSlideshow = ({ isEnglish }: { isEnglish: boolean }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Tambaram city images with descriptions
  const slides = [
    {
      image: "https://images.pexels.com/photos/1007025/pexels-photo-1007025.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      title: isEnglish ? "Tambaram Railway Station" : <span className="tamil">தாம்பரம் ரயில் நிலையம்</span>,
      description: isEnglish 
        ? "A major suburban railway junction connecting Chennai with southern districts" 
        : <span className="tamil">சென்னையை தென் மாவட்டங்களுடன் இணைக்கும் முக்கிய புறநகர் ரயில் சந்திப்பு</span>
    },
    {
      image: "https://images.pexels.com/photos/1098365/pexels-photo-1098365.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      title: isEnglish ? "Tambaram Municipal Office" : <span className="tamil">தாம்பரம் நகராட்சி அலுவலகம்</span>,
      description: isEnglish 
        ? "Modern municipal building serving the administrative needs of Tambaram residents" 
        : <span className="tamil">தாம்பரம் குடியிருப்பாளர்களின் நிர்வாக தேவைகளுக்கு சேவை செய்யும் நவீன நகராட்சி கட்டிடம்</span>
    },
    {
      image: "https://images.pexels.com/photos/1134166/pexels-photo-1134166.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      title: isEnglish ? "Tambaram Market Area" : <span className="tamil">தாம்பரம் சந்தை பகுதி</span>,
      description: isEnglish 
        ? "Bustling commercial hub with shops, restaurants, and local businesses" 
        : <span className="tamil">கடைகள், உணவகங்கள் மற்றும் உள்ளூர் வணிகங்களுடன் கூடிய பரபரப்பான வணிக மையம்</span>
    },
    {
      image: "https://images.pexels.com/photos/1007025/pexels-photo-1007025.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      title: isEnglish ? "Tambaram Residential Areas" : <span className="tamil">தாம்பரம் குடியிருப்பு பகுதிகள்</span>,
      description: isEnglish 
        ? "Well-planned residential neighborhoods with modern amenities and infrastructure" 
        : <span className="tamil">நவீன வசதிகள் மற்றும் உள்கட்டமைப்புடன் நன்கு திட்டமிடப்பட்ட குடியிருப்பு பகுதிகள்</span>
    },
    {
      image: "https://images.pexels.com/photos/1134166/pexels-photo-1134166.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      title: isEnglish ? "Tambaram Educational Hub" : <span className="tamil">தாம்பரம் கல்வி மையம்</span>,
      description: isEnglish 
        ? "Home to numerous schools, colleges, and educational institutions" 
        : <span className="tamil">பல பள்ளிகள், கல்லூரிகள் மற்றும் கல்வி நிறுவனங்களின் இல்லம்</span>
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="py-16 bg-gray-900 relative overflow-hidden">
      <div className="container-custom">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center mb-4"
          >
            <Camera className="text-accent mr-3" size={32} />
            <h2 className="text-3xl font-bold text-white">
              {isEnglish ? "Discover Tambaram" : <span className="tamil">தாம்பரத்தைக் கண்டறியுங்கள்</span>}
            </h2>
          </motion.div>
          <p className="text-gray-300 max-w-3xl mx-auto">
            {isEnglish 
              ? "Explore the vibrant city of Tambaram through our photo gallery showcasing its landmarks, infrastructure, and community life." 
              : <span className="tamil">தாம்பரத்தின் அடையாளங்கள், உள்கட்டமைப்பு மற்றும் சமூக வாழ்க்கையைக் காட்டும் எங்கள் புகைப்பட காட்சியகம் மூலம் தாம்பரத்தின் துடிப்பான நகரத்தை ஆராயுங்கள்.</span>}
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Main Slideshow Container */}
          <div 
            className="relative h-96 md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <img
                  src={slides[currentSlide].image}
                  alt={typeof slides[currentSlide].title === 'string' ? slides[currentSlide].title : 'Tambaram City'}
                  className="w-full h-full object-cover"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Content Overlay */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="absolute bottom-0 left-0 right-0 p-6 md:p-8 lg:p-12"
                >
                  <div className="flex items-center mb-3">
                    <MapPin className="text-accent mr-2" size={20} />
                    <span className="text-accent font-medium">
                      {isEnglish ? "Tambaram, Chennai" : <span className="tamil">தாம்பரம், சென்னை</span>}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
                    {slides[currentSlide].title}
                  </h3>
                  <p className="text-gray-200 text-sm md:text-base lg:text-lg max-w-2xl">
                    {slides[currentSlide].description}
                  </p>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-accent scale-125' 
                      : 'bg-white/50 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Auto-play indicator */}
            <div className="absolute top-4 right-4">
              <div className={`w-2 h-2 rounded-full ${isAutoPlaying ? 'bg-green-400' : 'bg-gray-400'} animate-pulse`} />
            </div>
          </div>

          {/* Thumbnail Navigation */}
          <div className="mt-6 grid grid-cols-5 gap-3">
            {slides.map((slide, index) => (
              <motion.button
                key={index}
                onClick={() => goToSlide(index)}
                className={`relative h-16 md:h-20 rounded-lg overflow-hidden transition-all duration-300 ${
                  index === currentSlide 
                    ? 'ring-2 ring-accent scale-105' 
                    : 'opacity-70 hover:opacity-100'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={slide.image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                {index === currentSlide && (
                  <div className="absolute inset-0 bg-accent/20" />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-4">
              {isEnglish ? "About Tambaram Municipality" : <span className="tamil">தாம்பரம் நகராட்சி பற்றி</span>}
            </h3>
            <p className="text-gray-300 text-sm md:text-base">
              {isEnglish 
                ? "Tambaram is a prominent suburb in Chennai, Tamil Nadu, known for its excellent connectivity, educational institutions, and growing infrastructure. The municipality serves over 200,000 residents with modern civic amenities and digital services." 
                : <span className="tamil">தாம்பரம் தமிழ்நாட்டின் சென்னையில் உள்ள ஒரு முக்கிய புறநகர் பகுதியாகும், இது சிறந்த இணைப்பு, கல்வி நிறுவனங்கள் மற்றும் வளர்ந்து வரும் உள்கட்டமைப்புக்கு பெயர் பெற்றது. நகராட்சி 200,000 க்கும் மேற்பட்ட குடியிருப்பாளர்களுக்கு நவீன குடிமை வசதிகள் மற்றும் டிஜிட்டல் சேவைகளுடன் சேவை செய்கிறது.</span>}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TambaramSlideshow;