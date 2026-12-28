import { defineConfig, transformWithEsbuild } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    {
      name: "treat-js-files-as-jsx",
      enforce: "pre",
      async transform(code, id) {
        const cleanId = id.split("?")[0];
        if (!cleanId.match(/src[\\/].*\.js$/)) return null;
        return transformWithEsbuild(code, cleanId, {
          loader: "jsx",
          jsx: "automatic",
        });
      },
    },
    react(),
  ],
  esbuild: {
    loader: "jsx",
    include: /src[\\/].*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
  server: {
    port: 3000,
    open: false,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
