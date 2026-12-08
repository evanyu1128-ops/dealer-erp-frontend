'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function InsurancePage() {

  const [records,setRecords] =
    useState<any[]>([]);

  useEffect(() => {
    fetch(
      'http://localhost:3002/compliance/insurance'
    )
      
      .then(r => r.json())
 .then(setRecords);
  }, []);

  function daysRemaining(
    expiryDate:string,
  ) {
    const expiry =
      new Date(expiryDate);

    const today =
      new Date();

    return Math.ceil(
      (
        expiry.getTime() -
        today.getTime()
      ) /
      (1000 * 60 * 60 * 24)
    );
  }

  function badgeColour(
    days:number,
  ) {
    if (days <= 30)
      return 'bg-red-100 text-red-700';

    if (days <= 90)
      return 'bg-yellow-100 text-yellow-700';

    return 'bg-green-100 text-green-700';
  }

  return (
    <>
      <NavBar />

      <main className="p-10">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-4xl font-bold">
            Insurance Registry
          </h1>

          <a
            href="/compliance/insurance/new"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + New Insurance
          </a>

        </div>

        <div className="bg-white rounded shadow p-6">

          <table className="min-w-full">

            <thead>

              <tr>
                <th className="text-left p-2">
                  Provider
                </th>

                <th className="text-left p-2">
                  Reference
                </th>

                <th className="text-left p-2">
                  Expiry Date
                </th>

                <th className="text-left p-2">
                  Days Left
                </th>

                <th className="text-left p-2">
                  Status
                </th>
              </tr>

            </thead>

            <tbody>

              {records.length === 0 ? (

                <tr>
                  <td
                    colSpan={5}
                    className="p-2"
                  >
                    No Records
                  </td>
                </tr>

              ) : records.map((r:any) => {

                const days =
                  daysRemaining(
                    r.expiry_date
                  );

                return (

                  <tr
                    key={r.id}
                    className="border-t"
                  >

                    <td className="p-2">
                      {r.provider}
                    </td>

                    <td className="p-2">
                      {r.reference_no}
                    </td>

                    <td className="p-2">
                      {
                        new Date(
                          r.expiry_date
                        ).toLocaleDateString()
                      }
                    </td>

                    <td className="p-2">
                      <span
                        className={
                          `px-2 py-1 rounded ${badgeColour(days)}`
                        }
                      >
                        {days}
                      </span>
                    </td>

                    <td className="p-2">
                      {r.status}
                    </td>

                  </tr>

                );

              })}

            </tbody>

          </table>

        </div>

      </main>

    </>
  );
}
