import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  const apiBaseUrl = (env.VITE_API_BASE_URL || "/api").replace(/\/+$/, "");
  const useProxy = apiBaseUrl.startsWith("/") && apiBaseUrl.length > 0;
  const prefixPattern = new RegExp(
    `^${apiBaseUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`
  );

  return {
    plugins: [react(), tailwindcss()],
    server: useProxy
      ? {
          proxy: {
            [apiBaseUrl]: {
              target: env.API_PROXY_TARGET || "http://localhost:5000",
              changeOrigin: true,
              rewrite: (path) => path.replace(prefixPattern, "") || "/",
            },
          },
        }
      : undefined,
  };
});
