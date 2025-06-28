import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink, FiCode, FiSmartphone, FiGlobe, FiMonitor } from 'react-icons/fi';
import './Projects.css';

const Projects = ({ language }) => {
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

  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: language === 'vi' ? 'Mobile App dành cho các chung cư khắp Việt Nam (FastHub)' : 'Mobile app for apartments across Vietnam (FastHub)',
      description: language === 'vi' ? 'Ứng dụng di động giúp mua bán trao đổi hàng hóa, thuê dịch vụ vệ sinh sửa chữa,...' : 'Mobile application for buying, selling, exchanging goods, hiring cleaning and repair services,...',
      category: 'mobile',
      technologies: ['Flutter', 'Firebase', 'NodeJS', 'MongoDB', 'Figma', 'Trello'],
      live: 'https://apps.apple.com/us/app/fasthub/id6504519772',
      image: '/fasthubmobile.png',
    },
    {
      id: 2,
      title: language === 'vi' ? 'Web Admin quản lý dữ liệu của các chung cư (FastHub)' : 'Web Admin for apartment data management (FastHub)',
      description: language === 'vi' ? 'Quản lý người dùng hàng hóa, dịch vụ, báo cáo, phân quyền, giao diện trực quan.' : 'Manage users, goods, services, reports, permissions, intuitive interface.',
      category: 'web',
      technologies: ['HTML', 'CSS', 'NodeJS', 'MongoDB', 'Firebase', 'Figma', 'Trello'],
      live: 'https://apps.apple.com/us/app/fasthub/id6504519772',
      image: '/adminsitefasthub.png',
    },
    {
      id: 3,
      title: language === 'vi' ? 'Mobile App quản lý nông trại và sản lượng cho nông dân (FarmTrace)' : 'Mobile App for farm and yield management for farmers (FarmTrace)',
      description: language === 'vi' ? 'Ứng dụng di động cho phép người dùng quả lý được nông trại, mùa vụ cũng như là nhiệm vụ được phân công,...' : 'Mobile application allowing users to manage farms, crops as well as assigned tasks,...',
      category: 'mobile',
      technologies: ['Flutter', 'Firebase', 'NodeJS', 'MongoDB', 'Figma', 'Trello'],
      live: 'https://apps.apple.com/us/app/farmtrace/id6745075399',
      image: '/farmtracemobile.png',
    },
    {
      id: 4,
      title: language === 'vi' ? 'Web Admin quản lý nông trại và sản lượng cho nông dân (FarmTrace)' : 'Web Admin for farm and yield management for farmers (FarmTrace)',
      description: language === 'vi' ? 'Quảng lý dữ liệu, nhiệm vụ, nông trại, mùa vụ, sản lượng, báo cáo, giao diện trực quan, người dùng, phân quyền,...' : 'Manage data, tasks, farms, crops, yields, reports, intuitive interface, users, permissions,...',
      category: 'web',
      technologies: ['HTML', 'CSS', 'NodeJS', 'MongoDB', 'Firebase', 'Figma', 'Trello'],
      live: 'https://apps.apple.com/us/app/farmtrace/id6745075399',
      image: '/adminsitefarmtrace.png',
    },
    {
      id: 5,
      title: language === 'vi' ? 'Landing Page FastHub' : 'FastHub Landing Page',
      description: language === 'vi' ? 'Trang giới thiệu, quảng bá, hướng dẫn sử dụng và đăng ký cho ứng dụng FastHub.' : 'Introduction page, promotion, usage guide and registration for FastHub application.',
      category: 'web',
      technologies: ['HTML', 'CSS', 'React', 'Figma', 'Trello'],
      live: 'https://www.fasthub.vn/',
      image: '/landingpagefasthub.png',
    },
  ];

  const filters = [
    { id: 'all', label: language === 'vi' ? 'Tất cả' : 'All', icon: <FiCode /> },
    { id: 'web', label: 'Web App', icon: <FiGlobe /> },
    { id: 'mobile', label: 'Mobile App', icon: <FiSmartphone /> },
    { id: 'desktop', label: 'Desktop App', icon: <FiCode /> }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className={`projects${inView ? ' fade-in' : ''}`} ref={ref}>
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">{language === 'vi' ? 'Dự Án' : 'Projects'}</h2>
          <p className="section-subtitle">{language === 'vi' ? 'Các dự án nổi bật của tôi trong năm nay' : 'My featured projects this year'}</p>
        </motion.div>

        <motion.div 
          className="project-filters"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {filters.filter(f => f.id !== 'desktop').map((filter) => (
            <motion.button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter.icon}
              <span>{filter.label}</span>
            </motion.button>
          ))}
        </motion.div>

        <div className="projects-grid">
          {filteredProjects
            .filter(project => project.category !== 'desktop')
            .map((project, index) => (
              <motion.div
                key={project.id}
                className={`project-card ${project.featured ? 'featured' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="project-image-wrapper">
                  <img src={project.image || 'https://via.placeholder.com/400x250/00d4ff/ffffff?text=Project'} alt={project.title} className="project-image" />
                  <div className="project-overlay">
                    <a
                      href={project.live || '#'}
                      className="project-icon-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.category === 'mobile' ? <FiSmartphone size={38} /> : <FiMonitor size={38} />}
                    </a>
                  </div>
                </div>
                
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
        </div>

        <motion.div 
          className="projects-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p>{language === 'vi' ? 'Bạn có muốn xem thêm dự án của tôi không?' : 'Would you like to see more of my projects?'}</p>
          <motion.a
            href="https://github.com/nguyenlephong2003"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {language === 'vi' ? 'Xem GitHub' : 'View GitHub'}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects; 