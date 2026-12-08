'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';
import { apiFetchJson } from '../../lib/apiJson';

export default function PaymentVouchersPage() {
  const [paymentVouchers, setPaymentVouchers] =
    useState<any[]>([]);

  useEffect(() => {
    apiFetchJson(
      'https://dealer-erp-production.up.railway.app/payment-vouchers',
    )
      
      .then(setPaymentVouchers);
  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold">
            Payment Vouchers
          </h1>

          <Link
            href="/payment-vouchers/new"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + New Voucher
          </Link>
        </div>

        <div className="space-y-4">

          {paymentVouchers.length === 0 && (
            <div className="bg-white p-6 rounded shadow">
              No payment vouchers found.
            </div>
          )}

          {paymentVouchers.map((r) => (
            <Link
              key={r.id}
              href={`/payment-vouchers/${r.id}`}
              className="block bg-white p-6 rounded shadow hover:bg-gray-50"
            >
              <h2 className="font-bold">
                {r.voucher_no}
              </h2>

              <p>
                Amount: RM {r.amount}
              </p>

              <p>
                Method: {r.payment_method}
              </p>

              <p>
                Status: {r.status}
              </p>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
