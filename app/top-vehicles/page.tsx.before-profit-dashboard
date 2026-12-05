'use client';

import { useEffect,useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function TopVehicles() {

  const [data,setData] =
    useState<any[]>([]);

  useEffect(() => {

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/top-vehicles'
    )
      .then(r => r.json())
      .then(setData);

  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-8">
          Top Vehicles
        </h1>

        {data.map((v,index)=>(
          <div
            key={index}
            className="bg-white p-6 rounded shadow mb-4"
          >
            <h2 className="font-bold">
              #{index + 1}
              {' '}
              {v.stock_no}
            </h2>

            <p>
              Plate:
              {v.registration_no}
            </p>

            <p>
              Profit:
              RM {v.profit}
            </p>

            <p>
              Margin:
              {v.margin}%
            </p>

          </div>
        ))}

      </main>
    </>
  );
}
