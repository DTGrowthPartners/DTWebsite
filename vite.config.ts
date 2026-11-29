import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8081,
  },
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Librerías en archivos propios: se bajan en paralelo y quedan en
        // caché entre deploys (solo cambia el código de la web).
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom", "react-helmet-async"],
          "vendor-motion": ["framer-motion"],
          "vendor-gsap": ["gsap", "lenis"],
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
