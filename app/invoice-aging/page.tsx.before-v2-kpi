'use client';

import { useEffect,useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function InvoiceAging() {

  const [data,setData] =
    useState<any>(null);

  useEffect(() => {

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/invoice-aging'
    )
      .then(r => r.json())
      .then(setData);

  }, []);

  if (!data)
    return <div className="p-10">Loading...</div>;

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-8">
          Invoice Aging
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <div className="bg-white p-6 rounded shadow">
            <div>0-30 Days</div>
            <div className="font-bold">
              RM {data.aging0_30}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>31-60 Days</div>
            <div className="font-bold">
              RM {data.aging31_60}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>61-90 Days</div>
            <div className="font-bold">
              RM {data.aging61_90}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>90+ Days</div>
            <div className="font-bold text-red-600">
              RM {data.aging90plus}
            </div>
          </div>

        </div>

      </main>
    </>
  );
}
