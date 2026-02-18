import React from 'react';

function Testimonials() {
  const testimonials = [
    {
      text: '[Testimonio de cliente o colega aquí. Destaca tu capacidad de adaptación, velocidad de implementación o calidad de trabajo.]',
      name: 'Nombre Apellido',
      role: 'Cargo · Empresa'
    },
    {
      text: '[Otro testimonio aquí. Puede enfocarse en tu capacidad de resolver problemas complejos o tu actitud profesional.]',
      name: 'Nombre Apellido',
      role: 'Cargo · Empresa'
    },
    {
      text: '[Tercer testimonio. Ideal si destaca tu versatilidad o capacidad de aprendizaje rápido.]',
      name: 'Nombre Apellido',
      role: 'Cargo · Empresa'
    }
  ];

  return (
    <section className="testimonials-section reveal">
      <h2 className="section-title">Lo que dicen de mí</h2>
      <p className="section-subtitle">
        Testimonios de quienes trabajaron conmigo
      </p>

      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="testimonial-card">
            <div className="testimonial-quote">"</div>
            <p className="testimonial-text">{testimonial.text}</p>
            <div className="testimonial-author">
              <div className="author-avatar">👤</div>
              <div className="author-info">
                <div className="author-name">{testimonial.name}</div>
                <div className="author-role">{testimonial.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;