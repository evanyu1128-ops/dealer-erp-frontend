'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import StatusBadge from '../../components/StatusBadge';

export default function BookingsPage() {
  const [bookings, setBookings] =
    useState<any[]>([]);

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
      .then(setBookings);
  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-4xl font-bold">
            Bookings
          </h1>

          <Link
            href="/bookings/new"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + New Booking
          </Link>

        </div>

        <div className="space-y-4">

          {bookings.map((b) => (
            <Link
              href={`/bookings/${b.id}`}
              key={b.id}
              className="block"
            >
              <div className="bg-white p-4 rounded shadow hover:bg-blue-50">

                <div className="flex justify-between">

                  <strong>
                    {b.booking_no}
                  </strong>

                  <StatusBadge
                    status={b.status}
                  />

                </div>

                <p>
                  RM {b.booking_amount}
                </p>

              </div>
            </Link>
          ))}

        </div>

      </main>
    </>
  );
}
