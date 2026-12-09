'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function ReceiptsPage() {
  const [receipts, setReceipts] =
    useState<any[]>([]);

  useEffect(() => {
    apiFetch(
      'https://dealer-erp-production.up.railway.app/receipts',
    )
      .then(async r => {
  const text = await r.text();

  if (!r.ok) {
    throw new Error(
      `API ${r.status}: ${text.slice(0, 300)}`
    );
  }

  if (!text.trim()) {
    throw new Error('Empty API response');
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new Error('Invalid API JSON response');
  }
})
      .then(setReceipts);
  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-4xl font-bold">
            Receipts
          </h1>

          <Link
            href="/receipts/new"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + New Receipt
          </Link>

        </div>

        <div className="space-y-4">

          {receipts.map((r) => (

            <Link
              key={r.id}
              href={`/receipts/${r.id}`}
              className="block bg-white p-6 rounded shadow hover:shadow-lg hover:bg-slate-50"
            >

              <h2 className="font-bold text-lg text-blue-600">
                {r.receipt_no}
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
