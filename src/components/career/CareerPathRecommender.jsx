import React, { useState, useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import { TextureLoader } from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Code, Database, Cloud, X, Rocket, TrendingUp, Target, Award, ChevronRight, Zap, Circle, ArrowRight } from 'lucide-react';
import * as THREE from 'three';
import '../../styles/CareerPathRecommender.css';

const CareerPathRecommender = () => {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [hoveredPlanet, setHoveredPlanet] = useState(null);
  const [stage, setStage] = useState('solar');
  const [selectedCareerForRoadmap, setSelectedCareerForRoadmap] = useState(null);

  const careers = [
    {
      id: 0,
      name: 'AI & Machine Learning Engineer',
      planet: 'Mercury',
      icon: Brain,
      color: '#8B7355',
      position: [8, 0, 0],
      size: 0.6,
      orbitRadius: 8,
      orbitSpeed: 0.004,
      rotationSpeed: 0.004,
      baseColor: '#8B7355',
      secondaryColor: '#6B5644',
      accentColor: '#B8A48C',
      demand: 95,
      growth: '+34%',
      salary: '₹12-50 LPA',
      description: 'Build intelligent systems that learn and adapt',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'NLP', 'Computer Vision'],
      trends: ['Generative AI', 'LLMs', 'AI Ethics', 'MLOps'],
      companies: ['OpenAI', 'Google', 'Microsoft', 'Meta', 'Nvidia'],
      roadmap: [
        { stage: 'Foundation', level: 1, nodes: ['Python Basics', 'Statistics', 'Linear Algebra', 'Calculus'] },
        { stage: 'Core ML', level: 2, nodes: ['Supervised Learning', 'Unsupervised Learning', 'Feature Engineering', 'Model Evaluation'] },
        { stage: 'Deep Learning', level: 3, nodes: ['Neural Networks', 'CNNs', 'RNNs', 'Transformers'] },
        { stage: 'Specialization', level: 4, nodes: ['NLP', 'Computer Vision', 'Reinforcement Learning', 'GANs'] },
        { stage: 'Advanced', level: 5, nodes: ['LLM Fine-tuning', 'MLOps', 'Model Deployment', 'AI Ethics'] },
        { stage: 'Expert', level: 6, nodes: ['Research', 'Architecture Design', 'Team Leadership', 'Innovation'] }
      ]
    },
    {
      id: 1,
      name: 'Full-Stack Developer',
      planet: 'Venus',
      icon: Code,
      color: '#E8D4A0',
      position: [12, 0, 0],
      size: 0.7,
      orbitRadius: 12,
      orbitSpeed: 0.003,
      rotationSpeed: 0.002,
      baseColor: '#E8D4A0',
      secondaryColor: '#C9B380',
      accentColor: '#FFF4D4',
      demand: 85,
      growth: '+25%',
      salary: '₹6-30 LPA',
      description: 'Create complete web applications end-to-end',
      skills: ['React', 'Node.js', 'TypeScript', 'REST APIs', 'MongoDB', 'PostgreSQL'],
      trends: ['Next.js', 'Edge Computing', 'WebAssembly', 'Micro-frontends'],
      companies: ['Vercel', 'Netflix', 'Airbnb', 'Stripe', 'Shopify'],
      roadmap: [
        { stage: 'Foundation', level: 1, nodes: ['HTML/CSS', 'JavaScript', 'Git', 'Web Fundamentals'] },
        { stage: 'Frontend', level: 2, nodes: ['React', 'State Management', 'Responsive Design', 'REST APIs'] },
        { stage: 'Backend', level: 3, nodes: ['Node.js', 'Express', 'Databases', 'Authentication'] },
        { stage: 'Full-Stack', level: 4, nodes: ['TypeScript', 'GraphQL', 'Testing', 'Deployment'] },
        { stage: 'Advanced', level: 5, nodes: ['Next.js', 'Microservices', 'Performance', 'Security'] },
        { stage: 'Expert', level: 6, nodes: ['System Design', 'Architecture', 'Team Leadership', 'Best Practices'] }
      ]
    },
    {
      id: 2,
      name: 'Cloud Architect',
      planet: 'Earth',
      icon: Cloud,
      color: '#4A90E2',
      position: [16, 0, 0],
      size: 0.75,
      orbitRadius: 16,
      orbitSpeed: 0.002,
      rotationSpeed: 0.005,
      baseColor: '#1E88E5',
      secondaryColor: '#2E7D32',
      accentColor: '#4FC3F7',
      demand: 90,
      growth: '+28%',
      salary: '₹15-60 LPA',
      description: 'Design scalable cloud infrastructure at scale',
      skills: ['AWS/Azure/GCP', 'Kubernetes', 'Terraform', 'Docker', 'Microservices', 'CI/CD'],
      trends: ['Multi-cloud', 'Serverless', 'Edge Computing', 'FinOps'],
      companies: ['AWS', 'Microsoft', 'Google Cloud', 'IBM', 'Oracle'],
      roadmap: [
        { stage: 'Foundation', level: 1, nodes: ['Linux Basics', 'Networking', 'Security Fundamentals', 'Scripting'] },
        { stage: 'Cloud Basics', level: 2, nodes: ['AWS/Azure Basics', 'Storage Services', 'Compute Services', 'IAM'] },
        { stage: 'Intermediate', level: 3, nodes: ['Kubernetes', 'Docker', 'Load Balancing', 'Auto Scaling'] },
        { stage: 'Advanced', level: 4, nodes: ['Terraform', 'CI/CD', 'Monitoring', 'Cost Optimization'] },
        { stage: 'Architecture', level: 5, nodes: ['Microservices', 'Serverless', 'Multi-cloud', 'Disaster Recovery'] },
        { stage: 'Expert', level: 6, nodes: ['Solution Design', 'Migration Strategy', 'Team Leadership', 'Innovation'] }
      ]
    },
    {
      id: 3,
      name: 'Data Engineer',
      planet: 'Mars',
      icon: Database,
      color: '#CD5C5C',
      position: [20, 0, 0],
      size: 0.65,
      orbitRadius: 20,
      orbitSpeed: 0.0015,
      rotationSpeed: 0.004,
      baseColor: '#CD5C5C',
      secondaryColor: '#A04040',
      accentColor: '#E88B7B',
      demand: 88,
      growth: '+42%',
      salary: '₹10-45 LPA',
      description: 'Build data infrastructure pipelines',
      skills: ['Python', 'SQL', 'Apache Spark', 'Kafka', 'dbt', 'Snowflake', 'Airflow'],
      trends: ['Real-time Processing', 'Data Mesh', 'Lakehouse Architecture', 'DataOps'],
      companies: ['Snowflake', 'Databricks', 'Confluent', 'Amazon', 'Uber'],
      roadmap: [
        { stage: 'Foundation', level: 1, nodes: ['SQL Basics', 'Python', 'Database Design', 'Data Modeling'] },
        { stage: 'ETL', level: 2, nodes: ['Data Pipelines', 'ETL Tools', 'Data Quality', 'Scheduling'] },
        { stage: 'Big Data', level: 3, nodes: ['Apache Spark', 'Hadoop', 'Kafka', 'NoSQL'] },
        { stage: 'Cloud Data', level: 4, nodes: ['Snowflake', 'BigQuery', 'Redshift', 'Data Warehouse'] },
        { stage: 'Advanced', level: 5, nodes: ['Airflow', 'dbt', 'Data Mesh', 'Real-time Processing'] },
        { stage: 'Expert', level: 6, nodes: ['Architecture', 'DataOps', 'Team Leadership', 'Cost Optimization'] }
      ]
    }
  ];

  const showRoadmap = (careerName) => {
    setSelectedCareerForRoadmap(careerName);
    setStage('roadmap');
  };

  return (
    <div className="career-recommender-wrapper-3d">
      <AnimatePresence mode="wait">
        {stage === 'solar' && (
          <motion.div
            key="solar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="solar-3d-stage"
          >
            <motion.div
              className="solar-header-3d"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <h1 className="solar-title-3d">
                <span className="gradient-text-cosmic">Your Career Universe</span>
              </h1>
              <p className="solar-subtitle-3d">
                Drag to explore • Click planets to discover opportunities
              </p>
            </motion.div>

            <div className="canvas-container">
              <Canvas
                camera={{ position: [0, 20, 30], fov: 50 }}
                gl={{ antialias: true, alpha: true }}
              >
                <color attach="background" args={['#000000']} />
                
                {/* UPDATED LIGHTING */}
                <ambientLight intensity={0.5} />
                <pointLight position={[0, 0, 0]} intensity={2.5} color="#FDB813" distance={50} />
                <directionalLight position={[10, 10, 5]} intensity={0.5} color="#FFFFFF" />
                
                <Suspense fallback={null}>
                  <Stars radius={300} depth={60} count={8000} factor={7} saturation={0} fade speed={1} />
                  
                  <Sun />
                  
                  {careers.map((career) => (
                    <Planet
                      key={career.id}
                      career={career}
                      onHover={setHoveredPlanet}
                      onClick={setSelectedPlanet}
                      isHovered={hoveredPlanet === career.id}
                    />
                  ))}
                </Suspense>
                
                <OrbitControls
                  enablePan={true}
                  enableZoom={true}
                  enableRotate={true}
                  minDistance={15}
                  maxDistance={60}
                  maxPolarAngle={Math.PI / 2}
                />
              </Canvas>
            </div>

            {/* Career Detail Panel */}
            <AnimatePresence>
              {selectedPlanet !== null && (
                <CareerDetailPanel
                  career={careers.find(c => c.id === selectedPlanet)}
                  onClose={() => setSelectedPlanet(null)}
                  onViewRoadmap={showRoadmap}
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {stage === 'roadmap' && selectedCareerForRoadmap && (
          <RoadmapStage
            career={careers.find(c => c.name === selectedCareerForRoadmap)}
            onBack={() => {
              setStage('solar');
              setSelectedCareerForRoadmap(null);
              setSelectedPlanet(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Sun Component
function Sun() {
  const meshRef = useRef();
  const glowRef = useRef();
  
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
    if (glowRef.current) {
      const pulse = Math.sin(clock.getElapsedTime() * 0.5) * 0.1 + 1;
      glowRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <group>
      {/* Main Sun */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial
          emissive="#FDB813"
          emissiveIntensity={2}
          color="#FDB813"
        />
      </mesh>
      
      {/* Sun Glow */}
      <mesh ref={glowRef} scale={[1.2, 1.2, 1.2]}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshBasicMaterial
          color="#FDB813"
          transparent
          opacity={0.3}
          side={THREE.BackSide}
        />
      </mesh>
      
      <pointLight intensity={2.5} distance={100} decay={2} />
    </group>
  );
}

// Planet Component with FIXED realistic colors
function Planet({ career, onHover, onClick, isHovered }) {
  const meshRef = useRef();
  const groupRef = useRef();
  const angle = useRef(Math.random() * Math.PI * 2);

  // Create texture with useMemo to ensure it's properly generated
  const texture = React.useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    
    // Base color
    ctx.fillStyle = career.baseColor;
    ctx.fillRect(0, 0, 1024, 1024);
    
    // For Earth - add continents and oceans
    if (career.planet === 'Earth') {
      // Ocean base (blue)
      ctx.fillStyle = career.baseColor;
      ctx.fillRect(0, 0, 1024, 1024);
      
      // Add land masses (green patches)
      ctx.fillStyle = career.secondaryColor;
      for (let i = 0; i < 80; i++) {
        const x = Math.random() * 1024;
        const y = Math.random() * 1024;
        const radius = Math.random() * 120 + 40;
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Add clouds (white)
      ctx.fillStyle = '#FFFFFF';
      for (let i = 0; i < 40; i++) {
        const x = Math.random() * 1024;
        const y = Math.random() * 1024;
        const radius = Math.random() * 80 + 20;
        ctx.globalAlpha = 0.4;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    } 
    // For Venus - yellowish atmosphere
    else if (career.planet === 'Venus') {
      ctx.fillStyle = career.baseColor;
      ctx.fillRect(0, 0, 1024, 1024);
      
      // Add swirls
      ctx.fillStyle = career.accentColor;
      for (let i = 0; i < 60; i++) {
        const x = Math.random() * 1024;
        const y = Math.random() * 1024;
        const radius = Math.random() * 100 + 30;
        ctx.globalAlpha = Math.random() * 0.3 + 0.2;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      
      ctx.fillStyle = career.secondaryColor;
      for (let i = 0; i < 50; i++) {
        const x = Math.random() * 1024;
        const y = Math.random() * 1024;
        const radius = Math.random() * 70 + 20;
        ctx.globalAlpha = Math.random() * 0.3 + 0.1;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // For Mars - red with darker spots
    else if (career.planet === 'Mars') {
      ctx.fillStyle = career.baseColor;
      ctx.fillRect(0, 0, 1024, 1024);
      
      // Add darker red patches
      ctx.fillStyle = career.secondaryColor;
      for (let i = 0; i < 70; i++) {
        const x = Math.random() * 1024;
        const y = Math.random() * 1024;
        const radius = Math.random() * 90 + 30;
        ctx.globalAlpha = Math.random() * 0.5 + 0.3;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Add lighter patches
      ctx.fillStyle = career.accentColor;
      for (let i = 0; i < 40; i++) {
        const x = Math.random() * 1024;
        const y = Math.random() * 1024;
        const radius = Math.random() * 60 + 20;
        ctx.globalAlpha = Math.random() * 0.4 + 0.2;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // For Mercury - gray/brown rocky
    else if (career.planet === 'Mercury') {
      ctx.fillStyle = career.baseColor;
      ctx.fillRect(0, 0, 1024, 1024);
      
      // Add craters
      ctx.fillStyle = career.secondaryColor;
      for (let i = 0; i < 100; i++) {
        const x = Math.random() * 1024;
        const y = Math.random() * 1024;
        const radius = Math.random() * 50 + 10;
        ctx.globalAlpha = Math.random() * 0.5 + 0.3;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Add bright spots
      ctx.fillStyle = career.accentColor;
      for (let i = 0; i < 60; i++) {
        const x = Math.random() * 1024;
        const y = Math.random() * 1024;
        const radius = Math.random() * 40 + 10;
        ctx.globalAlpha = Math.random() * 0.3 + 0.1;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    // Add surface noise
    ctx.globalAlpha = 1;
    for (let i = 0; i < 300; i++) {
      const x = Math.random() * 1024;
      const y = Math.random() * 1024;
      const radius = Math.random() * 8 + 1;
      const brightness = Math.random() > 0.5 ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
      ctx.fillStyle = brightness;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [career]);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      angle.current += career.orbitSpeed;
      const x = Math.cos(angle.current) * career.orbitRadius;
      const z = Math.sin(angle.current) * career.orbitRadius;
      groupRef.current.position.set(x, 0, z);
    }
    
    if (meshRef.current) {
      meshRef.current.rotation.y += career.rotationSpeed;
    }
  });

  const IconComponent = career.icon;

  return (
    <group ref={groupRef}>
      {/* Orbit Path */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[career.orbitRadius - 0.02, career.orbitRadius + 0.02, 128]} />
        <meshBasicMaterial color="#ffffff" opacity={0.15} transparent />
      </mesh>

      {/* Planet with realistic material */}
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(career.id);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onHover(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick(career.id);
        }}
      >
        <sphereGeometry args={[career.size, 64, 64]} />
        <meshStandardMaterial
          map={texture}
          color={career.baseColor}
          roughness={0.7}
          metalness={0.1}
          emissive={career.baseColor}
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Atmosphere Glow */}
      <mesh scale={[1.15, 1.15, 1.15]}>
        <sphereGeometry args={[career.size, 32, 32]} />
        <meshBasicMaterial
          color={career.color}
          transparent
          opacity={0.2}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Hover Label */}
      {isHovered && (
        <Html center distanceFactor={10}>
          <div className="planet-label-3d" style={{ borderColor: career.color }}>
            <IconComponent size={24} style={{ color: career.color }} />
            <span style={{ color: career.color }}>{career.name}</span>
          </div>
        </Html>
      )}
    </group>
  );
}

// Career Detail Panel Component
function CareerDetailPanel({ career, onClose, onViewRoadmap }) {
  const IconComponent = career.icon;

  return (
    <motion.div
      className="career-detail-panel-3d"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
    >
      <button className="close-panel" onClick={onClose}>
        <X size={24} />
      </button>

      <div className="panel-content">
        <div className="panel-header">
          <div className="panel-icon" style={{ background: `${career.color}20`, boxShadow: `0 0 30px ${career.color}40` }}>
            <IconComponent size={50} style={{ color: career.color }} />
          </div>
          <div>
            <h2 style={{ color: career.color }}>{career.name}</h2>
            <p>{career.description}</p>
          </div>
        </div>

        <div className="panel-stats">
          <div className="panel-stat">
            <TrendingUp size={20} style={{ color: career.color }} />
            <div>
              <span className="stat-label">Growth</span>
              <span className="stat-value">{career.growth}</span>
            </div>
          </div>
          <div className="panel-stat">
            <Target size={20} style={{ color: career.color }} />
            <div>
              <span className="stat-label">Demand</span>
              <span className="stat-value">{career.demand}%</span>
            </div>
          </div>
          <div className="panel-stat">
            <Award size={20} style={{ color: career.color }} />
            <div>
              <span className="stat-label">Salary</span>
              <span className="stat-value">{career.salary}</span>
            </div>
          </div>
        </div>

        <div className="panel-section">
          <h3>Key Skills</h3>
          <div className="skills-tags">
            {career.skills.map((skill, i) => (
              <span key={i} className="skill-tag-small" style={{ borderColor: career.color, color: career.color }}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="panel-section">
          <h3>2026 Trends</h3>
          <div className="trends-tags">
            {career.trends.map((trend, i) => (
              <span key={i} className="trend-tag">
                <Zap size={14} style={{ color: career.color }} />
                {trend}
              </span>
            ))}
          </div>
        </div>

        <div className="panel-section">
          <h3>Top Companies</h3>
          <div className="companies-tags">
            {career.companies.map((company, i) => (
              <span key={i} className="company-tag">{company}</span>
            ))}
          </div>
        </div>

        <motion.button
          className="view-roadmap-button"
          style={{ background: career.color }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onViewRoadmap(career.name)}
        >
          <Rocket size={20} />
          View Learning Roadmap
          <ChevronRight size={20} />
        </motion.button>
      </div>
    </motion.div>
  );
}

// Roadmap Stage Component
function RoadmapStage({ career, onBack }) {
  const IconComponent = career.icon;
  
  return (
    <motion.div
      key="roadmap"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="roadmap-stage"
    >
      <motion.div className="roadmap-header" initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <div className="roadmap-icon-large" style={{ background: `${career.color}20` }}>
          <IconComponent size={60} style={{ color: career.color }} />
        </div>
        <h2 style={{ color: career.color }}>{career.name}</h2>
        <p>Your personalized learning roadmap to success</p>
      </motion.div>

      <div className="grid-background">
        {[...Array(100)].map((_, i) => (
          <div key={i} className="grid-cell" />
        ))}
      </div>

      <div className="roadmap-flow">
        {career.roadmap.map((stage, stageIdx) => (
          <motion.div
            key={stageIdx}
            className="roadmap-level"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: stageIdx * 0.2 }}
          >
            <div className="level-indicator">
              <motion.div 
                className="level-circle"
                style={{ borderColor: career.color }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: stageIdx * 0.2 + 0.2 }}
              >
                {stage.level}
              </motion.div>
              <h3 style={{ color: career.color }}>{stage.stage}</h3>
            </div>

            <div className="nodes-grid">
              {stage.nodes.map((node, nodeIdx) => (
                <motion.div
                  key={nodeIdx}
                  className="roadmap-node"
                  style={{ borderColor: `${career.color}40` }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: stageIdx * 0.2 + nodeIdx * 0.05 }}
                  whileHover={{ 
                    scale: 1.05,
                    borderColor: career.color,
                    boxShadow: `0 10px 30px ${career.color}30`
                  }}
                >
                  <Circle size={12} style={{ color: career.color }} />
                  <span>{node}</span>
                </motion.div>
              ))}
            </div>

            {stageIdx < career.roadmap.length - 1 && (
              <motion.div
                className="level-connector"
                style={{ background: `linear-gradient(180deg, ${career.color}60, ${career.color}20)` }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: stageIdx * 0.2 + 0.4 }}
              >
                <ArrowRight size={24} style={{ color: career.color, transform: 'rotate(90deg)' }} />
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="roadmap-actions">
        <motion.button className="back-button" onClick={onBack} whileHover={{ scale: 1.05 }}>
          ← Back to Solar System
        </motion.button>
        <motion.button className="start-learning-button" style={{ background: career.color }} whileHover={{ scale: 1.05 }}>
          <Rocket size={20} />
          Start Learning Journey
        </motion.button>
      </div>
    </motion.div>
  );
}

export default CareerPathRecommender;

