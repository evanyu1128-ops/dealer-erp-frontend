'use client';

import NavBar from '../../components/NavBar';

export default function ImportHistory() {

  const batches = [
    {
      id: 'BATCH001',
      type: 'CUSTOMER',
      rows: 500,
      valid: 497,
      invalid: 3,
      status: 'COMPLETED',
    },
    {
      id: 'BATCH002',
      type: 'VEHICLE',
      rows: 200,
      valid: 198,
      invalid: 2,
      status: 'COMPLETED',
    },
  ];

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Import History
        </h1>

        <div className="bg-white rounded shadow">

          <table className="min-w-full">

            <thead>

              <tr className="bg-slate-100">

                <th className="p-3 text-left">Batch</th>
                <th className="p-3 text-left">Type</th>
                <th className="p-3 text-left">Rows</th>
                <th className="p-3 text-left">Valid</th>
                <th className="p-3 text-left">Invalid</th>
                <th className="p-3 text-left">Status</th>

              </tr>

            </thead>

            <tbody>

              {batches.map((b) => (

                <tr
                  key={b.id}
                  className="border-t"
                >

                  <td className="p-3">{b.id}</td>
                  <td className="p-3">{b.type}</td>
                  <td className="p-3">{b.rows}</td>
                  <td className="p-3 text-green-600">{b.valid}</td>
                  <td className="p-3 text-red-600">{b.invalid}</td>
                  <td className="p-3">{b.status}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </main>
    </>
  );
}
