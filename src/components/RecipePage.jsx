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
        Retourer à la bibliothèque
      </button>
      <div className="recipe-page-container-image">
        <h2>{recipe.title}</h2>

        {recipe.image && (
          <img
            src={recipe.image}
            alt={recipe.title}
            className="recipe-image"
          />
        )}
      </div>

      <div className="recipe-content">

        {recipe.information && (
          <>
            <h3>Information</h3>
            <p>{recipe.information}</p>
          </>
        )}

        <h3>Ingrédients</h3>
        <p className="ingredients">{recipe.ingredients}</p>

        <h3>Préparation</h3>
        <p>{recipe.preparation}</p>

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
      </div>
    </section>
  );
};

export default RecipePage;
