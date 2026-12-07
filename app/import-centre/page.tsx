'use client';

import { useState } from 'react';
import NavBar from '../../components/NavBar';

export default function ImportCentre() {
  const [customerFile, setCustomerFile] = useState<File | null>(null);
  const [vehicleFile, setVehicleFile] = useState<File | null>(null);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Import Centre
        </h1>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white p-6 rounded shadow">

            <h2 className="text-xl font-bold mb-2">
              Customer Import
            </h2>

            <a
              href="/import-templates/customer-template.csv"
              download
              className="text-blue-600 underline block mb-4"
            >
              Download Customer Template
            </a>

            <input
              type="file"
              accept=".csv,.xlsx"
              onChange={(e) =>
                setCustomerFile(
                  e.target.files?.[0] || null
                )
              }
              className="border p-2 w-full"
            />

            {customerFile && (
              <div className="mt-4 bg-green-50 p-3 rounded">
                Selected:
                {' '}
                <b>{customerFile.name}</b>
              </div>
            )}

            <button
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Preview Import
            </button>

          </div>

          <div className="bg-white p-6 rounded shadow">

            <h2 className="text-xl font-bold mb-2">
              Vehicle Import
            </h2>

            <a
              href="/import-templates/vehicle-template.csv"
              download
              className="text-blue-600 underline block mb-4"
            >
              Download Vehicle Template
            </a>

            <input
              type="file"
              accept=".csv,.xlsx"
              onChange={(e) =>
                setVehicleFile(
                  e.target.files?.[0] || null
                )
              }
              className="border p-2 w-full"
            />

            {vehicleFile && (
              <div className="mt-4 bg-green-50 p-3 rounded">
                Selected:
                {' '}
                <b>{vehicleFile.name}</b>
              </div>
            )}

            <button
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Preview Import
            </button>

          </div>

        </div>

        <div className="mt-10 bg-yellow-50 border border-yellow-300 rounded p-4">

          <h3 className="font-bold mb-2">
            Planned Validation Engine
          </h3>

          <ul className="list-disc ml-6 space-y-1">
            <li>Preview rows before import</li>
            <li>Duplicate detection</li>
            <li>Required field validation</li>
            <li>Import batch tracking</li>
            <li>Rollback import batch</li>
            <li>CSV and XLSX support</li>
          </ul>

        </div>

      </main>
    </>
  );
}
