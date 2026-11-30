'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import NavBar from '../../../components/NavBar';

function InvoiceDetails() {

  const params = useParams();

  const [invoice,setInvoice] =
    useState<any>(null);

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/invoices/${params.id}`,
      {
        headers:{
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then(r => r.json())
      .then(setInvoice);

  }, [params]);

  if (!invoice)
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
          {invoice.invoice_no}
        </h1>

        <div className="bg-white p-6 rounded shadow">

          <p>
            Status:
            {' '}
            {invoice.status}
          </p>

          <p>
            Invoice Amount:
            {' '}
            RM {invoice.invoice_amount}
          </p>

          <p>
            Invoice Date:
            {' '}
            {String(invoice.invoice_date)}
          </p>

          <hr className="my-4" />

          <div className="space-y-2">

            <div>
              Sales Order:
              {' '}
              <Link
                href="/sales"
                className="text-blue-600 underline"
              >
                {invoice.sales_order_id}
              </Link>
            </div>

            <div>
              Customer:
              {' '}
              <Link
                href="/customers"
                className="text-blue-600 underline"
              >
                {invoice.customer_id}
              </Link>
            </div>

            <div>
              Vehicle:
              {' '}
              <Link
                href="/vehicles"
                className="text-blue-600 underline"
              >
                {invoice.vehicle_id}
              </Link>
            </div>

          </div>

        </div>

      </main>
    </>
  );
}

export default function InvoicePage() {
  return (
    <Suspense
      fallback={
        <div className="p-10">
          Loading...
        </div>
      }
    >
      <InvoiceDetails />
    </Suspense>
  );
}
