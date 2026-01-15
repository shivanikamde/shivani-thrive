import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Rocket, Sparkles } from 'lucide-react';

const WelcomeScreen = () => {
  const navigate = useNavigate();
  const controls = useAnimation();

  useEffect(() => {
    const sequence = async () => {
      await controls.start({ scale: 1, opacity: 1 });
      await new Promise(resolve => setTimeout(resolve, 2500));
      navigate('/setup');
    };
    sequence();
  }, [controls, navigate]);

  return (
    <div className="welcome-container">
      <motion.div
        className="welcome-card"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={controls}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div
          className="thrive-logo"
          animate={{ 
            y: [0, -10, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Rocket size={80} className="rocket-icon" />
          <Sparkles size={40} className="sparkle-icon-1" />
          <Sparkles size={30} className="sparkle-icon-2" />
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="welcome-title"
        >
          Welcome to <span className="gradient-text">Thrive AI</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="welcome-subtitle"
        >
          Where ambition meets intelligent guidance
        </motion.p>

        <motion.div
          className="loading-dots"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -10, 0] }}
              transition={{ 
                duration: 0.6, 
                repeat: Infinity, 
                delay: i * 0.2 
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      <div className="gradient-orb orb-3"></div>
    </div>
  );
};

export default WelcomeScreen;
