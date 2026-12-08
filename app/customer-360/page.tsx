'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';
import { apiFetchJson } from '../../lib/apiJson';

export default function Customer360() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    apiFetchJson(
      'https://dealer-erp-production.up.railway.app/customers'
    )
      
      .then(setCustomers);
  }, []);

  useEffect(() => {
    if (!selectedId) return;

    apiFetchJson(
      `https://dealer-erp-production.up.railway.app/reports/customer360/${selectedId}`
    )
      
      .then(setData);
  }, [selectedId]);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Customer 360
        </h1>

        <div className="bg-white p-6 rounded shadow mb-6">

          <label className="font-bold">
            Select Customer (dashboard loads automatically after selection)
          </label>

          <select
            className="border p-2 ml-4"
            value={selectedId}
            onChange={(e) =>
              setSelectedId(e.target.value)
            }
          >
            <option value="">
              Choose Customer
            </option>

            {customers.map((c) => (
              <option
                key={c.id}
                value={c.id}
              >
                {c.customer_code} - {c.name}
              </option>
            ))}
          </select>

        </div>

        {data && (

          <div className="bg-white p-6 rounded shadow">

            <h2 className="text-2xl font-bold mb-4">
              {data.customer_code} - {data.customer_name}
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

              <div>
                <b>Quotations</b>
                <br />
                {data.quotation_count}
              </div>

              <div>
                <b>Bookings</b>
                <br />
                {data.booking_count}
              </div>

              <div>
                <b>Sales Orders</b>
                <br />
                {data.sales_order_count}
              </div>

              <div>
                <b>Invoices</b>
                <br />
                {data.invoice_count}
              </div>

              <div>
                <b>Deliveries</b>
                <br />
                {data.delivery_count}
              </div>

              <div>
                <b>Revenue</b>
                <br />
                RM {data.revenue}
              </div>

              <div className="text-green-600 font-bold">
                <b>Paid</b>
                <br />
                RM {data.paid}
              </div>

              <div className="text-red-600 font-bold">
                <b>Outstanding</b>
                <br />
                RM {data.outstanding}
              </div>

            </div>

            <div className="mt-6 text-blue-600 font-bold">
              Collection Rate:
              {' '}
              {data.collection_rate}%
            </div>

          

<div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">

<div>
<h3 className="font-bold text-lg mb-2">
Recent Quotations
</h3>

{data.recent_quotations?.map((q:any)=>(
<div key={q.id}>
<a
className="text-blue-600 underline"
href={`/quotations/${q.id}`}
>
{q.no}
</a>
</div>
))}
</div>

<div>
<h3 className="font-bold text-lg mb-2">
Recent Bookings
</h3>

{data.recent_bookings?.map((b:any)=>(
<div key={b.id}>
<a
className="text-blue-600 underline"
href={`/bookings/${b.id}`}
>
{b.no}
</a>
</div>
))}
</div>

<div>
<h3 className="font-bold text-lg mb-2">
Recent Sales Orders
</h3>

{data.recent_sales_orders?.map((s:any)=>(
<div key={s.id}>
<a
className="text-blue-600 underline"
href={`/sales-orders/${s.id}`}
>
{s.no}
</a>
</div>
))}
</div>

<div>
<h3 className="font-bold text-lg mb-2">
Recent Invoices
</h3>

{data.recent_invoices?.map((i:any)=>(
<div key={i.id}>
<a
className="text-blue-600 underline"
href={`/invoices/${i.id}`}
>
{i.no}
</a>
</div>
))}
</div>

</div>


</div>

        )}

      </main>
    </>
  );
}
