import { loadEnv } from 'vite';

export const REQUIRED_ENV = ['PUBLIC_CDN_BASE_URL', 'PUBLIC_API_BASE_URL'];

/** Returns the names of required variables that are missing or empty. */
export function findMissingEnv(env) {
  return REQUIRED_ENV.filter((name) => !String(env[name] ?? '').trim());
}

/** Throws a clear error when a required variable is missing. Reads `.env` and process env. */
export function assertEnv(mode = 'production') {
  const env = { ...loadEnv(mode, process.cwd(), 'PUBLIC_'), ...process.env };
  const missing = findMissingEnv(env);
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variable(s): ${missing.join(', ')}.\n` +
        `Copy .env.example to .env and fill in the values, or set them in the Cloudflare Pages settings.`,
    );
  }
}
