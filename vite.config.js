import { defineConfig } from "vite";
import { resolve } from "path";
export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        info: resolve(__dirname, "info.html"),
        form: resolve(__dirname, "form.html"),
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
