'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';

export default function Dashboard() {

  const [data, setData] = useState<any>();

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      'https://dealer-erp-production.up.railway.app/reports/management-dashboard',
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setData);

  }, []);

  if (!data)
    return (
      <div className="p-10">
        Loading dashboard...
      </div>
    );

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">

        <h1 className="text-4xl font-bold mb-8">
          Wangsa Auto Trading ERP
        </h1>

        <div className="grid grid-cols-2 gap-4 max-w-3xl">

          <div className="bg-white p-6 rounded shadow">
            <h2>Vehicles Purchased</h2>
            <p className="text-3xl">
              {data.vehicles_purchased}
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2>Vehicles Delivered</h2>
            <p className="text-3xl">
              {data.vehicles_delivered}
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2>Purchase Cost</h2>
            <p className="text-3xl">
              RM {data.purchase_cost}
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2>Gross Profit</h2>
            <p className="text-3xl text-green-600">
              RM {data.gross_profit}
            </p>
          </div>

        </div>

      </main>
    </>
  );
}
