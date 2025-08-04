import { Request, Response } from "express";
import { Category } from "../models/category.model";
import { AuthRequest } from "../middlewares/auth.middleware";

export async function createCategory(req: AuthRequest, res: Response) {
  try {
    const category = await Category.create({
      ...req.body,
      userId: req.userId,
    });

    return res.status(201).json({ category });
  } catch (error) {
    return res.status(500).json({ message: "Error al crear categoría" });
  }
}

export async function getCategories(req: AuthRequest, res: Response) {
  try {
    const categories = await Category.find({ userId: req.userId }).sort({ name: 1 });
    return res.json({ categories });
  } catch (err) {
    return res.status(500).json({ message: "Error al obtener categorías" });
  }
}

export async function updateCategory(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;

    const category = await Category.findOneAndUpdate(
      { _id: id, userId: req.userId },
      req.body,
      { new: true }
    );

    if (!category) {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }

    return res.json({ category });
  } catch (err) {
    return res.status(500).json({ message: "Error al actualizar categoría" });
  }
}

export async function deleteCategory(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;

    const deleted = await Category.findOneAndDelete({
      _id: id,
      userId: req.userId,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }

    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: "Error al eliminar categoría" });
  }
}

