import express from "express";
import { RECIPES } from "../data/recipes.js";

const router = express.Router();

/**
 * POST /api/recipes
 * Ajouter une recette
 */

router.post("/", (req, res) => {
  const {
    title,
    ingredients,
    preparation,
    image,
    plating,
    author
  } = req.body;

  if (!title || !ingredients || !preparation) {
    return res.status(400).json({
      message: "Champs obligatoires manquants"
    });
  }

  const newRecipe = {
    id: Date.now(),
    title,
    ingredients,
    preparation,
    image,
    plating,
    author
  };

  RECIPES.push(newRecipe);

  res.status(201).json(newRecipe);
});

/**
 * PUT /api/recipes/:id
 * Modifier une recette
 */
router.put("/:id", (req, res) => {
  const recipe = RECIPES.find(
    (r) => r.id === Number(req.params.id)
  );

  if (!recipe) {
    return res.status(404).json({
      message: "Recette introuvable"
    });
  }

  Object.assign(recipe, req.body);

  res.json(recipe);
});

/**
 * DELETE /api/recipes/:id
 * Supprimer une recette
 */
router.delete("/:id", (req, res) => {
  const index = RECIPES.findIndex(
    (r) => r.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Recette introuvable"
    });
  }

  RECIPES.splice(index, 1);

  res.json({ message: "Recette supprimée" });
});

export default router;
