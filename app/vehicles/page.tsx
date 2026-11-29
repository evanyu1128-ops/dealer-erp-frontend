'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import StatusBadge from '../../components/StatusBadge';
import { apiFetch } from '../../lib/api';

export default function VehiclesPage() {

  const [vehicles,setVehicles] =
    useState<any[]>([]);

  const [search,setSearch] =
    useState('');

  useEffect(() => {

    apiFetch(
      'https://dealer-erp-production.up.railway.app/vehicles',
    )
      .then((r) => r.json())
      .then((data) =>
        setVehicles(
          Array.isArray(data)
            ? data
            : [],
        ),
      );

  }, []);

  const filtered =
    vehicles.filter((v) =>
      (
        v.stock_no +
        ' ' +
        (v.registration_no || '')
      )
        .toLowerCase()
        .includes(
          search.toLowerCase(),
        ),
    );

  return (
    <>
      <NavBar />

      <main className="min-h-screen bg-gray-100 p-10">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-4xl font-bold">
            Vehicles
          </h1>

          <Link
            href="/vehicles/new"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + New Vehicle
          </Link>

        </div>

        <input
          className="border p-2 w-full mb-6 rounded"
          placeholder="Search Stock No or Plate..."
          value={search}
          onChange={(e)=>
            setSearch(e.target.value)
          }
        />

        <div className="space-y-4">

          {filtered.map((v)=>(
            <Link
              href={`/vehicles/${v.id}`}
              key={v.id}
              className="block"
            >

              <div className="bg-white rounded shadow p-6 hover:bg-blue-50">

                <div className="flex justify-between">

                  <div>

                    <div className="text-xl font-bold text-blue-600">
                      {v.stock_no}
                    </div>

                    <p>
                      Plate:
                      {' '}
                      {v.registration_no || '-'}
                    </p>

                    <p>
                      Chassis:
                      {' '}
                      {v.chassis_no}
                    </p>

                    <p>
                      Engine:
                      {' '}
                      {v.engine_no || '-'}
                    </p>

                    <p>
                      Year:
                      {' '}
                      {v.year || '-'}
                    </p>

                    <p>
                      Purchase:
                      RM {v.purchase_price ?? '-'}
                    </p>

                    <p>
                      Selling:
                      RM {v.selling_price ?? '-'}
                    </p>

                  </div>

                  <StatusBadge
                    status={v.status}
                  />

                </div>

              </div>

            </Link>
          ))}

        </div>

      </main>
    </>
  );
}
