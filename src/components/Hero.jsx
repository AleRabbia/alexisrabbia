import React from 'react';

function Hero() {
  return (
    <section className="hero">
      <span className="hero-badge">✨ Disponible para proyectos</span>
      <h1>
        <span className="accent-text">TODO SE PUEDE HACER</span><br/>
        <span className="gradient-text">Solo hay que saber cómo</span>
      </h1>
      <p className="hero-description">
        Más de 10 años resolviendo problemas con código. De Junín a Rosario, 
        de técnico electrónico a líder IT. Automatizo procesos, migro sistemas legacy, 
        y convierto ideas en soluciones que funcionan. Y además, enseño lo que sé.
      </p>
      <div className="cta-buttons">
        <a href="#proyectos" className="btn btn-primary">Ver Proyectos</a>
        <a href="#contacto" className="btn btn-secondary">Hablemos</a>
      </div>
    </section>
  );
}

export default Hero;