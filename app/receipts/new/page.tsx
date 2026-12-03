'use client';

import { useEffect, useState } from 'react';

import NavBar from '../../../components/NavBar';

export default function NewReceiptPage() {

 const [invoices, setInvoices] =
 useState<any[]>([]);

 const [receiptNo, setReceiptNo] =
 useState('');

 const [invoiceId, setInvoiceId] =
 useState('');

 const [amount, setAmount] =
 useState('');

 const [paymentMethod, setPaymentMethod] =
 useState('BANK_TRANSFER');

 useEffect(() => {

  const token =
   localStorage.getItem('token');

  fetch(
   'https://dealer-erp-production.up.railway.app/invoices',
   {
    headers: {
     Authorization:
      `Bearer ${token}`,
    },
   },
  )
   .then((r) => r.json())
   .then((data) =>
    setInvoices(
     Array.isArray(data)
      ? data
      : [],
    ),
   );

 }, []);

 async function save() {

  const token =
   localStorage.getItem('token');

  const invoice =
   invoices.find(
    (i) => i.id === invoiceId,
   );

  if (!invoice) {

   alert(
    'Select an invoice',
   );

   return;

  }

  const response =
   await fetch(
    'https://dealer-erp-production.up.railway.app/receipts',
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
       invoice.company_id,
      receipt_no:
       receiptNo,
      invoice_id:
       invoice.id,
      customer_id:
       invoice.customer_id,
      amount:
       Number(amount),
      payment_method:
       paymentMethod,
      status:
       'POSTED',
     }),
    },
   );

  const data =
   await response.json();

  if (response.ok) {

   alert(
    'Receipt Created',
   );

   window.location.href =
    '/receipts';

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
     New Receipt
    </h1>

    <div className="space-y-4 max-w-lg">

     <input
      className="border p-2 w-full"
      placeholder="Receipt No"
      value={receiptNo}
      onChange={(e) =>
       setReceiptNo(
        e.target.value,
       )
      }
     />

     <select
      className="border p-2 w-full"
      value={invoiceId}
      onChange={(e) =>
       setInvoiceId(
        e.target.value,
       )
      }
     >

      <option value="">
       Select Invoice
      </option>

      {invoices.map((i) => (

       <option
        key={i.id}
        value={i.id}
       >
        {i.invoice_no}
       </option>

      ))}

     </select>

     <input
      className="border p-2 w-full"
      placeholder="Amount"
      value={amount}
      onChange={(e) =>
       setAmount(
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
      Save
     </button>

    </div>

   </main>

  </>

 );

}
