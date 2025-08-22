// App.jsx
import React, { useEffect } from 'react';
import './App.css';

function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
    script.async = true;
    script.type = "text/javascript";
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // 👉 Función para simular click en el widget de ElevenLabs
  const handleOpenWidget = () => {
    const widget = document.querySelector("elevenlabs-convai");
    if (widget) {
      widget.click(); // Simula clic en el botón del widget
    }
  };

  return (
    <div className="app-container">
      {/* Widget de voz de ElevenLabs */}
      <elevenlabs-convai agent-id="agent_5801k1y147syes6tzmhcc6g7qjbc" />
      
      {/* Header con efecto gradiente */}
      <header className="header">
        <div className="header-content">
          <h1 className="title">Bienvenido a Asistente IA</h1>
          <p className="subtitle">
            Un agente conversacional que habla contigo en tiempo real, gracias a la tecnología de voz de ElevenLabs.
          </p>
          <div className="cta-container">
            {/* 👉 Botón ahora abre el widget */}
            <div className="cta-pill" onClick={handleOpenWidget}>
              <span>Prueba ahora</span>
              <div className="mic-icon">🎙️</div>
            </div>
          </div>
        </div>
        <div className="wave-divider"></div>
      </header>

      {/* Secciones de información */}
      <main className="main">
        <section className="info-section">
          <div className="section-icon">🤖</div>
          <h2>¿Qué es este asistente?</h2>
          <p>
            Este agente está impulsado por inteligencia artificial avanzada capaz de entenderte y responderte en lenguaje natural.
            Puede ayudarte a responder preguntas, automatizar tareas, dar soporte técnico o interactuar con clientes.
          </p>
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>Conversación Natural</h3>
              <p>Diálogos fluidos como con un humano</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Respuesta Inmediata</h3>
              <p>Interacción en tiempo real</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Seguro y Confiable</h3>
              <p>Datos protegidos y privados</p>
            </div>
          </div>
        </section>

        <section className="info-section">
          <div className="section-icon">⚙️</div>
          <h2>¿Cómo funciona?</h2>
          <div className="how-it-works">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Usa voz hiperrealista</h3>
                <p>Tecnología avanzada de ElevenLabs para una experiencia auditiva inmersiva</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Conectado con GPT-4</h3>
                <p>Modelos de lenguaje de última generación para respuestas inteligentes</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Procesamiento en tiempo real</h3>
                <p>Escucha, procesa y responde instantáneamente</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Integración sencilla</h3>
                <p>Fácil implementación en cualquier página web</p>
              </div>
            </div>
          </div>
        </section>

        <section className="info-section cta-section">
          <div className="section-icon">🚀</div>
          <h2>¿Quieres probarlo?</h2>
          <p className="cta-text">
            Simplemente haz clic en el micrófono del asistente en la esquina inferior derecha o usa el botón de arriba y empieza a hablar.
          </p>
          <div className="demo-container">
            <div className="demo-card">
              <div className="demo-content">
                <div className="demo-icon">🎧</div>
                <h3>Experiencia de demostración</h3>
                <p>Prueba preguntando sobre temas como tecnología, negocios o soporte técnico</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">Asistente IA</div>
          <div className="footer-links">
            <a href="#">Términos</a>
            <a href="#">Privacidad</a>
            <a href="#">Soporte</a>
            <a href="#">API</a>
          </div>
          <div className="footer-social">
            <span>Conecta con nosotros:</span>
            <div className="social-icons">
              <a href="#" className="social-icon">📱</a>
              <a href="#" className="social-icon">💻</a>
              <a href="#" className="social-icon">📘</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Asistente IA - Todos los derechos reservados</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
