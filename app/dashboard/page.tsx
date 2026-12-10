'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import NavBar from '../../components/NavBar';
import { apiFetch } from '../../lib/api';

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [topCustomers, setTopCustomers] = useState<any[]>([]);
  const [topVehicles, setTopVehicles] = useState<any[]>([]);
  const [topSources, setTopSources] = useState<any[]>([]);
  const [customerCount, setCustomerCount] = useState(0);
  const [vehicleCount, setVehicleCount] = useState(0);
 const [complianceAlerts, setComplianceAlerts] = useState(0);

  useEffect(() => {
    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/collections-dashboard'
    )
      .then(r => r.json())
      .then(setData);

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/top-customers'
    )
      .then(r => r.json())
      .then(r => setTopCustomers(r.slice(0, 5)));

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/top-vehicles'
    )
      .then(r => r.json())
      .then(r => setTopVehicles(r.slice(0, 5)));

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/top-sources'
    )
      .then(r => r.json())
      .then(r => setTopSources(r.slice(0, 5)));

    apiFetch(
      'https://dealer-erp-production.up.railway.app/customers'
    )
      .then(r => r.json())
      .then(r => setCustomerCount(r.length));

    apiFetch('https://dealer-erp-production.up.railway.app/vehicles')
 .then(r => r.json())
 .then(r => setVehicleCount(r.length));

 // wat-optional-compliance-v1612
 fetch(
   'https://dealer-erp-production.up.railway.app/compliance/alerts',
   {
     headers: {
       Authorization:
         `Bearer ${localStorage.getItem('token') || ''}`,
     },
   },
 )
 .then(r => {
   if (!r.ok) return [];
   return r.json();
 })
 .then(r => setComplianceAlerts(
   Array.isArray(r) ? r.length : 0
 ))
 .catch(() => setComplianceAlerts(0));

  }, []);

  if (!data)
    return <div className="p-10">Loading...</div>;

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Executive Dashboard
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

          <div className="bg-white p-6 rounded shadow">
            <div>Revenue</div>
            <div className="text-2xl font-bold">
              RM {data.revenue}
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded shadow">
            <div>Paid</div>
            <div className="text-2xl font-bold text-green-700">
              RM {data.paid}
            </div>
          </div>

          <div className="bg-red-50 p-6 rounded shadow">
            <div>Outstanding</div>
            <div className="text-2xl font-bold text-red-700">
              RM {data.outstanding}
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded shadow">
            <div>Collection %</div>
            <div className="text-2xl font-bold">
              {data.collectionRate}%
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Invoices</div>
            <div className="text-2xl font-bold">
              {data.invoiceCount}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Receipts</div>
            <div className="text-2xl font-bold">
              {data.receiptCount}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Customers</div>
            <div className="text-2xl font-bold">
              {customerCount}
            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <div>Vehicles</div>
            <div className="text-2xl font-bold">
              {vehicleCount}
            </div>
          </div>

          <Link href="/compliance/alerts" className="bg-white p-6 rounded shadow border-l-4 border-orange-500 hover:bg-orange-50 block">
<div>Compliance Alerts</div>
<div className="text-2xl font-bold text-orange-600">
{complianceAlerts}
</div>
</Link>

        </div>

        <h2 className="text-2xl font-bold mb-4">
          Top 5 Customers
        </h2>

        <div className="bg-white rounded shadow mb-8">

          {topCustomers.map((c, idx) => (

            <Link
key={idx}
href={`/customers/`}
className="p-4 border-b block hover:bg-slate-50"
>

              <div className="font-bold">
                #{idx + 1} {c.customer_code}
              </div>

              <div>
                {c.name}
              </div>

              <div className="text-green-600">
                Revenue: RM {c.revenue}
              </div>

            </Link>

))}

        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">

          <div className="bg-white rounded shadow p-4">
            <h2 className="text-2xl font-bold mb-4">
              Top 5 Vehicles
            </h2>

            {topVehicles.map((v, idx) => (
              <Link
                key={idx}
                href={`/vehicles/${v.id}`}
                className="border-b py-2 block hover:bg-slate-50"
              >
                <div className="font-bold">
                  #{idx + 1} {v.stock_no}
                </div>

                <div>
                  {v.registration_no}
                </div>

                <div className="text-green-600">
                  RM {v.profit}
                </div>
              </Link>
            ))}
          </div>

          <div className="bg-white rounded shadow p-4">
            <h2 className="text-2xl font-bold mb-4">
              Top Sources
            </h2>

            {topSources.map((s, idx) => (
              <Link
key={idx}
href="/top-sources"
className="border-b py-2 block hover:bg-slate-50"
>
                <div className="font-bold">
                  #{idx + 1} {s.source}
                </div>

                <div>
                  Vehicles: {s.vehicles}
                </div>

                <div>
                  RM {s.purchaseCost}
                </div>
              </Link>

))}
          </div>

        </div>


        <h2 className="text-2xl font-bold mb-4">
          Quick Access
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <Link
            href="/reports"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            Executive Reports
          </Link>

          <Link
            href="/collections"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            Collections
          </Link>

          <Link
            href="/vehicle-360"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            Vehicle 360
          </Link>

          <Link
            href="/customer-360"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            Customer 360
          </Link>

          <Link
            href="/compliance"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            Compliance
          </Link>

          <Link
            href="/import-centre"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            Import Centre
          </Link>

          <Link
            href="/import-history"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            Import History
          </Link>

        </div>

      </main>
    </>
  );
}
