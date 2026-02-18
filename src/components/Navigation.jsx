import React from 'react';

function Navigation() {
  return (
    <nav>
      <div className="logo">ALEXIS<span style={{color: 'var(--accent)'}}>.</span></div>
      <ul className="nav-links">
        <li><a href="#historia">Historia</a></li>
        <li><a href="#servicios">Servicios</a></li>
        <li><a href="#proyectos">Proyectos</a></li>
        <li><a href="#experiencia">Experiencia</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>
    </nav>
  );
}

export default Navigation;