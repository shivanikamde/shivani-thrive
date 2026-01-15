import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Target, TrendingUp } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      {/* Hero Section */}
      <motion.div 
        className="hero-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="hero-content"
        >
          <motion.div
            className="sparkle-badge"
            animate={{ 
              scale: [1, 1.05, 1],
              boxShadow: [
                '0 0 20px rgba(251, 191, 36, 0.3)',
                '0 0 40px rgba(251, 191, 36, 0.5)',
                '0 0 20px rgba(251, 191, 36, 0.3)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles size={20} />
            <span>AI-Powered Career Mentor</span>
          </motion.div>

          <h1 className="hero-title">
            Transform Your Career
            <span className="gradient-text"> With AI Guidance</span>
          </h1>

          <p className="hero-subtitle">
            Get personalized learning paths, real-time mentorship, and achieve your career goals faster than ever before.
          </p>

          <motion.button
            className="cta-button"
            onClick={() => navigate('/welcome')}
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(251, 191, 36, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Get Started
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>

        {/* Gradient Orbs */}
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
      </motion.div>

      {/* Feature Grid */}
      <motion.div 
        className="feature-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        {[
          { icon: Target, title: 'Personalized Paths', desc: 'Custom learning journeys tailored to your goals' },
          { icon: TrendingUp, title: 'Track Progress', desc: 'Monitor your growth with AI-driven insights' },
          { icon: Sparkles, title: 'Smart Mentorship', desc: 'Get guidance exactly when you need it' }
        ].map((feature, idx) => (
          <motion.div
            key={idx}
            className="feature-card"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 + idx * 0.2 }}
            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(6, 182, 212, 0.2)' }}
          >
            <div className="feature-icon">
              <feature.icon size={32} />
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default LandingPage;
