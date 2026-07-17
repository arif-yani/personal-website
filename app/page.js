"use client"

import { useState } from 'react'
import Hero from '../components/Hero'
import Skills from '../components/Skills'
import Experience from '../components/Experience'
import Contact from '../components/Contact'

const copy = {
  en: {
    header: {
      skills: 'Skills',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      role: 'ERP Software Developer | Coding Teacher',
      title: 'System Developer with 4 years of ERP experience',
      summary:
        'I focus on Enterprise Resource Planning and help businesses simplify technology with Python and Odoo Framework. I build systems that run smoothly and support operational growth.',
    },
    skills: {
      list: [
        'ERP Software',
        'ERP Implementations',
        'Systems Analysis',
        'Python',
        'Odoo Framework',
        'Back-end Development',
      ],
      certifications: ['Fundamental HTML & CSS', 'Python Essentials 1'],
    },
    experience: [
      {
        company: 'Kalananti by Ruangguru',
        title: 'Coding Teacher',
        date: 'September 2025 - Present',
        location: 'Batam, Riau Islands, Indonesia',
        bullets: [
          'Mentor and teach coding fundamentals to students.',
          'Guide learners through practical project implementations.',
        ],
      },
      {
        company: 'HashMicro',
        title: 'ERP Software Developer',
        date: 'June 2025 - Present',
        location: 'Jakarta, Indonesia',
        bullets: [
          'Write scalable code using the Odoo Framework.',
          'Test and debug applications to ensure reliability.',
          'Analyze, design, and optimize database structure.',
        ],
      },
      {
        company: 'HashMicro',
        title: 'ERP Developer',
        date: 'November 2024 - June 2025',
        location: 'Jakarta, Indonesia',
        bullets: [
          'Support ERP project delivery and custom integrations.',
        ],
      },
      {
        company: 'sgeede.id',
        title: 'Software Engineer',
        date: 'March 2023 - June 2025',
        location: 'Batam, Riau Islands, Indonesia',
        bullets: [
          'Designed and implemented scalable modules for workflows.',
          'Customized processes for efficient data-driven operations.',
        ],
      },
    ],
    contact: {
      email: 'muhamadarifyani@gmail.com',
      linkedin: 'https://www.linkedin.com/in/muhamad-arif-m-yani-347617166/',
      github: 'https://github.com/arif-yani',
    },
    footer: `© ${new Date().getFullYear()} Muhamad Arif M. Yani`,
    language: 'English',
  },
  id: {
    header: {
      skills: 'Keahlian',
      experience: 'Pengalaman',
      contact: 'Kontak',
    },
    hero: {
      role: 'ERP Software Developer | Coding Teacher',
      title: 'Pengembang Sistem ERP dengan pengalaman 4 tahun',
      summary:
        'Saya fokus pada Enterprise Resource Planning dan membantu bisnis menyederhanakan teknologi dengan Python dan Odoo Framework. Saya membangun sistem yang berjalan lancar dan mendukung pertumbuhan operasi.',
    },
    skills: {
      list: [
        'ERP Software',
        'Implementasi ERP',
        'Analisis Sistem',
        'Python',
        'Odoo Framework',
        'Back-end Development',
      ],
      certifications: ['Fundamental HTML & CSS', 'Python Essentials 1'],
    },
    experience: [
      {
        company: 'Kalananti by Ruangguru',
        title: 'Coding Teacher',
        date: 'September 2025 - Sekarang',
        location: 'Batam, Kepulauan Riau, Indonesia',
        bullets: [
          'Membimbing siswa dalam dasar-dasar coding.',
          'Mengarahkan pembelajaran melalui proyek praktis.',
        ],
      },
      {
        company: 'HashMicro',
        title: 'ERP Software Developer',
        date: 'June 2025 - Sekarang',
        location: 'Jakarta, Indonesia',
        bullets: [
          'Menulis kode scalable menggunakan Odoo Framework.',
          'Menguj, debug, dan memastikan aplikasi handal.',
          'Menganalisis, merancang, dan mengoptimalkan struktur database.',
        ],
      },
      {
        company: 'HashMicro',
        title: 'ERP Developer',
        date: 'November 2024 - June 2025',
        location: 'Jakarta, Indonesia',
        bullets: ['Mendukung pengiriman proyek ERP dan integrasi kustom.'],
      },
      {
        company: 'sgeede.id',
        title: 'Software Engineer',
        date: 'March 2023 - June 2025',
        location: 'Batam, Kepulauan Riau, Indonesia',
        bullets: [
          'Mendesain dan mengimplementasikan modul yang scalable.',
          'Menyesuaikan proses untuk operasi data-driven yang efisien.',
        ],
      },
    ],
    contact: {
      email: 'muhamadarifyani@gmail.com',
      linkedin: 'https://www.linkedin.com/in/muhamad-arif-m-yani-347617166/',
      github: 'https://github.com/arif-yani',
    },
    footer: `© ${new Date().getFullYear()} Muhamad Arif M. Yani`,
    language: 'Indonesia',
  },
}

export default function AppPage() {
  const [lang, setLang] = useState('en')
  const content = copy[lang]

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#hero">Muhamad Arif</a>
          <nav className="nav-links">
            <a href="#skills">{content.header.skills}</a>
            <a href="#experience">{content.header.experience}</a>
            <a href="#contact">{content.header.contact}</a>
          </nav>
          <div className="language-switcher">
            <button
              type="button"
              className={lang === 'en' ? 'lang-button active' : 'lang-button'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={lang === 'id' ? 'lang-button active' : 'lang-button'}
              onClick={() => setLang('id')}
            >
              ID
            </button>
          </div>
        </div>
      </header>

      <main className="page-shell">
        <section id="hero" className="section hero-section">
          <Hero content={content.hero} imageSrc="/profile.jpeg" />
        </section>

        <section id="skills" className="section card-section">
          <Skills content={content.skills} title={content.header.skills} />
        </section>

        <section id="experience" className="section card-section">
          <Experience content={content.experience} title={content.header.experience} />
        </section>

        <section id="contact" className="section card-section">
          <Contact content={content.contact} title={content.header.contact} />
        </section>
      </main>

      <footer className="site-footer">
        <p>{content.footer}</p>
      </footer>
    </>
  )
}
