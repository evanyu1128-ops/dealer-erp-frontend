'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import NavBar from '../../../components/NavBar';

function QuotationDetails() {

  const params = useParams();

  const [quotation,setQuotation] =
    useState<any>(null);

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/quotations/${params.id}`,
      {
        headers:{
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then(r => r.json())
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

        <div className="bg-white p-6 rounded shadow mb-6">

          <p>Status: {quotation.status}</p>

          <p>
            Customer:
            {' '}
            {quotation.customer_code}
            {' - '}
            {quotation.customer_name}
          </p>

          <p>
            Vehicle:
            {' '}
            {quotation.stock_no}
            {' - '}
            {quotation.registration_no}
          </p>

          <p>
            Selling Price:
            RM {quotation.selling_price}
          </p>

        </div>

        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-xl font-bold mb-4">
            Deal Progress
          </h2>

          <div>✅ Quotation</div>
          <div>✅ Booking</div>
          <div>✅ Sales Order</div>
          <div>✅ Invoice</div>
          <div>⬜ Delivery</div>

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
