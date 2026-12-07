'use client';

import Link from 'next/link';
import NavBar from '../../components/NavBar';

export default function ComplianceDashboard() {

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-8">
          Compliance Centre
        </h1>

        <div className="grid grid-cols-3 gap-6">

          <Link
            href="/compliance/insurance"
            className="bg-white shadow rounded p-6 hover:bg-zinc-50"
          >
            <div className="text-2xl font-bold">
              Insurance
            </div>
            <div className="text-gray-500 mt-2">
              Insurance Registry
            </div>
          </Link>

          <Link
            href="/compliance/road-tax"
            className="bg-white shadow rounded p-6 hover:bg-zinc-50"
          >
            <div className="text-2xl font-bold">
              Road Tax
            </div>
            <div className="text-gray-500 mt-2">
              JPJ Road Tax Registry
            </div>
          </Link>

          <Link
            href="/compliance/puspakom"
            className="bg-white shadow rounded p-6 hover:bg-zinc-50"
          >
            <div className="text-2xl font-bold">
              PUSPAKOM
            </div>
            <div className="text-gray-500 mt-2">
              Inspection Registry
            </div>
          </Link>

        </div>

      </main>
    </>
  );
}
