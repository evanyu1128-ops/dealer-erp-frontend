'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [topCustomers, setTopCustomers] = useState<any[]>([]);

  useEffect(() => {
    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/collections-dashboard'
    )
      .then(r => r.json())
      .then(setData);

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/top-customers'
    )
      .then(r => r.json())
      .then(r => setTopCustomers(r.slice(0, 5)));
  }, []);

  if (!data)
    return <div className="p-10">Loading...</div>;

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Executive Dashboard
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

          <div className="bg-white p-6 rounded shadow">
            <div>Revenue</div>
            <div className="text-2xl font-bold">
              RM {data.revenue}
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded shadow">
            <div>Paid</div>
            <div className="text-2xl font-bold text-green-700">
              RM {data.paid}
            </div>
          </div>

          <div className="bg-red-50 p-6 rounded shadow">
            <div>Outstanding</div>
            <div className="text-2xl font-bold text-red-700">
              RM {data.outstanding}
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded shadow">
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

          <div className="bg-white p-6 rounded shadow">
            <div>Receipts</div>
            <div className="text-2xl font-bold">
              {data.receiptCount}
            </div>
          </div>

        </div>

        <h2 className="text-2xl font-bold mb-4">
          Top 5 Customers
        </h2>

        <div className="bg-white rounded shadow mb-8">

          {topCustomers.map((c, idx) => (

            <div
              key={idx}
              className="p-4 border-b"
            >

              <div className="font-bold">
                #{idx + 1} {c.customer_code}
              </div>

              <div>
                {c.name}
              </div>

              <div className="text-green-600">
                Revenue: RM {c.revenue}
              </div>

            </div>

          ))}

        </div>

        <h2 className="text-2xl font-bold mb-4">
          Quick Access
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <Link
            href="/reports"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            Executive Reports
          </Link>

          <Link
            href="/collections"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            Collections
          </Link>

          <Link
            href="/vehicle-360"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            Vehicle 360
          </Link>

          <Link
            href="/customer-360"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            Customer 360
          </Link>

        </div>

      </main>
    </>
  );
}
