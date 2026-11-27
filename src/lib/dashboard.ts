import { API_URL } from './api';

export async function getDashboard() {

  const response =
    await fetch(
      `${API_URL}/reports/management-dashboard`,
      {
        headers: {
          Authorization:
            `Bearer ${process.env.NEXT_PUBLIC_TOKEN}`,
        },
      },
    );

  return response.json();
}
