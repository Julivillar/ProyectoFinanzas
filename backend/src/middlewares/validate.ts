import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

export function validate(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // Intenta parsear los datos del body
      const parsed = schema.parse(req.body);
      req.body = parsed;
      next();
    } catch (error) {
      // Captura los errores si falla la validación
      if (error instanceof ZodError) {
        const errors = error.issues.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));

        return res.status(400).json({
          message: "Datos inválidos",
          errors,
        });
      }

      // Si no es un error de Zod, pasa al siguiente middleware
      next(error);
    }
  };
}
