'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import NavBar from '../../../components/NavBar';

function CustomerTimeline() {

  const params = useParams();

  const [data,setData] =
    useState<any>(null);
const [loadError,setLoadError] = useState('');

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/customers/${params.id}/timeline`,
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

  if (!data.customer)
return (
  <div className="p-10">
    <NavBar />
    <p>Customer record not found.</p>
    <a href="/customers" className="text-blue-600">
      Back to Customers
    </a>
  </div>
);

const customer =
    data.customer;

  const revenue =
    Number(data.revenue || 0);

  const paid =
    Number(data.paid || 0);

  const outstanding =
    Number(data.outstanding || 0);

  const collectionRate =
    revenue > 0
      ? ((paid / revenue) * 100).toFixed(2)
      : '0';

  let collectionStatus =
    'UNPAID';

  if (
    paid > 0 &&
    outstanding > 0
  ) {
    collectionStatus =
      'PARTIALLY PAID';
  }

  if (
    outstanding <= 0 &&
    revenue > 0
  ) {
    collectionStatus =
      'PAID';
  }

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">

        <h1 className="text-4xl font-bold">
          {customer?.customer_code}
        </h1>

        <h2 className="text-2xl mb-6">
          {customer.name}
        </h2>

 <div className="mb-6">
  <a
   href={`/customers/edit/${customer.id}`}
   className="bg-blue-600 text-white px-4 py-2 rounded inline-block"
  >
   Edit Customer
  </a>
 </div>


        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">

          <div className="bg-white p-6 rounded shadow">
            <div>Revenue</div>
            <div className="font-bold">
              RM {revenue}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Paid</div>
            <div className="font-bold text-green-600">
              RM {paid}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Outstanding</div>
            <div className="font-bold text-red-600">
              RM {outstanding}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Collection %</div>
            <div className="font-bold">
              {collectionRate}%
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Status</div>
            <div className="font-bold">
              {collectionStatus}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Invoices</div>
            <div className="font-bold">
              {data.invoices?.length || 0}
            </div>
          </div>

        </div>

      

 <div className="mt-10">

 <h2 className="text-2xl font-bold mb-4">
 Customer Journey Timeline
 </h2>

 
<div className="space-y-3">

{data.timelineEvents?.map((e:any,index:number) => (

<Link
 key={index}
href={e.link || '#'}
className="block bg-white p-4 rounded shadow border-l-4 border-indigo-600 hover:bg-indigo-50 cursor-pointer transition"
>

 <div className="text-sm text-gray-500">

 {new Date(e.date).toLocaleDateString()}

 </div>

 <div className="font-bold">

 {e.type} - {e.reference}

 </div>

 {e.amount > 0 && (

 <div>

 RM {e.amount}

 </div>

 )}

</Link>

))}

</div>

<div className="hidden">

 {data.deliveries?.map((d:any) => (

 <div key={d.id}
 className="bg-white p-4 rounded shadow border-l-4 border-green-500">

 <div className="font-bold">
 DELIVERY - {d.delivery_no}
 </div>

 <div>
 {new Date(d.delivery_date).toLocaleDateString()}
 </div>

 <div>
 {d.remarks}
 </div>

 </div>

 ))}

 {data.invoices?.map((i:any) => (

 <div key={i.id}
 className="bg-white p-4 rounded shadow border-l-4 border-blue-500">

 <div className="font-bold">
 INVOICE - {i.invoice_no}
 </div>

 <div>
 RM {i.invoice_amount}
 </div>

 </div>

 ))}

 {data.receipts?.map((r:any) => (

 <div key={r.id}

 className="bg-white p-4 rounded shadow border-l-4 border-emerald-600">

 <div className="font-bold">

 RECEIPT - {r.receipt_no}

 </div>

 <div>

 RM {r.amount}

 </div>

 <div>

 {r.payment_method}

 </div>

 </div>

 ))}

 {data.salesOrders?.map((s:any) => (

 <div key={s.id}
 className="bg-white p-4 rounded shadow border-l-4 border-purple-500">

 <div className="font-bold">
 SALES ORDER - {s.sales_order_no}
 </div>

 <div>
 RM {s.selling_price}
 </div>

 </div>

 ))}

 {data.bookings?.map((b:any) => (

 <div key={b.id}
 className="bg-white p-4 rounded shadow border-l-4 border-yellow-500">

 <div className="font-bold">
 BOOKING - {b.booking_no}
 </div>

 <div>
 RM {b.booking_amount}
 </div>

 </div>

 ))}

 {data.quotations?.map((q:any) => (

 <div key={q.id}
 className="bg-white p-4 rounded shadow border-l-4 border-gray-500">

 <div className="font-bold">
 QUOTATION - {q.quotation_no}
 </div>

 <div>
 RM {q.selling_price}
 </div>

 </div>

 ))}

 </div>

 </div>


</main>
    </>
  );
}

export default function CustomerPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading...</div>}>
      <CustomerTimeline />
    </Suspense>
  );
}