import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";

export default defineConfig({
  vite: {
    plugins: [
      nitro({
        preset: "vercel",
        vercel: {
          functions: {
            // Long-running AI generation route needs more than the
            // default 10-15s. 60 = Hobby plan max. If you're on Vercel
            // Pro, raise this to 300 (or up to 800 with Fluid Compute).
            maxDuration: 60,
          },
        },
      }),
    ],
  },
  tanstackStart: {
    server: { entry: "server" },
  },
});
