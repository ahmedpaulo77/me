// src/sections/About.js - نسخة معدلة (من غير دفعة)
import React from 'react';
import './About.css';

const content = {
  ar: {
    title: 'عني',
    subtitle: 'تعرف علي أكثر',
    greeting: 'مرحباً! أنا أحمد 👋',
    bio1: 'مطور Full-Stack (بتركيز Front-End) شغوف بتحويل الأفكار إلى أنظمة وتجارب ويب متكاملة. بشتغل بـ React.js وTypeScript على الفرونت وNode.js REST APIs مع PostgreSQL/Prisma وFirebase على الباك — منصات SaaS، أنظمة إدارة أملاك وHR، حجوزات، ومواقع شركات ومتاجر.',
    bio2: 'خريج جامعة المستقبل (FUE)، وأعمل كـ Freelancer على منصات Khamsat وMstqel وLinkedIn. عندي 20+ مشروع منشور ومتاح للمعاينة.',
    btn: 'تواصل معي',
    info: [
      { label: 'الاسم', value: 'Ahmed Abdelmaqsoud' },
      { label: 'الدور', value: 'Full-Stack Developer (Front-End Focused) | React · Node.js' },
      { label: 'الجامعة', value: 'Graduate of Future University in Egypt (FUE)' },
      { label: 'الموبايل', value: '01220811060' },
      { label: 'الإيميل', value: 'p638599@gmail.com' },
      { label: 'الإتاحة', value: 'Freelance - متاح للعمل' },
    ],
  },
  en: {
    title: 'About Me',
    subtitle: 'Get to know me more',
    greeting: "Hi! I'm Ahmed 👋",
    bio1: 'A full-stack developer (front-end focused) who turns ideas into complete, shippable web systems. React.js and TypeScript on the front, Node.js REST APIs with PostgreSQL/Prisma and Firebase on the back — SaaS platforms, property & HR systems, booking engines, and storefronts.',
    bio2: 'Graduate of Future University in Egypt (FUE), working as a Freelancer on Khamsat, Mstqel and LinkedIn. 20+ shipped projects, all live and clickable.',
    btn: 'Contact Me',
    info: [
      { label: 'Name', value: 'Ahmed Abdelmaqsoud' },
      { label: 'Role', value: 'Full-Stack Developer (Front-End Focused) | React · Node.js' },
      { label: 'University', value: 'Graduate of Future University in Egypt (FUE)' },
      { label: 'Phone', value: '01220811060' },
      { label: 'Email', value: 'p638599@gmail.com' },
      { label: 'Availability', value: 'Freelance - Available' },
    ],
  },
};

function About({ lang }) {
  const t = content[lang];

  return (
    <section className="section about" id="about">
      <div className="container">
        <h2 className="section-title">{t.title}</h2>
        <p className="section-subtitle">{t.subtitle}</p>
        <div className="about-grid">
          <div className="about-text">
            <h3>{t.greeting}</h3>
            <p>{t.bio1}</p>
            <p>{t.bio2}</p>
            <a href="https://wa.me/201220811060" target="_blank" rel="noreferrer" className="btn-primary">
              {t.btn}
            </a>
          </div>
          <div className="about-info">
            {t.info.map((item, i) => (
              <div className="info-row" key={i}>
                <span className="info-label">{item.label}:</span>
                <span className="info-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;