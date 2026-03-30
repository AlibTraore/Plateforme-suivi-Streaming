import { useState, useEffect } from "react";
import HeroSection from '../components/HeroSection';
import MovieCard from '../components/MovieCard';
import '../styles/MovieCard.css'; // Nécessaire pour les classes mères comme .trending-section
import { getTrending } from "../services/tmdb";
import { Link } from 'react-router-dom';


function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTrending()
      .then(data => {
        setMovies(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="page-home">
      <HeroSection />

      <section className="trending-section">
        <div className="section-header">
          <h2 className="section-title">
            <span className="emoji">🔥</span> Tendances de la semaine
          </h2>
          <Link to="/trending" className="see-all">Voir tout</Link>
        </div>

        <div className="movies-grid">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section >
    </div >
  );
}

export default HomePage;
