import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../style/library.scss";
import RecipeCard from "../components/recipe-card.jsx";

const Library = ({ recipes }) => {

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

      return updated;
    });
  };

  return (
    <section className="library">
      <div className="library-intro">
      <h3>RECETTES, DE JOIE ET DE GALA OU DE TOUS LES JOURS</h3>

        <p>
          Les recettes proposées doivent pouvoir être réalisées par des non-profesionnel !
        </p>
        <h4>
          Il était une fois, dans un pays pas lointain, une belle cuisine endormie, esclave de principes éculés, qui ignoraient les grands vinaigres…
        </h4>
        <p>
          Plus tard, on osa en vaporiser sur certains plats, puis en arroser d’autres et en augmenter la quantité. L’incorporer était risqué parce que socialement déplacé. Vint enfin le temps de la transgression par son incorporation au plat. Ce fut le baiser d’un Grand Vinaigre, prince charmant, qui réveilla les sens de la cuisine princesse endormie et affadie, la libéra des préjugés et interdits.
        </p>
        <h4>Ils se marièrent et ainsi découvrirent de nombreux plaisirs.</h4>
        <p>
          Il faut faire savoir que les Grands Vinaigres, sont des exhausteurs de goût indispensables pour valoriser toutes les cuisines, de la plus somptueuse à la plus modeste. Les recettes ici proposées s’adressent à des non professionnels sans équipements spécialisés. Elles trouvent leur place, dans les brillances de notre Repas Gastronomique des Français, la convivialité de l’Apéro Tapas Dinatoire et la chaleur des cuisines de tous les jours. A chacun sa cuisine.
        </p>
        <h4>Bonne découverte…et bon appétit!</h4>
      </div>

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
          <RecipeCard key={recipe.id} recipe={recipe} />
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
