# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Notes App

A clean, minimalist note-taking web application built with **React** and **Redux**. Create, edit, organize, and persist your personal notes with a lightweight, responsive interface.

## Features

- **Full CRUD Management** — Create, edit, and delete notes with instant state updates via Redux.
- **Persistent Storage** — Automatically saves and restores notes using `localStorage`.
- **View Switcher** — Toggle seamlessly between **Grid** and **List** layouts.
- **Date Sorting** — Sort notes chronologically (**Newest** or **Oldest** first).
- **Custom Inline Validation** — Real-time form validation with clear error feedback.
- **Enhanced UX** — Smooth auto-scroll to the form on edit, active note highlighting, creation timestamps, and subtle entrance animations.

## Tech Stack

- **React 19** (`useState`, `useEffect`, `useRef`, `useMemo`)
- **Redux & React-Redux** (`createStore`, `Provider`, `connect`, actions, reducers)
- **CSS Modules** — Scoped, minimalist component styling
- **Vite** — Fast development server and production bundler

## Project Structure

```text
src/
├── components/
│   ├── container/   # Centered layout wrapper
│   ├── footer/      # Minimal sticky footer
│   ├── header/      # Sticky blurred navigation header
│   ├── noteForm/    # Add & edit form with custom validation
│   ├── noteItem/    # Individual note card (grid & list modes)
│   └── noteList/    # Notes feed with sorting and view controls
├── redux/
│   ├── actions/     # Action types and action creators
│   ├── reducers/    # Notes state reducer
│   └── store.js     # Redux store with localStorage sync
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```
