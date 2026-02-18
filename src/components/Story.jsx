import React from 'react';

function Story() {
  return (
    <section id="historia" className="story-section reveal">
      <div className="story-container">
        <div className="story-content">
          <span className="section-label">Mi Historia</span>
          <h2 className="section-title">De la viborita del Nokia<br/>al liderazgo IT</h2>
          
          <div className="story-text">
            <p>
              Todo empezó en 2003, en una secundaria técnica de Junín. Era el típico pibe 
              curioso que desarma cosas para ver cómo funcionan. Estudiaba electrónica, pero 
              cuando conocí C++, supe que había encontrado mi verdadera pasión.
            </p>
            <p>
              Mi primer "gran proyecto" fue programar la viborita del Nokia y un sistema de 
              control para cintas transportadoras. Nada fancy, pero fue cuando entendí el poder 
              real del código: <strong>crear soluciones que hacen la vida más fácil</strong>.
            </p>
            <p>
              Me recibí de Analista de Sistemas en 2008, pero la vida tiene sus vueltas. Pasé 
              años en ventas, emprendí en plena pandemia con una dietética (donde desarrollé mi 
              propio sistema de gestión y e-commerce), hasta que en 2020 ese bichito de la 
              programación volvió a picar.
            </p>
            <p>
              A los 37 años tomé la decisión más grande de mi vida: me mudé a Rosario, formé 
              mi familia, y me reinventé completamente. Volví a estudiar programación, ahora 
              presencial en la UTN, y me tiré de cabeza al mundo IT.
            </p>
            <p>
              Desde 2023 no paré: pasé de soporte técnico a desarrollar en Java sin saber Java, 
              llegué a líder IT donde implementé un sistema de lectura inteligente de documentos 
              que <strong>automatizó el trabajo de 2 personas en solo 3 semanas</strong>.
            </p>
            <p>
              Hoy tengo 40 años, una hija de casi 2, lidero el área IT en Agroentregas, soy 
              docente en IESERH enseñando lo que me apasiona, y sigo con mil proyectos en la 
              cabeza. Entre calistenia y cocina vegana cuando puedo, pero sobre todo 
              disfrutando cada línea de código.
            </p>
            <p className="story-quote">
              "Un cliente chino preguntaba si tal cosa se podía hacer... Y mi compañero le dijo: 
              <strong> TODO SE PUEDE HACER</strong>. Esa frase me quedó grabada. Porque es cierto: 
              todo se puede hacer. Solo hay que saber cómo, tener ganas, y no parar hasta lograrlo."
            </p>
          </div>
        </div>
        
        <div className="story-stats">
          <div className="stat-card">
            <div className="stat-number">10+</div>
            <div className="stat-label">Años<br/>Programando</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">6</div>
            <div className="stat-label">Lenguajes<br/>Dominados</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">40</div>
            <div className="stat-label">Años<br/>De experiencia</div>
          </div>
          <div className="stat-card accent-stat">
            <div className="stat-number">∞</div>
            <div className="stat-label">Proyectos<br/>En mente</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Story;