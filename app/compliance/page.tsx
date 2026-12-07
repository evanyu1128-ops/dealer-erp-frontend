'use client';

import Link from 'next/link';
import NavBar from '../../components/NavBar';

export default function CompliancePage() {
  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Compliance Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white p-6 rounded shadow">
            <div className="text-xl font-bold">
              Insurance Expiring
            </div>
            <div className="text-3xl font-bold text-red-600">
              0
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div className="text-xl font-bold">
              Road Tax Expiring
            </div>
            <div className="text-3xl font-bold text-orange-600">
              0
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div className="text-xl font-bold">
              PUSPAKOM Expiring
            </div>
            <div className="text-3xl font-bold text-yellow-600">
              0
            </div>
          </div>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <Link
            href="/compliance/insurance"
            className="bg-white p-6 rounded shadow hover:bg-blue-50"
          >
            Insurance Registry
          </Link>

          <Link
            href="/compliance/road-tax"
            className="bg-white p-6 rounded shadow hover:bg-blue-50"
          >
            Road Tax Registry
          </Link>

          <Link
            href="/compliance/puspakom"
            className="bg-white p-6 rounded shadow hover:bg-blue-50"
          >
            PUSPAKOM Registry
          </Link>

        </div>

      </main>
    </>
  );
}
