import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Trophy, Target, BookOpen, TrendingUp, Star, Zap, Award, Calendar, Activity, Rocket } from 'lucide-react';

const DummyDashboard = ({ data }) => {
  const navigate = useNavigate();
  const readinessScore = 72;

  // Mock learning path based on passion
  const getLearningPath = (passion) => {
    const paths = {
      ai: ['Python Basics', 'Machine Learning Fundamentals', 'Neural Networks', 'NLP Basics'],
      web: ['HTML/CSS Mastery', 'JavaScript ES6+', 'React.js', 'Backend with Node.js'],
      data: ['Statistics', 'Python for Data Science', 'Data Visualization', 'SQL Mastery']
    };
    return paths[passion] || paths.web;
  };

  const learningPath = getLearningPath(data.passion);

  return (
    <div className="dashboard-wrapper">
      {/* Header */}
      <motion.header
        className="dashboard-header-main"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="header-content">
          <div>
            <h1>Welcome back! 🚀</h1>
            <p>Ready to continue your journey?</p>
          </div>
          <div className="streak-badge">
            <Zap size={20} />
            <span>0 Day Streak</span>
          </div>
        </div>
      </motion.header>

      <div className="dashboard-container">
        {/* Stats Overview */}
        <motion.section
          className="stats-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="stats-grid-dashboard">
            {[
              { icon: Target, label: 'Goals Completed', value: '0/2', color: '#FBBF24' },
              { icon: BookOpen, label: 'Lessons Completed', value: '0', color: '#06B6D4' },
              { icon: Trophy, label: 'XP Earned', value: '0', color: '#A855F7' },
              { icon: Award, label: 'Achievements', value: '0', color: '#10B981' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="stat-card-dashboard"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="stat-icon" style={{ color: stat.color }}>
                  <stat.icon size={28} />
                </div>
                <div className="stat-info">
                  <span className="stat-label">{stat.label}</span>
                  <span className="stat-value" style={{ color: stat.color }}>{stat.value}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Career Path CTA Banner */}
        <motion.section
          className="career-path-banner"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="banner-content">
            <div className="banner-icon">
              <Rocket size={40} />
            </div>
            <div className="banner-text">
              <h3>Discover Your Perfect Career Path</h3>
              <p>Get AI-powered recommendations based on your skills and interests</p>
            </div>
            <motion.button
              className="banner-cta-button"
              onClick={() => navigate('/career-path')}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(251, 191, 36, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              <Rocket size={20} />
              Explore Careers
            </motion.button>
          </div>
        </motion.section>

        {/* Main Content Grid */}
        <div className="dashboard-grid">
          {/* Left Column */}
          <div className="dashboard-left">
            {/* Readiness Score */}
            <motion.div
              className="score-widget"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h3>Career Readiness</h3>
              <div className="score-circle-container">
                <svg viewBox="0 0 200 200" className="score-svg">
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
                    transition={{ delay: 0.6, duration: 1.5, ease: "easeOut" }}
                    transform="rotate(-90 100 100)"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FBBF24" />
                      <stop offset="100%" stopColor="#06B6D4" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="score-value-center">
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="score-number"
                  >
                    {readinessScore}%
                  </motion.span>
                </div>
              </div>
              <p className="score-description">
                You're on the right path! Complete quests to improve your score.
              </p>
            </motion.div>

            {/* Active Quests */}
            <motion.div
              className="quests-widget"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <h3>Active Quests</h3>
              <div className="quest-list">
                <motion.div
                  className="quest-item"
                  whileHover={{ x: 5 }}
                >
                  <div className="quest-icon-small">
                    <BookOpen size={24} />
                  </div>
                  <div className="quest-details">
                    <h4>Complete Your First Lesson</h4>
                    <div className="quest-progress">
                      <div className="progress-bar-small">
                        <motion.div
                          className="progress-fill-small"
                          initial={{ width: '0%' }}
                          animate={{ width: '0%' }}
                        />
                      </div>
                      <span>0/5 lessons</span>
                    </div>
                  </div>
                  <div className="quest-reward">+250 XP</div>
                </motion.div>

                <motion.div
                  className="quest-item"
                  whileHover={{ x: 5 }}
                >
                  <div className="quest-icon-small">
                    <Target size={24} />
                  </div>
                  <div className="quest-details">
                    <h4>Set Your Weekly Goals</h4>
                    <div className="quest-progress">
                      <div className="progress-bar-small">
                        <motion.div
                          className="progress-fill-small"
                          initial={{ width: '0%' }}
                          animate={{ width: '0%' }}
                        />
                      </div>
                      <span>0/3 goals</span>
                    </div>
                  </div>
                  <div className="quest-reward">+100 XP</div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="dashboard-right">
            {/* Learning Path */}
            <motion.div
              className="learning-path-widget"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <h3>Your Learning Path</h3>
              <div className="path-steps">
                {learningPath.map((step, idx) => (
                  <motion.div
                    key={idx}
                    className="path-step"
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.7 + idx * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="step-number">{idx + 1}</div>
                    <div className="step-content">
                      <h4>{step}</h4>
                      <span className="step-status">Not Started</span>
                    </div>
                    <div className="step-lock">🔒</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Upcoming Events */}
            <motion.div
              className="events-widget"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <h3>
                <Calendar size={20} />
                Upcoming Events
              </h3>
              <div className="events-list">
                <div className="event-item">
                  <div className="event-date">
                    <span className="event-day">15</span>
                    <span className="event-month">JAN</span>
                  </div>
                  <div className="event-details">
                    <h4>Live Coding Session</h4>
                    <p>Build a React Component</p>
                    <span className="event-time">6:00 PM IST</span>
                  </div>
                </div>
                <div className="event-item">
                  <div className="event-date">
                    <span className="event-day">18</span>
                    <span className="event-month">JAN</span>
                  </div>
                  <div className="event-details">
                    <h4>Career Mentorship</h4>
                    <p>1-on-1 with Industry Expert</p>
                    <span className="event-time">4:00 PM IST</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Activity Feed */}
            <motion.div
              className="activity-widget"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <h3>
                <Activity size={20} />
                Recent Activity
              </h3>
              <div className="activity-list">
                <div className="activity-item">
                  <Star size={16} className="activity-icon" />
                  <span>Profile created successfully</span>
                  <span className="activity-time">Just now</span>
                </div>
                <div className="activity-item">
                  <Trophy size={16} className="activity-icon" />
                  <span>Welcome achievement unlocked</span>
                  <span className="activity-time">Just now</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DummyDashboard;
