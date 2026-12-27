/** Base URL readers. Values come only from the Environment Configuration (.env). */
type EnvSource = Record<string, string | undefined>;

function read(env: EnvSource, name: string): string {
  const value = (env[name] ?? '').trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}. Copy .env.example to .env and fill it in.`);
  }
  return value.replace(/\/+$/, '');
}

export function getCdnBaseUrl(env: EnvSource = import.meta.env): string {
  return read(env, 'PUBLIC_CDN_BASE_URL');
}

export function getApiBaseUrl(env: EnvSource = import.meta.env): string {
  return read(env, 'PUBLIC_API_BASE_URL');
}
