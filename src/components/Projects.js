import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiSmartphone, FiGlobe, FiExternalLink, FiArrowUpRight } from 'react-icons/fi';
import './Projects.css';

const Projects = ({ language }) => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true, rootMargin: '-50px 0px' });
  const [forceVisible, setForceVisible] = useState(false);
  const [activeGroup, setActiveGroup] = useState('all');

  useEffect(() => {
    const timer = setTimeout(() => setForceVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      setForceVisible(true);
    }
  }, []);

  const isVisible = inView || forceVisible;

  const projectGroups = [
    {
      id: 'petpet',
      name: 'PetPet',
      tagline: language === 'vi' ? 'Quản lý bán lẻ · 10 cửa hàng live' : 'Retail management · 10 stores live',
      role: language === 'vi' ? 'Team Leader' : 'Team Leader',
      url: 'https://petpet.vn/',
      projects: [
        {
          id: 1,
          title: 'PetPet Mobile',
          description: language === 'vi'
            ? 'Nền tảng quản lý bán lẻ tích hợp Sapo POS và nhiều cổng thanh toán. Vận hành toàn bộ hệ thống: admin dashboard, landing page APIs và mobile app.'
            : 'Retail platform integrated with Sapo POS and payment gateways. Running full system: admin dashboard, landing page APIs, and mobile app.',
          category: 'mobile',
          technologies: ['Flutter', 'React', 'Node.js', 'MongoDB', 'Firebase'],
          live: 'https://petpet.vn/',
          image: '/pet_mobile.jpg',
          featured: true,
        },
        {
          id: 2,
          title: 'PetPet Landing Page',
          description: language === 'vi' ? 'Trang giới thiệu, quảng bá và đăng ký cho ứng dụng PetPet.' : 'Introduction, promotion and registration page for PetPet.',
          category: 'web',
          technologies: ['React', 'HTML', 'CSS'],
          live: 'https://petpet.vn/',
          image: '/pet_landing.jpg',
        },
        {
          id: 3,
          title: 'PetPet Admin',
          description: language === 'vi' ? 'Quản lý bán hàng, kho hàng, nhà cung cấp và phân quyền người dùng.' : 'Sales, inventory, suppliers management with role-based access.',
          category: 'web',
          technologies: ['Node.js', 'MongoDB', 'Firebase'],
          live: 'https://petpet.vn/',
          image: '/pet_admin.jpg',
        },
      ]
    },
    {
      id: 'farmtrace',
      name: 'FarmTrace',
      tagline: language === 'vi' ? 'Nông nghiệp · 400+ nông trại' : 'Agriculture · 400+ farms',
      role: language === 'vi' ? 'Team Leader' : 'Team Leader',
      url: 'https://apps.apple.com/vn/app/farmtrace/id6745075399',
      projects: [
        {
          id: 4,
          title: 'FarmTrace Mobile',
          description: language === 'vi'
            ? 'Quản lý 400+ nông trại, 2,500+ vụ thu hoạch. Truy xuất nguồn gốc, dự báo AI, bản đồ và phân quyền.'
            : 'Managing 400+ farms, 2,500+ harvests. Traceability, AI forecasting, mapping, and role-based access.',
          category: 'mobile',
          technologies: ['Flutter', 'Firebase', 'Node.js', 'MongoDB'],
          live: 'https://apps.apple.com/vn/app/farmtrace/id6745075399',
          image: '/farmtracemobile.png',
          featured: true,
        },
        {
          id: 5,
          title: 'FarmTrace Admin',
          description: language === 'vi' ? 'Quản lý nông trại, mùa vụ, sản lượng và báo cáo.' : 'Farm, crop, yield and report management.',
          category: 'web',
          technologies: ['Node.js', 'MongoDB', 'Firebase'],
          live: 'https://apps.apple.com/vn/app/farmtrace/id6745075399',
          image: '/adminsitefarmtrace.png',
        },
      ]
    },
    {
      id: 'fasthub',
      name: 'FastHub',
      tagline: language === 'vi' ? 'Super-app chung cư' : 'Apartment super-app',
      role: language === 'vi' ? 'Mobile Developer' : 'Mobile Developer',
      url: 'https://www.fasthub.vn/',
      projects: [
        {
          id: 6,
          title: 'FastHub Mobile',
          description: language === 'vi'
            ? 'Super-app cho housekeeping, giặt ủi, bảo trì, giao hàng và marketplace. Flutter app end to end.'
            : 'Super-app for housekeeping, laundry, maintenance, delivery, and marketplace. End-to-end Flutter app.',
          category: 'mobile',
          technologies: ['Flutter', 'Firebase', 'Node.js', 'MongoDB'],
          live: 'https://www.fasthub.vn/',
          image: '/fasthubmobile.png',
          featured: true,
        },
        {
          id: 7,
          title: 'FastHub Admin',
          description: language === 'vi' ? 'Quản lý người dùng, dịch vụ và báo cáo.' : 'User, service and report management.',
          category: 'web',
          technologies: ['Node.js', 'MongoDB', 'Firebase'],
          live: 'https://www.fasthub.vn/',
          image: '/adminsitefasthub.png',
        },
        {
          id: 8,
          title: 'FastHub Landing',
          description: language === 'vi' ? 'Trang giới thiệu và đăng ký ứng dụng FastHub.' : 'Introduction and registration page for FastHub.',
          category: 'web',
          technologies: ['React', 'HTML', 'CSS'],
          live: 'https://www.fasthub.vn/',
          image: '/landingpagefasthub.png',
        },
      ]
    }
  ];

  const groups = [
    { id: 'all', label: language === 'vi' ? 'Tất cả' : 'All' },
    ...projectGroups.map((g) => ({ id: g.id, label: g.name }))
  ];

  const visibleGroups = activeGroup === 'all'
    ? projectGroups
    : projectGroups.filter((g) => g.id === activeGroup);

  const ProjectCard = ({ project, layout }) => (
    <motion.article
      className={`project-card project-card--${layout}`}
      initial={{ opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-card-link">
        <div className="project-thumb">
          <img src={project.image} alt={project.title} />
          <span className="project-type-badge">
            {project.category === 'mobile' ? <FiSmartphone /> : <FiGlobe />}
            {project.category === 'mobile' ? 'Mobile' : 'Web'}
          </span>
        </div>
        <div className="project-body">
          <div className="project-body-top">
            <h4>{project.title}</h4>
            <FiArrowUpRight className="project-arrow" />
          </div>
          <p>{project.description}</p>
          <div className="project-technologies">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
          </div>
        </div>
      </a>
    </motion.article>
  );

  return (
    <section id="projects" className={`projects${inView ? ' fade-in' : ''}`} ref={ref}>
      <div className="container">
        <motion.div
          className="section-header section-header--left"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">{language === 'vi' ? '03 — Dự án' : '03 — Projects'}</span>
          <h2 className="section-title">{language === 'vi' ? 'Dự Án Nổi Bật' : 'Featured Projects'}</h2>
        </motion.div>

        <div className="project-group-tabs">
          {groups.map((g) => (
            <button
              key={g.id}
              className={`group-tab${activeGroup === g.id ? ' active' : ''}`}
              onClick={() => setActiveGroup(g.id)}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="project-groups">
          {visibleGroups.map((group) => {
            const featured = group.projects.find((p) => p.featured) || group.projects[0];
            const others = group.projects.filter((p) => p.id !== featured.id);

            return (
              <div key={group.id} className="project-group">
                <div className="project-group-header">
                  <div>
                    <h3 className="group-name">{group.name}</h3>
                    <p className="group-tagline">{group.tagline}</p>
                  </div>
                  <div className="group-meta">
                    <span className="group-role">{group.role}</span>
                    <a href={group.url} target="_blank" rel="noopener noreferrer" className="group-link">
                      <FiExternalLink /> {language === 'vi' ? 'Xem live' : 'View live'}
                    </a>
                  </div>
                </div>

                <ProjectCard project={featured} layout="featured" />

                {others.length > 0 && (
                  <div className="project-sub-grid">
                    {others.map((p) => (
                      <ProjectCard key={p.id} project={p} layout="compact" />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <motion.div
          className="projects-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <p>{language === 'vi' ? 'Muốn xem thêm code?' : 'Want to see more code?'}</p>
          <a href="https://github.com/nguyenlephong2003" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            GitHub <FiArrowUpRight />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
