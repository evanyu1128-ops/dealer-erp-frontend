'use client';

import { useParams } from 'next/navigation';
import { useEffect,useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function DealWorkspace() {

  const params = useParams();

  const [data,setData] =
    useState<any>(null);

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/customers/${params.customerId}/timeline`,
      {
        headers:{
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then(async r => {
  const text = await r.text();

  if (!r.ok) {
    throw new Error(
      `API ${r.status}: ${text.slice(0, 300)}`
    );
  }

  if (!text.trim()) {
    throw new Error('Empty API response');
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new Error('Invalid API JSON response');
  }
})
      .then(setData);

  }, [params]);

  if (!data)
    return (
      <div className="p-10">
        Loading...
      </div>
    );

  const customer =
    data.customer;

  const revenue =
    data.invoices?.reduce(
      (sum:any,i:any)=>
        sum +
        Number(
          i.invoice_amount || 0,
        ),
      0,
    ) || 0;

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">

        <h1 className="text-4xl font-bold mb-6">
          Deal Workspace
        </h1>

        <div className="bg-white p-6 rounded shadow mb-6">

          <h2 className="text-2xl font-bold">
            {customer.customer_code}
          </h2>

          <p>
            {customer.name}
          </p>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">

          <div className="bg-white p-6 rounded shadow">
            <div>Revenue</div>
            <div className="text-2xl font-bold">
              RM {revenue}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Quotations</div>
            <div className="text-2xl font-bold">
              {data.quotations.length}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Bookings</div>
            <div className="text-2xl font-bold">
              {data.bookings.length}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Invoices</div>
            <div className="text-2xl font-bold">
              {data.invoices.length}
            </div>
          </div>

        </div>

      </main>
    </>
  );
}
