import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import RecipeListPage from './pages/RecipeListPage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import AddRecipePage from './pages/AddRecipePage'; 
import EditRecipePage from './pages/EditRecipePage';
import Footer  from './components/Footer';
import FavoritesPage from './pages/FavoritesPage';
function App() {
    return (
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/recipes" element={<RecipeListPage />} />
                {/* Use numeric ID here instead of slug */}
                <Route path="/recipes/:id" element={<RecipeDetailPage />} />
                <Route path="/add" element={<AddRecipePage />} />
                <Route path="/edit/:id" element={<EditRecipePage />} />
                 <Route path="/favorites" element={<FavoritesPage/>} />
            </Routes>
            <Footer />
        </Router>
    );
}

export default App;