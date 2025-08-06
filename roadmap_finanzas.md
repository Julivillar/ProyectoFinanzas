# 📊 Roadmap del Proyecto - App de Finanzas Personales (MERN)

> Última actualización: 2025-08-05

---

## ✅ Estado general

Aplicación MERN (MongoDB, Express, React, Node) con autenticación, gestión de transacciones y categorías, panel de control y enfoque en TDD.

---

## 🧱 Progreso del Proyecto

### 🔐 Autenticación y Middleware

- [x] Registro de usuarios con validaciones
- [x] Login con JWT
- [x] Middleware de protección con JWT (`requireAuth`)
- [x] Validación de entrada con Zod (`validate`)
- [x] Tests de autenticación con `jest` y `supertest`

---

### 💰 Transacciones

- [x] Modelo de transacción
- [x] CRUD completo de transacciones
- [x] Validaciones con Zod
- [x] Filtros por tipo, categoría, fecha
- [x] Paginación en `GET /transactions`
- [x] Tests de todas las rutas de transacciones
- [x] Datos de prueba importados en JSON

---

### 🗂 Categorías

- [x] Modelo de categoría personalizado por usuario
- [x] CRUD completo
- [x] Validaciones con Zod
- [x] Paginación en `GET /categories`
- [x] Asociación automática a transacciones importadas
- [x] Color asignado según tipo/categoría
- [x] Tests con TDD
- [x] Datos por usuario importados desde JSON

---

### 📊 Dashboard

- [x] Endpoint `/dashboard/summary`
- [x] Endpoint `/dashboard/by-category`
- [x] Endpoint `/dashboard/time-summary`
- [x] Agrupaciones por mes, semana, año
- [x] Soporte para filtros `from`, `to`, `groupBy`
- [ ] Validación `from`/`to` en backend con Zod
- [ ] Preparar datos para gráficos (labels, %)

---

### 🧪 Testing (Backend)

- [x] TDD aplicado en todas las rutas principales
- [x] `jest` + `supertest` + `mongodb-memory-server`
- [x] Cobertura validada (excepto algunos `catch`)
- [ ] Añadir tests de validación Zod por fecha

---

### 💻 Frontend (React + Vite + TypeScript + Tailwind)

- [x] Proyecto iniciado con Vite y Tailwind
- [ ] Layout base con Sidebar y Header
- [x] Axios centralizado (`api/axios.ts`)
- [x] Login funcional (`/auth/login`)
- [x] Rutas protegidas (`PrivateRoute`)
- [ ] Página de dashboard
- [ ] Gráficos con Recharts
- [ ] Vista de transacciones paginada
- [ ] Vista de categorías
- [ ] Filtros visuales en dashboard

---

### 🧩 Componentes y Layouts (Frontend)

#### 🧱 Layouts y estructura base

- [ ] Sidebar funcional
- [ ] Header con navegación
- [ ] MainLayout con padding y responsividad
- [ ] Layout móvil (responsive)

#### 🧩 Componentes reutilizables

- [ ] Card financiero (resumen de ingresos/gastos/balance)
- [ ] SummaryChart (gráfico mensual)
- [ ] CategoryPieChart (gráfico de tarta)
- [ ] TransactionList con paginación
- [ ] CategoryBadge (nombre y color)
- [ ] Modal para creación/edición
- [ ] Componentes UI base (Button, Input, etc.)

#### 📄 Vistas relacionadas

- [ ] Dashboard (usa Cards, gráficos)
- [ ] Transactions (usa lista y filtros)
- [ ] Categories (usa badges y CRUD)
- [ ] Settings (formularios y opciones)

---

### 📤 Exportación

- [ ] Exportar transacciones a PDF (jsPDF)
- [ ] Exportar transacciones a CSV (papaparse)
- [ ] Botones de exportación en frontend

---

### ☁️ Despliegue

- [ ] Backend en Render o Railway
- [ ] Frontend en Vercel
- [ ] MongoDB Atlas
- [ ] Variables de entorno configuradas
- [ ] Scripts de build y start definidos

---

## 🧪 Tests pendientes

- [ ] Validación Zod de parámetros de fecha (`from`, `to`)
- [ ] Tests de dashboard con filtros aplicados
- [ ] Tests de paginación de categorías

---

## 🔄 Refactor y mejoras futuras

- [ ] Normalizar errores del backend (`errorHandler`)
- [ ] Convertir `amount` a multimoneda con API externa
- [ ] Componente de notificaciones / toast
- [ ] Mejorar sistema de permisos si hay roles en el futuro
- [ ] Hooks personalizados (`useTransactions`, `useDashboard`)
- [ ] Formateo de fechas y cantidades en frontend

---
