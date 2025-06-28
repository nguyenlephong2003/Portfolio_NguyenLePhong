import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiSmartphone, FiDatabase, FiServer, FiUsers, FiAward } from 'react-icons/fi';
import './About.css';

const About = ({ language }) => {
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

  const skills = [
    { icon: <FiCode />, title: 'Frontend', desc: 'React, HTML, CSS, Tailwind CSS, JavaScript' },
    { icon: <FiSmartphone />, title: 'Mobile', desc: 'Flutter, FlutterFlow, Android' },
    { icon: <FiServer />, title: 'Backend', desc: 'Node JS, PHP, Python, C#, Firebase' },
    { icon: <FiDatabase />, title: 'Database', desc: 'SQL, MongoDB, Oracle' },
    { icon: <FiUsers />, title: 'UI/UX', desc: language === 'vi' ? 'Thiết kế giao diện người dùng' : 'User interface design' },
    { icon: <FiAward />, title: 'Tools', desc: 'Git, Docker, CI/CD' }
  ];

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">{language === 'vi' ? 'Về Tôi' : 'About Me'}</h2>
          <p className="section-subtitle">{language === 'vi' ? 'Tìm hiểu thêm về tôi và con đường sự nghiệp' : 'Learn more about me and my career journey'}</p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3>Nguyen Le Phong</h3>
            <p className="about-education" style={{fontWeight:600, color:"var(--accent-primary)"}}>
              {language === 'vi' 
                ? 'Tốt nghiệp Kỹ sư năm 2025 tại Trường Đại học Công Thương TP. Hồ Chí Minh (HUIT)'
                : 'Graduated Engineer 2025 at HCMC University Of Industry And Trade (HUIT)'
              }<br/>
              <span style={{fontWeight:400, color:"var(--text-secondary)"}}>
                (HCMC University Of Industry And Trade)
              </span>
            </p>
            <p className="about-description">
              {language === 'vi'
                ? 'Tôi là một lập trình viên Fullstack với 2 năm kinh nghiệm trong việc phát triển ứng dụng web và mobile. Hiện tại đang làm việc tại Maysoft với vai trò phát triển các giải pháp công nghệ hiện đại.'
                : 'I am a Fullstack developer with 2 years of experience in web and mobile app development. Currently working at Maysoft developing modern technology solutions.'
              }
            </p>
            
            <p className="about-description">
              {language === 'vi'
                ? 'Với kiến thức đa dạng về cả frontend và backend, tôi có khả năng xây dựng các ứng dụng hoàn chỉnh từ giao diện người dùng đến hệ thống backend và cơ sở dữ liệu. Tôi đặc biệt yêu thích việc tạo ra những trải nghiệm người dùng tuyệt vời và các giải pháp công nghệ sáng tạo.'
                : 'With diverse knowledge in both frontend and backend, I can build complete applications from user interface to backend systems and databases. I particularly enjoy creating excellent user experiences and innovative technology solutions.'
              }
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <span className="highlight-number">2+</span>
                <span className="highlight-text">{language === 'vi' ? 'Năm Kinh Nghiệm' : 'Years Experience'}</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-number">20+</span>
                <span className="highlight-text">{language === 'vi' ? 'Dự Án Hoàn Thành' : 'Projects Completed'}</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-number">10+</span>
                <span className="highlight-text">{language === 'vi' ? 'Công Nghệ Thành Thạo' : 'Technologies Mastered'}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-visual"
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="about-card">
              <div className="card-header">
                <h4>{language === 'vi' ? 'Kỹ Năng Chuyên Môn' : 'Professional Skills'}</h4>
              </div>
              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    className="skill-item"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="skill-icon">
                      {skill.icon}
                    </div>
                    <div className="skill-content">
                      <h5>{skill.title}</h5>
                      <p>{skill.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="about-timeline"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3>{language === 'vi' ? 'Hành Trình Sự Nghiệp' : 'Career Journey'}</h3>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>{language === 'vi' ? '2025 - Hiện tại' : '2025 - Present'}</h4>
                <h5>{language === 'vi' ? 'Junior Developer tại Maysoft' : 'Junior Developer at Maysoft'}</h5>
                <p>{language === 'vi' ? 'Phát triển ứng dụng web và mobile, làm việc với React, Flutter, Node JS,...' : 'Developing web and mobile applications, working with React, Flutter, Node JS,...'}</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>2023 - 2024</h4>
                <h5>{language === 'vi' ? 'Intern Developer' : 'Intern Developer'}</h5>
                <p>{language === 'vi' ? 'Bắt đầu sự nghiệp với các dự án nhỏ, học hỏi và phát triển kỹ năng tại Cyber Skill & Amazing Tech' : 'Started career with small projects, learning and developing skills at Cyber Skill & Amazing Tech'}</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>2021 - 2022</h4>
                <h5>{language === 'vi' ? 'Học tập và nghiên cứu về công nghệ tại Trường Đại học Công Thương TP. Hồ Chí Minh (HUIT)' : 'Studying and researching technology at HCMC University Of Industry And Trade (HUIT)'}</h5>
                <p>{language === 'vi' ? 'Nghiên cứu các công nghệ mới, tham gia các khóa học online và thực hiện các dự án cá nhân' : 'Researching new technologies, participating in online courses and personal projects'}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 