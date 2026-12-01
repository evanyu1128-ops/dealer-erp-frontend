'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function NewInvoicePage() {

  const [salesOrders, setSalesOrders] =
    useState<any[]>([]);

  const [invoiceNo, setInvoiceNo] =
    useState('');

  const [salesOrderId, setSalesOrderId] =
    useState('');

  const [invoiceAmount, setInvoiceAmount] =
    useState('');

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      'https://dealer-erp-production.up.railway.app/sales-orders',
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then((data) =>
        setSalesOrders(
          Array.isArray(data)
            ? data
            : [],
        ),
      );

  }, []);

  async function save() {

    const token =
      localStorage.getItem('token');

    const salesOrder =
      salesOrders.find(
        (s) =>
          s.id === salesOrderId,
      );

    const response =
      await fetch(
        'https://dealer-erp-production.up.railway.app/invoices',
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
              salesOrder.company_id,

            invoice_no:
              invoiceNo,

            sales_order_id:
              salesOrder.id,

            customer_id:
              salesOrder.customer_id,

            vehicle_id:
              salesOrder.vehicle_id,

            invoice_amount:
              Number(
                invoiceAmount,
              ),

            status:
              'ISSUED',
          }),
        },
      );

    const data =
      await response.json();

    console.log(data);

    if (response.ok) {

      alert(
        'Invoice Created',
      );

      window.location.href =
        '/sales';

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
          New Invoice
        </h1>

        <div className="space-y-4 max-w-lg">

          <input
            className="border p-2 w-full"
            placeholder="Invoice No"
            value={invoiceNo}
            onChange={(e) =>
              setInvoiceNo(
                e.target.value,
              )
            }
          />

          <select
            className="border p-2 w-full"
            value={salesOrderId}
            onChange={(e) =>
              setSalesOrderId(
                e.target.value,
              )
            }
          >
            <option value="">
              Select Sales Order
            </option>

            {salesOrders.map((s) => (

              <option
                key={s.id}
                value={s.id}
              >
                {s.sales_order_no}
              </option>

            ))}

          </select>

          <input
            className="border p-2 w-full"
            placeholder="Invoice Amount"
            value={invoiceAmount}
            onChange={(e) =>
              setInvoiceAmount(
                e.target.value,
              )
            }
          />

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
