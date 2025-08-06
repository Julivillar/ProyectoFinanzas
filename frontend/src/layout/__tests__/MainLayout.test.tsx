// src/layout/__tests__/MainLayout.test.tsx
import { render, screen } from "@testing-library/react";
import MainLayout from "../MainLayout";

describe("MainLayout", () => {
  it("debe renderizar el header y el contenido", () => {
    render(
      <MainLayout>
        <div>Contenido de prueba</div>
      </MainLayout>
    );

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByText("Contenido de prueba")).toBeInTheDocument();
  });
});