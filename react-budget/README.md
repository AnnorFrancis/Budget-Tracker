# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Running this budget tracker in browser

1. Open a terminal and go to the app folder:

   ```bash
   cd c:/Users/DELL/Desktop/P1/react-budget
   ```
2. Install dependencies (already done by create-vite):

   ```bash
   npm install
   ```
3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in a browser. The improved budget UI is now interactive.

## Features included

- income and expense add logic equivalent to `budget.py`
- balance calculation and status indicators (positive/zero/debt)
- persistent transaction history during session
- reset button and modern design
- all code commented for learning React syntax

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
