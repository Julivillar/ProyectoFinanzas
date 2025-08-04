import { Request, Response } from "express";
import { Transaction } from "../models/transaction.model";
import { AuthRequest } from "../middlewares/auth.middleware";

export async function createTransaction(req: AuthRequest, res: Response) {
    try {
        const transaction = await Transaction.create({
            ...req.body,
            date: new Date(req.body.date),
            userId: req.userId,
        });

        return res.status(201).json({ transaction });
    } catch (error) {
        return res.status(500).json({ message: "Error al crear la transacción" });
    }
}

export async function getTransactions(req: AuthRequest, res: Response) {
  try {
    const { type, from, to, category } = req.query;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const filters: any = { userId: req.userId };

    if (type) filters.type = type;
    if (category) filters.category = category;
    if (from || to) {
      filters.date = {};
      if (from) filters.date.$gte = new Date(from as string);
      if (to) filters.date.$lte = new Date(to as string);
    }

    const [transactions, total] = await Promise.all([
      Transaction.find(filters).sort({ date: -1 }).skip(skip).limit(limit),
      Transaction.countDocuments(filters),
    ]);

    return res.json({
      success: true,
      page,
      pages: Math.ceil(total / limit),
      total,
      data: transactions,
    });
  } catch (err) {
    return res.status(500).json({ message: "Error al obtener transacciones" });
  }
}


export async function updateTransaction(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;

    const existing = await Transaction.findOne({ _id: id, userId: req.userId });
    if (!existing) {
      return res.status(404).json({ message: "Transacción no encontrada" });
    }

    // Si se incluye date, la convertimos a tipo Date
    if (req.body.date) {
      req.body.date = new Date(req.body.date);
    }

    const updated = await Transaction.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    return res.json({ transaction: updated });
  } catch (err) {
    return res.status(500).json({ message: "Error al actualizar transacción" });
  }
}

export async function deleteTransaction(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;

    const existing = await Transaction.findOne({ _id: id, userId: req.userId });
    if (!existing) {
      return res.status(404).json({ message: "Transacción no encontrada" });
    }

    await Transaction.deleteOne({ _id: id });
    return res.status(204).send(); // sin contenido
  } catch (err) {
    return res.status(500).json({ message: "Error al eliminar transacción" });
  }
}
