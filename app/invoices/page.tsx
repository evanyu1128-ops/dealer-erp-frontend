'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<any[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('token');

    fetch(
      'https://dealer-erp-production.up.railway.app/invoices',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then((data) =>
        setInvoices(Array.isArray(data) ? data : []),
      );
  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold">
            Invoices
          </h1>

          <Link
            href="/invoices/new"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            New Invoice
          </Link>
        </div>

        <div className="bg-white rounded shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left">Invoice No</th>
                <th className="p-3 text-left">Customer</th>
                <th className="p-3 text-left">Amount</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {invoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-3">
                    <Link
                      href={`/invoices/${invoice.id}`}
                      className="text-blue-600"
                    >
                      {invoice.invoice_no}
                    </Link>
                  </td>

                  <td className="p-3">
                    {invoice.customer_name}
                  </td>

                  <td className="p-3">
                    RM {invoice.invoice_amount}
                  </td>

                  <td className="p-3">
                    {invoice.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
