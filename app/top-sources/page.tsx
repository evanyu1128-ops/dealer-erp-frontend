'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';
import { apiFetchJson } from '../../lib/apiJson';

export default function TopSources() {
  const [data, setData] =
    useState<any[]>([]);

  useEffect(() => {
    apiFetchJson(
      'https://dealer-erp-production.up.railway.app/reports/top-sources'
    )
      
      .then(setData);
  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Top Sources
        </h1>

        <div className="space-y-4">

          {data.map((s, index) => (

            <div
              key={index}
              className="bg-white p-6 rounded shadow"
            >

              <div className="flex justify-between mb-4">

                <h2 className="text-xl font-bold">
                  #{index + 1} {s.source}
                </h2>

                <div className="font-semibold">
                  {s.vehicles} Vehicles
                </div>

              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

                <div>
                  Source
                  <div className="font-bold">
                    {s.source}
                  </div>
                </div>

                <div>
                  Vehicles
                  <div className="font-bold">
                    {s.vehicles}
                  </div>
                </div>

                <div>
                  Purchase Cost
                  <div className="font-bold">
                    RM {s.purchaseCost}
                  </div>
                </div>

              </div>

            </div>

          ))}

        </div>

      </main>
    </>
  );
}
