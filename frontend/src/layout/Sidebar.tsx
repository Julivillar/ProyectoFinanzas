import type { FC } from "react";

const Sidebar: FC = () => {
  return (
    <aside className="w-64 bg-secondary text-white flex flex-col p-6 shadow-lg">
      <h1 className="text-2xl font-bold mb-8">Finanzas</h1>

      <nav className="flex flex-col gap-4 text-base font-medium">
        <a href="#" className="hover:text-primary transition">🏠 Dashboard</a>
        <a href="#" className="hover:text-primary transition">💸 Transacciones</a>
        <a href="#" className="hover:text-primary transition">📊 Categorías</a>
        <a href="#" className="hover:text-primary transition">🎯 Metas</a>
        <a href="#" className="hover:text-primary transition">⚙️ Ajustes</a>
      </nav>

      <div className="mt-auto pt-6 border-t border-white/20">

        <button className="text-sm text-primary transition">
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
