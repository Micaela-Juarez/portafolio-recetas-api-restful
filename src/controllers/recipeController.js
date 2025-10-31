import { Recipe } from "../models/Recipe.js";

// Crear receta
export const createRecipe = async (req, res) => {
  try {
    const recipe = new Recipe(req.body);
    const savedRecipe = await recipe.save();
    res.status(201).json(savedRecipe);
  } catch (error) {
    res.status(400).json({ message: "Error al crear receta", error: error.message });
  }
};

// Obtener todas las recetas
export const getRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.status(200).json(recipes);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener recetas" });
  }
};

// Obtener una receta por ID
export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Receta no encontrada" });
    res.status(200).json(recipe);
  } catch (error) {
    res.status(400).json({ message: "ID inválido" });
  }
};

// Actualizar receta
export const updateRecipe = async (req, res) => {
  try {
    const updated = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Receta no encontrada" });
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: "Error al actualizar receta" });
  }
};

// Eliminar receta
export const deleteRecipe = async (req, res) => {
  try {
    const deleted = await Recipe.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Receta no encontrada" });
    res.status(200).json({ message: "Receta eliminada correctamente" });
  } catch (error) {
    res.status(400).json({ message: "Error al eliminar receta" });
  }
};