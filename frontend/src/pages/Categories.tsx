import { useState } from "react";
import CategoryTable from "../components/CategoryTable";
import NewCategoryForm from "../components/newCategoryForm";

const mockCategories = [
    { name: "Comida", type: "expense", color: "#FF6B35" },
    { name: "Transporte", type: "expense", color: "#1E90FF" },
    { name: "Salario", type: "income", color: "#2ECC71" },
];

export default function Categories() {
    const [showModal, setShowModal] = useState(false);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Categorías</h1>
                
            </div>

            <CategoryTable categories={mockCategories} />
            <h2 className="text-xl font-bold mt-8 mb-2 px-4">Añadir nueva categoría</h2>
            <NewCategoryForm />
            {/* Modal aún no implementado */}
            {/* <CategoryModal isOpen={showModal} onClose={() => setShowModal(false)} /> */}
        </div>
    );
}
