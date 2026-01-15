import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Brain, Zap, Target } from 'lucide-react';

const AIAnalysis = ({ data }) => {
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate AI processing
    const timer = setTimeout(() => {
      navigate('/dashboard');
    }, 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="analysis-container">
      <motion.div
        className="analysis-card"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="ai-brain"
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            rotate: { duration: 3, repeat: Infinity, ease: "linear" },
            scale: { duration: 1.5, repeat: Infinity }
          }}
        >
          <Brain size={100} />
        </motion.div>

        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="analysis-title"
        >
          Analyzing Your Profile
        </motion.h2>

        <div className="analysis-items">
          {[
            { icon: Zap, text: 'Parsing your resume', delay: 0.5 },
            { icon: Target, text: 'Mapping your goals', delay: 1 },
            { icon: Brain, text: 'Creating personalized path', delay: 1.5 }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="analysis-item"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: item.delay }}
            >
              <item.icon size={24} />
              <span>{item.text}</span>
              <motion.div
                className="check-mark"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: item.delay + 0.5 }}
              >
                ✓
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="progress-spinner"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      <div className="gradient-orb orb-4"></div>
    </div>
  );
};

export default AIAnalysis;
