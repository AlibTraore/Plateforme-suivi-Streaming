import MovieCard from "../components/MovieCard"
import '../styles/MovieCard.css';
import '../styles/MoviePage.css';
import SearchBar from "../components/SearchBar";
import { useState, useEffect } from "react";
import { getTrending } from "../services/tmdb";

function TrendingPage() {
    const [trendingItems, setTrendingItems] = useState([]);
    const [filteredItems, setFilteredItems] = useState([]);
    const [loading, setLoading] = useState(true);

    // --- Pagination Logic ---
    const [currentPage, setCurrentPage] = useState(1);
    const articlesParPage = 15; // Un peu plus sur la page tendances

    const debut = (currentPage - 1) * articlesParPage;
    const fin = debut + articlesParPage;
    const itemsToShow = filteredItems.slice(debut, fin);
    const totalPages = Math.ceil(filteredItems.length / articlesParPage);
    // ------------------------

    useEffect(() => {
        // On récupère 5 pages pour avoir un beau catalogue de tendances
        getTrending(5)
            .then(data => {
                setTrendingItems(data);
                setFilteredItems(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const handleSearch = (searchText) => {
        const results = trendingItems.filter(item =>
            item.title.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredItems(results);
        setCurrentPage(1);
    };

    if (loading) return <div className="board"><p>Chargement des tendances...</p></div>;

    return (
        <div className="board">
            <div className="bar-search">
                <SearchBar onSearchChange={handleSearch} placeholder="Rechercher dans les tendances..." />
            </div>

            <h2 className="titre-p">TOUTES LES TENDANCES ACTUELLES</h2>

            <div className="movies-grid">
                {itemsToShow.map(item => (
                    <MovieCard key={item.id} movie={item} />
                ))}
            </div>

            {/* Pagination Controls */}
            <div className="pagination">
                <button
                    onClick={() => {
                        setCurrentPage(p => Math.max(1, p - 1));
                        window.scrollTo(0, 0);
                    }}
                    disabled={currentPage === 1}
                    className="pagination-btn"
                >
                    Précédent
                </button>

                <span className="pagination-info">
                    Page {currentPage} sur {totalPages || 1}
                </span>

                <button
                    onClick={() => {
                        setCurrentPage(p => Math.min(totalPages, p + 1));
                        window.scrollTo(0, 0);
                    }}
                    disabled={currentPage === totalPages || totalPages === 0}
                    className="pagination-btn"
                >
                    Suivant
                </button>
            </div>
        </div>
    )
}

export default TrendingPage;
