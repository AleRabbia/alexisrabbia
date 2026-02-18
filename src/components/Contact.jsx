import React from 'react';

function Contact() {
  return (
    <section id="contacto" className="contact-section reveal">
      <h2>¿Tenés un proyecto <span style={{color: 'var(--accent)'}}>en mente?</span></h2>
      <p>Estoy disponible para proyectos, consultoría y colaboraciones</p>
      <a href="mailto:alexisrabbia@gmail.com" className="contact-email">alexisrabbia@gmail.com</a>
      <p style={{marginTop: '2rem', color: 'var(--text-secondary)'}}>
        📍 Rosario, Santa Fe · Argentina<br/>
        💼 Líder IT en Agroentregas · Docente en IESERH
      </p>
    </section>
  );
}

export default Contact;