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
        Retourner à la bibliothèque
      </button>
      <div className="recipe-page-container-image">
        <h2>{recipe.title}</h2>
        <div className="separator"></div>

        {recipe.image && (
          <img
            src={recipe.image}
            alt={recipe.title}
            className="recipe-image"
          />
        )}
      </div>

      <div className="recipe-content">

        <h3>Ingrédients</h3>
        <ul className="ingredients">
          {recipe.ingredients
            .split("\n")
            .map((ingredient) => ingredient.trim())
            .filter((ingredient) => ingredient !== "")
            .map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
        </ul>

        <h3>Préparation</h3>
        <ul className="preparation">
          {recipe.preparation
            .split(". ")
            .map((step, index) => (
              <li key={index}>{step.trim()}</li>
            ))}
        </ul>

        {recipe.service && (
          <>
            <h3>Service</h3>
            <p>{recipe.service}</p>
          </>
        )}

        {recipe.dressage && (
          <>
            <h3>Dressage</h3>
            <p>{recipe.dressage}</p>
          </>
        )}

        
        {recipe.information && (
          <>
            <h3>Information</h3>
            <p>{recipe.information}</p>
          </>
        )}
      </div>
    </section>
  );
};

export default RecipePage;
