import { Link, NavLink } from 'react-router-dom';
import '../styles/Navbar.css';


function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="logo-icon">🎬</span>
        <span>Cine<span className="logo-accent">Track</span></span>
      </div>

      <ul className="navbar-links">
        {/* On remplace les <a> par des <Link>. Pas de rechargement ! */}
        <li><NavLink to="/">Accueil</NavLink></li>
        <li><NavLink to="/trending">Trending</NavLink></li>
        <li><NavLink to="/movies">Films</NavLink></li>
        <li><NavLink to="/series">Séries</NavLink></li>
      </ul>

      <div className="navbar-actions">
        {/* Nos boutons deviennent des liens qui ressemblent à des boutons grâce au CSS */}
        <Link to="/login" className="btn-login">Connexion</Link>
        <Link to="/register" className="btn-signup">S'inscrire</Link>
      </div>
    </nav>
  );
}

export default Navbar;
