import { useEffect } from "react";
import "./App.css";

export default function App() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
    script.async = true;
    script.type = "text/javascript";
    document.body.appendChild(script);
  }, []);

  return (
    
    <div className="app-container">

            {/* 🚀 Navbar */}
      <nav className="navbar">
        {/* Logo */}
        <div className="navbar-logo">
          <a href="https://facebook.com">
           <img
            src="https://img.icons8.com/ios-filled/40/1e40af/bank.png"
            alt="Logo Banco"
          /></a>
          <span>MiBanco</span>
        </div>

   {/* Redes sociales */}
        <div className="navbar-socials">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <img
              src="https://img.icons8.com/ios-filled/30/1e40af/facebook--v1.png"
              alt="Facebook"
            />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <img
              src="https://img.icons8.com/ios-filled/30/1e40af/twitter.png"
              alt="Twitter"
            />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <img
              src="https://img.icons8.com/ios-filled/30/1e40af/instagram-new.png"
              alt="Instagram"
            />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <img
              src="https://img.icons8.com/ios-filled/30/1e40af/linkedin.png"
              alt="LinkedIn"
            />
          </a>
        </div>
      </nav>


      {/* Header */}
      <header className="header">
        <div
          style={{
            backgroundColor: "rgba(182, 182, 182, 0.45)", // gris con transparencia elegante
            padding: "20px 30px",
            borderRadius: "12px",
            display: "inline-block",
            maxWidth: "650px",
            margin: "0 auto",
          }}
        >
<h1>Tu Futuro Financiero</h1>
<p>
  Innovación, seguridad total y una experiencia 100% digital.
</p>
<button className="btn-primary">Abre tu cuenta hoy</button>

        </div>
      </header>

      {/* Beneficios */}
      <section className="section bg-light">
        <div className="grid-3 text-center">
          <div className="card">
            <h3>100% Digital</h3>
            <p>Abre tu cuenta en minutos desde tu celular sin papeleo.</p>
          </div>
          <div className="card">
            <h3>Seguridad Total</h3>
            <p>Tus transacciones protegidas con la mejor tecnología.</p>
          </div>
          <div className="card">
            <h3>Atención 24/7</h3>
            <p>Soporte en cualquier momento, desde cualquier lugar.</p>
          </div>
        </div>
      </section>

      {/* Productos */}
      <section className="section">
        <h2 className="title">Nuestros Productos</h2>
        <div className="grid-3">
          <div className="card hover">
            <h3>Cuenta Corriente</h3>
            <p>Administra tu dinero sin comisiones ocultas.</p>
          </div>
          <div className="card hover">
            <h3>Tarjeta de Crédito</h3>
            <p>Disfruta de beneficios exclusivos y recompensas.</p>
          </div>
          <div className="card hover">
            <h3>Préstamos</h3>
            <p>Financiamiento rápido y con tasas competitivas.</p>
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="section bg-light">
        <h2 className="title">Lo que dicen nuestros clientes</h2>
        <div className="grid-2">
          <div className="card">
            <p>“Abrí mi cuenta en 5 minutos y ahora todo es más fácil.”</p>
            <h4>— Ana G.</h4>
          </div>
          <div className="card">
            <p>“La seguridad y atención al cliente son excelentes.”</p>
            <h4>— Carlos M.</h4>
          </div>
        </div>
      </section>

      {/* Tecnología */}
      <section className="section">
        <h2 className="title">Innovación que impulsa tu futuro</h2>
        <div className="grid-2">
          <div className="card blue">
            <h3>Asesoría Inteligente</h3>
            <p>
              Recibe recomendaciones personalizadas gracias a nuestra IA.
            </p>
          </div>
          <div className="card blue">
            <h3>Pagos Instantáneos</h3>
            <p>Transferencias rápidas y seguras en cualquier momento.</p>
          </div>
        </div>
      </section>

      {/* 🚀 Nueva Sección de Ayuda */}
      <section className="section bg-light">
        <h2 className="title">Estamos aquí para ayudarte</h2>
        <div className="grid-3 text-center">
          <div className="help-card">
            <div className="icon-circle">
              <img
                src="https://img.icons8.com/ios-filled/50/ffffff/new-post.png"
                alt="Atención digital"
              />
            </div>
            <h3>Atención digital</h3>
          </div>
          <div className="help-card">
            <div className="icon-circle">
              <img
                src="https://img.icons8.com/ios-filled/50/ffffff/clock.png"
                alt="Ayuda y preguntas frecuentes"
              />
            </div>
            <h3>Ayuda y preguntas frecuentes</h3>
          </div>
          <div className="help-card">
            <div className="icon-circle">
              <img
                src="https://img.icons8.com/ios-filled/50/ffffff/marker.png"
                alt="Localiza tu oficina más cercana"
              />
            </div>
            <h3>Localiza tu oficina más cercana</h3>
          </div>
        </div>
      </section>

      {/* 🚀 Nueva Sección de Imágenes 1 */}
      <section className="section bg-light">
        <h2 className="title">Nuestra Banca en Acción</h2>
       <div className="grid-3">
  <div className="img-container">
    <img
      src="https://images.pexels.com/photos/3184416/pexels-photo-3184416.jpeg"
      alt="Banco digital"
      className="img-card"
    />
    <div className="img-text">Banco Digital</div>
  </div>

<div className="img-container">
  <img
    src="https://images.pexels.com/photos/17614477/pexels-photo-17614477.jpeg"
    alt="App móvil"
    className="img-card"
  />
  <div className="img-text">App Móvil</div>
</div>


  <div className="img-container">
    <img
        src="https://images.pexels.com/photos/6207724/pexels-photo-6207724.jpeg"
      alt="Pagos en línea"
      className="img-card"
    />
    <div className="img-text">Pagos en Línea</div>
  </div>
</div>

      </section>

      {/* 🚀 Nueva Sección de Imágenes 2 */}
      <section className="section">
        <h2 className="title">Momentos con Nuestros Clientes</h2>
        <div className="grid-2">
          <img
         src="https://images.pexels.com/photos/7734590/pexels-photo-7734590.jpeg"
            alt="Cliente feliz"
            className="img-card"
          />
          <img
           src="https://images.pexels.com/photos/7731327/pexels-photo-7731327.jpeg"
            alt="Atención personalizada"
            className="img-card"
          />
        </div>
      </section>

      {/* Call to Action */}
      <section className="section cta">
  <div
    style={{
      backgroundColor: "rgba(182, 182, 182, 0.45)", // gris con transparencia elegante
      padding: "20px 30px",
      borderRadius: "12px",
      display: "inline-block",
      maxWidth: "650px",
      margin: "0 auto",
    }}
  >
    <h2>Da el primer paso hacia tu nueva banca</h2>
    <p>Seguro, digital y diseñado para ti.</p>
    <button className="btn-primary">Abre tu cuenta gratis</button>
  </div>
</section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Asistente AI Bancos - Todos los derechos
          reservados
        </p>
      </footer>

      {/* Widget ElevenLabs */}
<elevenlabs-convai agent-id="agent_5801k1y147syes6tzmhcc6g7qjbc"></elevenlabs-convai><script src="https://unpkg.com/@elevenlabs/convai-widget-embed" async type="text/javascript"></script>   </div>
     );
}
