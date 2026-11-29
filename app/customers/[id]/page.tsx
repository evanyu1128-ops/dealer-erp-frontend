'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import NavBar from '../../../components/NavBar';

function CustomerTimeline() {
  const params = useParams();

  const [data, setData] =
    useState<any>(null);

  useEffect(() => {
    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/customers/${params.id}/timeline`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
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

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">

        <h1 className="text-4xl font-bold mb-2">
          {customer.customer_code}
        </h1>

        <h2 className="text-2xl mb-6">
          {customer.name}
        </h2>

        <div className="bg-white p-6 rounded shadow mb-8">

          <p>
            Mobile:
            {' '}
            {customer.mobile}
          </p>

          <p>
            Email:
            {' '}
            {customer.email}
          </p>

          <p>
            Address:
            {' '}
            {customer.address}
          </p>

        </div>

        <div className="space-y-8">

          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-bold mb-3">
              Quotations
            </h3>

            {data.quotations.map((q:any) => (
              <div key={q.id}>
                {q.quotation_no}
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-bold mb-3">
              Bookings
            </h3>

            {data.bookings.map((b:any) => (
              <div key={b.id}>
                {b.booking_no}
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-bold mb-3">
              Sales Orders
            </h3>

            {data.salesOrders.map((s:any) => (
              <div key={s.id}>
                {s.sales_order_no}
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-bold mb-3">
              Invoices
            </h3>

            {data.invoices.map((i:any) => (
              <div key={i.id}>
                {i.invoice_no}
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-bold mb-3">
              Deliveries
            </h3>

            {data.deliveries.map((d:any) => (
              <div key={d.id}>
                {d.delivery_no}
              </div>
            ))}
          </div>

        </div>

      </main>
    </>
  );
}

export default function CustomerPage() {
  return (
    <Suspense
      fallback={
        <div className="p-10">
          Loading...
        </div>
      }
    >
      <CustomerTimeline />
    </Suspense>
  );
}
