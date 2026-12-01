'use client';

import { useEffect,useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function Customer360() {

  const [customers,setCustomers] =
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

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-8">
          Customer 360
        </h1>

        {customers.map((c)=>(
          <div
            key={c.id}
            className="bg-white p-6 rounded shadow mb-4"
          >
            <h2 className="font-bold">
              {c.customer_code}
            </h2>

            <p>
              {c.name}
            </p>

          </div>
        ))}

      </main>
    </>
  );
}
