import React from 'react';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Sistema OCR Inteligente',
      company: 'Agroentregas',
      description: 'Sistema de lectura inteligente de documentos con OCR + IA que automatizó completamente el trabajo de 2 personas. Implementación en tiempo récord de solo 3 semanas.',
      impact: 'Automatizó 100% del procesamiento manual de documentos',
      technologies: ['.NET', 'OCR', 'IA', 'SQL Server'],
      image: '📄',
      year: '2024'
    },
    {
      id: 2,
      title: 'E-commerce & Sistema de Gestión',
      company: 'Dietética Propia',
      description: 'Plataforma completa de comercio electrónico integrada con sistema de gestión interna. Desarrollado desde cero para mi emprendimiento durante la pandemia.',
      impact: 'Gestión completa del negocio en una sola plataforma',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: '🛒',
      year: '2020-2023'
    },
    {
      id: 3,
      title: 'Ticketera con Trazabilidad',
      company: 'Agroentregas',
      description: 'Sistema de tickets interno con seguridad, trazabilidad completa y gestión de estados. Actualmente en desarrollo con arquitectura escalable.',
      impact: 'Centraliza la comunicación y seguimiento de tareas',
      technologies: ['.NET Core', 'React', 'PostgreSQL', 'SignalR'],
      image: '🎫',
      year: '2024-Presente'
    },
    {
      id: 4,
      title: 'Migración .NET Framework 4.0',
      company: 'Agroentregas',
      description: 'Proyecto de modernización de sistema legacy crítico. Migración planificada de .NET Framework 4.0 a .NET 8 sin pérdida de funcionalidad.',
      impact: 'Modernización de sistema legacy sin downtime',
      technologies: ['.NET 4.0', '.NET 8', 'Blazor', 'SQL Server'],
      image: '🔄',
      year: 'En progreso'
    },
    {
      id: 5,
      title: 'Web Corporativa Sertic',
      company: 'Sertic Tech Solutions',
      description: 'Diseño y desarrollo de la nueva web corporativa de la empresa. Diseño moderno, responsive y optimizado para conversión.',
      impact: 'Mejora de presencia digital y captación de clientes',
      technologies: ['React', 'CSS3', 'Responsive Design'],
      image: '🌐',
      year: '2024'
    },
    {
      id: 6,
      title: 'ERP Empresarial Java',
      company: 'Aqua Software Factory',
      description: 'Desarrollo de módulos para ERP empresarial en Java. Aprendí Java desde cero y me adapté rápidamente al proyecto en producción.',
      impact: 'Demostración de adaptabilidad tecnológica en tiempo real',
      technologies: ['Java', 'Spring Boot', 'MySQL', 'REST APIs'],
      image: '📊',
      year: '2023-2024'
    }
  ];

  return (
    <section id="proyectos" className="projects-section reveal">
      <h2 className="section-title">Proyectos Destacados</h2>
      <p className="section-subtitle">
        Soluciones reales que generaron impacto medible
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              <div className="project-emoji">{project.image}</div>
              <div className="project-year">{project.year}</div>
            </div>
            <div className="project-content">
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="project-company">{project.company}</span>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-impact">
                <span className="impact-icon">💡</span>
                <span className="impact-text">{project.impact}</span>
              </div>
              <div className="tech-tags">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="projects-note">
        <p>💡 <strong>Nota:</strong> Los screenshots de cada proyecto pueden ser agregados reemplazando los emojis placeholder con imágenes reales.</p>
      </div>
    </section>
  );
}

export default Projects;