import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import { calculateSummary, groupByCategory, groupByTimePeriod } from "../services/dashboard.service";

export async function getSummary(req: AuthRequest, res: Response) {
  try {
    const summary = await calculateSummary(req.userId!);
    return res.status(200).json(summary);
  } catch (err) {
    return res.status(500).json({ message: "Error al obtener resumen financiero" });
  }
}


export async function getByCategory(req: AuthRequest, res: Response) {
  try {
    const type = req.query.type;
    if (type !== "income" && type !== "expense") {
      return res.status(400).json({ message: "Tipo inválido" });
    }

    const result = await groupByCategory(req.userId!, type);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ message: "Error al agrupar por categoría" });
  }
}

export async function getTimeSummary(req: AuthRequest, res: Response) {
  try {
    const { groupBy, from, to } = req.query;

    if (!["month", "week", "year"].includes(groupBy as string)) {
      return res.status(400).json({ message: "Parámetro 'groupBy' inválido" });
    }

    const result = await groupByTimePeriod(
      req.userId!,
      groupBy as "month" | "week" | "year",
      from as string,
      to as string
    );

    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ message: "Error al generar resumen por fecha" });
  }
}


