import { useState } from 'react';
import axios from 'axios';
import '../styles/Auth.css';

function RegisterPage() {
  // On stocke la valeur de chaque champ. À chaque frappe clavier, React s'actualise.
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // LA FONCTION QUI LIT AU CLAVIER 
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // On bloque le comportement par défaut (rechargement forcé de l'onglet)
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/register`, formData);

      setSuccess(response.data.message);
      setFormData({ username: '', email: '', password: '' }); // On vide le formulaire
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error); // On affiche la phrase précise ("Cet email est déjà pris")
      } else {
        setError('Oups, le serveur Backend est injoignable ou en train de dormir.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Créer un profil</h2>

        {/* On affiche ces blocs uniquement s'il y a du texte dans 'error' ou 'success' */}
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom d'utilisateur</label>
            <input
              type="text" name="username"
              value={formData.username} onChange={handleChange} required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email" name="email"
              value={formData.email} onChange={handleChange} required
            />
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password" name="password"
              value={formData.password} onChange={handleChange} required
            />
          </div>

          {/* Le bouton se désactive le temps qu'axios aille parler au backend */}
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Création en cours..." : "Rejoindre CineTrack"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;
