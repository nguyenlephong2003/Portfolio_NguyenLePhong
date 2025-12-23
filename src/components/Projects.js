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
    // PETPET Projects
    {
      id: 1,
      title: language === 'vi' ? 'PETPET Mobile' : 'PETPET Mobile',
      description: language === 'vi' 
        ? 'Nền tảng all-in-one để quản lý bán hàng, sản phẩm, giá cả, khách hàng, nhà cung cấp, nhân viên và kho hàng, tích hợp với Sapo và nhiều cổng thanh toán. Team Leader (hiện tại): Dẫn dắt toàn bộ hệ thống, bao gồm admin dashboard (với workflow builder), landing page APIs, và ứng dụng mobile đa nền tảng. Quản lý build và release app trên Apple App Store và Google Play. Hiện đang vận hành 10 cửa hàng tại TP.HCM, với kế hoạch mở rộng toàn quốc vào năm sau.'
        : 'An all-in-one platform for managing sales, products, pricing, customers, suppliers, employees, and warehouses, integrated with Sapo and multiple payment gateways. Team Leader (current): Leading the full system, including admin dashboard (with workflow builder), landing page APIs, and cross-platform mobile app. Managed app build and release on the Apple App Store and Google Play. Currently operating 10 stores in Ho Chi Minh City, with plans to expand nationwide next year.',
      category: 'mobile',
      technologies: ['Flutter', 'React', 'Node.js', 'MongoDB', 'Firebase', 'Figma', 'Trello'],
      live: 'https://apps.apple.com/vn/app/petpet/id6746782670',
      image: '/pet_mobile.jpg',
    },
    {
      id: 2,
      title: language === 'vi' ? 'PETPET Landing Page' : 'PETPET Landing Page',
      description: language === 'vi'
        ? 'Trang giới thiệu, quảng bá, hướng dẫn sử dụng và đăng ký cho ứng dụng PETPET.'
        : 'Introduction page, promotion, usage guide and registration for PETPET application.',
      category: 'web',
      technologies: ['HTML', 'CSS', 'React', 'Figma', 'Trello'],
      live: 'https://petpet.vn/',
      image: '/pet_landing.jpg',
    },
    {
      id: 3,
      title: language === 'vi' ? 'PETPET Admin Site' : 'PETPET Admin Site',
      description: language === 'vi'
        ? 'Quản lý bán hàng, sản phẩm, giá cả, khách hàng, nhà cung cấp, nhân viên và kho hàng, giao diện trực quan, phân quyền.'
        : 'Manage sales, products, pricing, customers, suppliers, employees and warehouses, intuitive interface, permissions.',
      category: 'web',
      technologies: ['HTML', 'CSS', 'Node.js', 'MongoDB', 'Firebase', 'Figma', 'Trello'],
      live: 'https://petpet.vn/',
      image: '/pet_admin.jpg',
    },
    // FarmTrace Projects
    {
      id: 4,
      title: language === 'vi' ? 'FarmTrace Mobile' : 'FarmTrace Mobile',
      description: language === 'vi'
        ? 'Nền tảng quản lý nông nghiệp cho 200+ nông trại, 200+ nông dân và 1,000+ vụ thu hoạch, với các tính năng quản lý nhà cung cấp & hợp tác xã, truy xuất nguồn gốc sản phẩm, dự báo sản lượng AI, bản đồ, báo cáo và kiểm soát truy cập dựa trên vai trò. Mobile Developer (ban đầu): Xây dựng và duy trì ứng dụng Flutter, tích hợp RESTful APIs, và xử lý release trên App Store & Google Play. Team Leader (hiện tại): Dẫn dắt toàn bộ hệ thống (admin dashboard, backend APIs, mobile app), giám sát bảo trì, sửa lỗi, tối ưu hiệu suất và tính năng mới.'
        : 'An agricultural management platform for 200+ farms, 200+ farmers, and 1,000+ harvests, featuring supplier & cooperative management, product traceability, AI yield forecasting, mapping, reporting, and role-based access control. Mobile Developer (initially): Built and maintained the Flutter app, integrated RESTful APIs, and handled App Store & Google Play releases. Team Leader (current): Leading the full system (admin dashboard, backend APIs, mobile app), overseeing maintenance, bug fixes, performance optimization, and new features.',
      category: 'mobile',
      technologies: ['Flutter', 'Firebase', 'Node.js', 'MongoDB', 'Figma', 'Trello'],
      live: 'https://apps.apple.com/vn/app/farmtrace/id6745075399',
      image: '/farmtracemobile.png',
    },
    {
      id: 5,
      title: language === 'vi' ? 'FarmTrace Admin Site' : 'FarmTrace Admin Site',
      description: language === 'vi'
        ? 'Quản lý dữ liệu, nhiệm vụ, nông trại, mùa vụ, sản lượng, báo cáo, giao diện trực quan, người dùng, phân quyền.'
        : 'Manage data, tasks, farms, crops, yields, reports, intuitive interface, users, permissions.',
      category: 'web',
      technologies: ['HTML', 'CSS', 'Node.js', 'MongoDB', 'Firebase', 'Figma', 'Trello'],
      live: 'https://apps.apple.com/vn/app/farmtrace/id6745075399',
      image: '/adminsitefarmtrace.png',
    },
    // FastHub Projects
    {
      id: 6,
      title: language === 'vi' ? 'FastHub Mobile' : 'FastHub Mobile',
      description: language === 'vi'
        ? 'FastHub là ứng dụng tiện ích toàn diện được thiết kế để đơn giản hóa cuộc sống hàng ngày cho cư dân chung cư bằng cách cung cấp quyền truy cập vào nhiều dịch vụ và tiện ích gia đình thông qua một nền tảng, bao gồm dọn dẹp nhà cửa, giặt ủi, bảo trì, giao hàng bưu kiện và một marketplace tích hợp cho các mặt hàng thiết yếu.'
        : 'FastHub is a comprehensive utility app designed to simplify daily life for apartment residents by providing access to a wide range of household services and conveniences through one platform, including housekeeping, laundry, maintenance, package delivery, and an integrated marketplace for essential items.',
      category: 'mobile',
      technologies: ['Flutter', 'Firebase', 'Node.js', 'MongoDB', 'Figma', 'Trello'],
      live: 'https://apps.apple.com/us/app/fasthub/id6504519772',
      image: '/fasthubmobile.png',
    },
    {
      id: 7,
      title: language === 'vi' ? 'FastHub Admin Site' : 'FastHub Admin Site',
      description: language === 'vi'
        ? 'Quản lý người dùng, hàng hóa, dịch vụ, báo cáo, phân quyền, giao diện trực quan.'
        : 'Manage users, goods, services, reports, permissions, intuitive interface.',
      category: 'web',
      technologies: ['HTML', 'CSS', 'Node.js', 'MongoDB', 'Firebase', 'Figma', 'Trello'],
      live: 'https://www.fasthub.vn/',
      image: '/adminsitefasthub.png',
    },
    {
      id: 8,
      title: language === 'vi' ? 'Landing Page FastHub' : 'FastHub Landing Page',
      description: language === 'vi'
        ? 'Trang giới thiệu, quảng bá, hướng dẫn sử dụng và đăng ký cho ứng dụng FastHub.'
        : 'Introduction page, promotion, usage guide and registration for FastHub application.',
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