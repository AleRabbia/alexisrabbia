import React from 'react';

function Skills() {
  const skills = [
    {
      icon: '⚡',
      title: 'Frontend Moderno',
      description: 'Interfaces reactivas y dinámicas que los usuarios aman usar. Desde SPAs hasta aplicaciones enterprise con Blazor.',
      tags: ['React', 'JavaScript', 'Blazor', 'HTML/CSS']
    },
    {
      icon: '🔧',
      title: 'Backend Robusto',
      description: 'APIs escalables, arquitecturas sólidas y sistemas que aguantan el paso del tiempo. De Node.js a .NET, elijo la mejor herramienta.',
      tags: ['.NET C#', 'Node.js', 'Python', 'Java']
    },
    {
      icon: '💾',
      title: 'Datos & Persistencia',
      description: 'Diseño de bases de datos optimizadas, migraciones seguras y consultas que vuelan. SQL, NoSQL, lo que el proyecto necesite.',
      tags: ['SQL Server', 'PostgreSQL', 'MongoDB', 'MySQL']
    },
    {
      icon: '🚀',
      title: 'Automatización & IA',
      description: 'Implementación de soluciones inteligentes: desde OCR para lectura de documentos hasta procesos que eliminan trabajo manual.',
      tags: ['OCR', 'APIs IA', 'Scripts Python', 'Automatización']
    },
    {
      icon: '🔄',
      title: 'Legacy & Migraciones',
      description: 'Especialista en revivir sistemas antiguos. Migro de .NET Framework a versiones modernas sin perder funcionalidad.',
      tags: ['.NET 4.0 → Core', 'Refactoring', 'Modernización']
    },
    {
      icon: '📚',
      title: 'Formación & Mentoría',
      description: 'Docente en IESERH enseñando programación web. Comparto conocimiento porque enseñar es la mejor forma de seguir aprendiendo.',
      tags: ['Docencia', 'Programación Web', 'Mentoría']
    }
  ];

  return (
    <section id="servicios" className="skills-section reveal">
      <h2 className="section-title">Stack & Servicios</h2>
      <p className="section-subtitle">
        Versatilidad real: adapto el stack a tu necesidad, no al revés
      </p>
      
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
            <div className="tech-tags">
              {skill.tags.map((tag, i) => (
                <span key={i} className="tech-tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;