import { render, screen, fireEvent } from "@testing-library/react";
import ChartSwitcher from "../ChartSwitcher";

describe("ChartSwitcher", () => {
  it("muestra el gráfico de línea por defecto y permite cambiar", () => {
    render(<ChartSwitcher />);

    // Tabs
    expect(screen.getByText("Línea")).toBeInTheDocument();
    expect(screen.getByText("Barras")).toBeInTheDocument();
    expect(screen.getByText("Circular")).toBeInTheDocument();

    // Cambiar a barras
    fireEvent.click(screen.getByText("Barras"));
    expect(screen.getByText("Barras")).toHaveClass("bg-[#49739c]");

    // Cambiar a circular
    fireEvent.click(screen.getByText("Circular"));
    expect(screen.getByText("Circular")).toHaveClass("bg-[#49739c]");
  });
});
