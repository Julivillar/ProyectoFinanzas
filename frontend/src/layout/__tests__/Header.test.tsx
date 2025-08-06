import { render, screen } from "@testing-library/react";
import Header from "../Header";

describe("Header", () => {
  it("muestra el nombre de la app y enlaces de navegación", () => {
    render(<Header />);

    expect(screen.getByText("FinTrack")).toBeInTheDocument();
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Transactions")).toBeInTheDocument();
    expect(screen.getByText("Budget")).toBeInTheDocument();
    expect(screen.getByText("Reports")).toBeInTheDocument();
  });
});
