# Fast React Pizza Co.

<img src="public/app-demo.gif" alt="App Demo" width="600"/>

A full-featured pizza ordering app built as a hands-on practice project to solidify skills in **React Router**, **Redux Toolkit**, and **Tailwind CSS**.

---

## Purpose

This project was built with the explicit goal of practicing and deepening understanding of three core modern React ecosystem tools:

- **React Router v6** — Client-side routing, nested routes, loaders, actions, and the `useFetcher` hook for non-navigating mutations
- **Redux Toolkit** — Global state management with slices for cart and user data, using `createSlice` and `useSelector` / `useDispatch`
- **Tailwind CSS** — Utility-first styling with responsive design, custom configuration, and integration with Prettier for class sorting

---

## Features

- Browse a live pizza menu fetched from an external API
- Add / remove pizzas from the cart, adjust quantities
- Place orders with optional priority flag
- Look up existing orders by order ID
- Update an order's priority status after it has been placed

---

## Tech Stack

| Technology | Version |
|---|---|
| React | 18 |
| React Router DOM | 6 |
| Redux Toolkit | 2 |
| React Redux | 9 |
| Tailwind CSS | 3 |
| Vite | 4 |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

---

## Project Structure

```
src/
├── features/
│   ├── cart/       # Cart slice, cart UI components
│   ├── menu/       # Menu fetching and display
│   ├── order/      # Order creation, lookup, and update
│   └── user/       # User name slice
├── services/       # API calls (menu, orders)
├── ui/             # Shared UI components (Button, Header, etc.)
├── store.js        # Redux store configuration
└── App.jsx         # Route definitions
```

---

## Key Concepts Practiced

### React Router
- `createBrowserRouter` with nested route layouts
- `loader` functions for data fetching before render
- `action` functions for form submissions (POST / PATCH)
- `useFetcher` for updating order priority without navigation
- `useNavigation` for pending UI states

### Redux Toolkit
- `createSlice` for cart and user state
- Derived data with selector functions
- Dispatching actions from route components

### Tailwind CSS
- Utility classes for layout, spacing, and typography
- Responsive breakpoints
- Custom theme extension in `tailwind.config.js`
- `prettier-plugin-tailwindcss` for automatic class ordering
