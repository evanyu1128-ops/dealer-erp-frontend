'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import NavBar from '../../../components/NavBar';
import VehicleLifecycleTimeline from '../../../components/VehicleLifecycleTimeline';


const formatRM = (value: unknown) => {
  if (value === null || value === undefined || value === '') {
    return 'Not recorded';
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return 'Not recorded';
  }

  return `RM ${amount.toLocaleString('en-MY', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};


const complianceExpiryStatus = (value: unknown) => {
  if (!value) return 'NOT_RECORDED';

  const expiry = new Date(String(value));

  if (Number.isNaN(expiry.getTime())) {
    return 'INVALID_DATE';
  }

  const days = Math.ceil(
    (expiry.getTime() - Date.now()) / 86400000
  );

  if (days < 0) return 'EXPIRED';
  if (days <= 30) return 'EXPIRING_SOON';

  return 'VALID';
};

function VehicleDetails() {

  const params = useParams();

  
const [data,setData] =

 useState<any>(null);
 const [loadError,setLoadError] = useState('');

 const [complianceData,setComplianceData] =

 useState<any[]>([]);
 const [lifecycleData,setLifecycleData] = useState<any>(null);
 const [lifecycleLoading,setLifecycleLoading] = useState(true);
 const [lifecycleError,setLifecycleError] = useState('');



useEffect(() => {
  let active = true;

  async function loadCompliance() {
 setLifecycleLoading(true);
 setLifecycleError('');
 setLifecycleData(null);
 setComplianceData([]);
    try {
      const token = localStorage.getItem('token');

      const response = await fetch(
        `https://dealer-erp-production.up.railway.app/vehicles/${params.id}/lifecycle`,
        {
          headers: {
            Authorization: `Bearer ${token || ''}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          `Compliance lifecycle API ${response.status}`
        );
      }

      const result = await response.json();

      if (!active) return;

      const records = Array.isArray(result.timeline)
        ? result.timeline
            .filter((event: any) =>
              ['INSURANCE', 'ROAD_TAX', 'PUSPAKOM']
                .includes(event.type)
            )
            .map((event: any) => ({
              compliance_type: event.type,
              reference_no: event.reference,
              status: event.status,
              expiry_date: event.expiry_date || null,
            }))
        : [];

      setComplianceData(records);
 setLifecycleData(result);
 setLifecycleLoading(false);
 setLifecycleError('');

    } catch (error) {
      console.error(
        'Vehicle compliance loading failed:',
        error
      );
 if (active) {
   setLifecycleError(
     error instanceof Error
       ? error.message
       : 'Unable to load lifecycle'
   );
   setLifecycleLoading(false);
 }

    }
  }

  if (params.id) loadCompliance();

  return () => {
    active = false;
  };
}, [params.id]);

useEffect(() => {

    const token =
      localStorage.getItem('token');

    fetch(
      `https://dealer-erp-production.up.railway.app/reports/vehicle-dashboard/${params.id}`,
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
      `Vehicle API ${response.status}: ${message}`
    );
  }

  const text = await response.text();

  if (!text.trim()) {
    throw new Error('Empty vehicle API response');
  }

  return JSON.parse(text);
})
.then(result => {
  if (!result || typeof result !== 'object') {
    throw new Error('Invalid vehicle response');
  }

  setData(result);
})
.catch(error => {
  console.error('Vehicle loading failed:', error);
  setLoadError(
    error instanceof Error
      ? error.message
      : 'Unable to load vehicle'
  );
});

  }, [params]);

  if (loadError)
 return (
 <div className="p-10">
 <NavBar />
 <p className="mt-6 text-red-600">{loadError}</p>
 <Link href="/vehicles" className="text-blue-600">
 Back to Vehicles
 </Link>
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

      <main className="p-10 min-h-screen bg-gray-100">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-4xl font-bold">
            {data.stock_no}
          </h1>

          <a
            href={`/vehicles/edit/${params.id}`}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Edit Vehicle
          </a>

        </div>

        <div className="bg-white p-6 rounded shadow mb-6">

          <h2 className="text-xl font-bold mb-4">
            Vehicle Information
          </h2>

          <p>Plate: {data.registration_no}</p>
          <p>Engine: {data.engine_no}</p>
          <p>Chassis: {data.chassis_no}</p>
          <p>Year: {data.year}</p>
          <p>Status: {data.status}</p>
          <p>Source: {data.source || '-'}</p>
          <p>Seller: {data.seller_name || '-'}</p>

        </div>

        <div className="bg-white p-6 rounded shadow mb-6">

          <h2 className="text-xl font-bold mb-4">
            Deal Intelligence
          </h2>

          <p>
            Purchase Price:
            RM {data.purchase_price}
          </p>

          <p>
            Labour Cost:
            RM {data.labour_cost}
          </p>

          <p>
            Parts Cost:
            RM {data.parts_cost}
          </p>

          <p>
            Investment Cost:
            RM {data.investment_cost || data.total_cost}
          </p>

          <p>
            Sale Price:
            RM {data.sale_price}
          </p>

          <p className="text-green-600 font-bold">
            Profit:
            RM {data.gross_profit}
          </p>

          <p className="font-bold">
            Margin:
            {data.margin_percent || 0}%
          </p>

          <p className="font-bold">
            Deal Rating:
            {data.deal_rating || '-'}
          </p>

        </div>



        <div className="bg-white p-6 rounded shadow mb-6">

          <h2 className="text-xl font-bold mb-4">
            Deal Lifecycle
          </h2>

          <p>
            Customer:
            {data.customer_code}
            {' - '}
            {data.customer_name}
          </p>

          <p>
QT:
{data.quotation_id ? (
<Link href={`/quotations/${data.quotation_id}`}>
{data.quotation_no}
</Link>
) : (
data.quotation_no
)}
</p>

          <p>
BK:
{data.booking_id ? (
<Link href={`/bookings/${data.booking_id}`}>
{data.booking_no}
</Link>
) : (
data.booking_no
)}
</p>

          <p>
SO:
{data.sales_order_id ? (
<Link href={`/sales-orders/${data.sales_order_id}`}>
{data.sales_order_no}
</Link>
) : (
data.sales_order_no
)}
</p>

          <p>
INV:
{data.invoice_id ? (
<Link href={`/invoices/${data.invoice_id}`}>
{data.invoice_no}
</Link>
) : (
data.invoice_no
)}
</p>

          <p>
DO:
{data.delivery_id ? (
<Link href={`/deliveries/${data.delivery_id}`}>
{data.delivery_no}
</Link>
) : (
data.delivery_no
)}
</p>

          <p>
            Paid:
            {formatRM(data.paid)}
          </p>

          <p>
            Outstanding:
            {data.invoice_no
 ? formatRM(data.outstanding)
 : 'Not applicable (no invoice)'}
          </p>

          <p>
            Current Stage:
            {data.current_stage || 'Not recorded'}
          </p>

        </div>


        
 <div className="bg-white p-6 rounded shadow mb-6">

 <h2 className="text-xl font-bold mb-4">
 Compliance
 </h2>

 <table className="w-full">

 <thead>
 <tr>
 <th className="text-left">Type</th>
 <th className="text-left">Reference</th>
 <th className="text-left">Status</th>
 <th className="text-left">Expiry</th>
 </tr>
 </thead>

 <tbody>

 {complianceData.length === 0 && (
      <tr>
        <td colSpan={4} className="py-3 text-gray-500">
          No compliance records available.
        </td>
      </tr>
    )}
    {complianceData.map((c:any,idx:number)=>(

 <tr
  key={idx}
  className="border-t"
 >

 <td>
 {c.compliance_type}
 </td>

 <td>
 {c.reference_no}
 </td>

 <td>
 {c.status}
 </td>
    <td>
      {c.expiry_date
 ? new Date(c.expiry_date).toLocaleDateString('en-MY')
 : 'Not recorded'}

 <span className={`ml-2 text-xs font-semibold ${
   complianceExpiryStatus(c.expiry_date) === 'EXPIRED'
     ? 'text-red-700'
     : complianceExpiryStatus(c.expiry_date) === 'EXPIRING_SOON'
       ? 'text-amber-700'
       : complianceExpiryStatus(c.expiry_date) === 'VALID'
         ? 'text-green-700'
         : 'text-gray-500'
 }`}>
   {complianceExpiryStatus(c.expiry_date).replaceAll('_', ' ')}
 </span>
    </td>

 </tr>

 ))}

 </tbody>

 </table>

 </div>


 <VehicleLifecycleTimeline
 data={lifecycleData}
 loading={lifecycleLoading}
 error={lifecycleError}
/>

<div className="bg-white p-6 rounded shadow">

          <h2 className="text-xl font-bold mb-4">
            Vehicle Journey
          </h2>

          {data.status_history?.map(
            (
              status:any,
              index:number,
            ) => (
              <div
                key={index}
                className="border-l-4 border-blue-500 pl-4 py-1"
              >
                Step {index + 1}
                {' - '}
                {status}
              </div>
            ),
          )}

        </div>

      </main>
    </>
  );
}

export default function VehiclePage() {
  return (
    <Suspense
      fallback={
        <div className="p-10">
          Loading...
        </div>
      }
    >
      <VehicleDetails />
    </Suspense>
  );
}
