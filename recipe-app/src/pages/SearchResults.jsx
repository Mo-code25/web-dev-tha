import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard"; // ✅ Import RecipeCard

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function SearchResults({ allRecipes }) {
  const query = useQuery().get("query") || "";
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    if (query) {
      const results = allRecipes.filter((recipe) =>
        recipe.title.toLowerCase().includes(query.toLowerCase())
      );
      setFiltered(results);
    } else {
      setFiltered([]);
    }
  }, [query, allRecipes]);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h2>Search Results for "{query}"</h2>

      {filtered.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "1.5rem",
            marginTop: "1.5rem",
          }}
        >
          {filtered.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <p>No results found.</p>
      )}
    </div>
  );
}

export default SearchResults;