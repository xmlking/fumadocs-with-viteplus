import { defineEnv } from "@vite-env/core";
import { z } from "zod";

/**
 * IMPORTANT
 *
 * If you update this file, remember to run root task: `vp install`
 * That trigger: `"postinstall": "vite-env types && vite-env generate"` task,
 * to regenerate: `.env.example`,  `vite-env.d.ts` files.
 */
export default defineEnv({
  server: {
    OPENROUTER_API_KEY: z.string().min(1).optional(),
    OPENROUTER_MODEL: z.string().min(1).optional(),
  },
  client: {
    VITE_APP_NAME: z.string().min(3).optional(),
    VITE_CONSOLE_URL: z.url().default("http://localhost:3001"),
    VITE_DOCS_URL: z.url().default("http://localhost:3000"),
    VITE_WEB_URL: z.url().default("http://localhost:3002"),
    VITE_DEBUG: z.stringbool().default(false),
  },
});
