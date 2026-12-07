'use client';

import NavBar from '../../components/NavBar';

export default function ImportCentre() {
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

            <p className="mb-4">
              Upload CSV file containing customers.
            </p>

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
              className="border p-2 w-full"
            />
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-2">
              Vehicle Import
            </h2>

            <p className="mb-4">
              Upload CSV file containing vehicles.
            </p>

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
              className="border p-2 w-full"
            />
          </div>

        </div>

      </main>
    </>
  );
}
