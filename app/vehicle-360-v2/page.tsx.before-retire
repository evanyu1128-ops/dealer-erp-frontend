'use client';

import { useEffect,useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function Vehicle360V2() {

  const [data,setData] =
    useState<any[]>([]);

  useEffect(() => {

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/deal-engine'
    )
      .then(r => r.json())
      .then(setData);

  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-8">
          Vehicle 360
        </h1>

        {data.map((d,index)=>(
          <div
            key={index}
            className="bg-white p-6 rounded shadow mb-4"
          >
            <h2 className="text-xl font-bold">
              {d.stock_no}
            </h2>

            <p>QT: {d.quotation_no}</p>
            <p>BK: {d.booking_no}</p>
            <p>SO: {d.sales_order_no}</p>
            <p>INV: {d.invoice_no}</p>
            <p>DO: {d.delivery_no}</p>

            <p>Paid: RM {d.paid}</p>

            <p>
              Outstanding:
              RM {d.outstanding}
            </p>

            <p>
              Current Stage:
              {d.stage}
            </p>

          </div>
        ))}

      </main>
    </>
  );
}
