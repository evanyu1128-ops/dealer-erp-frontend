'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import NavBar from '../../../components/NavBar';

function DeliveryDetails() {
  const params = useParams();

  const [delivery, setDelivery] =
    useState<any>(null);

  useEffect(() => {
    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/deliveries/${params.id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setDelivery);
  }, [params]);

  if (!delivery)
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
          {delivery.delivery_no}
        </h1>

        <div className="bg-white p-6 rounded shadow">
          <p>Status: DELIVERED</p>

          <p>
            Sales Order ID:
            {' '}
            {delivery.sales_order_id}
          </p>

          <p>
            Customer ID:
            {' '}
            {delivery.customer_id}
          </p>

          <p>
            Vehicle ID:
            {' '}
            {delivery.vehicle_id}
          </p>

          <p>
            Delivery Date:
            {' '}
            {String(delivery.delivery_date)}
          </p>

          <p>
            Remarks:
            {' '}
            {delivery.remarks}
          </p>
        </div>
      </main>
    </>
  );
}

export default function DeliveryPage() {
  return (
    <Suspense
      fallback={
        <div className="p-10">
          Loading...
        </div>
      }
    >
      <DeliveryDetails />
    </Suspense>
  );
}
