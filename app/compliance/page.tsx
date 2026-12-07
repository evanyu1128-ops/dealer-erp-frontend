'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';

export default function ComplianceDashboard() {

  const [insurance,setInsurance] =
    useState<any[]>([]);

  useEffect(() => {
    fetch(
      'http://localhost:3002/compliance/insurance'
    )
      .then(r => r.json())
      .then(setInsurance);
  }, []);

  const total =
    insurance.length;

  const expiring30 =
    insurance.filter((r:any) => {

      const days =
        Math.ceil(
          (
            new Date(r.expiry_date).getTime() -
            Date.now()
          ) /
          86400000
        );

      return days <= 30;

    }).length;

  const expiring90 =
    insurance.filter((r:any) => {

      const days =
        Math.ceil(
          (
            new Date(r.expiry_date).getTime() -
            Date.now()
          ) /
          86400000
        );

      return days <= 90;

    }).length;

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-8">
          Compliance Dashboard
        </h1>

        <div className="grid grid-cols-4 gap-4">

          <div className="bg-white shadow rounded p-6">
            <div className="text-sm text-gray-500">
              Total Insurance
            </div>
            <div className="text-4xl font-bold">
              {total}
            </div>
          </div>

          <div className="bg-green-100 shadow rounded p-6">
            <div className="text-sm">
              Active
            </div>
            <div className="text-4xl font-bold">
              {total - expiring90}
            </div>
          </div>

          <div className="bg-yellow-100 shadow rounded p-6">
            <div className="text-sm">
              Expiring ≤ 90 Days
            </div>
            <div className="text-4xl font-bold">
              {expiring90}
            </div>
          </div>

          <div className="bg-red-100 shadow rounded p-6">
            <div className="text-sm">
              Expiring ≤ 30 Days
            </div>
            <div className="text-4xl font-bold">
              {expiring30}
            </div>
          </div>

        </div>

      </main>

    </>
  );
}
