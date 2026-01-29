import { useParams, useNavigate } from "react-router-dom";
import "../style/recipe-page.scss";

const RecipePage = ({ recipes }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const recipe = recipes.find((r) => r.id === Number(id));

  if (!recipe) {
    return (
      <section className="recipe-page">
        <p>Recette introuvable</p>
        <button onClick={() => navigate("/bibliotheque")}>
          Retour à la bibliothèque
        </button>
      </section>
    );
  }

  return (
    <section className="recipe-page">
      <button className="back-button" onClick={() => navigate("/bibliotheque")}>
        ← Retour
      </button>

      <h1>{recipe.title}</h1>

      {recipe.image && (
        <img
          src={recipe.image}
          alt={recipe.title}
          className="recipe-image"
        />
      )}

      <div className="recipe-content">
        <p><strong>Catégorie :</strong> {recipe.category}</p>

        <h3>Ingrédients</h3>
        <p>{recipe.ingredients}</p>

        <h3>Préparation</h3>
        <p>{recipe.preparation}</p>

        {recipe.dressing && (
          <>
            <h3>Dressage</h3>
            <p>{recipe.dressing}</p>
          </>
        )}

        {recipe.author && (
          <p className="recipe-author">
            <strong>Recette par :</strong> {recipe.author}
          </p>
        )}
      </div>
    </section>
  );
};

export default RecipePage;
