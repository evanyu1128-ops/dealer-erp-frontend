'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';


function getChangedFields(
 oldValue:any,
 newValue:any,
){

 if(!oldValue || !newValue)
  return [];

 return Object.keys(newValue)
  .filter(
   key =>
    JSON.stringify(oldValue[key]) !==
    JSON.stringify(newValue[key])
  );
}


export default function AuditLogsPage() {

 const [logs,setLogs] = useState<any[]>([]);
 const [moduleFilter,setModuleFilter] = useState('');
 const [actionFilter,setActionFilter] = useState('');
 const [recordId,setRecordId] = useState('');
 const [expanded,setExpanded] = useState<string | null>(null);

 async function loadData() {

  const token =
   localStorage.getItem('token');

  let url =
   'https://dealer-erp-production.up.railway.app/audit-logs';

  const params = new URLSearchParams();

  if(moduleFilter)
   params.append('module',moduleFilter);

  if(actionFilter)
   params.append('action',actionFilter);

  if(recordId)
   params.append('record_id',recordId);

  if(params.toString())
   url += '?' + params.toString();

  const res = await fetch(url,{
   headers:{
    Authorization:`Bearer ${token}`,
   },
  });

  const data = await res.json();

console.log('AUDIT API', data);

  setLogs(Array.isArray(data) ? data : []);
 }

 useEffect(() => {
  loadData();
 }, []);

 return (
  <div className="min-h-screen bg-gray-100">

   <NavBar />

   <div className="p-6">

    <h1 className="text-3xl font-bold mb-6">
     Audit History
    </h1>

    <div className="grid grid-cols-4 gap-3 mb-6">

     <input
      className="border rounded p-2"
      placeholder="Module"
      value={moduleFilter}
      onChange={e=>setModuleFilter(e.target.value)}
     />

     <input
      className="border rounded p-2"
      placeholder="Action"
      value={actionFilter}
      onChange={e=>setActionFilter(e.target.value)}
     />

     <input
      className="border rounded p-2"
      placeholder="Record ID"
      value={recordId}
      onChange={e=>setRecordId(e.target.value)}
     />

     <button
      className="bg-blue-600 text-white rounded p-2"
      onClick={loadData}
     >
      Search
     </button>

    </div>

    <div className="bg-white rounded shadow">

     <table className="w-full">

      <thead>
       <tr className="border-b bg-gray-50">
        <th className="text-left p-3">Timestamp</th>
        <th className="text-left p-3">Module</th>
        <th className="text-left p-3">Action</th>
        <th className="text-left p-3">Record</th>
        <th className="text-left p-3">View</th>
       </tr>
      </thead>

      <tbody>

       {logs.map(log => (

        <>
         <tr
          key={log.id}
          className="border-b"
         >
          <td className="p-3">
           {new Date(
            log.created_at
           ).toLocaleString()}
          </td>

          <td className="p-3">
           {log.module}
          </td>

          <td className="p-3">
           {log.action}
          </td>

          <td className="p-3">
           {log.record_id}
          </td>

          <td className="p-3">
           <button
            className="text-blue-600"
            onClick={() =>
             setExpanded(
              expanded===log.id
               ? null
               : log.id
             )
            }
           >
            View
           </button>
          </td>
         </tr>

         {expanded===log.id && (
          <tr>
           <td
            colSpan={5}
            className="bg-gray-50 p-4"
           >

            <div className="grid grid-cols-2 gap-4">

<div className="col-span-2">

<h3 className="font-bold mb-4">
Field Comparison
</h3>

{getChangedFields(
 log.old_value,
 log.new_value
).map(field => (

<div
 key={field}
 className="border rounded p-3 mb-3"
>

<div className="font-semibold mb-2">
 {field}
</div>

<div className="grid grid-cols-2 gap-4">

 <div>

  <div className="text-red-700 font-bold uppercase">
   OLD
  </div>

  <div>
   {String(
    log.old_value?.[field]
   )}
  </div>

 </div>

 <div>

  <div className="text-green-700 font-bold uppercase">
   NEW
  </div>

  <div>
   {String(
    log.new_value?.[field]
   )}
  </div>

 </div>

</div>

</div>

))}

</div>

            </div>

           </td>
          </tr>
         )}

        </>

       ))}

      </tbody>

     </table>

    </div>

   </div>

  </div>
 );
}
