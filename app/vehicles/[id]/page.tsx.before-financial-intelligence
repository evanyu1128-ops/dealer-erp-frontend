'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import NavBar from '../../../components/NavBar';

function VehicleDetails() {
  const params = useParams();

  const [data, setData] =
    useState<any>(null);

  useEffect(() => {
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
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-4xl font-bold">
            {data.stock_no || data.vehicle}
          </h1>

          <a
            href={`/vehicles/edit/${params.id}`}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Edit Vehicle
          </a>

        </div>

        <div className="bg-white p-6 rounded shadow mb-8">

          <h2 className="text-xl font-bold mb-4">
            Vehicle Information
          </h2>

          <p>
            Stock No:
            {' '}
            {data.stock_no || '-'}
          </p>

          <p>
            Plate:
            {' '}
            {data.registration_no || '-'}
          </p>

          <p>
            Engine:
            {' '}
            {data.engine_no || '-'}
          </p>

          <p>
            Chassis:
            {' '}
            {data.chassis_no || '-'}
          </p>

          <p>
            Year:
            {' '}
            {data.year || '-'}
          </p>

          <p>
            Status:
            {' '}
            {data.status || '-'}
          </p>

          <p>
            Source:
            {' '}
            {data.source || '-'}
          </p>

          <p>
            Seller:
            {' '}
            {data.seller_name || '-'}
          </p>

        </div>

        <div className="bg-white p-6 rounded shadow mb-8">

          <h2 className="text-xl font-bold mb-4">
            Vehicle Journey
          </h2>

          <div className="space-y-3">

            {data.status_history?.map(
              (
                status:any,
                index:number,
              ) => (
                <div
                  key={index}
                  className="border-l-4 border-blue-500 pl-4 py-1"
                >
                  Step {index + 1}
                  {' - '}
                  {status}
                </div>
              ),
            )}

          </div>

        </div>

        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-xl font-bold mb-4">
            Financial Summary
          </h2>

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
    </>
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
