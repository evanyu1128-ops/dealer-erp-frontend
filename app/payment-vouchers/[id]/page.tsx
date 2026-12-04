'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import NavBar from '../../../components/NavBar';

function ReceiptDetails() {

 const params = useParams();

 const [paymentVoucher, setReceipt] =
  useState<any>(null);

 useEffect(() => {

  const token =
   localStorage.getItem('token');

  fetch(
   `https://dealer-erp-production.up.railway.app/payment-vouchers/${params.id}`,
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

 if (!paymentVoucher)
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
     {paymentVoucher.paymentVoucher_no}
    </h1>

    <div className="bg-white p-6 rounded shadow">

     <p>
      Amount:
      {' '}
      RM {paymentVoucher.amount}
     </p>

     <p>
      Payment Method:
      {' '}
      {paymentVoucher.payment_method}
     </p>

     <p>
      Status:
      {' '}
      {paymentVoucher.status}
     </p>

     <p>
      Receipt Date:
      {' '}
      {new Date(
       paymentVoucher.paymentVoucher_date,
      ).toLocaleDateString()}
     </p>

     <hr className="my-4" />

     <p>
      Invoice:
      {' '}
      {paymentVoucher.invoice?.invoice_no || paymentVoucher.invoice_id}
     </p>

     <p>
      Customer:
      {' '}
      {paymentVoucher.customer
        ? `${paymentVoucher.customer.customer_code} - ${paymentVoucher.customer.name}`
        : paymentVoucher.customer_id}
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
