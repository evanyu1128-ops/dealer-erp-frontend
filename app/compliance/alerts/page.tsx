'use client';

import { useEffect,useState } from 'react';
import NavBar from '../../../components/NavBar';
import { apiFetchJson } from '../../../lib/apiJson';

export default function AlertsPage() {

 const [rows,setRows] =
  useState<any[]>([]);
 const [loading,setLoading] = useState(true);
 const [error,setError] = useState('');
 const [retryKey,setRetryKey] = useState(0);


 const expiredCount =
  rows.filter((r:any)=>
   new Date(r.expiry_date) < new Date()
  ).length;

 const redCount =
  rows.filter((r:any)=>{

   const days =
    Math.ceil(
     (
      new Date(r.expiry_date).getTime() -
      Date.now()
     )/86400000
    );

   return days >= 0 && days <= 30;

  }).length;

 const amberCount =
  rows.filter((r:any)=>{

   const days =
    Math.ceil(
     (
      new Date(r.expiry_date).getTime() -
      Date.now()
     )/86400000
    );

   return days > 30 && days <= 90;

  }).length;

 const activeCount =
  rows.filter((r:any)=>{

   const days =
    Math.ceil(
     (
      new Date(r.expiry_date).getTime() -
      Date.now()
     )/86400000
    );

   return days > 90;

  }).length;


useEffect(() => {
  let active = true;

  async function loadAlerts() {
    setLoading(true);
    setError('');

    try {
      const base = (
        process.env.NEXT_PUBLIC_API_URL ||
        'https://dealer-erp-production.up.railway.app'
      ).replace(/\/$/, '');

      const result = await apiFetchJson(
        `${base}/compliance/alerts`
      );

      if (!Array.isArray(result)) {
        throw new Error(
          'Invalid compliance alerts response'
        );
      }

      if (active) {
        setRows(result);
      }

    } catch (err) {
      if (active) {
        setRows([]);
        setError(
          err instanceof Error
            ? err.message
            : 'Compliance service unavailable'
        );
      }
    } finally {
      if (active) {
        setLoading(false);
      }
    }
  }

  loadAlerts();

  return () => {
    active = false;
  };
}, [retryKey]);


 function daysLeft(expiry:string){
  return Math.ceil(
   (
    new Date(expiry).getTime() -
    Date.now()
   ) / 86400000
  );
 }

 return (
 <>
 <NavBar />

 <main className="p-10">

 <h1 className="text-4xl font-bold mb-6">
 Compliance Alerts
 </h1>

 {loading && (
   <div
     className="mb-6 rounded bg-blue-50 p-4 text-blue-800"
     role="status"
   >
     Loading compliance records...
   </div>
 )}

 {error && (
   <div
     className="mb-6 rounded border border-red-300 bg-red-50 p-4"
     role="alert"
   >
     <p className="font-semibold text-red-800">
       Compliance data unavailable
     </p>

     <p className="mt-2 text-sm text-red-700">
       {error}
     </p>

     <p className="mt-2 text-sm text-red-700">
       Alert counts cannot be verified.
     </p>

     <button
       type="button"
       onClick={() => setRetryKey(v => v + 1)}
       className="mt-3 rounded bg-blue-600 px-4 py-2 text-white"
     >
       Retry
     </button>
   </div>
 )}



<div className="grid grid-cols-4 gap-4 mb-8">

 <a
 href="/compliance/alerts"
 className="bg-red-100 rounded p-4 block hover:shadow-lg"
>
  <div>Expired</div>
  <div className="text-3xl font-bold">
   {loading || error ? '-' : expiredCount}
  </div>
 </a>

 <a
 href="/compliance/alerts"
 className="bg-orange-100 rounded p-4 block hover:shadow-lg"
>
  <div>≤ 30 Days</div>
  <div className="text-3xl font-bold">
   {loading || error ? '-' : redCount}
  </div>
 </a>

 <a
 href="/compliance/alerts"
 className="bg-yellow-100 rounded p-4 block hover:shadow-lg"
>
  <div>≤ 90 Days</div>
  <div className="text-3xl font-bold">
   {loading || error ? '-' : amberCount}
  </div>
 </a>

 <a
 href="/compliance/alerts"
 className="bg-green-100 rounded p-4 block hover:shadow-lg"
>
  <div>Active</div>
  <div className="text-3xl font-bold">
   {loading || error ? '-' : activeCount}
  </div>
 </a>

</div>

<table className="min-w-full">


 <thead>
 <tr>
 <th>Type</th>
 <th>Provider</th>
 <th>Reference</th>
 <th>Days Left</th>
 </tr>
 </thead>

 <tbody>

 {rows.map((r:any)=>{

 const days =
  daysLeft(
   r.expiry_date
  );

 return (
 <tr
 key={r.reference_no}
 className={
  days < 0
   ? 'bg-red-100'
   : days <= 30
   ? 'bg-orange-50'
   : days <= 90
   ? 'bg-yellow-50'
   : ''
 }
>
 <td>{r.compliance_type}</td>
 <td>{r.provider}</td>
 <td>{r.reference_no}</td>
 <td>{days}</td>
 </tr>
 );
 })}

 </tbody>

 </table>

 </main>

 </>
 );
}
