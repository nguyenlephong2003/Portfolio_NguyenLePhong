import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiFacebook } from 'react-icons/fi';
import './Contact.css';

const Contact = ({ language }) => {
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

  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:nlphongg10@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent('Email: ' + formData.email + '\n\n' + formData.message)}`;
    window.location.href = mailtoLink;
  };

  const contactInfo = [
    {
      icon: <FiMail />,
      title: 'Email',
      value: 'nlphongg10@gmail.com',
      link: 'mailto:nlphongg10@gmail.com'
    },
    {
      icon: <FiPhone />,
      title: language === 'vi' ? 'Điện thoại' : 'Phone',
      value: '0378783660',
      link: 'tel:0378783660'
    },
    {
      icon: <FiMapPin />,
      title: language === 'vi' ? 'Địa chỉ' : 'Address',
      value: language === 'vi' ? 'TPHCM, Việt Nam' : 'Ho Chi Minh City, Vietnam',
      link: null
    }
  ];

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">{language === 'vi' ? 'Liên Hệ' : 'Contact'}</h2>
          <p className="section-subtitle">{language === 'vi' ? 'Hãy liên hệ với tôi nếu bạn có dự án thú vị hoặc muốn hợp tác' : 'Get in touch if you have an interesting project or want to collaborate'}</p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3>{language === 'vi' ? 'Thông Tin Liên Hệ' : 'Contact Information'}</h3>
            <p>{language === 'vi' ? 'Bạn có thể liên hệ với tôi qua các kênh sau:' : 'You can contact me through the following channels:'}</p>
            
            <div className="contact-items">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  className="contact-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  <div className="contact-icon">
                    {item.icon}
                  </div>
                  <div className="contact-details">
                    <h4>{item.title}</h4>
                    {item.link ? (
                      <a href={item.link}>{item.value}</a>
                    ) : (
                      <span>{item.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="social-links">
              <h4>{language === 'vi' ? 'Theo dõi tôi' : 'Follow me'}</h4>
              <div className="social-icons">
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
                  href="https://facebook.com/phong10.me"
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
            </div>
          </motion.div>

          <motion.div
            className="contact-form"
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3>{language === 'vi' ? 'Gửi Tin Nhắn' : 'Send Message'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={language === 'vi' ? 'Email của bạn' : 'Your email'}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder={language === 'vi' ? 'Tiêu đề' : 'Subject'}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={language === 'vi' ? 'Nội dung tin nhắn' : 'Message content'}
                  rows="5"
                  required
                ></textarea>
              </div>
              <motion.button
                type="submit"
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiSend />
                <span>{language === 'vi' ? 'Gửi Tin Nhắn' : 'Send Message'}</span>
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div
          className="contact-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3>{language === 'vi' ? 'Sẵn sàng cho dự án tiếp theo?' : 'Ready for the next project?'}</h3>
          <p>{language === 'vi' ? 'Tôi luôn sẵn sàng tham gia vào các dự án thú vị và đầy thách thức' : 'I\'m always ready to join interesting and challenging projects'}</p>
          <motion.a
            href="mailto:nlphongg10@gmail.com"
            className="btn btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {language === 'vi' ? 'Bắt Đầu Ngay' : 'Get Started Now'}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact; 