// src/components/ChartSwitcher.tsx
import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

const data = [
  { name: "Jan", income: 4000, expenses: 2400 },
  { name: "Feb", income: 3000, expenses: 1398 },
  { name: "Mar", income: 2000, expenses: 9800 },
  { name: "Apr", income: 2780, expenses: 3908 },
  { name: "May", income: 1890, expenses: 4800 },
  { name: "Jun", income: 2390, expenses: 3800 },
  { name: "Jul", income: 5590, expenses: 800 },
  { name: "Ago", income: 22390, expenses: 9800 },
];

const pieData = [
  { name: "Income", value: 12000 },
  { name: "Expenses", value: 8000 },
];

const COLORS = ["#2ecc71", "#e74c3c"];

export default function ChartSwitcher() {
  const [selected, setSelected] = useState<"line" | "bar" | "pie">("line");

  return (
    <div className="w-full">
      {/* Tabs */}
      <div className="flex gap-4 mb-4">
        {["line", "bar", "pie"].map((type) => (
          <button
            key={type}
            onClick={() => setSelected(type as never)}
            className={`px-4 py-2 rounded-full text-sm font-medium ${selected === type
                ? "bg-[#49739c] text-white"
                : "bg-slate-200 text-[#0d141c]"
              }`}
          >
            {type === "line" && "Línea"}
            {type === "bar" && "Barras"}
            {type === "pie" && "Circular"}
          </button>
        ))}
      </div>

      {/* Gráfico */}
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {{
            line: (
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="income" stroke="#2ecc71" />
                <Line type="monotone" dataKey="expenses" stroke="#e74c3c" />
              </LineChart>
            ),
            bar: (
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="income" fill="#2ecc71" />
                <Bar dataKey="expenses" fill="#e74c3c" />
              </BarChart>
            ),
            pie: (
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            ),
          }[selected]}
        </ResponsiveContainer>

      </div>
    </div>
  );
}
