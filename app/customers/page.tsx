'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';

export default function CustomersPage() {

  const [customers, setCustomers] =
    useState<any[]>([]);

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      'https://dealer-erp-production.up.railway.app/customers',
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setCustomers);

  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-6">
          Customers
        </h1>

        <div className="space-y-4">

          {customers.map((c) => (

            <div
              key={c.id}
              className="bg-white p-6 rounded-lg border border-gray-200 shadow-md"
            >

              <h2 className="text-xl font-bold">
                {c.customer_code}
              </h2>

              <p>
                {c.name}
              </p>

              <p>
                {c.mobile ?? '-'}
              </p>

              <p>
                {c.email ?? '-'}
              </p>

            </div>

          ))}

        </div>

      </main>
    </>
  );
}
