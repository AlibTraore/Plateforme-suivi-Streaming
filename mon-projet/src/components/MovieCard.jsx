import { Link } from 'react-router-dom';
import '../styles/MovieCard.css';



function MovieCard({ movie }) {
  return (

    <Link to={movie.type === 'movie' ? `/movie/${movie.id}/${movie.title}` : `/serie/${movie.id}/${movie.title}`} className="movie-card-link">
      <div className="movie-card">
        {/* On vérifie si c''est un film ou une série pour afficher la bonne étiquette */}
        <div className="movie-card-type">
          {movie.type === 'movie' ? 'Film' : 'Série'}
        </div>

        <div className="movie-card-poster">
          {/* On demande d''afficher l''Url de l''image contenue dans nos données */}
          <img src={movie.posterUrl} alt={`Affiche de ${movie.title}`} />

          {/* Les boutons qui apparaissent au survol (hover) */}
          <div className="movie-card-overlay">
            <div className="overlay-actions">
              <button className="btn-icon" title="Ajouter à la wishlist">➕</button>
              <button className="btn-icon" title="Marquer comme vu❤️">🤍</button>
            </div>
          </div>
        </div>

        <div className="movie-card-info">
          <h3 className="movie-card-title" title={movie.title}>{movie.title}</h3>
          <div className="movie-card-meta">
            <span className="movie-card-year">{movie.year}</span>
            <span className="movie-card-rating">
              <span className="star">⭐</span> {movie.rating}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
