import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiCalendar, FiMapPin, FiCode } from 'react-icons/fi';
import './Experience.css';

const Experience = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const experiences = [
    {
      id: 1,
      company: 'Maysoft',
      position: 'Fullstack Developer',
      period: '2023 - Present',
      location: 'Ho Chi Minh City, Vietnam',
      description: 'Developing web and mobile applications using React, Flutter, Node JS. Working in Agile team with large projects.',
      technologies: ['React', 'Flutter', 'Node JS', 'MongoDB', 'Firebase'],
      achievements: [
        'Developed 5+ web and mobile applications',
        'Optimized application performance by 40%',
        'Mentored 3 junior developers'
      ]
    },
    {
      id: 2,
      company: 'Freelance',
      position: 'Fullstack Developer',
      period: '2022 - 2023',
      location: 'Remote',
      description: 'Working freelance with clients from various countries, developing custom solutions.',
      technologies: ['React', 'PHP', 'MySQL', 'Flutter', 'AWS'],
      achievements: [
        'Completed 15+ freelance projects',
        'Achieved 5-star rating from 20+ clients',
        'Income increased 200% compared to first year'
      ]
    },
    {
      id: 3,
      company: 'Startup Project',
      position: 'Junior Developer',
      period: '2021 - 2022',
      location: 'Ho Chi Minh City, Vietnam',
      description: 'Participated in startup development as fullstack, learning and developing skills.',
      technologies: ['HTML/CSS', 'JavaScript', 'PHP', 'MySQL'],
      achievements: [
        'Developed MVP for startup',
        'Learned Agile development process',
        'Participated in hackathon and won prize'
      ]
    }
  ];

  return (
    <section id="experience" className="experience" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">Career journey and completed projects</p>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="experience-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="experience-marker">
                <FiBriefcase />
              </div>
              
              <div className="experience-content">
                <div className="experience-header">
                  <h3>{exp.position}</h3>
                  <h4>{exp.company}</h4>
                  <div className="experience-meta">
                    <span><FiCalendar /> {exp.period}</span>
                    <span><FiMapPin /> {exp.location}</span>
                  </div>
                </div>
                
                <p className="experience-description">{exp.description}</p>
                
                <div className="experience-technologies">
                  <h5>Technologies:</h5>
                  <div className="tech-list">
                    {exp.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="experience-achievements">
                  <h5>Key achievements:</h5>
                  <ul>
                    {exp.achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="experience-stats"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <FiCode />
              </div>
              <h3>50+</h3>
              <p>Projects completed</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FiBriefcase />
              </div>
              <h3>2+</h3>
              <p>Years experience</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FiMapPin />
              </div>
              <h3>10+</h3>
              <p>Technologies mastered</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FiCalendar />
              </div>
              <h3>100%</h3>
              <p>Satisfied clients</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience; 