'use client';

import { useEffect,useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function Vehicle360() {

  const [vehicles,setVehicles] =
    useState<any[]>([]);

  useEffect(() => {

    apiFetch(
      'https://dealer-erp-production.up.railway.app/vehicles'
    )
      .then(r => r.json())
      .then(setVehicles);

  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-8">
          Vehicle 360
        </h1>

        {vehicles.map((v)=>(
          <div
            key={v.id}
            className="bg-white p-6 rounded shadow mb-4"
          >
            <h2 className="font-bold">
              {v.stock_no}
            </h2>

            <p>
              Plate:
              {v.registration_no}
            </p>

            <p>
              Status:
              {v.status}
            </p>

          </div>
        ))}

      </main>
    </>
  );
}
