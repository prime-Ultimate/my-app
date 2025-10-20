# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    # React + TypeScript + Vite

    This project started from the Vite + React TypeScript template and has been extended to begin building the Parks Waste Management System frontend.

    ## Development

    Install dependencies and start the dev server:

    ```powershell
    npm install
    npm run dev
    ```

    Open the local URL printed by Vite (commonly http://localhost:5173).

    ## Branding

    To use the Parks Waste Management System logo you provided, place the image file as `parks-logo.png` in the project's `public/` directory (create `public/` if it doesn't exist).

    Example path:

    ```
    public/parks-logo.png
    ```

    The app header will automatically load `/parks-logo.png`. The frontend uses a green-and-white color scheme — primary green `#0b6b3b` for accents and white backgrounds.

    ## Next steps

    - Add URL-based routing (React Router) so pages have real URLs.
    - Scaffold a backend API (TypeScript + Express) with endpoints for bins, pickups, and users.
    - Add authentication and connect the frontend to the API.

    If you want me to continue, tell me which item to implement next.
