'use client';

import { useEffect,useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function Dashboard() {

  const [collections,setCollections] =
    useState<any>(null);

  useEffect(() => {

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/collections-dashboard'
    )
      .then(r => r.json())
      .then(setCollections)
      .catch(console.error);

  }, []);

  if (!collections)
    return (
      <div className="p-10">
        Loading dashboard...
      </div>
    );

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Management Dashboard
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

          <div className="bg-white p-6 rounded shadow">
            <div>Revenue</div>
            <div className="text-2xl font-bold">
              RM {collections.revenue}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Paid</div>
            <div className="text-2xl font-bold text-green-600">
              RM {collections.paid}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Outstanding</div>
            <div className="text-2xl font-bold text-red-600">
              RM {collections.outstanding}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Collection %</div>
            <div className="text-2xl font-bold">
              {collections.collectionRate}%
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Invoices</div>
            <div className="text-2xl font-bold">
              {collections.invoiceCount}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Receipts</div>
            <div className="text-2xl font-bold">
              {collections.receiptCount}
            </div>
          </div>

        </div>

      </main>
    </>
  );
}
