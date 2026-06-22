import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiCalendar, FiMapPin, FiCode } from 'react-icons/fi';
import './Experience.css';

const Experience = ({ language }) => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const experiences = [
    {
      id: 1,
      company: 'Global Logistics Services',
      position: language === 'vi' ? 'Full-stack Developer · Team Lead' : 'Full-stack Developer · Team Lead',
      period: 'Mar 2026 - Present',
      location: 'Ho Chi Minh City, Vietnam',
      description: language === 'vi'
        ? 'Nền tảng logistics container xử lý báo giá, booking, vận hành và trả container cho ~200 người dùng hàng ngày. Team Lead cho team 3 người — kiến trúc, code review và giao tính năng end to end.'
        : 'Container logistics platform handling quotation, booking, operations, and container return for ~200 daily users. Team Lead for a 3-person engineering team — architecture, code review, and feature delivery end to end.',
      technologies: ['React', 'NestJS', 'TypeScript', 'Prisma', 'MySQL', 'TanStack Query', 'Tailwind CSS', 'Jest'],
      achievements: language === 'vi'
        ? [
            'Frontend: React + Vite, TanStack Query & Table, React Router, Tailwind CSS',
            'Backend: NestJS, Prisma, MySQL, JWT, Passport.js, Swagger, class-validator',
            'Excel import/export qua ExcelJS; ESLint, Prettier, Jest/Supertest, Prisma Migrate cho CI/CD'
          ]
        : [
            'Frontend: React + Vite, TanStack Query & Table, React Router, Tailwind CSS',
            'Backend: NestJS, Prisma, MySQL, JWT, Passport.js, Swagger, class-validator',
            'Excel import/export via ExcelJS; ESLint, Prettier, Jest/Supertest, and Prisma Migrate for CI/CD'
          ]
    },
    {
      id: 2,
      company: 'Maysoft Ltd.',
      position: language === 'vi' ? 'Team Leader' : 'Team Leader',
      period: 'Sep 2023 - Jan 2026',
      location: 'Ho Chi Minh City, Vietnam',
      description: language === 'vi'
        ? 'Tham gia dự án client thực tế từ intern, xây dựng UI responsive với React, Next.js, Vue.js và Flutter. 6 tháng cuối được thăng Team Leader — dẫn dắt team 6 người, sprint planning, code review và delivery.'
        : 'Joined real client projects as an intern, building responsive UIs with React, Next.js, Vue.js, and Flutter. Promoted to Team Leader for the final 6 months — led a 6-person team, sprint planning, code review, and delivery.',
      technologies: ['React', 'Next.js', 'Vue.js', 'Flutter', 'Node.js', 'MongoDB', 'MySQL', 'Redux'],
      achievements: language === 'vi'
        ? [
            'Xây dựng UI pixel-perfect từ Figma cho NFT farming game và live-streaming dashboard',
            'Giảm thời gian tải trang ~60% qua lazy loading, caching và tối ưu asset',
            'Tối ưu MongoDB/SQL queries cho CRM reports; tích hợp AI — recommendations, forecasting, chatbot'
          ]
        : [
            'Built pixel-perfect responsive UIs for an NFT farming game and live-streaming dashboard from Figma',
            'Cut page load time by ~60% via lazy loading, caching, and asset optimization',
            'Optimized MongoDB and SQL queries for CRM reports; added AI features — recommendations, forecasting, and a chatbot'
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
          <h2 className="section-title">{language === 'vi' ? 'Kinh Nghiệm Làm Việc' : 'Work Experience'}</h2>
          <p className="section-subtitle">{language === 'vi' ? 'Hành trình sự nghiệp và các dự án đã hoàn thành' : 'Career journey and completed projects'}</p>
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
                  <h5>{language === 'vi' ? 'Công nghệ:' : 'Technologies:'}</h5>
                  <div className="tech-list">
                    {exp.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="experience-achievements">
                  <h5>{language === 'vi' ? 'Thành tựu chính:' : 'Key achievements:'}</h5>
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
              <h3>200+</h3>
              <p>{language === 'vi' ? 'Người dùng hàng ngày' : 'Daily users'}</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FiBriefcase />
              </div>
              <h3>2+</h3>
              <p>{language === 'vi' ? 'Năm kinh nghiệm' : 'Years experience'}</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FiMapPin />
              </div>
              <h3>10+</h3>
              <p>{language === 'vi' ? 'Cửa hàng đang vận hành' : 'Stores live'}</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FiCalendar />
              </div>
              <h3>400+</h3>
              <p>{language === 'vi' ? 'Nông trại (FarmTrace)' : 'Farms (FarmTrace)'}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
