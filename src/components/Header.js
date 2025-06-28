import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiMoon, FiSun, FiGlobe, FiChevronDown } from 'react-icons/fi';
import { BsFillMoonStarsFill } from 'react-icons/bs';
import './Header.css';

const Header = ({ currentSection, language, onLanguageChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNightMode, setIsNightMode] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: language === 'vi' ? 'Trang chủ' : 'Home' },
    { id: 'about', label: language === 'vi' ? 'Giới thiệu' : 'About' },
    { id: 'skills', label: language === 'vi' ? 'Kỹ năng' : 'Skills' },
    { id: 'projects', label: language === 'vi' ? 'Dự án' : 'Projects' },
    { id: 'contact', label: language === 'vi' ? 'Liên hệ' : 'Contact' }
  ];

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const toggleNightMode = () => {
    setIsNightMode((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.add('night-mode');
      } else {
        document.body.classList.remove('night-mode');
      }
      return next;
    });
  };

  const handleLanguageChange = (langCode) => {
    onLanguageChange(langCode);
    setIsLanguageDropdownOpen(false);
  };

  return (
    <motion.header 
      className={`header ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container">
        <motion.div 
          className="logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="logo-cube">
            <div className="cube-face front">NLP</div>
            <div className="cube-face back">NLP</div>
            <div className="cube-face right">NLP</div>
            <div className="cube-face left">NLP</div>
            <div className="cube-face top">NLP</div>
            <div className="cube-face bottom">NLP</div>
          </div>
          <span className="logo-text">Nguyen Le Phong</span>
        </motion.div>

        <nav className="nav-desktop">
          <ul>
            {navItems.map((item) => (
              <motion.li key={item.id}>
                <button
                  className={`nav-link ${currentSection === item.id ? 'active' : ''}`}
                  onClick={() => scrollToSection(item.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {item.label}
                  {currentSection === item.id && (
                    <motion.div
                      className="active-indicator"
                      layoutId="activeIndicator"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              </motion.li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <div className="language-selector">
            <motion.button
              className="language-toggle"
              onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={language === 'vi' ? "Chọn ngôn ngữ" : "Select language"}
            >
              <FiGlobe />
              <span>{languages.find(lang => lang.code === language)?.flag}</span>
              <FiChevronDown className={`chevron ${isLanguageDropdownOpen ? 'rotated' : ''}`} />
            </motion.button>
            
            <AnimatePresence>
              {isLanguageDropdownOpen && (
                <motion.div
                  className="language-dropdown"
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  {languages.map((lang) => (
                    <motion.button
                      key={lang.code}
                      className={`language-option ${language === lang.code ? 'active' : ''}`}
                      onClick={() => handleLanguageChange(lang.code)}
                      whileHover={{ backgroundColor: 'var(--bg-secondary)' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="flag">{lang.flag}</span>
                      <span className="name">{lang.name}</span>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            className="theme-toggle"
            onClick={toggleNightMode}
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            title={isNightMode ? (language === 'vi' ? "Tắt Night Mode" : "Turn off Night Mode") : (language === 'vi' ? "Bật Night Mode" : "Turn on Night Mode")}
          >
            {isNightMode ? <BsFillMoonStarsFill /> : <FiMoon />}
          </motion.button>

          <motion.button
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul>
              {navItems.map((item) => (
                <motion.li key={item.id}>
                  <button
                    className={`mobile-nav-link ${currentSection === item.id ? 'active' : ''}`}
                    onClick={() => scrollToSection(item.id)}
                    whileHover={{ x: 10 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header; 