import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../style/library.scss";
import RecipeModal from "../components/modal-recipes.jsx";

const Library = ({ recipes, setRecipes }) => {

  const [activeFilter, setActiveFilter] = useState("tous");

  const filteredRecipes =
  activeFilter === "tous"
    ? recipes
    : recipes.filter(
        (recipe) => recipe.type === activeFilter
      );

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);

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
          <button onClick={() => setActiveFilter("tous")}>
            Tous
          </button>
          <button onClick={() => setActiveFilter("entree")}>
            Entrées
          </button>
          <button onClick={() => setActiveFilter("plat")}>
            Plats
          </button>
          <button onClick={() => setActiveFilter("fromage")}>
            Fromages
          </button>
          <button onClick={() => setActiveFilter("dessert")}>
            Desserts
          </button>
          <button onClick={() => setActiveFilter("cocktail")}>
            Cocktails
          </button>
          <button onClick={() => setActiveFilter("vin")}>
            Vins
          </button>
          <button onClick={() => setActiveFilter("sauce")}>
            Sauces
          </button>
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
        {filteredRecipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <Link to={`/recette/${recipe.id}`}>
              <div className="recipe-image-wrapper">
                {recipe.image && (
                  <img
                    src={recipe.image}
                    alt=""
                    onError={(e) => {
                      e.target.remove(); // supprime complètement l’image
                    }}
                  />
                )}
              </div>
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
