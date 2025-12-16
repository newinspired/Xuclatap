import { useState, useEffect } from "react";
import "../style/library.scss";
import LoginModal from "../components/modal-login.jsx";
import RecipeModal from "../components/modal-recipes.jsx";

const Library = () => {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Modals
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);

  // Recettes
  const [recipes, setRecipes] = useState([]);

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

  // Fonction appelée quand on ajoute une recette
  const handleRecipeAdded = (recipe) => {
    setRecipes((prev) => [...prev, recipe]);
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
        {recipes.map((r, index) => (
          <div key={index} className="recipe-card">
            <h4>{r.title}</h4>
            {r.image && <img src={r.image} alt={r.title} />}
            <p><strong>Catégorie :</strong> {r.category}</p>
            <p><strong>Ingrédients :</strong> {r.ingredients}</p>
            <p><strong>Préparation :</strong> {r.preparation}</p>
            {r.dressing && <p><strong>Dressage :</strong> {r.dressing}</p>}
            {r.author && <p><strong>Auteur :</strong> {r.author}</p>}
          </div>
        ))}
      </div>

      {/* Modal Login */}
      {isLoginOpen && (
        <LoginModal
          onClose={() => setIsLoginOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* Modal Ajouter Recette */}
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
