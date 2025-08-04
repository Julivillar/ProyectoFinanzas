import type { FC } from "react";

const Header: FC = () => {
  return (
    <header className="h-16 px-6 flex items-center justify-between border-b border-neutral shadow-sm bg-white">
      <h2 className="text-xl font-semibold text-secondary">
        Panel de Control
      </h2>

      <div className="flex items-center gap-4">
        {/* Placeholder para iconos o perfil */}
        <span className="text-sm text-neutral-dark">Hola, Julián 👋</span>
        <div className="w-8 h-8 rounded-full bg-neutral-mid flex items-center justify-center text-white font-bold">
          J
        </div>
      </div>
    </header>
  );
};

export default Header;
