import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import { resolve } from "path";

export default defineConfig({
  // Unterpfad, unter dem die App ausgeliefert wird (Prod "/", Dev "/dev/")
  base: process.env.VITE_BASE_PATH || "/",

  plugins: [vue(), vueDevTools()],

  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },

  server: {
    port: 5173,
    host: true
  }
});