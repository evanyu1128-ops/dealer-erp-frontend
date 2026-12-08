'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';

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

    const token =
      localStorage.getItem('token');

    fetch(
      'https://dealer-erp-production.up.railway.app/reports/management-dashboard',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setReport);

    fetch(
      'https://dealer-erp-production.up.railway.app/vehicles',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setVehicles);

    fetch(
      'https://dealer-erp-production.up.railway.app/job-cards',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setJobs);

    fetch(
      'https://dealer-erp-production.up.railway.app/quotations',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((r) => r.json())
      .then(setQuotations);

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

      <main className="p-10 min-h-screen bg-gray-100">

        <h1 className="text-4xl font-bold mb-8">
          Wangsa Auto Trading ERP
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

          <div className="bg-white p-6 rounded shadow">
            <h2 className="font-bold">
              Vehicles
            </h2>

            <p className="text-4xl">
              {vehicles.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="font-bold">
              Workshop Jobs
            </h2>

            <p className="text-4xl">
              {jobs.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="font-bold">
              Quotations
            </h2>

            <p className="text-4xl">
              {quotations.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="font-bold">
              Purchase Cost
            </h2>

            <p className="text-2xl">
              RM {report.purchase_cost}
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="font-bold">
              Gross Profit
            </h2>

            <p className="text-2xl text-green-600">
              RM {report.gross_profit}
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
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
