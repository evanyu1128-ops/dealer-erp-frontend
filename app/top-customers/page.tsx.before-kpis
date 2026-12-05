'use client';

import { useEffect,useState } from 'react';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function TopCustomers() {

  const [data,setData] =
    useState<any[]>([]);

  useEffect(() => {

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/top-customers'
    )
      .then(r => r.json())
      .then(setData);

  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-8">
          Top Customers
        </h1>

        {data.map((c,index)=>(
          <div
            key={index}
            className="bg-white p-6 rounded shadow mb-4"
          >
            <h2 className="font-bold">
              #{index + 1}
              {' '}
              {c.customer_code}
            </h2>

            <p>{c.name}</p>

            <p>
              Revenue:
              RM {c.revenue}
            </p>

            <p>
              Outstanding:
              RM {c.outstanding}
            </p>

            <p>
              Collection:
              {c.collectionRate}%
            </p>

          </div>
        ))}

      </main>
    </>
  );
}
