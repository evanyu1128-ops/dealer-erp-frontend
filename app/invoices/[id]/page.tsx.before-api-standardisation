'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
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
            Payment Status:
            {' '}
            {invoice.payment_status}
          </p>

          <hr className="my-4" />

          <p>
            Invoice Amount:
            RM {invoice.invoice_amount}
          </p>

          <p>
            Paid:
            RM {invoice.paid}
          </p>

          <p className="text-red-600 font-bold">
            Outstanding:
            RM {invoice.outstanding}
          </p>

          <hr className="my-4" />

          <p>
            Customer:
            {' '}
            {invoice.customer_code}
            {' - '}
            {invoice.customer_name}
          </p>

          <p>
            Vehicle:
            {' '}
            {invoice.stock_no}
            {' - '}
            {invoice.registration_no}
          </p>

          <p>
            Sales Order:
            {' '}
            {invoice.sales_order_no}
          </p>

          <p>
            Booking:
            {' '}
            {invoice.booking_no}
          </p>

          <p>
            Quotation:
            {' '}
            {invoice.quotation_no}
          </p>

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
