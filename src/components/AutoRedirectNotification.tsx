import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, X, Home } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface AutoRedirectNotificationProps {
  isEnglish: boolean;
}

const AutoRedirectNotification: React.FC<AutoRedirectNotificationProps> = ({ isEnglish }) => {
  const [showWarning, setShowWarning] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [lastActivity, setLastActivity] = useState(Date.now());
  const location = useLocation();
  const navigate = useNavigate();

  const resetActivity = () => {
    setLastActivity(Date.now());
    setShowWarning(false);
    setCountdown(30);
  };

  useEffect(() => {
    const events = [
      'mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 
      'click', 'keydown', 'mousewheel', 'DOMMouseScroll', 'touchmove', 'touchend'
    ];

    const handleActivity = () => {
      resetActivity();
    };

    events.forEach(event => {
      document.addEventListener(event, handleActivity, true);
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleActivity, true);
      });
    };
  }, []);

  useEffect(() => {
    // Don't show warning on home page
    if (location.pathname === '/') {
      setShowWarning(false);
      return;
    }

    const checkInactivity = () => {
      const now = Date.now();
      const timeSinceLastActivity = now - lastActivity;
      
      // Show warning at 1 minute 30 seconds (90 seconds)
      if (timeSinceLastActivity >= 90000 && !showWarning) {
        setShowWarning(true);
        setCountdown(30);
      }
      
      // Auto redirect at 2 minutes (120 seconds)
      if (timeSinceLastActivity >= 120000) {
        navigate('/');
        setShowWarning(false);
      }
    };

    const interval = setInterval(checkInactivity, 1000);
    return () => clearInterval(interval);
  }, [lastActivity, location.pathname, navigate, showWarning]);

  useEffect(() => {
    if (showWarning && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (showWarning && countdown === 0) {
      navigate('/');
      setShowWarning(false);
    }
  }, [showWarning, countdown, navigate]);

  const handleStayOnPage = () => {
    resetActivity();
  };

  const handleGoHome = () => {
    navigate('/');
    setShowWarning(false);
  };

  return (
    <AnimatePresence>
      {showWarning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9998] p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full"
          >
            <div className="text-center">
              <div className="bg-orange-100 rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Clock className="text-orange-600" size={32} />
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {isEnglish ? "Inactivity Detected" : <span className="tamil">செயலற்ற நிலை கண்டறியப்பட்டது</span>}
              </h3>
              
              <p className="text-gray-600 mb-4">
                {isEnglish 
                  ? `You will be redirected to the home page in ${countdown} seconds due to inactivity.`
                  : <span className="tamil">செயலற்ற நிலை காரணமாக {countdown} வினாடிகளில் நீங்கள் முகப்புப் பக்கத்திற்கு திருப்பி விடப்படுவீர்கள்.</span>}
              </p>
              
              <div className="bg-gray-200 rounded-full h-2 mb-6">
                <motion.div
                  className="bg-orange-500 h-2 rounded-full"
                  initial={{ width: '100%' }}
                  animate={{ width: `${(countdown / 30) * 100}%` }}
                  transition={{ duration: 1, ease: 'linear' }}
                />
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={handleStayOnPage}
                  className="flex-1 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  {isEnglish ? "Stay on Page" : <span className="tamil">பக்கத்தில் இருங்கள்</span>}
                </button>
                <button
                  onClick={handleGoHome}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center"
                >
                  <Home size={16} className="mr-2" />
                  {isEnglish ? "Go Home" : <span className="tamil">முகப்புக்கு செல்லுங்கள்</span>}
                </button>
              </div>
              
              <button
                onClick={handleStayOnPage}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AutoRedirectNotification;