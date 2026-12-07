'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function InsurancePage() {

  const [records,setRecords] =
    useState<any[]>([]);

  useEffect(()=>{

    const stored =
      localStorage.getItem(
        'insurance-records'
      );

    if(stored){
      setRecords(
        JSON.parse(stored)
      );
    }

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
                  Vehicle
                </th>

                <th className="text-left p-2">
                  Provider
                </th>

                <th className="text-left p-2">
                  Policy No
                </th>

                <th className="text-left p-2">
                  Expiry
                </th>

                <th className="text-left p-2">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {records.length === 0 ? (

                <tr>
                  <td className="p-2">
                    No records
                  </td>
                </tr>

              ) : records.map((r,i)=>(

                <tr key={i}>

                  <td className="p-2">
                    {r.vehicle}
                  </td>

                  <td className="p-2">
                    {r.provider}
                  </td>

                  <td className="p-2">
                    {r.policyNo}
                  </td>

                  <td className="p-2">
                    {r.expiry}
                  </td>

                  <td className="p-2">
                    ACTIVE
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
