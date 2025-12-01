'use client';

import { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import ProjectCard from '../components/ProjectCard';
import SkillBadge from '../components/SkillBadge';
import ContactForm from '../components/ContactForm';
import AnimatedCounter from '../components/AnimatedCounter';
import ScrollToTop from '../components/ScrollToTop';

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'projects', 'certifications', 'blog', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = {
    cybersecurity: [
      'Penetration Testing', 'SIEM', 'Incident Response', 'Vulnerability Assessment',
      'Network Security', 'Cloud Security (AWS/Azure)', 'GDPR/HIPAA Compliance',
      'Ethical Hacking', 'Security Auditing', 'Threat Intelligence'
    ],
    development: [
      'PHP', 'Laravel (Eloquent, Blade, Nova)', 'Next.js', 'React', 'JavaScript',
      'RESTful APIs', 'MySQL/PostgreSQL', 'Tailwind CSS', 'Git', 'Docker', 'CI/CD'
    ]
  };

  const projects = [
    {
      title: 'SecureAudit Pro',
      category: 'Security Tool',
      description: 'Automated vulnerability assessment platform with real-time threat detection and comprehensive reporting.',
      tech: ['Python', 'Django', 'PostgreSQL', 'Docker', 'AWS'],
      demo: '#',
      github: '#'
    },
    {
      title: 'Enterprise CRM System',
      category: 'Full-Stack Application',
      description: 'Secure customer relationship management system with Laravel backend and Next.js frontend.',
      tech: ['Laravel', 'Next.js', 'MySQL', 'Redis', 'Tailwind CSS'],
      demo: '#',
      github: '#'
    },
    {
      title: 'DevSecOps Pipeline',
      category: 'DevOps/Security',
      description: 'Automated CI/CD pipeline with integrated security testing and compliance checks.',
      tech: ['Jenkins', 'Docker', 'Kubernetes', 'SonarQube', 'OWASP ZAP'],
      demo: '#',
      github: '#'
    },
    {
      title: 'Open Source Security Scanner',
      category: 'Open Source',
      description: 'Community-driven web application security scanner with plugin architecture.',
      tech: ['Node.js', 'React', 'MongoDB', 'Express', 'Socket.io'],
      demo: '#',
      github: '#'
    }
  ];

  const certifications = [
    { name: 'CISSP', issuer: 'ISC²', year: '2023' },
    { name: 'OSCP', issuer: 'Offensive Security', year: '2022' },
    { name: 'CompTIA Security+', issuer: 'CompTIA', year: '2021' },
    { name: 'AWS Solutions Architect', issuer: 'Amazon', year: '2023' }
  ];

  const blogPosts = [
    {
      title: 'Secure API Design in Laravel',
      excerpt: 'Best practices for building secure RESTful APIs with Laravel, including authentication, rate limiting, and input validation.',
      date: '2024-01-15',
      readTime: '8 min read'
    },
    {
      title: 'Next.js Security Best Practices',
      excerpt: 'Essential security considerations when building applications with Next.js, from CSP to secure headers.',
      date: '2024-01-08',
      readTime: '6 min read'
    },
    {
      title: 'Understanding XSS Vulnerabilities',
      excerpt: 'Deep dive into Cross-Site Scripting attacks, prevention techniques, and real-world examples.',
      date: '2024-01-01',
      readTime: '10 min read'
    }
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gray-900 text-white transition-colors duration-300">
        
        <Navigation darkMode={darkMode} setDarkMode={setDarkMode} activeSection={activeSection} />

        {/* Hero Section */}
        <section id="hero" className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gray-900">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-between py-20 gap-12">
              {/* Profile Picture */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-[500px] h-[500px] rounded-3xl p-1" style={{background: 'linear-gradient(135deg, #00d4aa, #008f73, #00d4aa)'}}>
                    <div className="w-full h-full rounded-3xl bg-gray-800 overflow-hidden relative">
                      <img 
                        src="/cyborg.jpg" 
                        alt="Moses Mwendwa" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 to-transparent"></div>
                    </div>
                  </div>
                  {/* Floating badges */}
                  <div className="absolute -top-3 -right-3 px-3 py-1 rounded-full text-sm font-medium animate-pulse" style={{backgroundColor: '#00d4aa', color: 'white'}}>
                    Security Expert
                  </div>
                  <div className="absolute -bottom-3 -left-3 px-3 py-1 rounded-full text-sm font-medium animate-pulse animation-delay-200" style={{backgroundColor: '#008f73', color: 'white'}}>
                    Laravel Dev
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 text-center lg:text-left">
                <div className="mb-6">
                  <span className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4" style={{backgroundColor: '#00d4aa20', color: '#00d4aa'}}>
                    Available for Projects
                  </span>
                </div>
                
                <div className="mb-4">
                  <p className="text-lg text-gray-300">Hi, I'm <span className="font-semibold" style={{color: '#00d4aa'}}>Moses Mwendwa</span></p>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
                  Cybersecurity Engineer &<br />
                  <span className="bg-clip-text text-transparent" style={{background: 'linear-gradient(to right, #00d4aa, #00b894)', WebkitBackgroundClip: 'text'}}>
                    Laravel Developer
                  </span>
                </h1>
                
                <p className="text-lg text-gray-300 mb-6">
                  Building secure web applications with expertise in penetration testing and Laravel development.
                </p>
                
                <div className="flex flex-wrap gap-3 mb-8 justify-center lg:justify-start">
                  <span className="px-3 py-1 rounded-full text-sm" style={{backgroundColor: '#00d4aa20', color: '#00d4aa'}}>Penetration Testing</span>
                  <span className="px-3 py-1 rounded-full text-sm" style={{backgroundColor: '#00d4aa20', color: '#00d4aa'}}>Laravel Expert</span>
                  <span className="px-3 py-1 rounded-full text-sm" style={{backgroundColor: '#00d4aa20', color: '#00d4aa'}}>Security Auditing</span>
                  <span className="px-3 py-1 rounded-full text-sm" style={{backgroundColor: '#00d4aa20', color: '#00d4aa'}}>Full-Stack Development</span>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a
                    href="#projects"
                    className="px-8 py-4 text-white rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg" style={{backgroundColor: '#00d4aa'}}
                  >
                    View My Work
                  </a>
                  <a
                    href="#contact"
                    className="px-8 py-4 border rounded-lg font-medium hover:text-white transition-all duration-300" style={{borderColor: '#00d4aa', color: '#00d4aa'}}
                  >
                    Get In Touch
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
                <p className="text-lg text-gray-300 mb-6">
                  I'm a passionate cybersecurity professional and full-stack developer who bridges the gap 
                  between security and development. With expertise in both domains, I create applications 
                  that are not only functional and user-friendly but also secure from the ground up.
                </p>
                <p className="text-lg text-gray-300 mb-8">
                  My unique combination of skills allows me to identify vulnerabilities during development, 
                  implement secure coding practices, and build robust applications that can withstand 
                  modern cyber threats.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-blue-600 flex items-center">
                      <span className="mr-2">🛡️</span>
                      Cybersecurity Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skills.cybersecurity.map((skill, index) => (
                        <SkillBadge key={index} skill={skill} type="security" />
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-green-600 flex items-center">
                      <span className="mr-2">💻</span>
                      Development Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skills.development.map((skill, index) => (
                        <SkillBadge key={index} skill={skill} type="development" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center">
                <div className="w-80 h-80 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center">
                  <div className="w-72 h-72 bg-gray-900 rounded-full flex items-center justify-center">
                    <span className="text-6xl">👨💻</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                A showcase of my work spanning cybersecurity tools, full-stack applications, 
                and secure development practices.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <ProjectCard
                  key={index}
                  title={project.title}
                  category={project.category}
                  description={project.description}
                  tech={project.tech}
                  demo={project.demo}
                  github={project.github}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications & Education</h2>
              <p className="text-lg text-gray-300">
                Professional certifications that validate my expertise in cybersecurity and technology.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-gray-900 p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-white">🏆</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{cert.name}</h3>
                  <p className="text-gray-300 text-sm mb-1">{cert.issuer}</p>
                  <p className="text-blue-600 font-medium text-sm">{cert.year}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Articles</h2>
              <p className="text-lg text-gray-300">
                Insights on cybersecurity, web development, and secure coding practices.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <article
                  key={index}
                  className="bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="h-32 bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                    <span className="text-3xl text-white">📝</span>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-3 hover:text-blue-600 transition-colors">
                      <a href="#">{post.title}</a>
                    </h3>
                    
                    <p className="text-gray-300 mb-4">{post.excerpt}</p>
                    
                    <a
                      href="#"
                      className="text-blue-600 font-medium hover:text-blue-700 transition-colors"
                    >
                      Read More →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
              <p className="text-lg text-gray-300">
                Ready to discuss your next project or security needs? Let's connect.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-white">📧</span>
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-300">contact@portfolio.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-white">💼</span>
                    </div>
                    <div>
                      <p className="font-medium">LinkedIn</p>
                      <p className="text-gray-300">linkedin.com/in/portfolio</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-white">🐙</span>
                    </div>
                    <div>
                      <p className="font-medium">GitHub</p>
                      <p className="text-gray-300">github.com/portfolio</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <ContactForm />
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-green-600">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  <AnimatedCounter end={50} suffix="+" />
                </div>
                <p className="text-blue-100">Security Audits</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  <AnimatedCounter end={25} suffix="+" />
                </div>
                <p className="text-blue-100">Web Applications</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  <AnimatedCounter end={100} suffix="%" />
                </div>
                <p className="text-blue-100">Client Satisfaction</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  <AnimatedCounter end={5} suffix="+" />
                </div>
                <p className="text-blue-100">Years Experience</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-700 bg-gray-900">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-gray-300">
              © 2024 Portfolio. Built with Next.js and Tailwind CSS. Secured by design.
            </p>
          </div>
        </footer>
        
        <ScrollToTop />
      </div>
    </div>
  );
}