'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';
import { apiFetchJson } from '../../lib/apiJson';

export default function CollectionsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    apiFetchJson(
      'https://dealer-erp-production.up.railway.app/reports/collections-dashboard'
    )
      
      .then(setData);
  }, []);

  if (!data)
    return <div className="p-10">Loading...</div>;

  const health =
    data.collectionRate >= 90
      ? 'EXCELLENT'
      : data.collectionRate >= 75
      ? 'GOOD'
      : data.collectionRate >= 50
      ? 'WARNING'
      : 'CRITICAL';

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Collections Dashboard
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">

          <div className="bg-white p-6 rounded shadow">
            <div className="text-sm text-gray-500">
              Revenue
            </div>
            <div className="text-3xl font-bold">
              RM {data.revenue}
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded shadow">
            <div className="text-sm text-gray-500">
              Paid
            </div>
            <div className="text-3xl font-bold text-green-700">
              RM {data.paid}
            </div>
          </div>

          <div className="bg-red-50 p-6 rounded shadow">
            <div className="text-sm text-gray-500">
              Outstanding
            </div>
            <div className="text-3xl font-bold text-red-700">
              RM {data.outstanding}
            </div>
          </div>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

          <div className="bg-white p-6 rounded shadow">
            <div className="text-sm text-gray-500">
              Collection Rate
            </div>
            <div className="text-3xl font-bold">
              {data.collectionRate}%
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div className="text-sm text-gray-500">
              Invoice Count
            </div>
            <div className="text-3xl font-bold">
              {data.invoiceCount}
            </div>
          </div>

          <div className="bg-purple-50 p-6 rounded shadow">
            <div className="text-sm text-gray-500">
              Collection Health
            </div>
            <div className="text-3xl font-bold">
              {health}
            </div>
          </div>

        </div>

      </main>
    </>
  );
}
