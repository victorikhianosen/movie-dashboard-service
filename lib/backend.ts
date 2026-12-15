const DEFAULT_BASE_URL = "http://localhost:5000";

/**
 * Config for talking to the Java backend. NEXT_PUBLIC_BACKEND_API_KEY is bundled into the
 * client JS and readable by anyone visiting the site -- it is not a secret in this setup.
 */
export function getBackendBaseUrl(): string {
  return process.env.NEXT_PUBLIC_BACKEND_API_URL?.replace(/\/+$/, "") || DEFAULT_BASE_URL;
}

export function getBackendApiKey(): string {
  const key = process.env.NEXT_PUBLIC_BACKEND_API_KEY;
  if (!key) {
    throw new Error(
      "NEXT_PUBLIC_BACKEND_API_KEY is not set. Add it to .env.local (see .env.local.example)."
    );
  }
  return key;
}

export function backendHeaders(extra?: Record<string, string>): HeadersInit {
  return {
    "X-API-Key": getBackendApiKey(),
    ...extra,
  };
}
