import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const useAutoRedirect = (timeoutMinutes: number = 2) => {
  const navigate = useNavigate();
  const location = useLocation();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastActivityRef = useRef<number>(Date.now());

  const resetTimer = () => {
    lastActivityRef.current = Date.now();
    
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Only set timeout if not on home page
    if (location.pathname !== '/') {
      timeoutRef.current = setTimeout(() => {
        navigate('/');
      }, timeoutMinutes * 60 * 1000); // Convert minutes to milliseconds
    }
  };

  useEffect(() => {
    // Events that indicate user activity
    const events = [
      'mousedown',
      'mousemove',
      'keypress',
      'scroll',
      'touchstart',
      'click',
      'keydown',
      'mousewheel',
      'DOMMouseScroll',
      'touchmove',
      'touchend'
    ];

    const handleActivity = () => {
      resetTimer();
    };

    // Add event listeners
    events.forEach(event => {
      document.addEventListener(event, handleActivity, true);
    });

    // Set initial timer
    resetTimer();

    // Cleanup function
    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleActivity, true);
      });
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [location.pathname, navigate, timeoutMinutes]);

  // Reset timer when route changes
  useEffect(() => {
    resetTimer();
  }, [location.pathname]);

  return null;
};

export default useAutoRedirect;