'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function NewPaymentVoucherPage() {

 const [receipts, setReceipts] =
  useState<any[]>([]);

 const [receiptId, setReceiptId] =
  useState('');

 const [referenceNo, setReferenceNo] =
  useState('');

 const [paymentMethod, setPaymentMethod] =
  useState('BANK_TRANSFER');

 useEffect(() => {

  const token =
   localStorage.getItem('token');

  fetch(
   'https://dealer-erp-production.up.railway.app/receipts',
   {
    headers: {
     Authorization: `Bearer ${token}`,
    },
   },
  )
   .then((r) => r.json())
   .then((data) =>
    setReceipts(
     Array.isArray(data)
      ? data
      : [],
    ),
   );

 }, []);

 async function save() {

  const token =
   localStorage.getItem('token');

  const receipt =
   receipts.find(
    (r) => r.id === receiptId,
   );

  if (!receipt) {
   alert('Select a receipt');
   return;
  }

  const response =
   await fetch(
    'https://dealer-erp-production.up.railway.app/payment-vouchers',
    {
     method: 'POST',
     headers: {
      'Content-Type':
       'application/json',
      Authorization:
       `Bearer ${token}`,
     },
     body: JSON.stringify({
      company_id:
       receipt.company_id,
      receipt_id:
       receipt.id,
      invoice_id:
       receipt.invoice_id,
      customer_id:
       receipt.customer_id,
      amount:
       Number(receipt.amount),
      payment_method:
       paymentMethod,
      reference_no:
       referenceNo,
     }),
    },
   );

  const data =
   await response.json();

  if (response.ok) {

   alert(
    'Payment Voucher Created',
   );

   window.location.href =
    '/payment-vouchers';

  } else {

   alert(
    JSON.stringify(data),
   );

  }

 }

 return (
  <>
   <NavBar />

   <main className="p-10">

    <h1 className="text-4xl font-bold mb-6">
     New Payment Voucher
    </h1>

    <div className="space-y-4 max-w-lg">

     <select
      className="border p-2 w-full"
      value={receiptId}
      onChange={(e) =>
       setReceiptId(
        e.target.value,
       )
      }
     >
      <option value="">
       Select Receipt
      </option>

      {receipts.map((r) => (
       <option
        key={r.id}
        value={r.id}
       >
        {r.receipt_no} - RM {r.amount}
       </option>
      ))}

     </select>

     <input
      className="border p-2 w-full"
      placeholder="Bank / Cheque / Transaction Reference"
      value={referenceNo}
      onChange={(e) =>
       setReferenceNo(
        e.target.value,
       )
      }
     />

     <select
      className="border p-2 w-full"
      value={paymentMethod}
      onChange={(e) =>
       setPaymentMethod(
        e.target.value,
       )
      }
     >
      <option value="BANK_TRANSFER">
       Bank Transfer
      </option>

      <option value="CASH">
       Cash
      </option>

      <option value="CHEQUE">
       Cheque
      </option>

      <option value="CREDIT_CARD">
       Credit Card
      </option>
     </select>

     <button
      onClick={save}
      className="bg-green-600 text-white px-4 py-2 rounded"
     >
      Save Voucher
     </button>

    </div>

   </main>
  </>
 );
}
