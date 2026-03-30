import MovieCard from "../components/MovieCard"
import '../styles/MovieCard.css';
import '../styles/MoviePage.css';
import SearchBar from "../components/SearchBar";
import { useState, useEffect } from "react";
import { getTrending } from "../services/tmdb";

function MoviePage() {
    const [movies, setMovies] = useState([]);
    const [filteredMovies, setFilteredMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    // --- Pagination Logic ---
    const [currentPage, setCurrentPage] = useState(1);
    const articlesParPage = 15;

    const debut = (currentPage - 1) * articlesParPage;
    const fin = debut + articlesParPage;
    const moviesToShow = filteredMovies.slice(debut, fin);
    const totalPages = Math.ceil(filteredMovies.length / articlesParPage);
    // ------------------------

    useEffect(() => {
        getTrending(3)
            .then(data => {
                // On filtre pour n'avoir que les films
                const onlyMovies = data.filter(item => item.type === "movie");
                setMovies(onlyMovies);
                setFilteredMovies(onlyMovies);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const handleSearch = (searchText) => {
        const results = movies.filter(movie =>
            movie.title.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredMovies(results);
        setCurrentPage(1); // Reset to first page when searching
    };

    if (loading) return <p>Chargement...</p>;

    return (
        <div className="board">
            <div className="bar-search">
                <SearchBar onSearchChange={handleSearch} />
            </div>
            <div></div>
            <h2 className="titre-p">CATALOGUE FILMS DISPONIBLES</h2>
            <div className="movies-grid">
                {moviesToShow.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>

            {/* Pagination Controls */}
            <div className="pagination">
                <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="pagination-btn"
                >
                    Précédent
                </button>

                <span className="pagination-info">
                    Page {currentPage} sur {totalPages || 1}
                </span>

                <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages || totalPages === 0}
                    className="pagination-btn"
                >
                    Suivant
                </button>
            </div>
        </div>
    )
}

export default MoviePage;