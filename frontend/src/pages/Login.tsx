/* import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("julian@example.com");
  const [password, setPassword] = useState("Password123!");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      const token = res.data.token;
      localStorage.setItem("token", token);
      navigate("/");
    } catch (err: unknown) {
      setError("Credenciales inválidas");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded shadow">
        <h2 className="text-2xl font-semibold mb-6">Iniciar sesión</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full px-3 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full px-3 py-2 border rounded"
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#FF6B35] text-white py-2 rounded hover:bg-opacity-90"
          >
            Iniciar sesión
          </button>
        </form>
      </div>
    </div>
  );
}
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("julian@example.com");
  const [password, setPassword] = useState("Password123!");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", { email, password });
      const token = res.data.token;
      localStorage.setItem("token", token);
      navigate("/");
    } catch (err: unknown) {
      setError("Credenciales inválidas");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-[#0d141c] mb-6 tracking-tight">Iniciar sesión</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Correo electrónico"
            className="border border-[#cedbe8] rounded-lg bg-slate-50 h-14 px-4 text-[#0d141c] placeholder:text-[#49739c] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
            required
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
            className="border border-[#cedbe8] rounded-lg bg-slate-50 h-14 px-4 text-[#0d141c] placeholder:text-[#49739c] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
            required
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
                        className="bg-[#49739c] text-white py-2 rounded hover:bg-[#3c5e77] transition-colors"

          >
            Iniciar sesión
          </button>
        </form>
      </div>
    </div>
  );
}
