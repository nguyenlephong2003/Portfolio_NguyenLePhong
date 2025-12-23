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
      company: 'Maysoft Itd.',
      position: 'Full-stack Developer',
      period: 'Jan 2025 - Present',
      location: 'Ho Chi Minh City, Vietnam',
      description: language === 'vi' 
        ? 'Xây dựng và duy trì các giao diện web phức tạp sử dụng React, Next.js, Vue.js, và vanilla HTML/CSS/JavaScript. Phát triển và duy trì ứng dụng mobile với Flutter cho hỗ trợ đa nền tảng. Chẩn đoán và sửa các vấn đề hệ thống cấp thấp liên quan đến cơ chế trình duyệt (DOM, events) và framework internals (lifecycle, rendering, state management).'
        : 'Built and maintained complex web interfaces using React, Next.js, Vue.js, and vanilla HTML/CSS/JavaScript. Developed and maintained mobile applications with Flutter for cross-platform support. Diagnosed and fixed low-level system issues related to browser mechanisms (DOM, events) and framework internals (lifecycle, rendering, state management).',
      technologies: ['React', 'Next.js', 'Vue.js', 'Flutter', 'Node.js', 'MongoDB', 'SQL'],
      achievements: language === 'vi' 
        ? [
            'Tối ưu hóa hiệu suất thông qua lazy loading, caching và tối ưu hóa tài sản, cải thiện tốc độ tải trang ~60% trên web và mobile',
            'Cải thiện hiệu suất báo cáo CRM bằng cách tối ưu hóa cả no.SQL (MongoDB) và SQL queries và indexes',
            'Tích hợp các tính năng AI-driven (recommendation, forecasting, chatbot)'
          ]
        : [
            'Optimized performance through lazy loading, caching, and asset optimization, improving page load speed by ~60% across web and mobile',
            'Improved CRM report performance by optimizing both no.SQL (MongoDB) and SQL queries and indexes',
            'Integrated AI-driven features (recommendation, forecasting, chatbot)'
          ]
    },
    {
      id: 2,
      company: 'Amazing Technology and Solutions Co., Ltd',
      position: 'Front-end Developer Junior',
      period: 'January 2024 – December 2024',
      location: 'Ho Chi Minh City, Vietnam',
      description: language === 'vi'
        ? 'Xây dựng và duy trì front-end pixel-perfect, fully responsive cho website game farming dựa trên NFT và admin dashboard live-streaming từ thiết kế Figma. Phát triển các React component có thể tái sử dụng sử dụng Tailwind CSS best practices và clean component architecture.'
        : 'Built and maintained pixel-perfect, fully responsive front-ends for an NFT-based farming game website and a live-streaming admin dashboard from Figma designs. Developed reusable React components using Tailwind CSS best practices and clean component architecture.',
      technologies: ['React', 'Tailwind CSS', 'Redux', 'Context API', 'Figma'],
      achievements: language === 'vi'
        ? [
            'Quản lý application state hiệu quả với React hooks và Context/Redux để đảm bảo code có thể mở rộng và bảo trì',
            'Tối ưu hóa hiệu suất và SEO, cho phép rendering nhanh và cập nhật real-time mượt mà cho datasets lớn và nội dung động'
          ]
        : [
            'Managed application state efficiently with React hooks and Context/Redux to ensure scalable and maintainable code',
            'Optimized performance and SEO, enabling fast rendering and smooth real-time updates for large datasets and dynamic content'
          ]
    },
    {
      id: 3,
      company: 'Amazing Technology and Solutions Co., Ltd',
      position: 'Front-end Developer Intern',
      period: 'September 2023 – December 2023',
      location: 'Ho Chi Minh City, Vietnam',
      description: language === 'vi'
        ? 'Làm việc trên các dự án front-end thực tế để tích lũy kinh nghiệm thực tế trong khi học phát triển UI hiện đại. Học và áp dụng các khái niệm React cốt lõi (components, props, state, hooks) để xây dựng giao diện người dùng tương tác.'
        : 'Worked on real-world front-end projects to gain hands-on experience while learning modern UI development. Learned and applied core React concepts (components, props, state, hooks) to build interactive user interfaces.',
      technologies: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript', 'Git'],
      achievements: language === 'vi'
        ? [
            'Sử dụng Tailwind CSS để thiết kế layouts responsive và clean theo modern UI practices',
            'Khám phá front-end fundamentals và tooling, bao gồm HTML, CSS, JavaScript, Git, và component-based architecture',
            'Cộng tác với mentors và team members để cải thiện coding practices và hiểu biết về modern frameworks'
          ]
        : [
            'Used Tailwind CSS to design responsive and clean layouts following modern UI practices',
            'Explored front-end fundamentals and tooling, including HTML, CSS, JavaScript, Git, and component-based architecture',
            'Collaborated with mentors and team members to improve coding practices and understanding of modern frameworks'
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