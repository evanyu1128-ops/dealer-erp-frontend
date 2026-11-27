'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

function VehicleDetails() {

  const params = useParams();

  const [data, setData] =
    useState<any>(null);

  useEffect(() => {

    if (!params?.id)
      return;

    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/reports/vehicle-dashboard/${params.id}`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setData);

  }, [params]);

  if (!data)
    return (
      <div className="p-10">
        Loading...
      </div>
    );

  return (
    <main className="p-10 min-h-screen bg-gray-100">

      <h1 className="text-4xl font-bold mb-6">
        Vehicle Details
      </h1>

      <div className="bg-white p-6 rounded shadow">

        <p>
          Vehicle: {data.vehicle}
        </p>

        <p>
          Source: {data.source}
        </p>

        <p>
          Purchase Price:
          RM {data.purchase_price}
        </p>

        <p>
          Labour Cost:
          RM {data.labour_cost}
        </p>

        <p>
          Parts Cost:
          RM {data.parts_cost}
        </p>

        <p>
          Total Cost:
          RM {data.total_cost}
        </p>

        <p>
          Sale Price:
          RM {data.sale_price}
        </p>

        <p className="text-green-600 font-bold">
          Gross Profit:
          RM {data.gross_profit}
        </p>

      </div>

    </main>
  );
}

export default function VehiclePage() {
  return (
    <Suspense
      fallback={
        <div className="p-10">
          Loading...
        </div>
      }
    >
      <VehicleDetails />
    </Suspense>
  );
}
