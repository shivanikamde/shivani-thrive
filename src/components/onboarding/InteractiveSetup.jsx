import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Briefcase, RefreshCw, Upload, CheckCircle, Linkedin } from 'lucide-react';

const InteractiveSetup = ({ onboardingData, setOnboardingData }) => {
  const [step, setStep] = useState(1);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [passion, setPassion] = useState('');
  const [answers, setAnswers] = useState({});
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [linkedinConnected, setLinkedinConnected] = useState(false);
  const navigate = useNavigate();

  const statuses = [
    { id: 'student', label: 'Student', icon: GraduationCap },
    { id: 'grad', label: 'Graduate', icon: Briefcase },
    { id: 'switcher', label: 'Career Switcher', icon: RefreshCw }
  ];

  // Dynamic questions based on status
  const getQuestions = (status) => {
    const questionSets = {
      student: [
        {
          id: 'q1',
          question: 'What year are you in?',
          placeholder: 'e.g., 2nd year, Final year, First semester'
        },
        {
          id: 'q2',
          question: 'What do you want to achieve in the next 6 months?',
          placeholder: 'e.g., Complete React course, Build 3 projects, Get an internship'
        },
        {
          id: 'q3',
          question: 'What\'s your biggest challenge right now?',
          placeholder: 'e.g., Time management, Understanding DSA, Finding projects'
        },
        {
          id: 'q4',
          question: 'What skills do you want to master?',
          placeholder: 'e.g., JavaScript, Python, Machine Learning, System Design'
        },
        {
          id: 'q5',
          question: 'How many hours per week can you dedicate to learning?',
          placeholder: 'e.g., 10-15 hours, 20+ hours, Weekends only'
        }
      ],
      grad: [
        {
          id: 'q1',
          question: 'What role are you targeting?',
          placeholder: 'e.g., Frontend Developer, Data Analyst, Product Manager'
        },
        {
          id: 'q2',
          question: 'What companies or industries interest you?',
          placeholder: 'e.g., Tech startups, FAANG, Fintech, Healthcare tech'
        },
        {
          id: 'q3',
          question: 'What gaps do you need to fill to land your dream role?',
          placeholder: 'e.g., Portfolio projects, Interview prep, Networking, Certifications'
        },
        {
          id: 'q4',
          question: 'What\'s your timeline for getting hired?',
          placeholder: 'e.g., 3 months, 6 months, Actively interviewing'
        },
        {
          id: 'q5',
          question: 'What salary range are you targeting?',
          placeholder: 'e.g., 5-8 LPA, 10-15 LPA, Above 20 LPA'
        }
      ],
      switcher: [
        {
          id: 'q1',
          question: 'What field are you transitioning from?',
          placeholder: 'e.g., Marketing, Finance, Mechanical Engineering, Teaching'
        },
        {
          id: 'q2',
          question: 'What attracted you to this new career path?',
          placeholder: 'e.g., Remote work, Better pay, Passion for technology, Job security'
        },
        {
          id: 'q3',
          question: 'What transferable skills do you bring?',
          placeholder: 'e.g., Problem-solving, Communication, Project management, Creativity'
        },
        {
          id: 'q4',
          question: 'What\'s your biggest concern about switching careers?',
          placeholder: 'e.g., Starting salary, Learning curve, Age factor, Time investment'
        },
        {
          id: 'q5',
          question: 'How much time can you invest in this transition?',
          placeholder: 'e.g., Full-time for 6 months, Part-time while working, Weekends only'
        }
      ]
    };
    return questionSets[status] || [];
  };

  const questions = getQuestions(selectedStatus);

  const handleStatusSelect = (status) => {
    setSelectedStatus(status);
    setOnboardingData({ ...onboardingData, status });
    setTimeout(() => setStep(2), 600);
  };

  const handlePassionSubmit = () => {
    if (passion.trim()) {
      setOnboardingData({ ...onboardingData, passion });
      setTimeout(() => setStep(3), 300);
    }
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const handleQuestionsSubmit = () => {
    setOnboardingData({ ...onboardingData, answers });
    setStep(4);
  };

  const canProceedToQuestions = () => {
    return Object.keys(answers).length === questions.length && 
           Object.values(answers).every(val => val.trim() !== '');
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setOnboardingData({ ...onboardingData, resume: file });
      setResumeUploaded(true);
    }
  };

  const handleLinkedinConnect = () => {
    // In production, this would trigger LinkedIn OAuth
    // For now, simulate connection
    setLinkedinConnected(true);
    setOnboardingData({ ...onboardingData, linkedinConnected: true });
  };

  const canGoToDashboard = resumeUploaded && linkedinConnected;

  return (
    <div className="setup-container">
      {/* Progress Bar */}
      <motion.div className="progress-bar">
        <motion.div 
          className="progress-fill"
          initial={{ width: '0%' }}
          animate={{ width: `${(step / 4) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </motion.div>

      <AnimatePresence mode="wait">
        {/* Step 1: Status */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100, scale: 0.8 }}
            transition={{ duration: 0.5 }}
            className="step-container"
          >
            <h2 className="step-title">What's your current status?</h2>
            <div className="options-grid">
              {statuses.map((status, idx) => (
                <motion.button
                  key={status.id}
                  className={`option-card ${selectedStatus === status.id ? 'selected' : ''}`}
                  onClick={() => handleStatusSelect(status.id)}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <status.icon size={48} />
                  <span>{status.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Passion - Textarea */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100, scale: 0.8 }}
            transition={{ duration: 0.5 }}
            className="step-container"
          >
            <h2 className="step-title">What's your passion?</h2>
            <motion.div
              className="passion-input-container"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <p className="passion-subtitle">Tell us what excites you in tech</p>
              <textarea
                placeholder="e.g., AI & ML, Web Development, Data Science, Mobile Apps, Cybersecurity, Cloud Computing, Game Development, Blockchain"
                value={passion}
                onChange={(e) => setPassion(e.target.value)}
                className="passion-textarea"
                rows="4"
              />
              <motion.button
                className="cta-button"
                onClick={handlePassionSubmit}
                disabled={!passion.trim()}
                whileHover={passion.trim() ? { scale: 1.05 } : {}}
                whileTap={passion.trim() ? { scale: 0.95 } : {}}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Continue →
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {/* Step 3: Dynamic Questions */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100, scale: 0.8 }}
            transition={{ duration: 0.5 }}
            className="step-container"
          >
            <h2 className="step-title">Tell us about yourself</h2>
            <div className="questions-form">
              {questions.map((q, idx) => (
                <motion.div 
                  key={q.id}
                  className="input-group"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <label>{q.question}</label>
                  <textarea
                    placeholder={q.placeholder}
                    value={answers[q.id] || ''}
                    onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                    className="question-textarea"
                    rows="3"
                  />
                </motion.div>
              ))}

              <motion.button
                className="cta-button"
                onClick={handleQuestionsSubmit}
                disabled={!canProceedToQuestions()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: questions.length * 0.1 + 0.2 }}
              >
                Continue →
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Step 4: Resume & LinkedIn */}
        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100, scale: 0.8 }}
            transition={{ duration: 0.5 }}
            className="step-container"
          >
            <h2 className="step-title">Complete your profile</h2>
            
            <div className="profile-completion-grid">
              {/* Resume Upload */}
              <motion.div
                className="completion-card"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h3>Upload Resume</h3>
                <motion.label
                  className={`upload-area-compact ${resumeUploaded ? 'uploaded' : ''}`}
                  whileHover={{ scale: 1.02, borderColor: '#FBBF24' }}
                >
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeUpload}
                    style={{ display: 'none' }}
                  />
                  {!resumeUploaded ? (
                    <>
                      <Upload size={48} />
                      <span>Click to upload</span>
                      <span className="upload-hint">PDF, DOC up to 10MB</span>
                    </>
                  ) : (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="upload-success"
                    >
                      <CheckCircle size={48} />
                      <span>Resume uploaded!</span>
                    </motion.div>
                  )}
                </motion.label>
              </motion.div>

              {/* LinkedIn Connect */}
              <motion.div
                className="completion-card"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <h3>Connect LinkedIn</h3>
                <motion.button
                  className={`linkedin-button ${linkedinConnected ? 'connected' : ''}`}
                  onClick={handleLinkedinConnect}
                  disabled={linkedinConnected}
                  whileHover={!linkedinConnected ? { scale: 1.05 } : {}}
                  whileTap={!linkedinConnected ? { scale: 0.95 } : {}}
                >
                  {!linkedinConnected ? (
                    <>
                      <Linkedin size={24} />
                      <span>Connect LinkedIn</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle size={24} />
                      <span>LinkedIn Connected!</span>
                    </>
                  )}
                </motion.button>
                <p className="linkedin-hint">
                  We'll import your experience and education
                </p>
              </motion.div>
            </div>

            {/* Dashboard Button */}
            <motion.button
              className="cta-button dashboard-cta"
              onClick={() => navigate('/dashboard')}
              disabled={!canGoToDashboard}
              whileHover={canGoToDashboard ? { scale: 1.05 } : {}}
              whileTap={canGoToDashboard ? { scale: 0.95 } : {}}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {canGoToDashboard ? 'Go to Dashboard →' : 'Complete both steps to continue'}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InteractiveSetup;
