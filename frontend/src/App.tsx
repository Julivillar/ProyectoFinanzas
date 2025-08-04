import MainLayout from "./layout/MainLayout";

function App() {
  return (
    <MainLayout>
      <h2 className="text-2xl font-semibold">Bienvenido al dashboard 👋</h2>
      <p className="mt-4">Aquí verás tus estadísticas, ingresos, gastos y más.</p>
    </MainLayout>
  );
}

export default App;
