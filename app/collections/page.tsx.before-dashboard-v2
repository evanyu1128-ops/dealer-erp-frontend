'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function CollectionsPage() {

  const [data,setData] =
    useState<any>(null);

  useEffect(() => {

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/collections-dashboard',
    )
      .then(r => r.json())
      .then(setData);

  }, []);

  if (!data)
    return (
      <div className="p-10">
        Loading...
      </div>
    );

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">

        <h1 className="text-4xl font-bold mb-8">
          Collections Dashboard
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

          <div className="bg-white p-6 rounded shadow">
            <div>Revenue</div>
            <div className="text-2xl font-bold">
              RM {data.revenue}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Paid</div>
            <div className="text-2xl font-bold text-green-600">
              RM {data.paid}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Outstanding</div>
            <div className="text-2xl font-bold text-red-600">
              RM {data.outstanding}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Collection %</div>
            <div className="text-2xl font-bold">
              {data.collectionRate}%
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Invoices</div>
            <div className="text-2xl font-bold">
              {data.invoiceCount}
            </div>
          </div>

        </div>

      </main>
    </>
  );
}
