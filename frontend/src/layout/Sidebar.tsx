// src/layout/Sidebar.tsx
import logo from "../assets/react.svg";

export default function Sidebar() {
  return (
    <nav
      role="navigation"
      className="hidden md:flex flex-col  min-h-screen border-r border-slate-200 bg-slate-50 px-6 py-4 text-[#0d141c]"
    >
      <div className="flex items-center gap-3 mb-8">
        {/* Icono del logo */}
        <div className="w-5 h-5 text-[#0d141c]">
          {/* Aquí puedes incrustar directamente el SVG si lo deseas */}
          <img src={logo} alt="Logo FinTrack" className="w-6 h-6" />
        </div>
        <h1 className="text-lg font-bold tracking-tight">FinTrack</h1>
      </div>

      <ul className="flex flex-col gap-4 text-sm font-medium">
        <li>
          <a href="#" className="hover:text-orange-500 transition-colors">
            Dashboard
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-orange-500 transition-colors">
            Transactions
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-orange-500 transition-colors">
            Budget
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-orange-500 transition-colors">
            Reports
          </a>
        </li>
      </ul>
    </nav>
  );
}
