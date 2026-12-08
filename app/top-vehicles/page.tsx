'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';
import { apiFetchJson } from '../../lib/apiJson';

export default function TopVehicles() {
  const [data, setData] =
    useState<any[]>([]);

  useEffect(() => {
    apiFetchJson(
      'https://dealer-erp-production.up.railway.app/reports/top-vehicles'
    )
      
      .then(setData);
  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Top Vehicles
        </h1>

        <div className="space-y-4">

          {data.map((v, index) => (

            <div
              key={index}
              className="bg-white p-6 rounded shadow"
            >

              <div className="flex justify-between mb-4">

                <h2 className="text-xl font-bold">
                  #{index + 1} {v.stock_no}
                </h2>

                <div className="font-bold text-green-600">
                  RM {v.profit}
                </div>

              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

                <div>
                  Plate
                  <div className="font-bold">
                    {v.registration_no}
                  </div>
                </div>

                <div>
                  Investment
                  <div className="font-bold">
                    RM {v.investment}
                  </div>
                </div>

                <div>
                  Sale
                  <div className="font-bold">
                    RM {v.sale}
                  </div>
                </div>

                <div>
                  Profit
                  <div className="font-bold text-green-600">
                    RM {v.profit}
                  </div>
                </div>

                <div>
                  Margin
                  <div className="font-bold">
                    {v.margin}%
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
