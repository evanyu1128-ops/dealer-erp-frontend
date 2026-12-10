'use client';

import { useState } from 'react';

const API =
  'https://dealer-erp-production.up.railway.app';

const TOKEN_KEY = 'token';

function validJwt(token: unknown): token is string {
  if (typeof token !== 'string') return false;

  const parts = token.split('.');

  if (parts.length !== 3) return false;

  try {
    const encoded = parts[1]
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const payload = JSON.parse(
      atob(encoded),
    );

    return (
      typeof payload.sub === 'string' &&
      payload.sub.length > 0 &&
      typeof payload.exp === 'number' &&
      Number.isFinite(payload.exp) &&
      payload.exp * 1000 > Date.now() + 5000
    );
  } catch {
    return false;
  }
}

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function login() {
    if (loading) return;

    setLoading(true);
    setError('');

    try {
      if (!username.trim() || !password) {
        throw new Error(
          'Enter your username and password',
        );
      }

      const response = await fetch(
        API + '/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: username.trim(),
            password,
          }),
        },
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error(
            'Invalid username or password',
          );
        }

        throw new Error(
          `Login service returned HTTP ${response.status}`,
        );
      }

      const data = await response.json();

      if (!validJwt(data.access_token)) {
        throw new Error(
          'Login returned an invalid or expired session',
        );
      }

      // Verify the new token against a protected
      // endpoint before navigating to the dashboard.
      const verification = await fetch(
        API + '/vehicles',
        {
          headers: {
            Authorization:
              `Bearer ${data.access_token}`,
          },
        },
      );

      if (!verification.ok) {
        throw new Error(
          'Authentication verification failed: HTTP ' +
          verification.status,
        );
      }

      localStorage.setItem(
        TOKEN_KEY,
        data.access_token,
      );

      setPassword('');

      window.location.replace('/dashboard');

    } catch (err) {
      setPassword('');

      setError(
        err instanceof Error
          ? err.message
          : 'Unable to sign in',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <form
        onSubmit={event => {
          event.preventDefault();
          void login();
        }}
        className="w-full max-w-sm rounded-lg bg-white p-8 shadow"
      >
        <h1 className="mb-6 text-3xl font-bold">
          Wangsa Auto Trading
        </h1>

        <label className="mb-4 block text-sm font-medium">
          Username
          <input
            className="mt-2 w-full rounded border p-3"
            value={username}
            onChange={event =>
              setUsername(event.target.value)
            }
            autoComplete="username"
            required
          />
        </label>

        <label className="mb-4 block text-sm font-medium">
          Password
          <input
            className="mt-2 w-full rounded border p-3"
            type="password"
            value={password}
            onChange={event =>
              setPassword(event.target.value)
            }
            autoComplete="current-password"
            required
          />
        </label>

        {error && (
          <p
            role="alert"
            className="mb-4 rounded border border-red-300 bg-red-50 p-3 text-sm text-red-800"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-blue-700 px-4 py-3 font-semibold text-white disabled:opacity-50"
        >
          {loading ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </main>
  );
}
