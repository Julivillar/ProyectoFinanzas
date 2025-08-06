import ChartSwitcher from "../components/ChartSwitcher";
import TransactionTable from "../components/TransactionTable";

// src/pages/Dashboard.tsx
export default function Dashboard() {
  const transactions = [
    {
      date: "2024-07-15",
      description: "Salary Deposit",
      category: "Income",
      amount: 5000,
    },
    {
      date: "2024-07-14",
      description: "Grocery Shopping",
      category: "Food",
      amount: -250,
    },
    {
      date: "2024-07-12",
      description: "Rent Payment",
      category: "Housing",
      amount: -2000,
    },
    {
      date: "2024-07-10",
      description: "Freelance Work",
      category: "Income",
      amount: 1500,
    },
    {
      date: "2024-07-08",
      description: "Dinner Out",
      category: "Food",
      amount: -100,
    },
    {
      date: "2024-08-10",
      description: "Dinner Out",
      category: "Food",
      amount: -100,
    },
    {
      date: "2024-09-22",
      description: "Dinner Out",
      category: "Food",
      amount: -100,
    },
    {
      date: "2024-11-08",
      description: "Dinner Out",
      category: "Food",
      amount: -100,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Título */}
      <h1 className="text-2xl font-bold">Dashboard de Finanzas</h1>

      {/* Tarjetas resumen */}
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[158px] bg-[#e7edf4] rounded-lg p-6">
          <p className="text-base font-medium">Total Income</p>
          <p className="text-2xl font-bold">$12,500</p>
        </div>

        <div className="flex-1 min-w-[158px] bg-[#e7edf4] rounded-lg p-6">
          <p className="text-base font-medium">Total Expenses</p>
          <p className="text-2xl font-bold">$7,800</p>
        </div>

        <div className="flex-1 min-w-[158px] bg-[#e7edf4] rounded-lg p-6">
          <p className="text-base font-medium">Balance</p>
          <p className="text-2xl font-bold">$4,700</p>
        </div>
      </div>
      <h2 className="text-xl font-bold mt-8 mb-2">Ingresos vs. Gastos</h2>
      <ChartSwitcher />

      <h2 className="text-xl font-bold mt-8 mb-2">Transacciones recientes</h2>
      <TransactionTable transactions={transactions} />
    </div>
  );
}
