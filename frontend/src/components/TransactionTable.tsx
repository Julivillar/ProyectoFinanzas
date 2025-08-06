import type { Transaction } from "../types/Transaction";

type Props = {
  transactions: Transaction[];
  page: number;
  totalPages: number; // nuevo
  onPageChange: (newPage: number) => void;
};

export default function TransactionTable({ transactions, page, totalPages, onPageChange }: Props) {
  
  const paginated = transactions;


  return (
    <div className="flex flex-col gap-4">
      {/* Tabla */}
      <div className="overflow-x-auto border border-[#cedbe8] rounded-lg bg-white">
        <table className="min-w-full table-fixed">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-[#0d141c] w-1/4">Fecha</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-[#0d141c] w-1/4">Descripción</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-[#0d141c] w-1/4">Categoría</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-[#0d141c] w-1/4">Monto</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((tx, i) => (
              <tr key={i} className="border-t border-[#cedbe8]">
                <td className="px-4 py-2 text-sm text-[#49739c]">{tx.date}</td>
                <td className="px-4 py-2 text-sm text-[#49739c]">{tx.description}</td>
                <td className="px-4 py-2 text-sm">
                  <button className="bg-[#e7edf4] text-[#0d141c] text-sm rounded-lg px-4 py-1">
                    {tx.category}
                  </button>
                </td>
                <td className="px-4 py-2 text-sm text-[#49739c]">
                  {tx.amount < 0 ? `-$${Math.abs(tx.amount)}` : `$${tx.amount}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      <div className="flex justify-end gap-2">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="px-3 py-1 text-sm border rounded disabled:opacity-40"
        >
          Anterior
        </button>
        <span className="text-sm py-1 px-2 text-slate-600">
          Página {page} de {totalPages}
        </span>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="px-3 py-1 text-sm border rounded disabled:opacity-40"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}