'use client';

import { useEffect,useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function TopSources() {

  const [data,setData] =
    useState<any[]>([]);

  useEffect(() => {

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/top-sources'
    )
      .then(r => r.json())
      .then(setData);

  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-8">
          Top Sources
        </h1>

        {data.map((s,index)=>(
          <div
            key={index}
            className="bg-white p-6 rounded shadow mb-4"
          >
            <h2 className="font-bold">
              #{index + 1} {s.source}
            </h2>

            <p>
              Vehicles: {s.vehicles}
            </p>

            <p>
              Purchase Cost: RM {s.purchaseCost}
            </p>

          </div>
        ))}

      </main>
    </>
  );
}
