import { Link } from "react-router-dom";
import "../style/recipe-page.scss";

const RecipeCard = ({ recipe }) => {

  const images = Array.isArray(recipe.image)
    ? recipe.image
    : recipe.image
    ? [recipe.image]
    : [];

  return (
    <div className={`recipe-card recipe-${recipe.id}`}>
      <Link to={`/recette/${recipe.id}`}>

        {images.length > 0 && (
          <div className="recipe-images">
            {images.map((img, i) => (
              <img key={i} src={img} alt={recipe.title} />
            ))}
          </div>
        )}

        {images.length === 0 && (
          <div className="recipe-placeholder">
            Recette proposée par Christophe Barnèdes - El Casot de la farga - Reynes 66400
          </div>
        )}

        <h4>{recipe.title}</h4>

      </Link>
    </div>
  );
};

export default RecipeCard;