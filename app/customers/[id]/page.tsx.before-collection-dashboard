'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import NavBar from '../../../components/NavBar';

function CustomerTimeline() {

  const params = useParams();

  const [data,setData] =
    useState<any>(null);

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/customers/${params.id}/timeline`,
      {
        headers:{
          Authorization:`Bearer ${token}`,
        },
      },
    )
      .then(r => r.json())
      .then(setData);

  }, [params]);

  if (!data)
    return <div className="p-10">Loading...</div>;

  const customer =
    data.customer;

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">

        <div className="flex justify-between items-center mb-6">

          <div>

            <h1 className="text-4xl font-bold">
              {customer.customer_code}
            </h1>

            <h2 className="text-2xl">
              {customer.name}
            </h2>

          </div>

          <a
            href={`/customers/edit/${params.id}`}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Edit Customer
          </a>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

          <div className="bg-white p-6 rounded shadow">
            <div>Revenue</div>
            <div className="text-xl font-bold">
              RM {data.revenue || 0}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Paid</div>
            <div className="text-xl font-bold text-green-600">
              RM {data.paid || 0}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Outstanding</div>
            <div className="text-xl font-bold text-red-600">
              RM {data.outstanding || 0}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Profit</div>
            <div className="text-xl font-bold text-blue-600">
              RM {data.profit || 0}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Margin %</div>
            <div className="text-xl font-bold">
              {data.margin || 0}%
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Invoices</div>
            <div className="text-xl font-bold">
              {data.invoices?.length || 0}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Deliveries</div>
            <div className="text-xl font-bold">
              {data.deliveries?.length || 0}
            </div>
          </div>

        </div>

      </main>
    </>
  );
}

export default function CustomerPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading...</div>}>
      <CustomerTimeline />
    </Suspense>
  );
}
