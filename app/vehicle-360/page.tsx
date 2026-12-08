'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';
import { apiFetchJson } from '../../lib/apiJson';

export default function Vehicle360() {
  const [vehicles, setVehicles] =
    useState<any[]>([]);

  useEffect(() => {
    apiFetchJson(
      'https://dealer-erp-production.up.railway.app/vehicles'
    )
      
      .then(setVehicles);
  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Vehicle 360
        </h1>

        <div className="space-y-4">

          {vehicles.map((v) => (

            <Link
              key={v.id}
              href={`/vehicles/${v.id}`}
              className="block bg-white p-6 rounded shadow hover:shadow-lg hover:bg-slate-50"
            >

              <div className="flex justify-between">

                <div>

                  <h2 className="font-bold text-lg text-blue-600">
                    {v.stock_no}
                  </h2>

                  <p>
                    Plate: {v.registration_no}
                  </p>

                  <p>
                    Status: {v.status}
                  </p>

                </div>

                <div className="text-right">

                  <div className="text-sm text-gray-500">
                    View Vehicle 360
                  </div>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </main>
    </>
  );
}
