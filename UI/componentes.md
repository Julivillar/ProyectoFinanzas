# Estructura de Componentes, Layouts y Páginas

Este documento define la estructura sugerida para una aplicación de gestión de finanzas personales desarrollada con **React**, **Vite** y **Tailwind CSS**.

---

## 🧱 Componentes Reutilizables (UI Components)

### Inputs y Formularios

* `TextInput`: Campo de texto genérico.
* `PasswordInput`: Campo de contraseña.
* `Dropdown`: Selector (categoría, idioma, moneda).
* `ColorPicker`: Selector visual de colores.
* `FormButton`: Botones de formularios.
* `Checkbox`: Checkbox reutilizable.

### Visuales

* `Tag`: Etiquetas para "Income" o "Expense".
* `PillColorBox`: Muestra del color asignado a cada categoría.
* `Card`: Tarjetas resumen (Total Income, Expenses, Balance).

### Tablas

* `Table`: Tabla genérica.
* `TableRow`: Fila individual con acciones (Editar, Eliminar).

### Navegación

* `Navbar`: Barra superior con navegación.
* `UserAvatar`: Avatar de usuario con imagen.
* `NavLink`: Enlace reutilizable con estilo activo.

### Gráficos

* `LineChart`: Gráfico de líneas (Dashboard).
* `ProgressBar`: (Para metas de ahorro futuras).

### Alertas (Opcional)

* `AlertBanner`: Mensajes de alerta/confirmación.

---

## 🧩 Layouts Reutilizables

### `AuthLayout`

* Estructura minimalista sin barra superior.
* Uso: Login y Registro.

### `AppLayout`

* Con barra de navegación superior.
* Padding interior y slot para contenido dinámico.
* Uso: Dashboard, Transactions, Categories, Settings.

---

## 📄 Páginas Únicas (Rutas Principales)

* `/login`: Página de inicio de sesión.
* `/register`: Registro de nuevo usuario.
* `/dashboard`: Resumen financiero, gráfico y transacciones recientes.
* `/transactions`: Listado detallado con filtros.
* `/categories`: Gestión de categorías personalizadas.
* `/settings`: Preferencias del usuario, email, contraseña, moneda e idioma.

---

## 📁 Estructura de Carpetas Sugerida

```bash
src/
├── components/
│   ├── inputs/
│   ├── buttons/
│   ├── tables/
│   ├── tags/
│   ├── charts/
│   └── layout/
├── layouts/
│   ├── AuthLayout.tsx
│   └── AppLayout.tsx
├── pages/
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   ├── Transactions.tsx
│   ├── Categories.tsx
│   └── Settings.tsx
└── App.tsx
```

---