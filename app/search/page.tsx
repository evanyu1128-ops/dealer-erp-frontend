'use client';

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
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Universal Search
      </h1>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="BLA1234, CUST0001, INV0001..."
        className="border rounded p-3 w-full"
      />

      {data && (

        <div className="mt-6 space-y-6">

          <div>
            <h2 className="font-bold">
              Vehicles
            </h2>

            {data.vehicles?.map((v:any)=>(
              <div
                key={v.id}
                className="border p-3 rounded mt-2"
              >
                {v.registration_no} | {v.stock_no}
              </div>
            ))}
          </div>

          <div>
            <h2 className="font-bold">
              Customers
            </h2>

            {data.customers?.map((c:any)=>(
              <div
                key={c.id}
                className="border p-3 rounded mt-2"
              >
                {c.customer_code} | {c.name}
              </div>
            ))}
          </div>

          <div>
            <h2 className="font-bold">
              Invoices
            </h2>

            {data.invoices?.map((i:any)=>(
              <div
                key={i.id}
                className="border p-3 rounded mt-2"
              >
                {i.invoice_no}
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
