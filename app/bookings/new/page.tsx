'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function NewBookingPage() {

  const [quotations, setQuotations] =
    useState<any[]>([]);

  const [bookingNo, setBookingNo] =
    useState('');

  const [quotationId, setQuotationId] =
    useState('');

  const [bookingAmount, setBookingAmount] =
    useState('');

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      'https://dealer-erp-production.up.railway.app/quotations',
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then((data) =>
        setQuotations(
          Array.isArray(data)
            ? data
            : [],
        ),
      );

  }, []);

  async function save() {

    const token =
      localStorage.getItem('token');

    const quotation =
      quotations.find(
        (q) =>
          q.id === quotationId,
      );

    const response =
      await fetch(
        'https://dealer-erp-production.up.railway.app/bookings',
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

            booking_no:
              bookingNo,

            quotation_id:
              quotation.id,

            customer_id:
              quotation.customer_id,

            vehicle_id:
              quotation.vehicle_id,

            booking_amount:
              Number(
                bookingAmount,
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
        'Booking Created',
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
          New Booking
        </h1>

        <div className="space-y-4 max-w-lg">

          <input
            className="border p-2 w-full"
            placeholder="Booking No"
            value={bookingNo}
            onChange={(e) =>
              setBookingNo(
                e.target.value,
              )
            }
          />

          <select
            className="border p-2 w-full"
            value={quotationId}
            onChange={(e) =>
              setQuotationId(
                e.target.value,
              )
            }
          >
            <option value="">
              Select Quotation
            </option>

            {quotations.map((q) => (

              <option
                key={q.id}
                value={q.id}
              >
                {q.quotation_no}
              </option>

            ))}
          </select>

          <input
            className="border p-2 w-full"
            placeholder="Booking Amount"
            value={bookingAmount}
            onChange={(e) =>
              setBookingAmount(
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
