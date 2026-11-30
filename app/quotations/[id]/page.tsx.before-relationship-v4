'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import NavBar from '../../../components/NavBar';

function QuotationDetails() {
  const params = useParams();

  const [quotation, setQuotation] =
    useState<any>(null);

  useEffect(() => {
    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/quotations/${params.id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setQuotation);
  }, [params]);

  if (!quotation)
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
          {quotation.quotation_no}
        </h1>

        <div className="bg-white p-6 rounded shadow">
          <p>
            Status: {quotation.status}
          </p>

          <p>
            Customer ID:
            {' '}
            {quotation.customer_id}
          </p>

          <p>
            Vehicle ID:
            {' '}
            {quotation.vehicle_id}
          </p>

          <p>
            Selling Price:
            RM {quotation.selling_price}
          </p>

          <p>
            Date:
            {' '}
            {String(
              quotation.quotation_date,
            )}
          </p>
        </div>
      </main>
    </>
  );
}

export default function QuotationPage() {
  return (
    <Suspense
      fallback={
        <div className="p-10">
          Loading...
        </div>
      }
    >
      <QuotationDetails />
    </Suspense>
  );
}
