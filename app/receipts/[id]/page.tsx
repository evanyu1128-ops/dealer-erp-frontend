'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import NavBar from '../../../components/NavBar';

function ReceiptDetails() {

 const params = useParams();

 const [receipt, setReceipt] =
  useState<any>(null);

 useEffect(() => {

  const token =
   localStorage.getItem('token');

  fetch(
   `https://dealer-erp-production.up.railway.app/receipts/${params.id}`,
   {
    headers: {
     Authorization:
      `Bearer ${token}`,
    },
   },
  )
   .then(r => r.json())
   .then(setReceipt);

 }, [params]);

 if (!receipt)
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
     {receipt.receipt_no}
    </h1>

    <div className="bg-white p-6 rounded shadow">

     <p>
      Amount:
      {' '}
      RM {receipt.amount}
     </p>

     <p>
      Payment Method:
      {' '}
      {receipt.payment_method}
     </p>

     <p>
      Status:
      {' '}
      {receipt.status}
     </p>

     <p>
      Receipt Date:
      {' '}
      {new Date(
       receipt.receipt_date,
      ).toLocaleDateString()}
     </p>

     <hr className="my-4" />

     <p>
      Invoice:
      {' '}
      {receipt.invoice?.invoice_no || receipt.invoice_id}
     </p>

     <p>
      Customer:
      {' '}
      {receipt.customer
        ? `${receipt.customer.customer_code} - ${receipt.customer.name}`
        : receipt.customer_id}
     </p>

    </div>

   </main>

  </>
 );

}

export default function ReceiptPage() {

 return (
  <Suspense
   fallback={
    <div className="p-10">
     Loading...
    </div>
   }
  >
   <ReceiptDetails />
  </Suspense>
 );

}
