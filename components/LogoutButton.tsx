'use client';

export default function LogoutButton() {

  function logout() {

    localStorage.removeItem(
      'token',
    );

    window.location.href =
      '/login';
  }

  return (
    <button
      onClick={logout}
      className="bg-red-600 px-3 py-1 rounded"
    >
      Logout
    </button>
  );
}
