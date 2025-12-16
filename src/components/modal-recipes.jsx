import { useState } from "react";
import "../style/modal-recipe.scss";

const RecipeModal = ({ onClose, onSubmit }) => {
  const [form, setForm] = useState({
    title: "",
    category: "entrée",
    ingredients: "",
    preparation: "",
    dressing: "",
    image: "",
    author: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(form); // Appel à la fonction fournie par le parent
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-recipe">
        <h3>Ajouter une recette</h3>

        <form onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Titre de la recette"
            value={form.title}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="entrée">Entrée</option>
            <option value="plat">Plat</option>
            <option value="fromage">Fromage</option>
            <option value="dessert">Dessert</option>
            <option value="cocktail">Cocktail</option>
            <option value="vin">Vin</option>
          </select>

          <textarea
            name="ingredients"
            placeholder="Ingrédients"
            value={form.ingredients}
            onChange={handleChange}
            required
          />

          <textarea
            name="preparation"
            placeholder="Préparation"
            value={form.preparation}
            onChange={handleChange}
            required
          />

          <textarea
            name="dressing"
            placeholder="Dressage"
            value={form.dressing}
            onChange={handleChange}
          />

          <input
            name="image"
            placeholder="URL de l'image"
            value={form.image}
            onChange={handleChange}
          />

          <input
            name="author"
            placeholder="Auteur de la recette"
            value={form.author}
            onChange={handleChange}
          />

          <div className="modal-actions">
            <button type="submit">Ajouter</button>
            <button type="button" onClick={onClose}>
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecipeModal;
