// src/routes/AppRoutes.tsx
import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import PrivateRoute from "./PrivateRoute";
import MainLayout from "../layout/MainLayout";
import Transactions from "../pages/Transactions";
import Categories from "../pages/Categories";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/register" element={<Register />} />

      <Route
        path="/"
        element={
          <PrivateRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/transactions"
        element={
          <PrivateRoute>
            <MainLayout>
              <Transactions />
            </MainLayout>
          </PrivateRoute>
        }
      />

      <Route
        path="/categories"
        element={
          <PrivateRoute>
            <MainLayout>
              <Categories />
            </MainLayout>
          </PrivateRoute>
        }
      />
    </Routes>
  );
}
