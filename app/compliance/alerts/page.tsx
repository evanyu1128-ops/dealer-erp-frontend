'use client';

import { useEffect,useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function AlertsPage() {

 const [rows,setRows] =
  useState<any[]>([]);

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
  fetch(
   'http://localhost:3002/compliance/alerts'
  )
   .then(r=>r.json())
   .then(setRows);
 }, []);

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

 
<div className="grid grid-cols-4 gap-4 mb-8">

 <a
 href="/compliance/alerts"
 className="bg-red-100 rounded p-4 block hover:shadow-lg"
>
  <div>Expired</div>
  <div className="text-3xl font-bold">
   {expiredCount}
  </div>
 </a>

 <a
 href="/compliance/alerts"
 className="bg-orange-100 rounded p-4 block hover:shadow-lg"
>
  <div>≤ 30 Days</div>
  <div className="text-3xl font-bold">
   {redCount}
  </div>
 </a>

 <a
 href="/compliance/alerts"
 className="bg-yellow-100 rounded p-4 block hover:shadow-lg"
>
  <div>≤ 90 Days</div>
  <div className="text-3xl font-bold">
   {amberCount}
  </div>
 </a>

 <a
 href="/compliance/alerts"
 className="bg-green-100 rounded p-4 block hover:shadow-lg"
>
  <div>Active</div>
  <div className="text-3xl font-bold">
   {activeCount}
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
