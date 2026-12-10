const TOKEN_KEY = 'token';

let redirectingToLogin = false;

export class ApiRequestError extends Error {
  constructor(
    public readonly status: number,
    public readonly endpoint: string,
  ) {
    super(`API request failed: HTTP ${status}`);
    this.name = 'ApiRequestError';
  }
}

function redirectToLogin() {
  if (redirectingToLogin) return;

  redirectingToLogin = true;

  if (typeof window !== 'undefined') {
    window.location.replace('/login');
  }
}

export async function apiFetch(
  url: string,
  options: RequestInit = {},
): Promise<Response> {
  if (typeof window === 'undefined') {
    throw new Error(
      'Authenticated API requests require a browser session',
    );
  }

  const token = localStorage.getItem(TOKEN_KEY);

  if (!token) {
    redirectToLogin();
    throw new Error('Authentication required');
  }

  const headers = new Headers(options.headers);

  headers.set(
    'Authorization',
    `Bearer ${token}`,
  );

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    // Clear only the token that failed.
    // A concurrent successful login may have replaced it.
    if (localStorage.getItem(TOKEN_KEY) === token) {
      localStorage.removeItem(TOKEN_KEY);
      redirectToLogin();
    }

    throw new ApiRequestError(401, url);
  }

  if (response.status === 403) {
    throw new ApiRequestError(403, url);
  }

  if (!response.ok) {
    throw new ApiRequestError(response.status, url);
  }

  return response;
}
