import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";

// El HTML pre-renderizado trae el schema de la página para los bots que no
// ejecutan JS; la app lo vuelve a insertar con Helmet, así que se quita la
// copia estática para no duplicarlo (Google marca FAQPage duplicado como error).
document.querySelectorAll("script[data-prerender-ld]").forEach((s) => s.remove());

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
