'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function NewQuotationPage() {

  const [customers, setCustomers] =
    useState<any[]>([]);

  const [vehicles, setVehicles] =
    useState<any[]>([]);

  const [quotationNo, setQuotationNo] =
    useState('');

  const [customerId, setCustomerId] =
    useState('');

  const [vehicleId, setVehicleId] =
    useState('');

  const [sellingPrice, setSellingPrice] =
    useState('');

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      'https://dealer-erp-production.up.railway.app/customers',
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then((data) =>
        setCustomers(
          Array.isArray(data)
            ? data
            : [],
        ),
      );

    fetch(
      'https://dealer-erp-production.up.railway.app/vehicles',
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then((data) =>
        setVehicles(
          Array.isArray(data)
            ? data
            : [],
        ),
      );

  }, []);

  async function save() {

    const token =
      localStorage.getItem('token');

    const response =
      await fetch(
        'https://dealer-erp-production.up.railway.app/quotations',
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
              '1102fe67-6ee7-4a4a-97fb-f36b6dce11c3',

            quotation_no:
              quotationNo,

            customer_id:
              customerId,

            vehicle_id:
              vehicleId,

            selling_price:
              Number(
                sellingPrice,
              ),

            status:
              'DRAFT',
          }),
        },
      );

    const data =
      await response.json();

    console.log(data);

    if (response.ok) {

      alert(
        'Quotation Created',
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
          New Quotation
        </h1>

        <div className="space-y-4 max-w-lg">

          <input
            className="border p-2 w-full"
            placeholder="Quotation No"
            value={quotationNo}
            onChange={(e) =>
              setQuotationNo(
                e.target.value,
              )
            }
          />

          <select
            className="border p-2 w-full"
            value={customerId}
            onChange={(e) =>
              setCustomerId(
                e.target.value,
              )
            }
          >
            <option value="">
              Select Customer
            </option>

            {customers.map((c) => (

              <option
                key={c.id}
                value={c.id}
              >
                {c.customer_code}
                {' - '}
                {c.name}
              </option>

            ))}
          </select>

          <select
            className="border p-2 w-full"
            value={vehicleId}
            onChange={(e) =>
              setVehicleId(
                e.target.value,
              )
            }
          >
            <option value="">
              Select Vehicle
            </option>

            {vehicles.map((v) => (

              <option
                key={v.id}
                value={v.id}
              >
                {v.stock_no}
              </option>

            ))}
          </select>

          <input
            className="border p-2 w-full"
            placeholder="Selling Price"
            value={sellingPrice}
            onChange={(e) =>
              setSellingPrice(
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
