import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiSmartphone, FiDatabase, FiServer, FiAward } from 'react-icons/fi';
import './About.css';

const About = ({ language }) => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true, rootMargin: '-50px 0px' });
  const [forceVisible, setForceVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setForceVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const isVisible = inView || forceVisible;

  const skills = [
    { icon: <FiCode />, title: 'Frontend', desc: 'React, Next.js, Vue.js, TypeScript, Tailwind CSS, TanStack Query & Table, React Router, Vite' },
    { icon: <FiSmartphone />, title: 'Mobile', desc: 'Flutter — cross-platform, App Store & Google Play release' },
    { icon: <FiServer />, title: 'Backend', desc: 'NestJS, Node.js, Express.js, Prisma, JWT, Passport.js, class-validator, Swagger' },
    { icon: <FiDatabase />, title: 'Database & Cloud', desc: 'MySQL, MongoDB, Redis, Prisma Migrate, Firebase, GCP, CI/CD' },
    { icon: <FiAward />, title: 'Tooling', desc: 'ESLint/Prettier, Jest/Supertest, ExcelJS, C#/.NET, RabbitMQ, AI/ML basics' }
  ];

  const timeline = [
    {
      period: language === 'vi' ? 'Mar 2026 – Hiện tại' : 'Mar 2026 – Present',
      role: 'Full-stack Developer · Team Lead',
      company: 'Global Logistics Services',
      desc: language === 'vi'
        ? 'Team Lead team 3 người. Nền tảng logistics container: React, NestJS, Prisma/MySQL, TanStack Query.'
        : 'Team Lead for 3-person team. Container logistics: React, NestJS, Prisma/MySQL, TanStack Query.'
    },
    {
      period: language === 'vi' ? 'Sep 2023 – Jan 2026' : 'Sep 2023 – Jan 2026',
      role: language === 'vi' ? 'Team Leader' : 'Team Leader',
      company: 'Maysoft Ltd.',
      desc: language === 'vi'
        ? 'React, Next.js, Vue.js, Flutter. Tối ưu ~60% tải trang. Dẫn dắt team 6 người 6 tháng cuối.'
        : 'React, Next.js, Vue.js, Flutter. Cut load time ~60%. Led 6-person team for final 6 months.'
    }
  ];

  const highlights = [
    { num: '2+', label: language === 'vi' ? 'Năm KN' : 'Years Exp.' },
    { num: '200+', label: language === 'vi' ? 'Users/ngày' : 'Daily Users' },
    { num: '400+', label: language === 'vi' ? 'Nông trại' : 'Farms' },
  ];

  return (
    <section id="about" className={`about${inView ? ' fade-in' : ''}`} ref={ref}>
      <div className="container">
        <motion.div
          className="section-header section-header--left"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">{language === 'vi' ? '01 — Giới thiệu' : '01 — About'}</span>
          <h2 className="section-title">{language === 'vi' ? 'Về Tôi' : 'About Me'}</h2>
        </motion.div>

        <div className="about-bento">
          {/* Profile card */}
          <motion.div
            className="about-card about-card--profile"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3>Nguyen Le Phong <span className="text-muted">(Finley)</span></h3>
            <p className="about-role">Full-stack Developer · Team Lead</p>
            <p className="about-description">
              {language === 'vi'
                ? 'Full-stack Developer với hơn 2 năm kinh nghiệm xây dựng ứng dụng web và mobile từ đầu đến production. Hiện đang dẫn dắt phát triển nền tảng logistics phục vụ ~200 người dùng mỗi ngày.'
                : 'Full-stack Developer with 2+ years building web and mobile apps from scratch to production. Currently leading a logistics platform used by ~200 people daily.'}
            </p>
            <p className="about-description">
              {language === 'vi'
                ? 'Thành thạo React, NestJS, Flutter và triển khai cloud. Kinh nghiệm Team Lead team 3–6 người, từ kiến trúc đến giao sản phẩm end to end.'
                : 'Comfortable with React, NestJS, Flutter, and cloud deployment. Team Lead experience for 3–6 person teams, architecture to end-to-end delivery.'}
            </p>
          </motion.div>

          {/* Education + highlights */}
          <motion.div
            className="about-card about-card--edu"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="card-label">{language === 'vi' ? 'Học vấn' : 'Education'}</p>
            <p className="edu-degree">B.Eng. Software Engineering</p>
            <p className="edu-school">HUIT · Aug 2021 – Oct 2025</p>
            <div className="highlight-stack">
              {highlights.map((h) => (
                <div key={h.label} className="highlight-row">
                  <span className="highlight-number">{h.num}</span>
                  <span className="highlight-text">{h.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skills bento */}
          <motion.div
            className="about-card about-card--skills"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <p className="card-label">{language === 'vi' ? 'Kỹ năng chuyên môn' : 'Professional Skills'}</p>
            <div className="skills-bento">
              {skills.map((skill, i) => (
                <div key={i} className={`skill-bento-item${i === 0 ? ' skill-bento-item--wide' : ''}`}>
                  <div className="skill-bento-icon">{skill.icon}</div>
                  <div>
                    <h5>{skill.title}</h5>
                    <p>{skill.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Vertical timeline */}
          <motion.div
            className="about-card about-card--timeline"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <p className="card-label">{language === 'vi' ? 'Sự nghiệp' : 'Career'}</p>
            <div className="timeline-vertical">
              {timeline.map((item, i) => (
                <div key={i} className="timeline-v-item">
                  <div className="timeline-v-marker" />
                  <div className="timeline-v-content">
                    <span className="timeline-v-period">{item.period}</span>
                    <h5>{item.role}</h5>
                    <p className="timeline-v-company">{item.company}</p>
                    <p className="timeline-v-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
