'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import NavBar from '../../../components/NavBar';

function CustomerDetails() {

  const params = useParams();

  const [customer, setCustomer] =
    useState<any>(null);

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
      .then((data) => {

        const found =
          data.find(
            (c:any) =>
              c.id === params.id,
          );

        setCustomer(found);

      });

  }, [params]);

  if (!customer)
    return (
      <div className="p-10">
        Loading...
      </div>
    );

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-6">
          {customer.customer_code}
        </h1>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-md">

          <p>
            Name: {customer.name}
          </p>

          <p>
            Mobile: {customer.mobile}
          </p>

          <p>
            Email: {customer.email}
          </p>

          <p>
            Address: {customer.address}
          </p>

        </div>

      </main>
    </>
  );
}

export default function CustomerPage() {
  return (
    <Suspense
      fallback={
        <div className="p-10">
          Loading...
        </div>
      }
    >
      <CustomerDetails />
    </Suspense>
  );
}
