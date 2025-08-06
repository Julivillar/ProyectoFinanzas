// src/components/TransactionModal.tsx
import { useEffect, useState } from "react";
import { transactionSchema, type TransactionInput } from "../schemas/transaction.schema";
import api from "../api/axios";
import type { Category } from "../types/Category";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
};

export default function TransactionModal({ isOpen, onClose, onSuccess }: Props) {
  const [form, setForm] = useState<{
    description: string;
    amount: string;
    date: string;
    category: string;
    type: "income" | "expense";
  }>({
    description: "",
    amount: "",
    date: "",
    category: "",
    type: "expense",
  });
  const [categories, setCategories] = useState<Category[]>([]);
  const [errors, setErrors] = useState<Partial<Record<keyof TransactionInput, string>>>({});
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [globalError, setGlobalError] = useState("");
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories");
        setCategories(res.data.data || []);

      } catch (err) {
        console.error("Error al cargar categorías:", err);
      }
    };

    fetchCategories();
  }, []);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = transactionSchema.safeParse({
      ...form,
      amount: parseFloat(form.amount),
    });

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof TransactionInput, string>> = {};
      result.error.issues.forEach((err) => {
        const field = err.path[0] as keyof TransactionInput;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      await api.post("/transactions", result.data);

      // Reset formulario, cerrar modal, forzar refetch
      setForm({
        description: "",
        amount: "",
        date: "",
        category: "",
        type: "expense",
      });

      setErrors({});
      onClose();
      onSuccess?.(); // <- esto le dice al padre que refresque los datos
    } catch (err) {
      console.error("Error al crear transacción:", err);
      setGlobalError("No se pudo crear la transacción");
    }
  };



  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Nueva Transacción</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-red-500">&times;</button>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              name="description"
              placeholder="Descripción"
              value={form.description}
              onChange={handleChange}
              className="border border-slate-300 rounded px-3 py-2 text-sm w-full"
            />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
          </div>

          <div>
            <input
              type="number"
              name="amount"
              placeholder="Monto"
              value={form.amount}
              onChange={handleChange}
              className="border border-slate-300 rounded px-3 py-2 text-sm w-full"
            />
            {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount}</p>}
          </div>

          <div>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="border border-slate-300 rounded px-3 py-2 text-sm w-full"
            />
            {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
          </div>

          <div>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="border border-slate-300 rounded px-3 py-2 text-sm w-full"
            >
              <option value="">Todas las categorías</option>

              {Array.isArray(categories) &&
                categories.map((cat) => (
                  <option key={cat._id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
            </select>
            {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
          </div>

          <div className="flex gap-4">
            <label className="text-sm">
              <input
                type="radio"
                name="type"
                value="income"
                checked={form.type === "income"}
                onChange={handleChange}
              />{" "}
              Ingreso
            </label>
            <label className="text-sm">
              <input
                type="radio"
                name="type"
                value="expense"
                checked={form.type === "expense"}
                onChange={handleChange}
              />{" "}
              Gasto
            </label>
          </div>

          <button
            type="submit"
            className="bg-[#49739c] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#3c5e77] transition-colors"
          >
            Guardar transacción
          </button>
        </form>
      </div>
    </div>
  );
}
