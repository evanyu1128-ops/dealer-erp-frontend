'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import NavBar from '../../../components/NavBar';

function SalesOrderDetails() {
  const params = useParams();

  const [order, setOrder] =
    useState<any>(null);

  useEffect(() => {
    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/sales-orders/${params.id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setOrder);
  }, [params]);

  if (!order)
    return (
      <div className="p-10">
        Loading...
      </div>
    );

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">
        <h1 className="text-4xl font-bold mb-6">
          {order.sales_order_no}
        </h1>

        <div className="bg-white p-6 rounded shadow">
          <p>Status: {order.status}</p>

          <p>
            Booking ID: {order.booking_id}
          </p>

          <p>
            Customer ID: {order.customer_id}
          </p>

          <p>
            Vehicle ID: {order.vehicle_id}
          </p>

          <p>
            Selling Price:
            RM {order.selling_price}
          </p>

          <p>
            Order Date:
            {String(order.order_date)}
          </p>
        </div>
      </main>
    </>
  );
}

export default function SalesOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="p-10">
          Loading...
        </div>
      }
    >
      <SalesOrderDetails />
    </Suspense>
  );
}
