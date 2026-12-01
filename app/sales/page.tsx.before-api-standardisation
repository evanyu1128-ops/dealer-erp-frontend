'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import StatusBadge from '../../components/StatusBadge';
import { apiFetch } from '../../lib/api';

export default function SalesPage() {
  const [quotations, setQuotations] =
    useState<any[]>([]);

  const [orders, setOrders] =
    useState<any[]>([]);

  const [invoices, setInvoices] =
    useState<any[]>([]);

  useEffect(() => {
    const token =
      localStorage.getItem('token');

    apiFetch(
      'https://dealer-erp-production.up.railway.app/quotations',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setQuotations);

    apiFetch(
      'https://dealer-erp-production.up.railway.app/sales-orders',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setOrders);

    apiFetch(
      'https://dealer-erp-production.up.railway.app/invoices',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setInvoices);
  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">
        <h1 className="text-4xl font-bold mb-6">
          Sales
        </h1>

        <h2 className="text-2xl font-bold mb-4">
          Quotations
        </h2>

        <div className="space-y-4 mb-8">
          {quotations.map((q) => (
            <Link
              href={`/quotations/${q.id}`}
              key={q.id}
              className="block"
            >
              <div className="bg-white p-4 rounded shadow hover:bg-blue-50">
                <div className="flex justify-between">
                  <strong>{q.quotation_no}</strong>
                  <StatusBadge status={q.status} />
                </div>

                <p>
                  RM {q.selling_price}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">
          Sales Orders
        </h2>

        <div className="space-y-4 mb-8">
          {orders.map((o) => (
            <Link
              href={`/sales-orders/${o.id}`}
              key={o.id}
              className="block"
            >
              <div className="bg-white p-4 rounded shadow hover:bg-green-50">
                <div className="flex justify-between">
                  <strong>{o.sales_order_no}</strong>
                  <StatusBadge status={o.status} />
                </div>

                <p>
                  RM {o.selling_price}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">
          Invoices
        </h2>

        <div className="space-y-4">
          {invoices.map((i) => (
            <Link
              href={`/invoices/${i.id}`}
              key={i.id}
              className="block"
            >
              <div className="bg-white p-4 rounded shadow hover:bg-orange-50">
                <div className="flex justify-between">
                  <strong>{i.invoice_no}</strong>
                  <StatusBadge status={i.status} />
                </div>

                <p>
                  RM {i.invoice_amount}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
