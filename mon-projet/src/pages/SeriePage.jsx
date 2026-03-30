import MovieCard from "../components/MovieCard"
import '../styles/MovieCard.css';
import '../styles/MoviePage.css';
import SearchBar from "../components/SearchBar";
import { useState, useEffect } from "react";
import { getTrending } from "../services/tmdb";

function SeriePage() {
    const [series, setSeries] = useState([]);
    const [filteredSeries, setFilteredSeries] = useState([]);
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1)
    const articlesParPage = 15;
    const debut = (currentPage - 1) * articlesParPage;
    const fin = debut + articlesParPage;
    const seriesToShow = filteredSeries.slice(debut, fin);
    const totalPages = Math.ceil(filteredSeries.length / articlesParPage);


    useEffect(() => {
        getTrending()
            .then(data => {
                const onlySeries = data.filter(item => item.type === "tv");
                setSeries(onlySeries);
                setFilteredSeries(onlySeries);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const handleSearch = (searchText) => {
        const results = series.filter(movie =>
            movie.title.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredSeries(results);
        setCurrentPage(1)
    };

    if (loading) return <p>Chargement...</p>;

    return (
        <div className="board">
            <div className="bar-search">
                <SearchBar onSearchChange={handleSearch} placeholder={'rechercher votre serie ici'} />
            </div>
            <div></div>
            <h2 className="titre-p">CATALOGUE SÉRIES DISPONIBLES</h2>
            <div className="movies-grid">
                {seriesToShow.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>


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

export default SeriePage;