'use client';

import { useState } from 'react';
import Papa from 'papaparse';
import NavBar from '../../components/NavBar';

export default function ImportCentre() {
  const [rows, setRows] = useState<any[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const previewFile = (
    file: File | undefined
  ) => {
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results: Papa.ParseResult<any>) => {

        const data =
          results.data as any[];

        setRows(data);

        if (data.length > 0) {

          const headers =
            Object.keys(data[0]);

          const requiredCustomer = [
            'customer_code',
            'name'
          ];

          const requiredVehicle = [
            'stock_no',
            'status'
          ];

          const errs:string[] = [];

          const customerMatch =
            requiredCustomer.every(
              h => headers.includes(h)
            );

          const vehicleMatch =
            requiredVehicle.every(
              h => headers.includes(h)
            );

          if (!customerMatch && !vehicleMatch) {
            errs.push(
              'Invalid template headers'
            );
          }

          setErrors(errs);
        }

      },
    });
  };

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

            <a
              href="/import-templates/customer-template.csv"
              download
              className="text-blue-600 underline block mb-4"
            >
              Download Customer Template
            </a>

            <input
              type="file"
              accept=".csv"
              onChange={(e) =>
                previewFile(
                  e.target.files?.[0]
                )
              }
              className="border p-2 w-full"
            />

          </div>

          <div className="bg-white p-6 rounded shadow">

            <h2 className="text-xl font-bold mb-2">
              Vehicle Import
            </h2>

            <a
              href="/import-templates/vehicle-template.csv"
              download
              className="text-blue-600 underline block mb-4"
            >
              Download Vehicle Template
            </a>

            <input
              type="file"
              accept=".csv"
              onChange={(e) =>
                previewFile(
                  e.target.files?.[0]
                )
              }
              className="border p-2 w-full"
            />

          </div>

        </div>

        {errors.length > 0 && (

          <div className="mt-6 bg-red-50 border border-red-300 rounded p-4">

            <h2 className="font-bold text-red-700 mb-2">
              Validation Errors
            </h2>

            {errors.map((e,i)=>(
              <div key={i}>
                • {e}
              </div>
            ))}

          </div>

        )}

        {rows.length > 0 && (

          <div className="mt-8 bg-white rounded shadow p-4">

            <h2 className="text-2xl font-bold mb-4">
              Preview ({rows.length} Rows)
            </h2>

            <div className="overflow-auto">

              <table className="min-w-full border">

                <thead>
                  <tr>
                    {Object.keys(rows[0]).map(k => (
                      <th
                        key={k}
                        className="border p-2 bg-slate-100"
                      >
                        {k}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>

                  {rows.slice(0,10).map(
                    (row,i) => (
                      <tr key={i}>
                        {Object.values(row).map(
                          (v:any,j:number) => (
                            <td
                              key={j}
                              className="border p-2"
                            >
                              {String(v)}
                            </td>
                          )
                        )}
                      </tr>
                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>

        )}

      </main>
    </>
  );
}
