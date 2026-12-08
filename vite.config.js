import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  // Relative URLs keep public assets working on GitHub Pages project sites.
  base: "./",
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "zustand"],
          "motion-vendor": ["framer-motion", "gsap", "@react-spring/web"],
          "icons-vendor": ["lucide-react", "react-icons"],
        },
      },
    },
  },
});
