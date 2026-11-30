'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import NavBar from '../../../components/NavBar';

function CustomerTimeline() {

  const params = useParams();

  const [data,setData] =
    useState<any>(null);

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/customers/${params.id}/timeline`,
      {
        headers:{
          Authorization:`Bearer ${token}`,
        },
      },
    )
      .then(r => r.json())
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
      (sum:any,i:any) =>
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

        <div className="flex justify-between items-center mb-6">

          <div>

            <h1 className="text-4xl font-bold">
              {customer.customer_code}
            </h1>

            <h2 className="text-2xl">
              {customer.name}
            </h2>

          </div>

          <a
            href={`/customers/edit/${params.id}`}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Edit Customer
          </a>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">

          <a href="#quotations"
             className="bg-white p-6 rounded shadow hover:bg-blue-50">
            <div>Revenue</div>
            <div className="text-2xl font-bold">
              RM {revenue}
            </div>
          </a>

          <a href="#quotations"
             className="bg-white p-6 rounded shadow hover:bg-blue-50">
            <div>Quotations</div>
            <div className="text-2xl font-bold">
              {data.quotations?.length || 0}
            </div>
          </a>

          <a href="#bookings"
             className="bg-white p-6 rounded shadow hover:bg-blue-50">
            <div>Bookings</div>
            <div className="text-2xl font-bold">
              {data.bookings?.length || 0}
            </div>
          </a>

          <a href="#salesorders"
             className="bg-white p-6 rounded shadow hover:bg-blue-50">
            <div>Sales Orders</div>
            <div className="text-2xl font-bold">
              {data.salesOrders?.length || 0}
            </div>
          </a>

          <a href="#invoices"
             className="bg-white p-6 rounded shadow hover:bg-blue-50">
            <div>Invoices</div>
            <div className="text-2xl font-bold">
              {data.invoices?.length || 0}
            </div>
          </a>

          <a href="#deliveries"
             className="bg-white p-6 rounded shadow hover:bg-blue-50">
            <div>Deliveries</div>
            <div className="text-2xl font-bold">
              {data.deliveries?.length || 0}
            </div>
          </a>

        </div>

        <div id="quotations" className="bg-white p-6 rounded shadow mb-4">
          <h3 className="font-bold mb-3">
            Quotations
          </h3>

          {data.quotations?.map((q:any)=>(
            <Link
              key={q.id}
              href={`/quotations/${q.id}`}
              className="block border-b py-2 hover:bg-blue-50"
            >
              <div>{q.quotation_no}</div>
              <div>RM {q.selling_price}</div>
              <div>{q.status}</div>
            </Link>
          ))}
        </div>

        <div id="bookings" className="bg-white p-6 rounded shadow mb-4">
          <h3 className="font-bold mb-3">
            Bookings
          </h3>

          {data.bookings?.map((b:any)=>(
            <Link
              key={b.id}
              href={`/bookings/${b.id}`}
              className="block border-b py-2 hover:bg-blue-50"
            >
              <div>{b.booking_no}</div>
              <div>RM {b.booking_amount}</div>
            </Link>
          ))}
        </div>

        <div id="salesorders" className="bg-white p-6 rounded shadow mb-4">
          <h3 className="font-bold mb-3">
            Sales Orders
          </h3>

          {data.salesOrders?.map((s:any)=>(
            <Link
              key={s.id}
              href={`/sales-orders/${s.id}`}
              className="block border-b py-2 hover:bg-blue-50"
            >
              <div>{s.sales_order_no}</div>
              <div>RM {s.selling_price}</div>
            </Link>
          ))}
        </div>

        <div id="invoices" className="bg-white p-6 rounded shadow mb-4">
          <h3 className="font-bold mb-3">
            Invoices
          </h3>

          {data.invoices?.map((i:any)=>(
            <Link
              key={i.id}
              href={`/invoices/${i.id}`}
              className="block border-b py-2 hover:bg-blue-50"
            >
              <div>{i.invoice_no}</div>
              <div>RM {i.invoice_amount}</div>
            </Link>
          ))}
        </div>

        <div id="deliveries" className="bg-white p-6 rounded shadow mb-4">
          <h3 className="font-bold mb-3">
            Deliveries
          </h3>

          {data.deliveries?.map((d:any)=>(
            <Link
              key={d.id}
              href={`/deliveries/${d.id}`}
              className="block border-b py-2 hover:bg-blue-50"
            >
              <div>{d.delivery_no}</div>
            </Link>
          ))}
        </div>

      </main>
    </>
  );
}

export default function CustomerPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading...</div>}>
      <CustomerTimeline />
    </Suspense>
  );
}
