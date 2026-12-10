'use client';


import Link from 'next/link';


type LifecycleEvent = {
  type: string;
 record_id?: string | null;
  date: string;
  reference: string;
  status?: string;
  amount?: number;
};

type LifecycleResponse = {
  vehicle_id: string;
  stock_no: string;
  registration_no?: string;
  current_status: string;
  total_events: number;
  timeline: LifecycleEvent[];
};

const labels: Record<string, string> = {
  ACQUISITION: 'Vehicle Acquisition',
  WORKSHOP: 'Workshop',
  INSURANCE: 'Insurance',
  ROAD_TAX: 'Road Tax / JPJ',
  PUSPAKOM: 'PUSPAKOM Inspection',
  QUOTATION: 'Quotation',
  BOOKING: 'Booking',
  SALES_ORDER: 'Sales Order',
  INVOICE: 'Invoice',
  DELIVERY: 'Delivery',
  STATUS_CHANGE: 'Status Change',
};

export default function VehicleLifecycleTimeline({
 data,
 loading,
 error,
}: {
 data: LifecycleResponse | null;
 loading: boolean;
 error: string;
}) {
  if (loading) {
    return (
      <section className="bg-white p-6 rounded shadow mb-6">
        Loading vehicle lifecycle...
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-xl font-bold mb-3">
          Vehicle Lifecycle
        </h2>
        <p className="text-red-600">{error}</p>
      </section>
    );
  }

  if (!data) return null;

  const events = [...data.timeline].sort(
    (a, b) =>
      new Date(a.date).getTime() -
      new Date(b.date).getTime()
  );

  const invoices = events.filter(
    event => event.type === 'INVOICE'
  );

  const deliveries = events.filter(
    event => event.type === 'DELIVERY'
  );

  const routeMap: Record<string, string> = {
    QUOTATION: 'quotations',
    BOOKING: 'bookings',
    SALES_ORDER: 'sales-orders',
    INVOICE: 'invoices',
    DELIVERY: 'deliveries',
  };

  return (
    <section className="bg-white p-6 rounded shadow mb-6">

      <h2 className="text-2xl font-bold mb-4">
        Complete Vehicle Lifecycle
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div className="bg-blue-50 p-4 rounded">
          <div className="text-sm text-gray-600">
            Stock Number
          </div>
          <div className="font-bold">
            {data.stock_no}
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded">
          <div className="text-sm text-gray-600">
            Current Status
          </div>
          <div className="font-bold">
            {data.current_status}
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded">
          <div className="text-sm text-gray-600">
            Events
          </div>
          <div className="font-bold">
            {events.length}
          </div>
        </div>

      </div>

      {(invoices.length > 1 || deliveries.length > 1) && (
        <div className="mb-6 rounded border border-amber-300 bg-amber-50 p-4">
          <h3 className="font-bold text-amber-900">
            Transaction Review Recommended
          </h3>
          <p className="text-sm text-amber-800 mt-2">
            Multiple invoices or deliveries exist for this vehicle.
            Review the transaction history before identifying
            the authoritative sale.
          </p>
          <p className="text-sm mt-2">
            Invoices: {invoices.length}
            {' | '}
            Deliveries: {deliveries.length}
          </p>
        </div>
      )}

      <div className="space-y-4">

        {events.map((event, index) => (
          <div
            key={`${event.type}-${event.reference}-${index}`}
            className="border-l-4 border-blue-600 bg-slate-50 p-4 rounded-r"
          >

            <div className="flex flex-wrap justify-between gap-2">

              <div className="font-bold text-blue-800">
                {labels[event.type] || event.type}
              </div>

              <div className="text-sm text-gray-600">
                {event.date
                  ? new Date(event.date).toLocaleString('en-MY')
                  : 'Date unavailable'}
              </div>

            </div>

            <div className="mt-2 text-sm">
              Reference:{' '}
 {event.record_id &&
  routeMap[event.type] &&
  /^[0-9a-fA-F-]{36}$/.test(event.record_id) ? (
   <Link
     href={`/${routeMap[event.type]}/${event.record_id}`}
     className="font-semibold text-blue-700 underline hover:text-blue-900"
   >
     {event.reference || 'Open Transaction'}
   </Link>
 ) : (
   event.reference || '-'
 )}
            </div>

            {event.status && (
              <div className="text-sm">
                Status: {event.status}
              </div>
            )}

            {typeof event.amount === 'number' &&
              event.amount !== 0 && (
              <div className="text-sm font-semibold">
                RM {event.amount.toLocaleString('en-MY', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </div>
            )}

          </div>
        ))}

      </div>

    </section>
  );
}
