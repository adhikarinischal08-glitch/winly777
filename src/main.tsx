import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./app/globals.css";

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Production pages are prerendered (scripts/prerender.mjs); the dev server is not.
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
