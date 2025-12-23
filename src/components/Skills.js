import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FiCode, FiDatabase, FiServer, FiSmartphone as FiMobile
} from 'react-icons/fi';
import './Skills.css';

const Skills = ({ language }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
    rootMargin: '-50px 0px'
  });

  const [forceVisible, setForceVisible] = useState(false);

  useEffect(() => {
    // Fallback: force visibility after 2 seconds if not triggered by scroll
    const timer = setTimeout(() => {
      setForceVisible(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Additional mobile detection and handling
  useEffect(() => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
      // Force visibility immediately on mobile
      setForceVisible(true);
    }
  }, []);

  const isVisible = inView || forceVisible;

  const skillCategories = [
    {
      title: language === 'vi' ? 'Frontend Development' : 'Frontend Development',
      icon: <FiCode />,
      skills: [
        { name: 'HTML/CSS', level: 95 },
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'React', level: 90 },
        { name: 'Next.js', level: 80 },
        { name: 'Vue.js', level: 80 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Bootstrap', level: 85 },
        { name: 'jQuery', level: 80 },
        { name: 'Vite', level: 80 }
      ]
    },
    {
      title: language === 'vi' ? 'Mobile Development' : 'Mobile Development',
      icon: <FiMobile />,
      skills: [
        { name: 'Flutter', level: 90 },
        { name: 'FlutterFlow', level: 95 }
      ]
    },
    {
      title: language === 'vi' ? 'Backend Development' : 'Backend Development',
      icon: <FiServer />,
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Express.js', level: 85 },
        { name: 'C#/.NET', level: 75 },
        { name: 'SQL', level: 90 },
        { name: 'MongoDB', level: 90 },
        { name: 'Redis', level: 80 },
        { name: 'RabbitMQ', level: 75 }
      ]
    },
    {
      title: language === 'vi' ? 'Cloud & Deployment' : 'Cloud & Deployment',
      icon: <FiDatabase />,
      skills: [
        { name: 'Firebase', level: 90 },
        { name: 'GCP', level: 80 },
        { name: 'CI/CD', level: 80 }
      ]
    }
  ];

  return (
    <section id="skills" className={`skills${inView ? ' fade-in' : ''}`} ref={ref}>
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">{language === 'vi' ? 'Kỹ Năng & Công Nghệ' : 'Skills & Technologies'}</h2>
          <p className="section-subtitle">{language === 'vi' ? 'Các công nghệ và kỹ năng tôi đã tích lũy trong 2 năm qua' : 'Technologies and skills I\'ve accumulated over the past 2 years'}</p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div 
              key={categoryIndex}
              className="skill-category"
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
            >
              <div className="category-header">
                <div className="category-icon">
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                  >
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ width: 0 }}
                        animate={isVisible ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="additional-skills"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3>{language === 'vi' ? 'Kỹ Năng Bổ Sung' : 'Additional Skills'}</h3>
          <div className="skills-tags">
            {[
              'Basics: Networking/Internet', 'Data Structures & Algorithms', 'OOP', 'Functional Programming', 'Design Patterns',
              'State Management', 'UI libraries',
              'Jest', 'Hashing', 'Asymmetric Encryption', 'JWT', 'Cookies',
              'AI basics'
            ].map((skill, index) => (
              <motion.span
                key={index}
                className="skill-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 1 + index * 0.05 }}
                whileHover={{ scale: 1.1 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills; 