'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import StatusBadge from '../../components/StatusBadge';
import { apiFetch } from '../../lib/api';

export default function DeliveriesPage() {
  const [deliveries, setDeliveries] =
    useState<any[]>([]);

  useEffect(() => {
    const token =
      localStorage.getItem('token');

    apiFetch(
      'https://dealer-erp-production.up.railway.app/deliveries',
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setDeliveries);
  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-4xl font-bold">
            Deliveries
          </h1>

          <Link
            href="/deliveries/new"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + New Delivery
          </Link>

        </div>

        <div className="space-y-4">

          {deliveries.map((d) => (
            <Link
              href={`/deliveries/${d.id}`}
              key={d.id}
              className="block"
            >
              <div className="bg-white p-4 rounded shadow hover:bg-blue-50">

                <div className="flex justify-between">

                  <strong>
                    {d.delivery_no}
                  </strong>

                  <StatusBadge
                    status="DELIVERED"
                  />

                </div>

              </div>
            </Link>
          ))}

        </div>

      </main>
    </>
  );
}
