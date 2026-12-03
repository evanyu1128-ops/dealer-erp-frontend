'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import NavBar from '../../../../components/NavBar';

export default function EditVehicle() {
  const params = useParams();

  const [data,setData] =
    useState<any>(null);

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/vehicles/${params.id}`,
      {
        headers:{
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then(r => r.json())
      .then(setData);

  }, [params]);

  async function save() {

    const token =
      localStorage.getItem('token');

    await fetch(
      `https://dealer-erp-production.up.railway.app/vehicles/${params.id}`,
      {
        method:'PATCH',

        headers:{
          'Content-Type':
            'application/json',

          Authorization:
            `Bearer ${token}`,
        },

        body:JSON.stringify(data),
      },
    );

    alert('Vehicle Updated');

    window.location.href =
      `/vehicles/${params.id}`;
  }

  if (!data)
    return <div className="p-10">Loading...</div>;

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-6">
          Edit Vehicle
        </h1>

        <div className="space-y-4 max-w-xl">

<label className="font-semibold">Stock No</label>
<input
 className="border p-2 w-full bg-gray-100"
 readOnly
 value={data.stock_no || ''}
 
/>

<label className="font-semibold">Registration No</label>
<input
 className="border p-2 w-full"
 value={data.registration_no || ''}
 onChange={(e)=>
 setData({
  ...data,
  registration_no:e.target.value,
 })
 }
/>

<label className="font-semibold">Engine No</label>
<input
 className="border p-2 w-full"
 value={data.engine_no || ''}
 onChange={(e)=>
 setData({
  ...data,
  engine_no:e.target.value,
 })
 }
/>

<label className="font-semibold">Year</label>
<input
 className="border p-2 w-full"
 value={data.year || ''}
 onChange={(e)=>
 setData({
  ...data,
  year:Number(e.target.value),
 })
 }
/>

<label className="font-semibold">Purchase Price</label>
<input
 className="border p-2 w-full"
 value={data.purchase_price || ''}
 onChange={(e)=>
 setData({
  ...data,
  purchase_price:Number(e.target.value),
 })
 }
/>

<label className="font-semibold">Selling Price</label>
<input
 className="border p-2 w-full"
 value={data.selling_price || ''}
 onChange={(e)=>
 setData({
  ...data,
  selling_price:Number(e.target.value),
 })
 }
/>

<label className="font-semibold">Chassis No</label>
<input
 className="border p-2 w-full"
 value={data.chassis_no || ''}
 onChange={(e)=>
 setData({
  ...data,
  chassis_no:e.target.value,
 })
 }
/>

<label className="font-semibold">Status</label>
<input
 className="border p-2 w-full"
 value={data.status || ''}
 onChange={(e)=>
 setData({
  ...data,
  status:e.target.value,
 })
 }
/>

<label className="font-semibold">Remarks</label>
<textarea
 className="border p-2 w-full"
 value={data.remarks || ''}
 onChange={(e)=>
 setData({
  ...data,
  remarks:e.target.value,
 })
 }
/>
<button
            onClick={save}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>

        </div>

      </main>
    </>
  );
}
