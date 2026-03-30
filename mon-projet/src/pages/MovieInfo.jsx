import { useLocation, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import '../styles/MovieInfo.css';
import { getMovieById, getTvById } from "../services/tmdb";

function MovieInfo() {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isLiked, setIsLiked] = useState(false);

    useEffect(() => {
        setLoading(true);
        // On essaie de récupérer comme un film, si ça échoue (ou si on sait que c'est une TV), on ajuste.
        // Pour faire simple ici, on tente le film d'abord. 
        const isTv = location.pathname.startsWith('/serie/');
        const fetchFunction = isTv ? getTvById : getMovieById;

        fetchFunction(id)
            .then(data => {
                setMovie(data);
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    }, [id, location.pathname]); // On rajoute le chemin dans les surveillances



    if (loading) return <p style={{ color: 'white', textAlign: 'center', paddingTop: '100px' }}>Chargement des détails...</p>;

    if (!movie) {
        return (
            <div className="movie-info-page">
                <div style={{ padding: '150px', textAlign: 'center' }}>
                    <h2 style={{ color: 'white' }}>Contenu introuvable 🍿</h2>
                    <button onClick={() => navigate('/')} className="btn-outline" style={{ marginTop: '20px' }}>
                        Retourner à l'accueil
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="movie-info-page">
            <div
                className="movie-backdrop"
                style={{ backgroundImage: `url(${movie.backdropUrl || movie.posterUrl})` }}
            />

            <div className="movie-details-container">
                <div className="movie-detail-poster">
                    <img src={movie.posterUrl} alt={movie.title} />
                </div>

                <div className="movie-info-content">
                    <div className="info-header">
                        <h1 className="info-title">{movie.title}</h1>
                        <div className="info-meta">
                            <span>{movie.year}</span>
                            <span>•</span>
                            <span>{movie.duration}</span>
                            <span>•</span>
                            <span className="rating-badge">⭐ {movie.rating}</span>
                        </div>
                    </div>

                    <div className="info-actions">
                        <button className="btn-watch">
                            ▶️ Regarder maintenant
                        </button>
                        <button className="btn-outline">
                            ➕ Ma Liste
                        </button>
                        <button className="btn-outline" onClick={() => setIsLiked(!isLiked)}
                            style={isLiked ? { color: '#e50914', backgroundColor: '#e50914' } : {}}>
                            🤍
                        </button>
                    </div>

                    <div className="info-synopsis">
                        <h3>Synopsis</h3>
                        <p>{movie.synopsis}</p>
                    </div>

                    <div className="info-grid">
                        <div className="grid-item">
                            <span>Genre(s)</span>
                            <p>{movie.genres || "N/A"}</p>
                        </div>
                        <div className="grid-item">
                            <span>Réalisateur</span>
                            <p>{movie.director || "Inconnu"}</p>
                        </div>
                        <div className="grid-item">
                            <span>Casting Principal</span>
                            <p>{movie.cast || "Inconnu"}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MovieInfo;