import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../style/library.scss";
import LoginModal from "../components/modal-login.jsx";
import RecipeModal from "../components/modal-recipes.jsx";

const Library = ({ recipes, setRecipes }) => {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Modals
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);

  // Vérifie le token au chargement
  useEffect(() => {
    const token = localStorage.getItem("xuclatap_token");
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLoginSuccess = (token) => {
    localStorage.setItem("xuclatap_token", token);
    setIsAuthenticated(true);
    setIsLoginOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("xuclatap_token");
    setIsAuthenticated(false);
  };

  const handleOpenRecipeModal = () => {
    setIsRecipeModalOpen(true);
  };

  const handleCloseRecipeModal = () => {
    setIsRecipeModalOpen(false);
  };

  const handleRecipeAdded = (recipe) => {
    setRecipes((prev) => {
      const updated = [
        ...prev,
        {
          ...recipe,
          id: Date.now(),
        },
      ];

      localStorage.setItem(
        "xuclatap_recipes",
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  return (
    <section className="library">
      <h2>Menu du trimestre</h2>

      <div className="filters-and-login">
        <div className="filters">
          <button>Tous</button>
          <button>Entrées</button>
          <button>Plats</button>
          <button>Fromages</button>
          <button>Desserts</button>
          <button>Cocktails</button>
          <button>Vins</button>
        </div>

        {!isAuthenticated ? (
          <button
            className="login-button"
            onClick={() => setIsLoginOpen(true)}
          >
            Se connecter
          </button>
        ) : (
          <div className="admin-actions">
            <button
              className="add-recipe-button"
              onClick={handleOpenRecipeModal}
            >
              + Ajouter une recette
            </button>
            <button className="logout-button" onClick={handleLogout}>
              Se déconnecter
            </button>
          </div>
        )}
      </div>

      <div className="recipes-grid">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <Link to={`/recette/${recipe.id}`}>
              {recipe.image && (
                <img src={recipe.image} alt={recipe.title} />
              )}
              <h4>{recipe.title}</h4>
            </Link>
          </div>
        ))}
      </div>

      {isLoginOpen && (
        <LoginModal
          onClose={() => setIsLoginOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {isRecipeModalOpen && (
        <RecipeModal
          onClose={handleCloseRecipeModal}
          onSubmit={handleRecipeAdded}
        />
      )}
    </section>
  );
};

export default Library;
