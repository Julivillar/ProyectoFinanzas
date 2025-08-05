// src/routes/index.tsx
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "@/layout/MainLayout";
import Dashboard from "@/pages/Dashboard";
import Login from "@/pages/Login";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "dashboard", element: <Dashboard /> },
      // Aquí irán también: transactions, categories, etc.
    ]
  },
  {
    path: "/login",
    element: <Login />
  }
]);
