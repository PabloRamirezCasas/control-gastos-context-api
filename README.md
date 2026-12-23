
# 💸 Control de Gastos - React 19, TypeScript & Context API (Ruta MERN)

## 📽️ Demostración del Funcionamiento

| ➕ Gestión y Edición | 🗂️ Gráfica, Filtros y Persistencia |
| :---: | :---: |
| ![Gestión y edición de gastos](public/img/gestion-gastos.gif) | ![Gráfica circular y filtrado](public/img/filtros-grafica.gif) |

> **Nota:** La aplicación centraliza el estado global combinando **Context API** y **`useReducer`** (`BudgetContext`, `BudgetProvider` y el hook `useBudget`), con tipado estricto (`Expense`, `DraftExpense`, `Category`, `Value`) y helpers nativos (`Intl.NumberFormat`, `Intl.DateTimeFormat`).

**[🔗 Ver Demo en Vivo](https://control-gastos-context-api-ts.netlify.app/)**

![Estado del Proyecto](https://img.shields.io/badge/Estado-Completado-green)
![React 19](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6)

Aplicación web de control de presupuesto y gastos desarrollada con **React 19**, **TypeScript**, **Vite** y **Tailwind CSS v4**, enfocada en estado predecible, cálculos derivados, validación de límites y persistencia local como parte de la formación en el Stack MERN.

## 🚀 Funcionalidades

- **Presupuesto y Validación:** Definición inicial de presupuesto con comprobaciones derivadas mediante `useMemo`.
- **CRUD de Gastos con Modal:** Alta, edición (hidratando el formulario con `editingId` y congelando `previousAmount`) y eliminación de gastos.
- **Control de Sobregiro:** Validación al crear y editar para impedir superar el presupuesto disponible.
- **Panel de Métricas y Gráfica:** Cálculo de presupuesto, gastado y disponible junto a una gráfica circular (`react-circular-progressbar`) con cambio de color al alcanzar el 100 %.
- **Filtrado por Categoría:** Selector accesible en `FilterByCategory` conectado a `currentCategory` y evaluación de estado vacío sobre `filteredExpenses`.
- **Persistencia en `localStorage`:** Hidratación inicial en el reducer y sincronización automática ante cambios de presupuesto y gastos.

## 🛠️ Conceptos Técnicos Aplicados

- **Context API + `useReducer`:** Acciones tipadas (`add-expense`, `delete-expense`, `get-expense-by-id`, `update-expense`, `add-filter-category`, `show-modal`, `close-modal`) y consumo limpio vía `useBudget()`.
- **Estado Derivado y Memoización:** `totalExpenses`, `remainingBudget`, `percentage`, `categoryInfo`, `filteredExpenses` e `isEmpty` calculados sin duplicar fuentes de verdad.
- **TypeScript:** Lookups (`Expense['id']`, `Category['id']`), tipos de dominio y manejo explícito de fechas (`Value`).
- **Estilos y UI:** **Tailwind CSS v4**, `@heroicons/react`, `@headlessui/react`, `react-date-picker` / `react-calendar` y `react-swipeable-list`.

## ⚠️ Notas Técnicas del Entorno

- **Compatibilidad de `react-swipeable-list@1.10.0` con Vite/Rolldown:** En entornos ESM estrictos sin `require` global, esta versión puede lanzar errores relacionados con `prop-types`. Si ocurre en tu máquina, documenta o aísla el gesto de *swipe* (o verifica la resolución de `prop-types` y limpia la caché con `npx vite --force`).
- **Persistencia defensiva:** Al hidratar `expenses` desde `localStorage`, conviene envolver `JSON.parse` en `try/catch` para evitar caídas si el almacenamiento está corrupto.

## 💡 Aprendizajes Clave

El salto desde la propagación manual de *props* hacia **Context API + `useReducer`** simplificó el flujo entre `ExpenseForm`, `ExpenseDetail`, `BudgetTracker` y `FilterByCategory`.

También reforzó la importancia de resetear estados transitorios (`editingId`, `previousAmount`) al cerrar el modal y de verificar el bundle final con `npm run build` antes de desplegar.

## 🔧 Instalación y Uso

1. **Clonar el repositorio:**

   ```bash
   git clone https://github.com/PabloRamirezCasas/control-gastos-context-api.git
   ```

2. **Acceder al directorio del proyecto:**

   ```bash
   cd control-gastos-context-api
   ```

3. **Instalar las dependencias:**

   ```bash
   npm install
   ```

4. **Iniciar el servidor de desarrollo:**

   ```bash
   npm run dev
   ```

5. **Compilar para producción:**

   ```bash
   npm run build
   ```
