'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import NavBar from '../../../components/NavBar';

function PaymentVoucherDetails() {
  const params = useParams();

  const [paymentVoucher, setPaymentVoucher] =
    useState<any>(null);

  useEffect(() => {
    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/payment-vouchers/${params.id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setPaymentVoucher);
  }, [params]);

  if (!paymentVoucher) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">
        <h1 className="text-4xl font-bold mb-6">
          {paymentVoucher.voucher_no}
        </h1>

        <div className="bg-white p-6 rounded shadow space-y-2">

          <p>
            <strong>Amount:</strong> RM {paymentVoucher.amount}
          </p>

          <p>
            <strong>Payment Method:</strong> {paymentVoucher.payment_method}
          </p>

          <p>
            <strong>Payment Reference:</strong> {paymentVoucher.reference_no}
          </p>

          <p>
            <strong>Status:</strong> {paymentVoucher.status}
          </p>

          <p>
            <strong>Voucher Date:</strong>{' '}
            {new Date(
              paymentVoucher.voucher_date,
            ).toLocaleDateString()}
          </p>

          <hr className="my-4" />

          <p>
            <strong>Receipt:</strong>{' '}
            <Link
              href={`/receipts/${paymentVoucher.receipt_id}`}
              className="text-blue-600 underline"
            >
              {paymentVoucher.receipt_no || paymentVoucher.receipt_id?.slice(0,8)}
            </Link>
          </p>

          <p>
            <strong>Invoice:</strong>{' '}
            <Link
              href={`/invoices/${paymentVoucher.invoice_id}`}
              className="text-blue-600 underline"
            >
              {paymentVoucher.invoice_no || paymentVoucher.invoice_id?.slice(0,8)}
            </Link>
          </p>

          <p>
            <strong>Customer:</strong>{' '}
            <Link
              href={`/customers/${paymentVoucher.customer_id}`}
              className="text-blue-600 underline"
            >
              {paymentVoucher.customer_name || paymentVoucher.customer_code || paymentVoucher.customer_id?.slice(0,8)}
            </Link>
          </p>

        </div>
      </main>
    </>
  );
}

export default function PaymentVoucherPage() {
  return (
    <Suspense
      fallback={
        <div className="p-10">
          Loading...
        </div>
      }
    >
      <PaymentVoucherDetails />
    </Suspense>
  );
}
