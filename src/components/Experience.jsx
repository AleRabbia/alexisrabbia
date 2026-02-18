import React from 'react';

function Experience() {
  const experiences = [
    {
      year: '2024 - Presente',
      title: 'Líder IT',
      company: 'Agroentregas · Rosario',
      description: 'Liderando el área tecnológica de una empresa de servicios portuarios. Implementé un sistema de lectura inteligente de documentos (OCR + IA) que automatizó el trabajo de 2 personas en solo 3 semanas. Actualmente desarrollando una ticketera propia con seguridad y trazabilidad, y proyectando la migración crítica de .NET Framework 4.0 a tecnologías modernas.'
    },
    {
      year: '2024 - Presente',
      title: 'Docente Programación Web',
      company: 'IESERH · Rosario',
      description: 'Enseñando programación web en la carrera de Programador. Formando la próxima generación de devs con foco en fundamentos sólidos y aplicaciones prácticas. Porque enseñar es la mejor forma de seguir aprendiendo.'
    },
    {
      year: '2023 - 2024',
      title: 'Consultor IT & Desarrollo Web',
      company: 'Sertic Tech Solutions · Freelance',
      description: 'Combiné conocimientos comerciales con servicios IT, apoyando en infraestructura y diseñando la nueva web corporativa de la empresa. Continúo brindando soporte externo con la confianza total del equipo.'
    },
    {
      year: '2023 - 2024',
      title: 'Desarrollador Java Full-Stack',
      company: 'Aqua Software Factory · Rosario',
      description: 'Desarrollo de ERP empresarial en Java, lenguaje que no conocía pero dominé rápidamente. Apliqué experiencia previa y adquirí conocimientos avanzados en arquitectura de software enterprise. Demostré mi capacidad de adaptación tecnológica en tiempo real.'
    },
    {
      year: '2023',
      title: 'Soporte Técnico & Desarrollador',
      company: 'Estudio Vinzia · Rosario',
      description: 'Mi primera experiencia formal en IT. Soporte técnico de Sistemas Bejerman, donde apliqué conocimientos técnicos y adquirí experiencia invaluable en resolución de problemas en producción y atención directa a usuarios finales.'
    },
    {
      year: '2020 - 2023',
      title: 'Emprendedor & Desarrollador Full-Stack',
      company: 'Dietética & Cocina Vegana · Junín',
      description: 'Emprendimiento exitoso en plena pandemia donde desarrollé desde cero mi propio sistema de gestión y e-commerce. Combiné experiencia comercial con desarrollo de software, demostrando que la mejor manera de entender un problema es vivirlo.'
    },
    {
      year: '2008 - 2020',
      title: 'Analista de Ventas',
      company: 'Empresa Comercial · Junín',
      description: '12 años desarrollando habilidades comerciales, gestión de equipos y análisis de datos. Experiencia que hoy me permite entender el negocio detrás del código y crear soluciones que realmente agregan valor.'
    },
    {
      year: '2008',
      title: 'Analista de Sistemas',
      company: 'Graduación · Junín, Buenos Aires',
      description: 'Me recibí de Analista de Sistemas combinando mi pasión por las matemáticas y la tecnología. Fundamentos sólidos que décadas después siguen siendo la base de todo lo que hago.'
    },
    {
      year: '2003',
      title: 'Técnico Electrónico',
      company: 'Secundaria Técnica · Junín, Buenos Aires',
      description: 'Donde todo comenzó. Programé en C++ la viborita del Nokia y un sistema de control de cintas transportadoras. Descubrí que con código podía crear soluciones reales. Esa chispa nunca se apagó.'
    }
  ];

  return (
    <section id="experiencia" className="experience-section reveal">
      <h2 className="section-title">Trayectoria</h2>
      <p className="section-subtitle">
        De cero a líder IT en tiempo récord
      </p>

      <div className="timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-year">{exp.year}</div>
            <h3>{exp.title}</h3>
            <h4>{exp.company}</h4>
            <p>{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;