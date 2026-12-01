'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import NavBar from '../../../components/NavBar';

function BookingDetails() {

  const params = useParams();

  const [booking,setBooking] =
    useState<any>(null);

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/bookings/${params.id}`,
      {
        headers:{
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then(r => r.json())
      .then(setBooking);

  }, [params]);

  if (!booking)
    return (
      <div className="p-10">
        Loading...
      </div>
    );

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">

        <h1 className="text-4xl font-bold mb-6">
          {booking.booking_no}
        </h1>

        <div className="bg-white p-6 rounded shadow">

          <p>
            Status:
            {booking.status}
          </p>

          <p>
            Booking Amount:
            RM {booking.booking_amount}
          </p>

          <p>
            Booking Date:
            {' '}
            {String(booking.booking_date)}
          </p>

          <hr className="my-4" />

          <p>
            Quotation:
            {' '}
            {booking.quotation_no}
          </p>

          <p>
            Customer:
            {' '}
            {booking.customer_code}
            {' - '}
            {booking.customer_name}
          </p>

          <p>
            Vehicle:
            {' '}
            {booking.stock_no}
            {' - '}
            {booking.registration_no}
          </p>

        </div>

      </main>
    </>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="p-10">
          Loading...
        </div>
      }
    >
      <BookingDetails />
    </Suspense>
  );
}
