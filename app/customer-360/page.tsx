'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function Customer360() {
  const [customers, setCustomers] =
    useState<any[]>([]);

  useEffect(() => {
    apiFetch(
      'https://dealer-erp-production.up.railway.app/customers'
    )
      .then(r => r.json())
      .then(setCustomers);
  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Customer 360
        </h1>

        <div className="space-y-4">

          {customers.map((c) => (

            <Link
              key={c.id}
              href={`/customers/${c.id}`}
              className="block bg-white p-6 rounded shadow hover:shadow-lg hover:bg-slate-50"
            >

              <div className="flex justify-between">

                <div>

                  <h2 className="font-bold text-lg text-blue-600">
                    {c.customer_code}
                  </h2>

                  <p>
                    {c.name}
                  </p>

                </div>

                <div className="text-sm text-gray-500">
                  View Customer 360
                </div>

              </div>

            </Link>

          ))}

        </div>

      </main>
    </>
  );
}
