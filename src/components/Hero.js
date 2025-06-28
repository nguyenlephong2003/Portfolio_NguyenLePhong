import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { FiGithub, FiFacebook, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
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
        // Pulse scale
        setScale((prev) => {
          if (grow && prev < 1.75) return prev + 0.001;
          if (!grow && prev > 1.7) return prev - 0.001;
          grow = !grow;
          return prev;
        });
        // Rotate
        angle += 0.01;
        setRotation([angle, angle, 0]);
        frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(frame);
    }, []);
    return (
      <Sphere visible args={[1, 100, 200]} scale={scale} rotation={rotation}>
        <MeshDistortMaterial
          color="#00d4ff"
          attach="material"
          distort={0.3}
          speed={1.5}
          roughness={0}
        />
      </Sphere>
    );
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero" ref={containerRef}>
      <div className="hero-background">
        <div className="hero-particles">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="container">
        <div className="hero-content">
          <motion.div 
            className="hero-text"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <motion.p
              className="hero-greeting"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              {language === 'vi' ? 'Xin chào, tôi là' : 'Hello, I\'m'}
            </motion.p>
            
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              Nguyen Le Phong
            </motion.h1>
            
            <motion.h2
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              Fullstack Developer
            </motion.h2>
            
            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
            >
              {language === 'vi' 
                ? 'Lập trình viên Fullstack với 2 năm kinh nghiệm trong phát triển ứng dụng web và mobile. Chuyên về React, Flutter, Node JS và các công nghệ hiện đại khác.'
                : 'Fullstack developer with 2 years of experience in web and mobile app development. Specialized in React, Flutter, Node JS and other modern technologies.'
              }
            </motion.p>

            <motion.div
              className="hero-info"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
            >
              <div className="info-item">
                <FiMapPin />
                <span>{language === 'vi' ? 'TPHCM, Việt Nam' : 'Ho Chi Minh City, Vietnam'}</span>
              </div>
              <div className="info-item">
                <FiPhone />
                <span>0378783660</span>
              </div>
              <div className="info-item">
                <FiMail />
                <span>nlphongg10@gmail.com</span>
              </div>
            </motion.div>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.8 }}
            >
              <motion.button 
                className="btn btn-primary"
                onClick={() => scrollToSection('projects')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {language === 'vi' ? 'Xem Dự Án' : 'View Projects'}
              </motion.button>
              <motion.button 
                className="btn btn-secondary"
                onClick={() => scrollToSection('contact')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {language === 'vi' ? 'Liên Hệ' : 'Contact Me'}
              </motion.button>
            </motion.div>

            <motion.div
              className="hero-social"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2 }}
            >
              <motion.a
                href="https://github.com/nguyenlephong2003"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiGithub />
              </motion.a>
              <motion.a
                href="https://www.facebook.com/phong10.me"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiFacebook />
              </motion.a>
              <motion.a
                href="mailto:nlphongg10@gmail.com"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiMail />
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="hero-3d">
              <Canvas>
                <ambientLight intensity={0.3} />
                <directionalLight position={[10, 10, 5]} intensity={1.2} color="#ffffff" />
                <pointLight position={[-10, -10, -5]} intensity={0.8} color="#64ffda" />
                <pointLight position={[10, -10, 5]} intensity={0.6} color="#00b4d8" />
                <AnimatedSphere />
                <OrbitControls 
                  enableZoom={false} 
                  autoRotate 
                  autoRotateSpeed={0.8}
                  enablePan={false}
                  maxPolarAngle={Math.PI / 2}
                  minPolarAngle={Math.PI / 2}
                />
              </Canvas>
            </div>
            
            <div className="hero-stats">
              <div className="stat-item">
                <h3>2+</h3>
                <p>{language === 'vi' ? 'Năm Kinh Nghiệm' : 'Years Experience'}</p>
              </div>
              <div className="stat-item">
                <h3>20+</h3>
                <p>{language === 'vi' ? 'Dự Án Hoàn Thành' : 'Projects Completed'}</p>
              </div>
              <div className="stat-item">
                <h3>5+</h3>
                <p>{language === 'vi' ? 'Công Nghệ Chính' : 'Core Technologies'}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <div className="scroll-arrow"></div>
      </motion.div>
    </section>
  );
};

export default Hero; 