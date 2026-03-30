import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import MoviePage from './pages/MoviePage';
import SeriePage from './pages/SeriePage';
import TrendingPage from './pages/TrendingPage';
import MovieInfo from './pages/MovieInfo'; // Ajout de la page info

function App() {
  const location = useLocation();
  return (
    <>
      <Navbar />
      <main>
        {/* Ici, on déclare la carte de nos pages ! Seul le composant de la bonne route s'affichera. */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/trending" element={<TrendingPage />} />
          <Route path="/movies" element={<MoviePage />} />
          <Route path="/movie/:id" element={<MovieInfo />} />
          <Route path="/series" element={<SeriePage />} />
          <Route path="/serie/:id" element={<MovieInfo />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </main>
      {location.pathname === '/' && <Footer />}
    </>
  );
}

export default App;
