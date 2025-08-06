import { useState } from "react";
import { categorySchema, type CategoryInput } from "../schemas/category.schema";

const COLORS = [
    "#F44336", "#E91E63", "#9C27B0", "#673AB7",
    "#3F51B5", "#2196F3", "#03A9F4", "#00BCD4",
    "#009688", "#4CAF50", "#8BC34A", "#CDDC39",
    "#FFEB3B", "#FFC107", "#FF9800", "#FF5722",
    "#795548", "#9E9E9E", "#607D8B"
];

export default function NewCategoryForm() {
    const [form, setForm] = useState<CategoryInput>({
        name: "",
        type: "" as "income" | "expense", // para que sea válido en TS
        color: "",
    });
    const [errors, setErrors] = useState<Partial<Record<keyof CategoryInput, string>>>({});


    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleColorChange = (color: string) => {
        setForm((prev) => ({ ...prev, color }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const result = categorySchema.safeParse(form);

        if (!result.success) {
            const fieldErrors: Partial<Record<keyof CategoryInput, string>> = {};
            result.error.issues.forEach((err) => {
                const field = err.path[0] as keyof CategoryInput;
                fieldErrors[field] = err.message;
            });
            setErrors(fieldErrors);
            return;
        }

        // Si es válido:
        console.log("Categoría válida:", result.data);
        setErrors({});
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-10">
            {/* Nombre */}
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4">
                <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-[#0d141c] text-base font-medium leading-normal pb-2">Nombre</p>
                    <input
                        type="text"
                        name="name"
                        placeholder="Nombre de categoría"
                        value={form.name}
                        onChange={handleChange}
                        className="form-input w-full rounded-lg border border-[#cedbe8] bg-slate-50 h-14 px-4 text-sm text-[#0d141c]"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}

                </label>
            </div>

            {/* Tipo */}
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4">
                <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-[#0d141c] text-base font-medium leading-normal pb-2">Tipo</p>
                    <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className="form-input w-full rounded-lg border border-[#cedbe8] bg-slate-50 h-14 px-4 text-sm text-[#0d141c]"
                    >
                        <option value="">Selecciona tipo</option>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}

                </label>
            </div>

            {/* Colores */}
            <div className="flex flex-wrap gap-5 px-4">
                {COLORS.map((color) => (
                    <label
                        key={color}
                        className={`size-10 rounded-full border border-[#cedbe8] cursor-pointer ${form.color === color
                            ? "ring-2 ring-[#0d141c] border-[3px] border-slate-50"
                            : ""
                            }`}
                        style={{ backgroundColor: color }}
                    >
                        <input
                            type="radio"
                            name="color"
                            value={color}
                            checked={form.color === color}
                            onChange={() => handleColorChange(color)}
                            className="invisible"
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}

                    </label>
                ))}
            </div>

            {/* Botón */}
            <div className="flex px-4">
                <button
                    type="submit"
                    className="bg-[#0d80f2] text-white px-4 py-2 rounded-lg font-bold text-sm"
                >
                    Añadir categoría
                </button>
            </div>
        </form>
    );
}
