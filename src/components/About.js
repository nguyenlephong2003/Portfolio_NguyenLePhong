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

  const isVisible = inView || forceVisible;

  const skills = [
    { icon: <FiCode />, title: 'Frontend', desc: 'HTML/CSS, JavaScript/TypeScript, Bootstrap, Tailwind CSS, jQuery, Vue.js, React, Next.js, Vite, UI libraries, State Management' },
    { icon: <FiSmartphone />, title: 'Mobile', desc: 'Flutter, FlutterFlow' },
    { icon: <FiServer />, title: 'Backend', desc: 'Node.js/Express.js, C#/.NET, SQL & NoSQL databases (MongoDB), Redis, RabbitMQ' },
    { icon: <FiDatabase />, title: 'Cloud & Deployment', desc: 'Firebase, CI/CD pipelines, Google Cloud Platform (GCP)' },
    { icon: <FiAward />, title: 'Others', desc: 'Jest, Hashing, Asymmetric Encryption, JWT, Cookies, AI basics' }
  ];

  return (
    <section id="about" className={`about${inView ? ' fade-in' : ''}`} ref={ref}>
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
                ? 'B.Eng. in Software Engineering'
                : 'B.Eng. in Software Engineering'
              }<br/>
              <span style={{fontWeight:400, color:"var(--text-secondary)"}}>
                {language === 'vi'
                  ? 'Ho Chi Minh City University of Industry and Trade (HUIT) - Aug 2021 – Oct 2025'
                  : 'Ho Chi Minh City University of Industry and Trade (HUIT) - Aug 2021 – Oct 2025'
                }
              </span>
            </p>
            <p className="about-description">
              {language === 'vi'
                ? 'Full-stack Developer với hơn 2 năm kinh nghiệm xây dựng và duy trì ứng dụng web và mobile trên cả front-end và back-end.'
                : 'Full-stack Developer with over 2 years of experience building and maintaining web and mobile applications across both front-end and back-end.'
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
                <h4>{language === 'vi' ? 'Jan 2025 - Hiện tại' : 'Jan 2025 - Present'}</h4>
                <h5>{language === 'vi' ? 'Full-stack Developer tại Maysoft Itd.' : 'Full-stack Developer at Maysoft Itd.'}</h5>
                <p>{language === 'vi' ? 'Xây dựng và duy trì các giao diện web phức tạp sử dụng React, Next.js, Vue.js. Phát triển ứng dụng mobile với Flutter. Tối ưu hóa hiệu suất và tích hợp AI-driven features.' : 'Built and maintained complex web interfaces using React, Next.js, Vue.js. Developed mobile applications with Flutter. Optimized performance and integrated AI-driven features.'}</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>{language === 'vi' ? 'Jan 2024 – Dec 2024' : 'January 2024 – December 2024'}</h4>
                <h5>{language === 'vi' ? 'Front-end Developer Junior tại Amazing Technology and Solutions Co., Ltd' : 'Front-end Developer Junior at Amazing Technology and Solutions Co., Ltd'}</h5>
                <p>{language === 'vi' ? 'Xây dựng front-end pixel-perfect, responsive cho website game farming NFT và admin dashboard live-streaming từ Figma. Phát triển React components có thể tái sử dụng với Tailwind CSS.' : 'Built pixel-perfect, fully responsive front-ends for NFT-based farming game website and live-streaming admin dashboard from Figma designs. Developed reusable React components using Tailwind CSS.'}</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>{language === 'vi' ? 'Sep 2023 – Dec 2023' : 'September 2023 – December 2023'}</h4>
                <h5>{language === 'vi' ? 'Front-end Developer Intern tại Amazing Technology and Solutions Co., Ltd' : 'Front-end Developer Intern at Amazing Technology and Solutions Co., Ltd'}</h5>
                <p>{language === 'vi' ? 'Làm việc trên các dự án front-end thực tế, học và áp dụng các khái niệm React cốt lõi. Sử dụng Tailwind CSS để thiết kế layouts responsive.' : 'Worked on real-world front-end projects, learned and applied core React concepts. Used Tailwind CSS to design responsive layouts.'}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 