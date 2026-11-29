'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function Dashboard() {
  const [report, setReport] =
    useState<any>(null);

  const [vehicles, setVehicles] =
    useState<any[]>([]);

  const [jobs, setJobs] =
    useState<any[]>([]);

  const [quotations, setQuotations] =
    useState<any[]>([]);

  useEffect(() => {

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/management-dashboard',
    )
      .then((r) => r.json())
      .then(setReport)
      .catch(console.error);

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
      )
      .catch(console.error);

    apiFetch(
      'https://dealer-erp-production.up.railway.app/job-cards',
    )
      .then((r) => r.json())
      .then((data) =>
        setJobs(
          Array.isArray(data)
            ? data
            : [],
        ),
      )
      .catch(console.error);

    apiFetch(
      'https://dealer-erp-production.up.railway.app/quotations',
    )
      .then((r) => r.json())
      .then((data) =>
        setQuotations(
          Array.isArray(data)
            ? data
            : [],
        ),
      )
      .catch(console.error);

  }, []);

  if (!report)
    return (
      <div className="p-10">
        Loading dashboard...
      </div>
    );

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Wangsa Auto Trading ERP
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

          <Link
            href="/vehicles"
            className="bg-white p-6 rounded-lg border border-gray-200 shadow-md hover:bg-blue-50"
          >
            <h2 className="font-bold">
              Vehicles
            </h2>

            <p className="text-4xl">
              {vehicles.length}
            </p>
          </Link>

          <Link
            href="/workshop"
            className="bg-white p-6 rounded-lg border border-gray-200 shadow-md hover:bg-blue-50"
          >
            <h2 className="font-bold">
              Workshop Jobs
            </h2>

            <p className="text-4xl">
              {jobs.length}
            </p>
          </Link>

          <Link
            href="/sales"
            className="bg-white p-6 rounded-lg border border-gray-200 shadow-md hover:bg-blue-50"
          >
            <h2 className="font-bold">
              Quotations
            </h2>

            <p className="text-4xl">
              {quotations.length}
            </p>
          </Link>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-bold">
              Purchase Cost
            </h2>

            <p className="text-2xl">
              RM {report.purchase_cost}
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-bold">
              Gross Profit
            </h2>

            <p className="text-2xl text-green-600">
              RM {report.gross_profit}
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-bold">
              Vehicles Delivered
            </h2>

            <p className="text-4xl">
              {report.vehicles_delivered}
            </p>
          </div>

        </div>

      </main>
    </>
  );
}
