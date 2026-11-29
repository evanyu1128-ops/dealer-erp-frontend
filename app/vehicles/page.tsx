'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import StatusBadge from '../../components/StatusBadge';

export default function VehiclesPage() {

  const [vehicles, setVehicles] =
    useState<any[]>([]);

  const [search, setSearch] =
    useState('');

  const [error, setError] =
    useState('');

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    if (!token) {

      window.location.href =
        '/login';

      return;
    }

    fetch(
      'https://dealer-erp-production.up.railway.app/vehicles',
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then(async (r) => {

        const data =
          await r.json();

        if (
          r.status === 401
        ) {

          localStorage.removeItem(
            'token',
          );

          window.location.href =
            '/login';

          return [];

        }

        return data;

      })
      .then((data) => {

        setVehicles(
          Array.isArray(data)
            ? data
            : [],
        );

      })
      .catch(() => {

        setError(
          'Unable to load vehicles',
        );

      });

  }, []);

  const filtered =
    vehicles.filter((v) =>
      v.stock_no
        ?.toLowerCase()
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

        {error && (

          <div className="mb-4 bg-red-100 text-red-700 p-4 rounded">

            {error}

          </div>

        )}

        <input
          className="border p-2 w-full mb-6 rounded"
          placeholder="Search Stock No..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value,
            )
          }
        />

        <div className="space-y-4">

          {filtered.map((v) => (

            <div
              key={v.id}
              className="bg-white rounded shadow p-6"
            >

              <div className="flex justify-between">

                <div className="text-xl font-bold text-blue-600">
                  {v.stock_no}
                </div>

                <StatusBadge
                  status={v.status}
                />

              </div>

              <p>
                Chassis:
                {v.chassis_no}
              </p>

              <p>
                Purchase Price:
                RM {v.purchase_price ?? '-'}
              </p>

              <p>
                Selling Price:
                RM {v.selling_price ?? '-'}
              </p>

            </div>

          ))}

        </div>

      </main>

    </>
  );
}
