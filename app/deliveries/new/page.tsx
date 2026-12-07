'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function NewDeliveryPage() {

  const [salesOrders, setSalesOrders] =
    useState<any[]>([]);

  const [deliveryNo, setDeliveryNo] =
    useState('');

  const [salesOrderId, setSalesOrderId] =
    useState('');

  const [remarks, setRemarks] =
    useState('');


 const [salesPerson, setSalesPerson] =

 useState('evan');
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
        'https://dealer-erp-production.up.railway.app/deliveries',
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

            delivery_no:
              deliveryNo,

            sales_order_id:
              salesOrder.id,

            customer_id:
              salesOrder.customer_id,

            vehicle_id:
              salesOrder.vehicle_id,

            remarks,

 sales_person:
 salesPerson,
          }),
        },
      );

    const data =
      await response.json();

    console.log(data);

    if (response.ok) {

      alert(
        'Delivery Created',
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
          New Delivery
        </h1>

        <div className="space-y-4 max-w-lg">

          <input
            className="border p-2 w-full"
            placeholder="Delivery No"
            value={deliveryNo}
            onChange={(e) =>
              setDeliveryNo(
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

          <textarea
            className="border p-2 w-full"
            placeholder="Remarks"
            value={remarks}
            onChange={(e) =>
              setRemarks(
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