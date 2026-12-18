import { defineConfig } from "vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "./",
  // При запуске через Vite используем исходный SCSS, а не автономный CSS.
  plugins: [
    {
      name: "scss-entry",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return html
            .replace(/<link[^>]*data-preview[^>]*>/g, "")
            .replace(/<!-- vite-entry:([^ ]+) -->/g, '<script type="module" src="$1"></script>');
        },
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        general: resolve(root, "general/index.html"),
        basic: resolve(root, "basic_variant14/index.html"),
        medium: resolve(root, "medium_variant14/index.html"),
        advanced: resolve(root, "advanced_variant14/index.html"),
      },
    },
  },
});
