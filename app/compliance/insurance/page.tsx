'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function InsurancePage() {

  const [records,setRecords] =
    useState<any[]>([]);

  useEffect(()=>{

    fetch(
      'https://dealer-erp-production.up.railway.app/compliance/insurance'
    )
    .then(r=>r.json())
    .then(setRecords);

  },[]);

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
                  Status
                </th>
              </tr>
            </thead>

            <tbody>

              {records.length===0 ? (

                <tr>
                  <td
                    colSpan={3}
                    className="p-2"
                  >
                    No Records
                  </td>
                </tr>

              ) : records.map((r:any)=>(

                <tr key={r.id}>

                  <td className="p-2">
                    {r.provider}
                  </td>

                  <td className="p-2">
                    {r.reference_no}
                  </td>

                  <td className="p-2">
                    {r.status}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </main>
    </>
  );
}
