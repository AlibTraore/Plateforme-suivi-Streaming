import '../styles/HeroSection.css';

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">✨ Nouveauté</div>
        <h1 className="hero-title">
          Votre univers de streaming, <br /><span className="highlight">entièrement maîtrisé</span>
        </h1>
        <p className="hero-subtitle">
          Découvrez, suivez et partagez vos films et séries préférés avec CineTrack.
          Votre carnet de bord personnel pour toutes vos envies cinématographiques.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Commencer le suivi</button>
          <button className="btn-secondary">Explorer le catalogue</button>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">2M+</span>
            <span className="stat-label">Films référencés</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">10k+</span>
            <span className="stat-label">Séries TV</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Gratuit</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
