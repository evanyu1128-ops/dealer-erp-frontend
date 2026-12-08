'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';
import { apiFetchJson } from '../../lib/apiJson';

export default function TopCustomers() {
  const [data, setData] =
    useState<any[]>([]);

  useEffect(() => {
    apiFetchJson(
      'https://dealer-erp-production.up.railway.app/reports/top-customers'
    )
      
      .then(setData);
  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Top Customers
        </h1>

        <div className="space-y-4">

          {data.map((c, index) => {

            const collectionRate =
              c.revenue > 0
                ? ((c.paid / c.revenue) * 100).toFixed(2)
                : '0';

            return (

              <div
                key={index}
                className="bg-white p-6 rounded shadow"
              >

                <div className="flex justify-between mb-4">

                  <div>

                    <h2 className="font-bold text-xl">
                      #{index + 1} {c.customer_code}
                    </h2>

                    <p>{c.name}</p>

                  </div>

                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

                  <div>
                    Revenue
                    <div className="font-bold">
                      RM {c.revenue}
                    </div>
                  </div>

                  <div>
                    Paid
                    <div className="font-bold text-green-600">
                      RM {c.paid}
                    </div>
                  </div>

                  <div>
                    Outstanding
                    <div className="font-bold text-red-600">
                      RM {c.outstanding}
                    </div>
                  </div>

                  <div>
                    Collection
                    <div className="font-bold">
                      {collectionRate}%
                    </div>
                  </div>

                  <div>
                    Invoices
                    <div className="font-bold">
                      {c.invoices}
                    </div>
                  </div>

                </div>

              </div>

            );
          })}

        </div>

      </main>
    </>
  );
}
