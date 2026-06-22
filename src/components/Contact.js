import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiFacebook, FiArrowUpRight } from 'react-icons/fi';
import './Contact.css';

const Contact = ({ language }) => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true, rootMargin: '-50px 0px' });
  const isVisible = inView;

  const [formData, setFormData] = useState({ email: '', subject: '', message: '' });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:nlphongg10@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent('Email: ' + formData.email + '\n\n' + formData.message)}`;
    window.location.href = mailtoLink;
  };

  const contactCards = [
    {
      icon: <FiMail />,
      label: 'Email',
      value: 'nlphongg10@gmail.com',
      link: 'mailto:nlphongg10@gmail.com',
      cta: language === 'vi' ? 'Gửi email' : 'Send email',
    },
    {
      icon: <FiPhone />,
      label: language === 'vi' ? 'Điện thoại' : 'Phone',
      value: '0378783660',
      link: 'tel:0378783660',
      cta: language === 'vi' ? 'Gọi ngay' : 'Call now',
    },
    {
      icon: <FiMapPin />,
      label: language === 'vi' ? 'Địa chỉ' : 'Location',
      value: language === 'vi' ? 'TP.HCM, Việt Nam' : 'Ho Chi Minh City',
      link: null,
      cta: null,
    },
  ];

  return (
    <section id="contact" className={`contact${inView ? ' fade-in' : ''}`} ref={ref}>
      <div className="container">
        <motion.div
          className="section-header section-header--left"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">{language === 'vi' ? '04 — Liên hệ' : '04 — Contact'}</span>
          <h2 className="section-title">
            {language === 'vi' ? 'Hãy cùng xây dựng điều gì đó' : "Let's build something"}
          </h2>
          <p className="section-subtitle section-subtitle--left">
            {language === 'vi'
              ? 'Có dự án thú vị hoặc muốn hợp tác? Tôi luôn sẵn sàng.'
              : 'Have an interesting project or want to collaborate? I\'m always open.'}
          </p>
        </motion.div>

        <div className="contact-layout">
          {/* Left: CTA + social */}
          <motion.div
            className="contact-aside"
            initial={{ opacity: 0, x: -24 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="contact-aside-card">
              <h3>{language === 'vi' ? 'Sẵn sàng cho dự án tiếp theo' : 'Ready for the next project'}</h3>
              <p>
                {language === 'vi'
                  ? 'Full-stack Developer & Team Lead — React, NestJS, Flutter. Phản hồi trong 24h.'
                  : 'Full-stack Developer & Team Lead — React, NestJS, Flutter. Response within 24h.'}
              </p>
              <a href="mailto:nlphongg10@gmail.com" className="btn btn-primary contact-cta-btn">
                {language === 'vi' ? 'Bắt đầu ngay' : 'Get started'}
                <FiArrowUpRight />
              </a>
            </div>

            <div className="contact-social-block">
              <p>{language === 'vi' ? 'Theo dõi' : 'Follow'}</p>
              <div className="social-row">
                <a href="https://github.com/nguyenlephong2003" target="_blank" rel="noopener noreferrer"><FiGithub /></a>
                <a href="https://facebook.com/finley353.itsme" target="_blank" rel="noopener noreferrer"><FiFacebook /></a>
                <a href="mailto:nlphongg10@gmail.com"><FiMail /></a>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="form-row">
              <div className="form-group">
                <label>{language === 'vi' ? 'Email của bạn' : 'Your email'}</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} required
                  placeholder="you@email.com" />
              </div>
              <div className="form-group">
                <label>{language === 'vi' ? 'Tiêu đề' : 'Subject'}</label>
                <input type="text" name="subject" value={formData.subject} onChange={handleInputChange} required
                  placeholder={language === 'vi' ? 'Dự án hợp tác...' : 'Collaboration project...'} />
              </div>
            </div>
            <div className="form-group">
              <label>{language === 'vi' ? 'Tin nhắn' : 'Message'}</label>
              <textarea name="message" value={formData.message} onChange={handleInputChange} rows="6" required
                placeholder={language === 'vi' ? 'Mô tả dự án của bạn...' : 'Describe your project...'} />
            </div>
            <button type="submit" className="btn btn-primary">
              <FiSend />
              {language === 'vi' ? 'Gửi tin nhắn' : 'Send message'}
            </button>
          </motion.form>
        </div>

        {/* Contact cards row */}
        <motion.div
          className="contact-cards-row"
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {contactCards.map((card) => (
            <div key={card.label} className="contact-card">
              <div className="contact-card-top">
                <div className="contact-card-icon">{card.icon}</div>
                <div className="contact-card-body">
                  <p className="contact-card-label">{card.label}</p>
                  {card.link ? (
                    <a href={card.link} className="contact-card-value">{card.value}</a>
                  ) : (
                    <p className="contact-card-value">{card.value}</p>
                  )}
                </div>
              </div>
              {card.cta && card.link && (
                <a href={card.link} className="contact-card-cta">
                  {card.cta} <FiArrowUpRight />
                </a>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
