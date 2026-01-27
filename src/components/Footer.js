import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiFacebook, FiMail, FiHeart, FiPhone, FiMapPin } from 'react-icons/fi';
import './Footer.css';

const Footer = ({ language }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="footer-logo">
              <div className="logo-cube">
                <div className="cube-face front">NLP</div>
                <div className="cube-face back">NLP</div>
                <div className="cube-face right">NLP</div>
                <div className="cube-face left">NLP</div>
                <div className="cube-face top">NLP</div>
                <div className="cube-face bottom">NLP</div>
              </div>
              <h3>Nguyen Le Phong</h3>
            </div>
            <p>{language === 'vi' ? 'Fullstack Developer với 2 năm kinh nghiệm trong phát triển ứng dụng web và mobile.' : 'Fullstack Developer with 2 years of experience in web and mobile app development.'}</p>
          </motion.div>

          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h4>{language === 'vi' ? 'Liên Kết Nhanh' : 'Quick Links'}</h4>
            <ul>
              <li><a href="#home">{language === 'vi' ? 'Trang chủ' : 'Home'}</a></li>
              <li><a href="#about">{language === 'vi' ? 'Giới thiệu' : 'About'}</a></li>
              <li><a href="#skills">{language === 'vi' ? 'Kỹ năng' : 'Skills'}</a></li>
              <li><a href="#projects">{language === 'vi' ? 'Dự án' : 'Projects'}</a></li>
              <li><a href="#experience">{language === 'vi' ? 'Kinh nghiệm' : 'Experience'}</a></li>
              <li><a href="#contact">{language === 'vi' ? 'Liên hệ' : 'Contact'}</a></li>
            </ul>
          </motion.div>

          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h4>{language === 'vi' ? 'Thông Tin Liên Hệ' : 'Contact Information'}</h4>
            <div className="contact-info">
              <p><FiMail /> nlphongg10@gmail.com</p>
              <p><FiPhone /> 0378783660</p>
              <p><FiMapPin /> {language === 'vi' ? 'TPHCM, Việt Nam' : 'Ho Chi Minh City, Vietnam'}</p>
            </div>
          </motion.div>

          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h4>{language === 'vi' ? 'Theo Dõi' : 'Follow'}</h4>
            <div className="social-links">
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
                href="https://facebook.com/finley353.itsme"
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
            </div>
          </motion.div>
        </div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="footer-line"></div>
          <p>
            © {currentYear} Nguyen Le Phong. {language === 'vi' ? 'Được tạo với React' : 'Made with React'}
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer; 