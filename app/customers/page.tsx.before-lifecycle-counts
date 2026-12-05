'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function CustomersPage() {

  const [customers, setCustomers] =
    useState<any[]>([]);

  const [error, setError] =
    useState('');

  useEffect(() => {

    apiFetch(
      'https://dealer-erp-production.up.railway.app/customers',
    )
      .then((r) => r.json())
      .then((data) =>
        setCustomers(
          Array.isArray(data)
            ? data
            : [],
        ),
      )
      .catch(() => {

        setError(
          'Unable to load customers',
        );

      });

  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-4xl font-bold">
            Customers
          </h1>

          <Link
            href="/customers/new"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + New Customer
          </Link>

        </div>

        {error && (

          <div className="mb-4 bg-red-100 text-red-700 p-4 rounded">

            {error}

          </div>

        )}

        <div className="space-y-4">

          {customers.map((c) => (

            <Link
              href={`/customers/${c.id}`}
              key={c.id}
              className="block"
            >

              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-md hover:shadow-lg">

                <h2 className="text-xl font-bold">
                  {c.customer_code}
                </h2>

                <p>{c.name}</p>

                <p>
                  {c.mobile ?? '-'}
                </p>

                <p>
                  {c.email ?? '-'}
                </p>

              </div>

            </Link>

          ))}

        </div>

      </main>

    </>
  );
}
