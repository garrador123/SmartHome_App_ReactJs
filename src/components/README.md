# React Router Components (`src/components/`)

This folder contains the React Router (`react-router-dom`) course examples wired up in `src/App.jsx` using `<BrowserRouter>` (aliased as `Router`), `<Routes>`, and `<Route>`.

## Files Overview

| File | Route | Description |
| --- | --- | --- |
| `Navbar.jsx` | — | Persistent navigation bar using `<Link>` (`Accueil`, `À propos`, `Contact`, `Inscription`, `Profil`). |
| `Accueil.jsx` | `/` | Home page demonstrating programmatic navigation with `useNavigate()` on button click (`navigate('/apropos')`). |
| `Apropos.jsx` | `/apropos` | Static "À propos" page (`Page À propos`). |
| `Contact.jsx` | `/contact` | Static "Contact" page (`Page de Contact`). |
| `Inscription.jsx` | `/inscription` | Controlled registration form (`useState`) that shows a confirmation after submit. |
| `Profil.jsx` | `/profil/:id` | Dynamic route using `useParams()` to display `id`, and `<Navigate to="/" replace />` to redirect when `id === '10'`. |
| `NotFound.jsx` | `*` | Catch-all 404 fallback page (`Page Not Found !`) for any unmatched URL. |

## Key Concepts Recap

- **`<Link to="...">`**: Navigates between routes without reloading the page.
- **`useParams()`**: Reads dynamic URL parameters (such as `:id` in `/profil/:id`).
- **`<Navigate to="..." replace />`**: Declaratively redirects to another route; `replace` replaces the current history entry so the browser Back button does not return to it.
- **`useNavigate()`**: Hook for programmatic navigation inside event handlers (e.g., button clicks).
- **`path="*"`**: Wildcard route placed inside `<Routes>` to catch unknown paths and render a 404 page.
