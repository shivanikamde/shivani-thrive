import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, BookOpen, TrendingUp } from 'lucide-react';

const DashboardReveal = ({ data }) => {
  const readinessScore = 72; // Mock score

  return (
    <div className="dashboard-container">
      <motion.div
        className="dashboard-header"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Welcome to Your Journey!</h1>
        <p>Here's your personalized learning dashboard</p>
      </motion.div>

      {/* Readiness Score */}
      <motion.div
        className="score-card"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
      >
        <div className="score-circle">
          <svg viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="90" fill="none" stroke="#1e293b" strokeWidth="20" />
            <motion.circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="20"
              strokeLinecap="round"
              strokeDasharray={565.48}
              initial={{ strokeDashoffset: 565.48 }}
              animate={{ strokeDashoffset: 565.48 - (565.48 * readinessScore) / 100 }}
              transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
              transform="rotate(-90 100 100)"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
          </svg>
          <div className="score-value">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {readinessScore}%
            </motion.span>
            <span className="score-label">Readiness</span>
          </div>
        </div>
      </motion.div>

      {/* First Quest */}
      <motion.div
        className="quest-section"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <h2 className="section-title">Your First Quest</h2>
        <motion.div
          className="quest-card"
          whileHover={{ scale: 1.02, boxShadow: '0 20px 60px rgba(251, 191, 36, 0.3)' }}
        >
          <div className="quest-icon">
            <BookOpen size={40} />
          </div>
          <div className="quest-content">
            <h3>Master React Fundamentals</h3>
            <p>Complete 5 interactive lessons and build your first component</p>
            <div className="quest-meta">
              <span className="quest-difficulty">Beginner</span>
              <span className="quest-duration">2-3 hours</span>
              <span className="quest-xp">+250 XP</span>
            </div>
          </div>
          <motion.button
            className="quest-button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            Start Quest →
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        className="stats-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        {[
          { icon: Trophy, label: 'Achievements', value: '0' },
          { icon: Target, label: 'Goals Set', value: '2' },
          { icon: TrendingUp, label: 'Progress', value: '0%' }
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            className="stat-card"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2 + idx * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <stat.icon size={32} />
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default DashboardReveal;
