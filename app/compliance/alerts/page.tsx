'use client';

import { useEffect,useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function AlertsPage() {

 const [rows,setRows] =
  useState<any[]>([]);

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
 <tr key={r.reference_no}>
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
