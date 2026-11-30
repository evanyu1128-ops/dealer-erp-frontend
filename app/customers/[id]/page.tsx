'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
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
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then(r => r.json())
      .then(setData);

  }, [params]);

  if (!data)
    return (
      <div className="p-10">
        Loading...
      </div>
    );

  const customer =
    data.customer;

  const revenue =
    Number(data.revenue || 0);

  const paid =
    Number(data.paid || 0);

  const outstanding =
    Number(data.outstanding || 0);

  const collectionRate =
    revenue > 0
      ? ((paid / revenue) * 100).toFixed(2)
      : '0';

  let collectionStatus =
    'UNPAID';

  if (
    paid > 0 &&
    outstanding > 0
  ) {
    collectionStatus =
      'PARTIALLY PAID';
  }

  if (
    outstanding <= 0 &&
    revenue > 0
  ) {
    collectionStatus =
      'PAID';
  }

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">

        <h1 className="text-4xl font-bold">
          {customer.customer_code}
        </h1>

        <h2 className="text-2xl mb-6">
          {customer.name}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">

          <div className="bg-white p-6 rounded shadow">
            <div>Revenue</div>
            <div className="font-bold">
              RM {revenue}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Paid</div>
            <div className="font-bold text-green-600">
              RM {paid}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Outstanding</div>
            <div className="font-bold text-red-600">
              RM {outstanding}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Collection %</div>
            <div className="font-bold">
              {collectionRate}%
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Status</div>
            <div className="font-bold">
              {collectionStatus}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Invoices</div>
            <div className="font-bold">
              {data.invoices?.length || 0}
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
