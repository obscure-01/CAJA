/**
 * Safe public runtime configuration reader.
 * Stage 1 requires zero secret environment variables for local execution, tests, or CI builds.
 */
export const publicEnv = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL?.trim() || "http://localhost:3000",
} as const;
