import TransactionTable from "../components/TransactionTable";
import { useState } from "react";
import TransactionModal from "../components/TransactionModal";
import { useTransactions } from "../hooks/useTransactions";
import TransactionFilters from "../components/TransactionFilters";
import type { Filters } from "../types/Filters";

const initialFilters = {
    type: "",
    category: "",
    from: "",
    to: "",
};

export default function Transactions() {
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(5);
    const [showModal, setShowModal] = useState(false);
    const [filters, setFilters] = useState(initialFilters);
    const [refreshKey, setRefreshKey] = useState(0);

    /* const { transactions, pages, loading } = useTransactions({
        page,
        limit,
        // Esto forzará el hook a volver a ejecutar
        key: refreshKey, // si lo necesitas dentro del useEffect
    }); */


    const handleLimitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setLimit(Number(e.target.value));
        setPage(1); // Reinicia la paginación cuando cambia el límite
    };

    const handleFiltersChange = (newFilters: typeof filters) => {
        const isEqual = JSON.stringify(filters) === JSON.stringify(newFilters);
        if (!isEqual) {
            setPage(1); // Reinicia la paginación al cambiar filtros
            setFilters(newFilters);
        }
    };
    const {
        transactions,
        pages,
        loading,
        error
    } = useTransactions({
        page,
        limit,
        type: filters.type,
        category: filters.category,
        from: filters.from,
        to: filters.to,
        key: refreshKey,
    });

    return (
        <div className="flex flex-col gap-6">
            {/* Título */}
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Transacciones</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-[#49739c] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#3c5e77] transition-colors"
                >
                    + Nueva transacción
                </button>

                <TransactionModal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    onSuccess={() => {
                        setShowModal(false);
                        setRefreshKey((k) => k + 1); // forza el refetch
                    }}
                />
            </div>

            {/* Filtros */}

            <TransactionFilters
                filters={filters}
                onChange={handleFiltersChange}
            />
            <div className="flex items-center justify-between">

                <div className="flex items-center gap-2">
                    <label htmlFor="limit" className="text-sm text-slate-600">
                        Mostrar:
                    </label>
                    <select
                        id="limit"
                        value={limit}
                        onChange={handleLimitChange}
                        className="border border-slate-300 rounded px-2 py-1 text-sm"
                    >
                        {[5, 10, 20, 50].map((n) => (
                            <option key={n} value={n}>
                                {n}
                            </option>
                        ))}
                    </select>
                </div>
            </div>


            {/* Tabla de transacciones */}
            <TransactionTable
                transactions={transactions}
                page={page}
                totalPages={pages}
                onPageChange={setPage}
            />

        </div>
    );
}
