'use client';

import { useState } from 'react';
import Papa from 'papaparse';
import NavBar from '../../components/NavBar';

export default function ImportCentre() {
  const [rows, setRows] = useState<any[]>([]);
  const [validRows, setValidRows] = useState(0);
  const [invalidRows, setInvalidRows] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);
  const [duplicates, setDuplicates] = useState<string[]>([]);
  const [imported, setImported] = useState(false);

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

        const errs:string[] = [];
        const dups:string[] = [];

        const seen = new Set();

        data.forEach((row:any,index:number)=>{

          if ('customer_code' in row) {

            if (!row.customer_code)
              errs.push(
                `Row ${index+2}: Missing customer_code`
              );

            if (!row.name)
              errs.push(
                `Row ${index+2}: Missing name`
              );

            if (
              row.email &&
              !String(row.email).includes('@')
            ) {
              errs.push(
                `Row ${index+2}: Invalid email`
              );
            }
          }

          if ('stock_no' in row) {

            if (!row.stock_no)
              errs.push(
                `Row ${index+2}: Missing stock_no`
              );

            if (!row.status)
              errs.push(
                `Row ${index+2}: Missing status`
              );

            if (
              row.year &&
              isNaN(Number(row.year))
            ) {
              errs.push(
                `Row ${index+2}: Invalid year`
              );
            }
          }

          const key =
            row.customer_code ||
            row.stock_no;

          if (key) {

            if (seen.has(key)) {
              dups.push(
                `Row ${index+2}: Duplicate ${key}`
              );
            }

            seen.add(key);
          }

        });

        setErrors(errs);
        setDuplicates(dups);

        const invalid =
          errs.length + dups.length;

        setInvalidRows(invalid);

        setValidRows(
          Math.max(
            0,
            data.length - invalid
          )
        );

      },
    });

  };

  const runImport = () => {

    if (
      errors.length > 0 ||
      duplicates.length > 0
    ) {
      alert(
        'Cannot import. Fix validation errors first.'
      );
      return;
    }

    setImported(true);

    alert(
      `Import Queued: ${rows.length} rows`
    );
  };

  const readyToImport =
    rows.length > 0 &&
    errors.length === 0 &&
    duplicates.length === 0;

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
              onChange={(e)=>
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
              onChange={(e)=>
                previewFile(
                  e.target.files?.[0]
                )
              }
              className="border p-2 w-full"
            />
          </div>

        </div>

        {rows.length > 0 && (

          <div className="mt-6">

            <button
              disabled={!readyToImport}
              onClick={runImport}
              className={`px-6 py-3 rounded text-white font-bold ${
                readyToImport
                  ? 'bg-green-600'
                  : 'bg-gray-400'
              }`}
            >
              Import Rows
            </button>

          </div>

        )}

        {imported && (

          <div className="mt-6 bg-green-50 border border-green-300 rounded p-4">

            <div className="font-bold text-green-700">
              Import Batch Created
            </div>

            <div>
              Rows queued: {rows.length}
            </div>

            <div>
              Status: READY FOR BACKEND IMPORT
            </div>

          </div>

        )}

        {rows.length > 0 && (

          <div className="mt-6 grid md:grid-cols-4 gap-4">

            <div className="bg-green-50 p-4 rounded shadow">
              <div>Valid Rows</div>
              <div className="text-2xl font-bold">
                {validRows}
              </div>
            </div>

            <div className="bg-red-50 p-4 rounded shadow">
              <div>Invalid Rows</div>
              <div className="text-2xl font-bold">
                {invalidRows}
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded shadow">
              <div>Total Rows</div>
              <div className="text-2xl font-bold">
                {rows.length}
              </div>
            </div>

            <div className={`p-4 rounded shadow ${
              readyToImport
                ? 'bg-green-100'
                : 'bg-yellow-100'
            }`}>
              <div>Import Status</div>
              <div className="text-xl font-bold">
                {readyToImport
                  ? 'READY'
                  : 'REVIEW'}
              </div>
            </div>

          </div>

        )}

        {duplicates.length > 0 && (
          <div className="mt-6 bg-orange-50 border border-orange-300 rounded p-4">
            <h2 className="font-bold text-orange-700 mb-2">
              Duplicate Detection
            </h2>
            {duplicates.map((d,i)=>(
              <div key={i}>• {d}</div>
            ))}
          </div>
        )}

        {errors.length > 0 && (
          <div className="mt-6 bg-red-50 border border-red-300 rounded p-4">
            <h2 className="font-bold text-red-700 mb-2">
              Validation Errors
            </h2>
            {errors.map((e,i)=>(
              <div key={i}>• {e}</div>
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
                    {Object.keys(rows[0]).map(k=>(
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
                  {rows.slice(0,10).map((row,i)=>(
                    <tr key={i}>
                      {Object.values(row).map((v:any,j:number)=>(
                        <td
                          key={j}
                          className="border p-2"
                        >
                          {String(v)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </div>
        )}

      </main>
    </>
  );
}
