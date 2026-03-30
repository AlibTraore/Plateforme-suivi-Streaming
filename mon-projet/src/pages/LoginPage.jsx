import { useState } from 'react';
import axios from 'axios';
import '../styles/Auth.css';

function LoginPage() {
    const [formData, setFormData] = useState({ email: '', password: '' })
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // On bloque le comportement par défaut (rechargement forcé de l'onglet)
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, {
                email: formData.email,
                password: formData.password
            });

            // Axios transforme le JSON
            setSuccess("Connexion réussie !");
            setFormData({ name: '', email: '', password: '' })
            console.log(response.data);

        } catch (err) {
            // S'il y a une erreur envoyée par le serveur 
            if (err.response && err.response.data && err.response.data.error) {
                setError(err.response.data.error);
            } else {
                setError("Erreur de connexion au serveur.");
            }
        } finally {
            setLoading(false);
        }
    };



    return (
        <div className='auth-page'>
            <div className="auth-card">
                <h2 className="auth-title">connecter un profil</h2>
                {error && <div className="error-message">{error}</div>}
                {success && < div className="success-message">{success}</div>}

                <form className="auth-form" onSubmit={handleSubmit}>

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
                        {loading ? "Connection en cours..." : "connection a CineTrack"}
                    </button>
                </form>
            </div >

        </div >)
}
export default LoginPage;