'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (!query.trim()) {
      setData(null);
      return;
    }

    const timer = setTimeout(async () => {
      const res = await fetch(
        `http://localhost:3002/search?q=${encodeURIComponent(query)}`
      );

      const json = await res.json();

      setData(json);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="p-6 max-w-7xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Universal Search
      </h1>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Vehicle, Customer, Invoice..."
        className="border rounded-lg p-4 w-full mb-6"
      />

      {data && (

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div>
            <h2 className="font-bold text-lg mb-3">
              Vehicles
            </h2>

            {data.vehicles?.map((v:any)=>(
              <Link
                key={v.id}
                href={`/vehicles/${v.id}`}
              >
                <div className="border rounded p-4 mb-2 hover:bg-gray-50 cursor-pointer">
                  <div className="font-semibold">
                    {v.registration_no}
                  </div>
                  <div className="text-sm text-gray-500">
                    {v.stock_no}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div>
            <h2 className="font-bold text-lg mb-3">
              Customers
            </h2>

            {data.customers?.map((c:any)=>(
              <Link
                key={c.id}
                href={`/customers/${c.id}`}
              >
                <div className="border rounded p-4 mb-2 hover:bg-gray-50 cursor-pointer">
                  <div className="font-semibold">
                    {c.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {c.customer_code}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div>
            <h2 className="font-bold text-lg mb-3">
              Quotations
            </h2>

            {data.quotations?.map((q:any)=>(
              <Link
                key={q.id}
                href={`/quotations/${q.id}`}
              >
                <div className="border rounded p-4 mb-2 hover:bg-gray-50 cursor-pointer">
                  <div className="font-semibold">
                    {q.quotation_no}
                  </div>
                  <div className="text-sm text-gray-500">
                    {q.status}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div>
            <h2 className="font-bold text-lg mb-3">
              Bookings
            </h2>

            {data.bookings?.map((b:any)=>(
              <Link
                key={b.id}
                href={`/bookings/${b.id}`}
              >
                <div className="border rounded p-4 mb-2 hover:bg-gray-50 cursor-pointer">
                  <div className="font-semibold">
                    {b.booking_no}
                  </div>
                  <div className="text-sm text-gray-500">
                    {b.status}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div>
            <h2 className="font-bold text-lg mb-3">
              Sales Orders
            </h2>

            {data.salesOrders?.map((so:any)=>(
              <Link
                key={so.id}
                href={`/sales-orders/${so.id}`}
              >
                <div className="border rounded p-4 mb-2 hover:bg-gray-50 cursor-pointer">
                  <div className="font-semibold">
                    {so.sales_order_no}
                  </div>
                  <div className="text-sm text-gray-500">
                    {so.status}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div>
            <h2 className="font-bold text-lg mb-3">
              Invoices
            </h2>

            {data.invoices?.map((i:any)=>(
              <Link
                key={i.id}
                href={`/invoices/${i.id}`}
              >
                <div className="border rounded p-4 mb-2 hover:bg-gray-50 cursor-pointer">
                  <div className="font-semibold">
                    {i.invoice_no}
                  </div>
                  <div className="text-sm text-gray-500">
                    {i.status}
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>

      )}

    </div>
  );
}
