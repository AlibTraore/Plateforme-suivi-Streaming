const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

// Tailles d'images disponibles sur TMDB
export const IMG = {
    poster: "https://image.tmdb.org/t/p/w500",
    backdrop: "https://image.tmdb.org/t/p/original",
    small: "https://image.tmdb.org/t/p/w200",
};

/*
  Fonction utilitaire interne — tous les fetch passent par ici
 */
async function tmdbFetch(endpoint) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
            Authorization: `Bearer ${API_KEY}`,
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error(`Erreur TMDB : ${response.status}`);
    }

    const data = await response.json();
    return data;
}

/**
 * Transforme les données de TMDB vers notre structure CineTrack
 * (On s'assure que chaque objet a title, year, rating, type, etc)
 */
function mapMovieToCineTrack(m, forcedType = null) {
    const type = forcedType || m.media_type || (m.first_air_date ? "tv" : "movie");

    return {
        id: m.id,
        title: m.title || m.name,
        year: (m.release_date || m.first_air_date || "").substring(0, 4) || "N/A",
        rating: m.vote_average ? m.vote_average.toFixed(1) : "N/A",
        type: type,
        posterUrl: m.poster_path ? `${IMG.poster}${m.poster_path}` : "https://via.placeholder.com/500x750",
        backdropUrl: m.backdrop_path ? `${IMG.backdrop}${m.backdrop_path}` : null,
        synopsis: m.overview,
        // Détails supplémentaires pour la page Info
        genres: m.genres ? m.genres.map(g => g.name).join(", ") : "N/A",
        duration: m.runtime ? `${m.runtime} min` : (m.number_of_seasons ? `${m.number_of_seasons} Saison(s)` : "N/A"),
        director: m.credits?.crew?.find(person => person.job === "Director")?.name || "Inconnu",
        cast: m.credits?.cast?.slice(0, 5).map(c => c.name).join(", ") || "Inconnu"
    };
}

// Fonctions exposées 

export async function getTrending(pages = 3) {
    const fetches = [];
    for (let page = 1; page <= pages; page++) {
        fetches.push(tmdbFetch(`/trending/all/week?language=fr-FR&page=${page}`));
    }
    const results = await Promise.all(fetches);
    return results.flatMap(data => data.results).map(m => mapMovieToCineTrack(m));
}

export async function getMovieById(id) {
    // On récupère les détails ET les crédits (casting/réalisateur) en une fois
    const data = await tmdbFetch(`/movie/${id}?language=fr-FR&append_to_response=credits`);
    return mapMovieToCineTrack(data, "movie");
}

export async function getTvById(id) {
    const data = await tmdbFetch(`/tv/${id}?language=fr-FR&append_to_response=credits`);
    return mapMovieToCineTrack(data, "tv");
}

export async function search(query) {
    const data = await tmdbFetch(`/search/multi?query=${encodeURIComponent(query)}&language=fr-FR`);
    return data.results.map(mapMovieToCineTrack);
}
