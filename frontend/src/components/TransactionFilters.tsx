import { useEffect, useState } from "react";
import api from "../api/axios";
import type { Filters } from "../types/Filters";
import type { Category } from "../types/Category";

type Props = {
    filters: Filters;
    onChange: (filters: Filters) => void;
};

export default function TransactionFilters({ filters, onChange }: Props) {
    const [categories, setCategories] = useState<Category[]>([]);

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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        onChange({ ...filters, [name]: value });
    };

    return (
        <div className="flex flex-wrap gap-4">
            {/* Tipo */}
            <select
                name="type"
                value={filters.type}
                onChange={handleChange}
                className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            >
                <option value="income | expense">Todos los tipos</option>
                <option value="income">Ingresos</option>
                <option value="expense">Gastos</option>
            </select>

            {/* Categoría */}
            <select
                name="category"
                value={filters.category}
                onChange={handleChange}
                className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            >
                <option value="">Todas las categorías</option>
                {Array.isArray(categories) &&
                    categories.map((cat) => (
                        <option key={cat._id} value={cat.name}>
                            {cat.name}
                        </option>
                    ))}

            </select>

            {/* Fecha desde */}
            <input
                type="date"
                name="from"
                value={filters.from}
                onChange={handleChange}
                className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            />

            {/* Fecha hasta */}
            <input
                type="date"
                name="to"
                value={filters.to}
                onChange={handleChange}
                className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
        </div>
    );
}