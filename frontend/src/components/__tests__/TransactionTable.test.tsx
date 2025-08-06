import { render, screen } from "@testing-library/react";
import TransactionTable from "../TransactionTable";

const mockTransactions = [
  {
    date: "2024-07-15",
    description: "Salary",
    category: "Income",
    amount: 5000,
  },
];

describe("TransactionTable", () => {
  it("renderiza una fila de transacción", () => {
    render(<TransactionTable transactions={mockTransactions} />);

    expect(screen.getByText("2024-07-15")).toBeInTheDocument();
    expect(screen.getByText("Salary")).toBeInTheDocument();
    expect(screen.getByText("Income")).toBeInTheDocument();
    expect(screen.getByText("$5000")).toBeInTheDocument();
  });
});
