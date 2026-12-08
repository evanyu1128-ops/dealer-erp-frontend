'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';
import { apiFetchJson } from '../../lib/apiJson';

export default function DealEngine() {
  const [deals, setDeals] =
    useState<any[]>([]);

  useEffect(() => {
    apiFetchJson(
      'https://dealer-erp-production.up.railway.app/reports/deal-engine'
    )
      
      .then(setDeals);
  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Deal Intelligence Engine
        </h1>

        <div className="space-y-4">

          {deals.map((d, index) => (

            <div
              key={index}
              className="bg-white p-6 rounded shadow"
            >

              <div className="flex justify-between mb-2">

                <h2 className="text-xl font-bold">
                  {d.stock_no}
                </h2>

                <div className="font-semibold text-blue-600">
                  {d.stage}
                </div>

              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

                <div>
                  Customer: {d.customer || '-'}
                </div>

                <div>
                  Source: {d.source || '-'}
                </div>

                <div>
                  Plate: {d.registration_no || '-'}
                </div>

                <div>
                  Days In Stock: {d.days_in_stock}
                </div>

                <div>
                  Purchase: RM {d.purchase}
                </div>

                <div>
                  Labour: RM {d.labour}
                </div>

                <div>
                  Parts: RM {d.parts}
                </div>

                <div>
                  Investment: RM {d.investment}
                </div>

                <div>
                  Sale: RM {d.paid + d.outstanding}
                </div>

                <div>
                  Paid: RM {d.paid}
                </div>

                <div>
                  Outstanding: RM {d.outstanding}
                </div>

                <div className="font-bold text-green-600">
                  Profit: RM {d.profit}
                </div>

                <div className="font-bold">
                  Margin: {d.margin}%
                </div>

              </div>

            </div>

          ))}

        </div>

      </main>
    </>
  );
}
