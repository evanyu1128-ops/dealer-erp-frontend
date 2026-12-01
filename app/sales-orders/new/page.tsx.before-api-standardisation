'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function NewSalesOrderPage() {

  const [bookings, setBookings] =
    useState<any[]>([]);

  const [salesOrderNo, setSalesOrderNo] =
    useState('');

  const [bookingId, setBookingId] =
    useState('');

  const [sellingPrice, setSellingPrice] =
    useState('');

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      'https://dealer-erp-production.up.railway.app/bookings',
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then((data) =>
        setBookings(
          Array.isArray(data)
            ? data
            : [],
        ),
      );

  }, []);

  async function save() {

    const token =
      localStorage.getItem('token');

    const booking =
      bookings.find(
        (b) =>
          b.id === bookingId,
      );

    const response =
      await fetch(
        'https://dealer-erp-production.up.railway.app/sales-orders',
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
              booking.company_id,

            sales_order_no:
              salesOrderNo,

            booking_id:
              booking.id,

            customer_id:
              booking.customer_id,

            vehicle_id:
              booking.vehicle_id,

            selling_price:
              Number(
                sellingPrice,
              ),

            status:
              'CONFIRMED',
          }),
        },
      );

    const data =
      await response.json();

    console.log(data);

    if (response.ok) {

      alert(
        'Sales Order Created',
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
          New Sales Order
        </h1>

        <div className="space-y-4 max-w-lg">

          <input
            className="border p-2 w-full"
            placeholder="Sales Order No"
            value={salesOrderNo}
            onChange={(e) =>
              setSalesOrderNo(
                e.target.value,
              )
            }
          />

          <select
            className="border p-2 w-full"
            value={bookingId}
            onChange={(e) =>
              setBookingId(
                e.target.value,
              )
            }
          >
            <option value="">
              Select Booking
            </option>

            {bookings.map((b) => (

              <option
                key={b.id}
                value={b.id}
              >
                {b.booking_no}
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
