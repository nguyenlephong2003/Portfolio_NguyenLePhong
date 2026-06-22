import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { FiGithub, FiFacebook, FiMail, FiPhone, FiMapPin, FiArrowRight } from 'react-icons/fi';
import './Hero.css';

const Hero = ({ language }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const { clientX, clientY } = e;
        const { width, height } = containerRef.current.getBoundingClientRect();
        const x = (clientX - width / 2) / width;
        const y = (clientY - height / 2) / height;
        containerRef.current.style.setProperty('--mouse-x', x);
        containerRef.current.style.setProperty('--mouse-y', y);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const AnimatedSphere = () => {
    const [scale, setScale] = React.useState(1.7);
    const [rotation, setRotation] = React.useState([0, 0, 0]);
    React.useEffect(() => {
      let grow = true;
      let angle = 0;
      let frame;
      const animate = () => {
        setScale((prev) => {
          if (grow && prev < 1.75) return prev + 0.001;
          if (!grow && prev > 1.7) return prev - 0.001;
          grow = !grow;
          return prev;
        });
        angle += 0.01;
        setRotation([angle, angle, 0]);
        frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(frame);
    }, []);
    return (
      <Sphere visible args={[1, 100, 200]} scale={scale} rotation={rotation}>
        <MeshDistortMaterial color="#7c6dfa" attach="material" distort={0.35} speed={1.8} roughness={0.1} />
      </Sphere>
    );
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const stats = [
    { value: '2+', label: language === 'vi' ? 'Năm KN' : 'Years Exp.' },
    { value: '200+', label: language === 'vi' ? 'Users/ngày' : 'Daily Users' },
    { value: '10+', label: language === 'vi' ? 'Cửa hàng' : 'Stores Live' },
    { value: '400+', label: language === 'vi' ? 'Nông trại' : 'Farms' },
  ];

  return (
    <section id="home" className="hero" ref={containerRef}>
      <div className="hero-background">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
      </div>

      <div className="container">
        <div className="hero-bento">
          {/* Main intro — spans left column */}
          <motion.div
            className="hero-intro"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              {language === 'vi' ? 'Sẵn sàng làm việc' : 'Open to work'}
            </div>

            <p className="hero-greeting">
              {language === 'vi' ? 'Xin chào, tôi là' : "Hello, I'm"}
            </p>

            <h1 className="hero-title">
              Nguyen Le<br />
              <span className="hero-title-accent">Phong</span>
              <span className="hero-title-nick"> (Finley)</span>
            </h1>

            <p className="hero-subtitle">Full-stack Developer · Team Lead</p>

            <p className="hero-description">
              {language === 'vi'
                ? 'Xây dựng ứng dụng web & mobile từ đầu đến production. Đang dẫn dắt nền tảng logistics ~200 người dùng/ngày.'
                : 'Building web & mobile apps from scratch to production. Leading a logistics platform with ~200 daily users.'}
            </p>

            <div className="hero-tech-pills">
              {['React', 'NestJS', 'Flutter', 'TypeScript', 'Prisma'].map((tech) => (
                <span key={tech} className="tech-pill">{tech}</span>
              ))}
            </div>

            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => scrollToSection('projects')}>
                {language === 'vi' ? 'Xem dự án' : 'View Projects'}
                <FiArrowRight />
              </button>
              <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
                {language === 'vi' ? 'Liên hệ' : 'Contact Me'}
              </button>
            </div>
          </motion.div>

          {/* Right panel — 3D + stats */}
          <motion.div
            className="hero-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="hero-3d">
              <Canvas>
                <ambientLight intensity={0.3} />
                <directionalLight position={[10, 10, 5]} intensity={1.2} color="#ffffff" />
                <pointLight position={[-10, -10, -5]} intensity={0.8} color="#7c6dfa" />
                <pointLight position={[10, -10, 5]} intensity={0.6} color="#22d3ee" />
                <AnimatedSphere />
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} enablePan={false}
                  maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 2} />
              </Canvas>
            </div>

            <div className="hero-stats-grid">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-item">
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bottom bar — contact + social */}
          <motion.div
            className="hero-bottom-bar"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <div className="hero-contact-chips">
              <a href="mailto:nlphongg10@gmail.com" className="info-chip">
                <FiMail /><span>nlphongg10@gmail.com</span>
              </a>
              <a href="tel:0378783660" className="info-chip">
                <FiPhone /><span>0378783660</span>
              </a>
              <span className="info-chip">
                <FiMapPin /><span>{language === 'vi' ? 'TP.HCM, Việt Nam' : 'Ho Chi Minh City'}</span>
              </span>
            </div>
            <div className="hero-social">
              <a href="https://github.com/nguyenlephong2003" target="_blank" rel="noopener noreferrer"><FiGithub /></a>
              <a href="https://www.facebook.com/finley353.itsme" target="_blank" rel="noopener noreferrer"><FiFacebook /></a>
              <a href="mailto:nlphongg10@gmail.com"><FiMail /></a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
