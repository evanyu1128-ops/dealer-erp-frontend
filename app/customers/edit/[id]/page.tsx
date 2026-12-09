'use client';


import { Suspense, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import NavBar from '../../../../components/NavBar';

function EditCustomerForm() {

  const params = useParams();

  const [data,setData] =
    useState<any>(null);
const [loadError,setLoadError] = useState('');

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/customers/${params.id}`,
      {
        headers:{
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      
      .then(async response => {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(
      `Customer API ${response.status}: ${message}`
    );
  }

  const text = await response.text();

  if (!text.trim()) {
    throw new Error('Empty customer API response');
  }

  return JSON.parse(text);
})
.then(result => {
  if (!result || typeof result !== 'object') {
    throw new Error('Invalid customer response');
  }

  setData(result);
})
.catch(error => {
  console.error('Customer loading failed:', error);
  setLoadError(
    error instanceof Error
      ? error.message
      : 'Unable to load customer'
  );
});

  }, [params]);

  async function save() {

    const token =
      localStorage.getItem('token');

    await fetch(
      `https://dealer-erp-production.up.railway.app/customers/${params.id}`,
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

    alert('Customer Updated');

    window.location.href =
      `/customers/${params.id}`;
  }

  if (loadError)
return (
  <div className="p-10">
    <NavBar />
    <p className="mt-6 text-red-600">
      {loadError}
    </p>
    <a href="/customers" className="text-blue-600">
      Back to Customers
    </a>
  </div>
);

if (!data)
return (
      <div className="p-10">
        Loading...
      </div>
    );

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-6">
          Edit Customer
        </h1>

        <div className="space-y-4 max-w-xl">

          <input
            className="border p-2 w-full"
            value={data.customer_code || ''}
            onChange={(e)=>
              setData({
                ...data,
                customer_code:e.target.value,
              })
            }
          />

          <input
            className="border p-2 w-full"
            value={data.name || ''}
            onChange={(e)=>
              setData({
                ...data,
                name:e.target.value,
              })
            }
          />

          <input
            className="border p-2 w-full"
            value={data.mobile || ''}
            onChange={(e)=>
              setData({
                ...data,
                mobile:e.target.value,
              })
            }
          />

          <input
            className="border p-2 w-full"
            value={data.email || ''}
            onChange={(e)=>
              setData({
                ...data,
                email:e.target.value,
              })
            }
          />

          <textarea
            className="border p-2 w-full"
            value={data.address || ''}
            onChange={(e)=>
              setData({
                ...data,
                address:e.target.value,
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

export default function EditCustomer() {
  return (
    <Suspense fallback={<div className="p-10">Loading...</div>}>
      <EditCustomerForm />
    </Suspense>
  );
}
