import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';

const FloatingSocialIcons = () => {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col space-y-3 floating-social">
      {/* WhatsApp Icon */}
      <motion.a
        href="https://whatsapp.com/channel/0029VaqlOACBadmejYWP7b3T"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative"
        initial={{ scale: 0, rotate: -180, x: 100 }}
        animate={{ scale: 1, rotate: 0, x: 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 300, 
          damping: 25,
          delay: 0.3 
        }}
        whileHover={{ 
          scale: 1.1,
          rotate: [0, -8, 8, -8, 0],
          transition: { 
            duration: 0.6,
            scale: { duration: 0.2 }
          }
        }}
        whileTap={{ scale: 0.9 }}
      >
        {/* Enhanced WhatsApp background with gradient and shadow */}
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 via-green-500 to-green-600 flex items-center justify-center shadow-2xl group-hover:shadow-green-500/50 transition-all duration-300 social-icon border-3 border-white/20 backdrop-blur-sm">
          <MessageCircle size={20} className="text-white drop-shadow-lg" strokeWidth={2.5} />
        </div>
        
        {/* Enhanced floating animation */}
        <motion.div
          className="absolute inset-0"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Enhanced pulse effect with multiple layers */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-br from-green-400 to-green-600 opacity-40"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0, 0.4],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Secondary pulse ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-3 border-green-400 opacity-30"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
      </motion.a>

      {/* Instagram Icon */}
      <motion.a
        href="https://www.instagram.com/reel/DME1lFcCHXc/?igsh=ajdyMG9rc2l5dDE4"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative"
        initial={{ scale: 0, rotate: -180, x: 100 }}
        animate={{ scale: 1, rotate: 0, x: 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 300, 
          damping: 25,
          delay: 0.5 
        }}
        whileHover={{ 
          scale: 1.1,
          rotate: [0, -8, 8, -8, 0],
          transition: { 
            duration: 0.6,
            scale: { duration: 0.2 }
          }
        }}
        whileTap={{ scale: 0.9 }}
      >
        {/* Enhanced Instagram gradient background */}
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center shadow-2xl group-hover:shadow-pink-500/50 transition-all duration-300 social-icon border-3 border-white/20 backdrop-blur-sm relative overflow-hidden">
          {/* Inner gradient overlay for depth */}
          <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-purple-600/30 via-transparent to-orange-300/30"></div>
          <Instagram size={20} className="text-white drop-shadow-lg relative z-10" strokeWidth={2.5} />
        </div>
        
        {/* Enhanced floating animation */}
        <motion.div
          className="absolute inset-0"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Enhanced pulse effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-400 opacity-40"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0, 0.4],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Secondary pulse ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-3 border-pink-400 opacity-30"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.7
          }}
        />
      </motion.a>

      {/* Facebook Icon */}
      <motion.a
        href="https://www.facebook.com/share/v/19FJaHXPPm/"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative"
        initial={{ scale: 0, rotate: 180, x: 100 }}
        animate={{ scale: 1, rotate: 0, x: 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 300, 
          damping: 25,
          delay: 0.7 
        }}
        whileHover={{ 
          scale: 1.1,
          rotate: [0, 8, -8, 8, 0],
          transition: { 
            duration: 0.6,
            scale: { duration: 0.2 }
          }
        }}
        whileTap={{ scale: 0.9 }}
      >
        {/* Enhanced Facebook background */}
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 flex items-center justify-center shadow-2xl group-hover:shadow-blue-500/50 transition-all duration-300 social-icon border-3 border-white/20 backdrop-blur-sm relative overflow-hidden">
          {/* Inner gradient overlay for depth */}
          <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-blue-400/30 via-transparent to-blue-800/30"></div>
          <Facebook size={20} className="text-white drop-shadow-lg relative z-10" strokeWidth={2.5} />
        </div>
        
        {/* Enhanced floating animation */}
        <motion.div
          className="absolute inset-0"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
        
        {/* Enhanced pulse effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 opacity-40"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0, 0.4],
          }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.3
          }}
        />
        
        {/* Secondary pulse ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-3 border-blue-400 opacity-30"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.9
          }}
        />
      </motion.a>

      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-green-500/10 blur-xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

export default FloatingSocialIcons;