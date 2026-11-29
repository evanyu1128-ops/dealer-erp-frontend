export async function apiFetch(
  url: string,
  options: RequestInit = {},
) {

  const token =
    localStorage.getItem('token');

  const response =
    await fetch(
      url,
      {
        ...options,

        headers: {
          ...(options.headers || {}),

          Authorization:
            `Bearer ${token}`,
        },
      },
    );

  if (
    response.status === 401
  ) {

    localStorage.removeItem(
      'token',
    );

    alert(
      'Session expired. Please login again.',
    );

    window.location.href =
      '/login';

    throw new Error(
      'Unauthorized',
    );
  }

  return response;
}
