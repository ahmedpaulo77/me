// src/sections/Projects.js - المشاريع مرتبة بالأقوى أولاً
import React from 'react';
import './Projects.css';

const content = {
  ar: {
    title: 'مشاريعي',
    subtitle: 'أبرز الأعمال التي قمت بتنفيذها',
    btn: 'شوف المشروع',
  },
  en: {
    title: 'My Projects',
    subtitle: 'My best work',
    btn: 'View Project',
  },
};

const projects = [
  {
    title: 'Aqarak – Property & Rental SaaS',
    desc: {
      ar: 'منصة Full-Stack متكاملة لإدارة الأملاك والعقود وتحصيل الإيجارات، بـ3 بوابات (مدير / مالك / مستأجر)، توليد دفعات تلقائي، تذكير واتساب، وكشوف حساب PDF',
      en: 'Full-stack property & rental management SaaS with Admin/Owner/Tenant portals, auto-generated rent schedules, WhatsApp reminders, and printable owner PDF statements',
    },
    tags: ['React', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL'],
    link: 'https://ahmedpaulo77.github.io/Aqarak/',
    color: '#b85c38',
  },
  {
    title: 'Lingua – English Learning Platform',
    desc: {
      ar: 'منصة تعليم إنجليزي خاصة بنظام اشتراكات: 5 مستويات متدرجة (A1–C1)، دروس مركزة 10 دقائق، تحكم كامل للمعلم، وجلسة لجهاز واحد بـ Node.js API',
      en: 'Members-only English-learning platform — 5 graded levels (A1–C1), 10-minute lessons, teacher-controlled unlocks, and single-device JWT sessions via Node.js API',
    },
    tags: ['React', 'Node.js', 'REST API', 'JWT'],
    link: 'https://english-course-882.pages.dev/',
    color: '#0d9488',
  },
  {
    title: 'HR Portal – HR Management SaaS',
    desc: {
      ar: 'نظام موارد بشرية متكامل بلوحات Admin وManager وEmployee: الإجازات، الحضور، الموافقات متعددة المستويات، ودعم كامل للـ RTL والوضع الداكن',
      en: 'Full HR SaaS with Admin, Manager and Employee dashboards: leaves, attendance, multi-level approvals, RTL Arabic and dark mode backed by a Node.js API',
    },
    tags: ['React', 'Node.js', 'REST API', 'RTL'],
    link: 'https://hr-web-7ie.pages.dev',
    color: '#7c3aed',
  },
  {
    title: 'Dar – Furniture Storefront & Configurator',
    desc: {
      ar: 'متجر أثاث تفصيل بمحرك تسعير مباشر (المقاس والقماش والأرجل)، رسم SVG ديناميكي بالأبعاد، وخطة تقسيط مع إرسال الطلب مباشرة على واتساب',
      en: 'Made-to-measure furniture storefront with a live pricing engine, parametric SVG dimension preview, instalment calculator, and WhatsApp ordering',
    },
    tags: ['React 18', 'TypeScript', 'Vite', 'RTL'],
    link: 'https://ahmedpaulo77.github.io/Furniture/',
    color: '#a16207',
  },
  {
    title: 'SaaS PRO – Business Platform',
    desc: {
      ar: 'منصة SaaS متكاملة لإدارة الشركات والفواتير والمخزون ونقطة البيع والمهام، بـ7 أدوار و11 قطاع، مع تقارير قابلة للطباعة وتصدير Excel',
      en: 'Full-featured SaaS platform for companies, invoices, inventory, POS and tasks — 7 roles, 11 industries, print-ready reports and Excel export',
    },
    tags: ['React', 'Firebase', 'Vite', 'Vercel'],
    link: 'https://saas-platform-sandy.vercel.app/',
    color: '#6366f1',
  },
  {
    title: 'FORME – Fashion Brand',
    desc: { ar: 'موقع براند أزياء عصري بتصميم أنيق وتجربة مستخدم سلسة', en: 'Modern fashion brand website with elegant design and smooth user experience' },
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    link: 'https://ahmedpaulo77.github.io/clothes/',
    color: '#c2185b',
  },
  {
    title: 'Personal Portfolio v2',
    desc: { ar: 'بورتفوليو شخصي لعرض الأعمال بتصميم تفاعلي وأنيميشن متقدم', en: 'Personal portfolio showcasing work with interactive design and advanced animations' },
    tags: ['React', 'TypeScript', 'Firebase', 'GSAP', 'Vite'],
    link: 'https://ahmedpaulo77.github.io/my-portfolio/',
    color: '#0ea5e9',
  },
  {
    title: 'Savor – Restaurant & Reservations',
    desc: {
      ar: 'موقع مطعم عصري بالقاهرة: منيو تفاعلي بالتصنيفات والأسعار وصفحة حجز طاولات وقسم عن المطعم',
      en: 'Modern Cairo restaurant site: filterable menu with prices, table reservations and an about page',
    },
    tags: ['React', 'TypeScript', 'CSS', 'HTML'],
    link: 'https://ahmedpaulo77.github.io/restaurant/#/',
    color: '#c2410c',
  },
  {
    title: 'الكويرة – Football Quiz Platform',
    desc: {
      ar: '7 ألعاب كورة جماعية ثنائية اللغة، +1000 سؤال، من غير backend',
      en: 'Seven bilingual football party games with 1,000+ questions — zero-backend static site',
    },
    tags: ['React', 'Vite', 'JavaScript', 'CSS'],
    link: 'https://www.elkwayra.com/',
    color: '#2e7d32',
  },
  {
    title: 'Law Office – Legal Consultancy',
    desc: {
      ar: 'موقع مكتب محاماة واستشارات قانونية بتجربة بصرية ثلاثية الأبعاد مع انيميشن متقدم',
      en: 'Law office & legal consultancy website with immersive 3D visuals and advanced animations',
    },
    tags: ['React', 'Three.js', 'GSAP', 'Vite'],
    link: 'https://ahmedpaulo77.github.io/law/',
    color: '#8B6914',
  },
  {
    title: 'BookFlow – Booking System',
    desc: {
      ar: 'نظام حجوزات متعدد الفروع مع منع تعارض المواعيد وإدارة الخدمات',
      en: 'Multi-branch booking system with conflict-free scheduling and services management',
    },
    tags: ['React', 'Firebase', 'React Router', 'Vercel'],
    link: 'https://bookflow-amber.vercel.app/',
    color: '#f59e0b',
  },
  {
    title: 'RWCON – Landscaping & Contracting',
    desc: {
      ar: 'موقع شركة روكن للمقاولات والمساحات الخضراء في تبوك: 9 صفحات وكتالوج 49 منتج وألبومات مشاريع',
      en: 'RWCON contracting & landscaping website (Tabuk): 9 pages, 49-product catalog and project galleries',
    },
    tags: ['React', 'React Router', 'CSS', 'GitHub Pages'],
    link: 'https://rwcon-sa.com',
    color: '#6c63ff',
  },
  {
    title: 'Bloom Kitchen Restaurant',
    desc: {
      ar: 'موقع مطعم ومنيو تفاعلي بفلترة وترجمة',
      en: 'Restaurant site with an interactive, filterable bilingual menu',
    },
    tags: ['React', 'Framer Motion', 'CSS'],
    link: 'https://ahmedpaulo77.github.io/food/',
    color: '#d97706',
  },
  {
    title: 'Auto Parts Import & Export',
    desc: {
      ar: 'موقع متكامل لشركة استيراد وتصدير قطع غيار السيارات لعرض المنتجات والخدمات',
      en: 'Auto parts import and export company website displaying products and services',
    },
    tags: ['React', 'Firebase', 'CSS', 'GitHub Pages'],
    link: 'https://ahmedpaulo77.github.io/cars/',
    color: '#e74c3c',
  },
  {
    title: 'Shiny Dental Clinic',
    desc: {
      ar: 'موقع عيادة أسنان د. أحمد إسلام في بنها',
      en: 'Dental clinic website for Dr. Ahmed Islam in Benha',
    },
    tags: ['React', 'Vite', 'React Router', 'CSS'],
    link: 'https://ahmedpaulo77.github.io/shiny-dental/#/',
    color: '#00b4d8',
  },
  {
    title: 'Hayah Nutrition Clinic',
    desc: {
      ar: 'موقع عيادة تغذية د. أحمد مجدي بثلاث فروع',
      en: 'Nutrition clinic website with 3 branches',
    },
    tags: ['React', 'Firebase', 'CSS', 'GitHub Pages'],
    link: 'https://ahmedpaulo77.github.io/ahmed-abdelkader/#/',
    color: '#2ecc71',
  },
  {
    title: 'Dr. Allam Clinic',
    desc: {
      ar: 'موقع عيادة د. محمود علام أخصائي التغذية',
      en: 'Nutrition specialist clinic website',
    },
    tags: ['React', 'React Router', 'CSS'],
    link: 'https://ahmedpaulo77.github.io/dr-allam-clinic/',
    color: '#f39c12',
  },
  {
    title: 'Dr. Mohamed Eye Clinic',
    desc: {
      ar: 'موقع عيادة د. محمد عمر مصطفى استشاري طب وجراحة العيون',
      en: 'Eye surgery clinic website',
    },
    tags: ['React', 'CSS', 'GitHub Pages'],
    link: 'https://ahmedpaulo77.github.io/dr-mohamed/',
    color: '#1E88E5',
  },
  {
    title: 'Élégance – Women\'s Fashion Boutique',
    desc: {
      ar: 'متجر أزياء نسائية راقي بتصميم باريسي أنيق',
      en: 'Elegant women\'s fashion boutique with a Parisian atelier feel',
    },
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://ahmedpaulo77.github.io/Elegance/',
    color: '#c2185b',
  },
  {
    title: 'ÉLITE Fashion Store',
    desc: {
      ar: 'متجر أزياء عصري مبني بـ Vite + React',
      en: 'Modern fashion store built with Vite + React',
    },
    tags: ['Vite', 'React', 'CSS'],
    link: 'https://ahmedpaulo77.github.io/elite/',
    color: '#e91e63',
  },
  {
    title: 'إتقان – Maintenance Office',
    desc: {
      ar: 'موقع مكتب صيانة وتشطيبات بنها',
      en: 'Maintenance & finishing office website in Benha',
    },
    tags: ['React', 'React Router', 'CSS', 'GitHub Pages'],
    link: 'https://ahmedpaulo77.github.io/etqan/#/',
    color: '#D4AF37',
  },
];

function Projects({ lang }) {
  const t = content[lang];

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <h2 className="section-title">{t.title}</h2>
        <p className="section-subtitle">{t.subtitle}</p>
        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.link}>
              <div className="project-top">
                <div className="project-dots">
                  <span style={{background: '#ff5f57'}}></span>
                  <span style={{background: '#febc2e'}}></span>
                  <span style={{background: '#28c840'}}></span>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link-icon"
                  aria-label={`${t.btn}: ${project.title}`}
                >
                  <i className="ti ti-external-link" aria-hidden="true"></i>
                </a>
              </div>
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc[lang]}</p>
              </div>
              <div className="project-footer">
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag" style={{color: project.color, borderColor: project.color}}>
                      {tag}
                    </span>
                  ))}
                </div>
                <a href={project.link} target="_blank" rel="noreferrer" className="project-btn" style={{background: project.color}}>
                  {t.btn}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
