


import { Link } from "react-router-dom";
import "../style/recipe-card.scss";

const RecipeCard = ({ recipe }) => {
  return (
    <div className="recipe-card">
      <Link to={`/recette/${recipe.id}`}>
        {recipe.image && (
          <img src={recipe.image} alt={recipe.title} />
        )}
        <h4>{recipe.title}</h4>
      </Link>
    </div>
  );
};

export default RecipeCard;
