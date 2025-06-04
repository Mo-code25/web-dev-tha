import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import RecipeListPage from './pages/RecipeListPage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import AddRecipePage from './pages/AddRecipePage'; 
import EditRecipePage from './pages/EditRecipePage';
import Footer from './components/Footer';
import FavoritesPage from './pages/FavoritesPage';
import SearchResults from './pages/SearchResults';
import { fetchRecipes } from './api/recipes'; // ✅ Named import
import { AdminAuthProvider } from './context/AdminAuthContext';
import AdminBasicAuth from './components/AdminBasicAuth.jsx'; // Beispiel-Pfad, anpassen je nach Ordnerstruktur
import AdminLogin from './components/AdminLogin';




function App() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetchRecipes().then((data) => {
      setRecipes(data);
    });
  }, []);

  return (
        <Router>
      <AdminAuthProvider> {/* Admin Kontext für Auth-Zustand */}
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/recipes" element={<RecipeListPage />} />
          <Route path="/recipes/:id" element={<RecipeDetailPage />} />
          <Route path="/admin-login" element={<AdminLogin />} />

          <Route
            path="/add"
            element={
              <AdminBasicAuth>
                <AddRecipePage />
              </AdminBasicAuth>
            }
          />
          <Route
            path="/edit/:id"
            element={
              <AdminBasicAuth>
                <EditRecipePage />
              </AdminBasicAuth>
            }
          />

          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/search" element={<SearchResults allRecipes={recipes} />} />
        </Routes>
        <Footer />
      </AdminAuthProvider>
    </Router>
  );
}

export default App;