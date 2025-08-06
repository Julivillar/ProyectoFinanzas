import type { Category } from "../types/Category";


type Props = {
    categories: Category[];
};

export default function CategoryTable({ categories }: Props) {
    return (
        <div className="overflow-x-auto border border-[#cedbe8] rounded-lg bg-white">
            <table className="min-w-full table-fixed">
                <thead className="bg-slate-50">
                    <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-[#0d141c] w-1/3">Nombre</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-[#0d141c] w-1/3">Tipo</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-[#0d141c] w-1/3">Color</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-[#0d141c] w-1/4">
                            Acciones
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {categories.map((cat, i) => (
                        <tr key={i} className="border-t border-[#cedbe8]">
                            <td className="px-4 py-2 text-sm text-[#49739c]">{cat.name}</td>
                            <td className="px-4 py-2 text-sm capitalize text-[#49739c]">{cat.type}</td>
                            <td className="px-4 py-2 text-sm">
                                <span
                                    className="inline-block w-4 h-4 rounded-full"
                                    style={{ backgroundColor: cat.color }}
                                />
                            </td>
                            <td className="py-2 text-sm text-[#49739c] font-semibold tracking-wide">
                                Edit | Delete
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
