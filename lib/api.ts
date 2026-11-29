export async function apiFetch(
  url: string,
  options: RequestInit = {},
) {
  const token = localStorage.getItem('token');

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 401) {
      localStorage.removeItem('token');

      alert(
        'Session expired. Please login again.',
      );

      window.location.href =
        '/login';

      throw new Error(
        'Unauthorized',
      );
    }

    if (response.status === 403) {
      alert(
        'Access denied.',
      );

      throw new Error(
        'Forbidden',
      );
    }

    if (response.status >= 500) {
      alert(
        'Server error. Please try again later.',
      );

      throw new Error(
        `Server Error ${response.status}`,
      );
    }

    return response;
  } catch (error) {
    console.error(
      'API Error:',
      error,
    );

    throw error;
  }
}
