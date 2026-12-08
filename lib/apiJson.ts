import { apiFetch } from './api';

export async function apiFetchJson(
  url: string,
  options: RequestInit = {},
) {
  const response = await apiFetch(
    url,
    options,
  );

  const text = await response.text();

  if (!response.ok) {
    throw new Error(
      `API ${response.status}: ${text}`
    );
  }

  if (!text || !text.trim()) {
    throw new Error(
      `Empty response (${response.status})`
    );
  }

  try {
    return JSON.parse(text);
  } catch {
    console.error(text);

    throw new Error(
      `Invalid JSON (${response.status})`
    );
  }
}
