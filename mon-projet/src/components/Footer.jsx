import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <span className="logo-icon">🎬</span>
            <span>Cine<span className="logo-accent">Track</span></span>
          </div>
          <p className="footer-description">
            Votre plateforme ultime pour suivre vos films et séries préférés. 
            Ne manquez jamais un nouvel épisode ou une sortie cinéma.
          </p>
        </div>

        <div className="footer-section">
          <h4>Navigation</h4>
          <ul>
            <li><a href="/">Accueil</a></li>
            <li><a href="/trending">Tendances</a></li>
            <li><a href="/movies">Films</a></li>
            <li><a href="/series">Séries</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Communauté</h4>
          <ul>
            <li><a href="#">À propos</a></li>
            <li><a href="#">Support</a></li>
            <li><a href="#">Confidentialité</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Suivez-nous</h4>
          <div className="social-links">
            <a href="#" className="social-icon">Twitter</a>
            <a href="#" className="social-icon">Instagram</a>
            <a href="#" className="social-icon">Discord</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} CineTrack. Tous droits réservés.</p>
        <p>Propulsé par <span className="tmdb-brand">TMDB API</span></p>
      </div>
    </footer>
  );
}

export default Footer;