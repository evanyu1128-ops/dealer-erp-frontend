'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';
import StatusBadge from '../../components/StatusBadge';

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

    fetch(
      'https://dealer-erp-production.up.railway.app/quotations',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setQuotations);

    fetch(
      'https://dealer-erp-production.up.railway.app/sales-orders',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setOrders);

    fetch(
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

            <div
              key={q.id}
              className="bg-white p-4 rounded shadow"
            >

              <div className="flex justify-between">

                <strong>
                  {q.quotation_no}
                </strong>

                <StatusBadge
                  status={q.status}
                />

              </div>

              <p>
                RM {q.selling_price}
              </p>

            </div>

          ))}

        </div>

        <h2 className="text-2xl font-bold mb-4">
          Sales Orders
        </h2>

        <div className="space-y-4 mb-8">

          {orders.map((o) => (

            <div
              key={o.id}
              className="bg-white p-4 rounded shadow"
            >

              <div className="flex justify-between">

                <strong>
                  {o.sales_order_no}
                </strong>

                <StatusBadge
                  status={o.status}
                />

              </div>

              <p>
                RM {o.selling_price}
              </p>

            </div>

          ))}

        </div>

        <h2 className="text-2xl font-bold mb-4">
          Invoices
        </h2>

        <div className="space-y-4">

          {invoices.map((i) => (

            <div
              key={i.id}
              className="bg-white p-4 rounded shadow"
            >

              <div className="flex justify-between">

                <strong>
                  {i.invoice_no}
                </strong>

                <StatusBadge
                  status={i.status}
                />

              </div>

              <p>
                RM {i.invoice_amount}
              </p>

            </div>

          ))}

        </div>

      </main>

    </>
  );
}
