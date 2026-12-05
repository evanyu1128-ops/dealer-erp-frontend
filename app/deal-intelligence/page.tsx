'use client';

import Link from 'next/link';
import NavBar from '../../components/NavBar';

export default function DealIntelligence() {
  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Deal Intelligence
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <Link
            href="/deal-engine"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            <h2 className="font-bold text-xl mb-2">
              Deal Engine
            </h2>

            <p>
              Profitability, margins, stock age,
              outstanding balances and lifecycle stage.
            </p>
          </Link>

          <Link
            href="/vehicle-360"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            <h2 className="font-bold text-xl mb-2">
              Vehicle 360
            </h2>

            <p>
              Full vehicle lifecycle and profitability.
            </p>
          </Link>

          <Link
            href="/customer-360"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            <h2 className="font-bold text-xl mb-2">
              Customer 360
            </h2>

            <p>
              Customer revenue, collections and journey.
            </p>
          </Link>

        </div>

      </main>
    </>
  );
}
