'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  async function login() {
    const response = await fetch(
      'https://dealer-erp-production.up.railway.app/auth/login',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          password,
        }),
      },
    );

    const data = await response.json();

    if (data.access_token) {
      localStorage.setItem(
        'token',
        data.access_token,
      );

      window.location.href = '/dashboard';
    } else {
      alert('Login failed');
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow p-8 w-96">

        <h1 className="text-3xl font-bold mb-6">
          Wangsa Auto Trading
        </h1>

        <input
          className="border p-2 w-full mb-4"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          className="border p-2 w-full mb-4"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={login}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          Login
        </button>

      </div>
    </main>
  );
}
