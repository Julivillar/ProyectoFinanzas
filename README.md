# 💰 Proyecto de Gestión de Finanzas Personales – MERN + TDD

Este proyecto es una aplicación web de gestión de finanzas personales con autenticación, dashboard, gráficos y soporte multimoneda. Está construido con el stack MERN y sigue buenas prácticas como arquitectura modular y desarrollo guiado por tests (TDD).

---

## 🧱 Tecnologías utilizadas

| Capa       | Tecnología                                       |
|------------|--------------------------------------------------|
| Frontend   | React + Vite + TypeScript + TailwindCSS          |
| Backend    | Node.js + Express + TypeScript                   |
| Base datos | MongoDB (MongoDB Atlas)                          |
| Auth       | JWT + bcrypt                                     |
| Tests      | Jest + Supertest + mongodb-memory-server         |
| Visualización | Recharts o Chart.js                          |
| Exportación | jsPDF + papaparse                              |

---

## 💻 Requisitos previos

Antes de arrancar el proyecto, asegúrate de tener instalado:

| Requisito         | Comando / Versión mínima       |
|-------------------|-------------------------------|
| Node.js           | v18 o superior (usamos v22.15) |
| pnpm              | `npm install -g pnpm`          |
| Git               | https://git-scm.com/           |
| VSCode (opcional) | Recomendado para desarrollo    |

---

## 📁 Estructura del proyecto

\`\`\`
proyecto-finanzas/
├── backend/           # Servidor Express + TypeScript
│   ├── src/
│   ├── tests/
│   ├── tsconfig.json
│   └── ...
├── frontend/          # App React + Tailwind
│   ├── src/
│   │   ├── layout/
│   │   ├── components/
│   │   ├── pages/
│   │   └── ...
│   ├── tailwind.config.js
│   ├── index.html
│   └── ...
\`\`\`

---

## ⚙️ Instalación de dependencias

### 🔧 Backend

\`\`\`bash
cd backend
pnpm install
\`\`\`

> Si tuviste que borrar `node_modules`, asegúrate de reinstalar:
\`\`\`bash
pnpm add -D ts-node-dev typescript @types/node jest ts-jest supertest @types/jest mongodb-memory-server
\`\`\`

### 🎨 Frontend

\`\`\`bash
cd ../frontend
pnpm install
\`\`\`

---

## 🚀 Comandos para levantar el proyecto

### ▶️ Iniciar Backend (modo desarrollo)

Desde la carpeta `backend/`:

\`\`\`bash
pnpm dev
\`\`\`

(Script definido como: \`"dev": "ts-node-dev src/server.ts"\`)

O en modo normal:

\`\`\`bash
pnpm start
\`\`\`

(Script: \`"start": "ts-node src/server.ts"\`)

---

### ▶️ Iniciar Frontend (modo desarrollo con Vite)

Desde la carpeta `frontend/`:

\`\`\`bash
pnpm dev
\`\`\`

Esto abrirá:  
👉 \`http://localhost:5173\`

---

## 🧪 Verificación visual inicial

- `Sidebar` funcional con navegación lateral
- `Header` superior con saludo e inicial del usuario
- Estilo minimalista con Tailwind y paleta personalizada:
  - Primario: `#FF6B35`
  - Secundario: `#14213D`
  - Fondo: `#F7F8FA`
  - Neutros: `#E5E5E5`, `#A1A1A1`, `#333`

---

## 🔜 Próximos pasos

- Integrar React Router
- Crear `DashboardPage` con tarjetas de resumen
- Conectar a MongoDB Atlas
- Implementar autenticación JWT (semana 1)
- Desarrollar backend con TDD

---

## ✨ Créditos

Este proyecto sigue una arquitectura guiada por buenas prácticas modernas de frontend + backend.  
Mentor técnico: `@ChatGPT`  
Desarrollador: `@Julián Villar`
