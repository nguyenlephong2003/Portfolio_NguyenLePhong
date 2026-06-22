import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiDatabase, FiServer, FiSmartphone as FiMobile } from 'react-icons/fi';
import './Skills.css';

const Skills = ({ language }) => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true, rootMargin: '-50px 0px' });
  const [forceVisible, setForceVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setForceVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      setForceVisible(true);
    }
  }, []);

  const isVisible = inView || forceVisible;

  const skillCategories = [
    {
      title: language === 'vi' ? 'Frontend' : 'Frontend',
      icon: <FiCode />,
      skills: [
        'React', 'TypeScript', 'Next.js', 'Vue.js', 'Tailwind CSS',
        'TanStack Query', 'TanStack Table', 'React Router', 'Vite'
      ]
    },
    {
      title: language === 'vi' ? 'Mobile' : 'Mobile',
      icon: <FiMobile />,
      skills: ['Flutter', 'FlutterFlow']
    },
    {
      title: language === 'vi' ? 'Backend' : 'Backend',
      icon: <FiServer />,
      skills: [
        'NestJS', 'Node.js', 'Express.js', 'Prisma',
        'JWT/Passport', 'Swagger', 'C#/.NET'
      ]
    },
    {
      title: language === 'vi' ? 'Database & Cloud' : 'Database & Cloud',
      icon: <FiDatabase />,
      skills: ['MySQL', 'MongoDB', 'Redis', 'Firebase', 'GCP', 'CI/CD']
    }
  ];

  const active = skillCategories[activeCategory];

  return (
    <section id="skills" className={`skills${inView ? ' fade-in' : ''}`} ref={ref}>
      <div className="container">
        <motion.div
          className="section-header section-header--left"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">{language === 'vi' ? '02 — Kỹ năng' : '02 — Skills'}</span>
          <h2 className="section-title">{language === 'vi' ? 'Kỹ Năng & Công Nghệ' : 'Skills & Technologies'}</h2>
        </motion.div>

        <div className="skills-layout skills-layout--desktop">
          <motion.nav
            className="skills-sidebar"
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {skillCategories.map((cat, i) => (
              <button
                key={i}
                className={`skills-nav-btn${activeCategory === i ? ' active' : ''}`}
                onClick={() => setActiveCategory(i)}
              >
                <span className="skills-nav-icon">{cat.icon}</span>
                <span>{cat.title}</span>
                <span className="skills-nav-count">{cat.skills.length}</span>
              </button>
            ))}
          </motion.nav>

          <motion.div
            key={activeCategory}
            className="skills-panel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="skills-panel-header">
              <div className="category-icon">{active.icon}</div>
              <div>
                <h3>{active.title}</h3>
                <p>{active.skills.length} {language === 'vi' ? 'công nghệ' : 'technologies'}</p>
              </div>
            </div>
            <div className="skills-panel-tags">
              {active.skills.map((skill) => (
                <span key={skill} className="skill-chip">{skill}</span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Mobile: show all categories expanded */}
        <div className="skills-mobile-all">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="skills-panel skills-panel--mobile">
              <div className="skills-panel-header">
                <div className="category-icon">{cat.icon}</div>
                <div>
                  <h3>{cat.title}</h3>
                  <p>{cat.skills.length} {language === 'vi' ? 'công nghệ' : 'technologies'}</p>
                </div>
              </div>
              <div className="skills-panel-tags">
                {cat.skills.map((skill) => (
                  <span key={skill} className="skill-chip">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <motion.div
          className="additional-skills"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <p className="card-label">{language === 'vi' ? 'Kỹ năng bổ sung' : 'Additional Skills'}</p>
          <div className="skills-tags">
            {[
              'ESLint/Prettier', 'Jest/Supertest', 'ExcelJS', 'Prisma Studio', 'Prisma Migrate',
              'RabbitMQ', 'Asymmetric Encryption', 'AI/ML basics',
              'Data Structures & Algorithms', 'OOP', 'Design Patterns', 'Networking'
            ].map((skill) => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
