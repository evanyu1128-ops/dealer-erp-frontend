import Link from 'next/link';
import NavBar from '../../components/NavBar';

export default function ReportsPage() {
  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-slate-50">

        <h1 className="text-4xl font-bold mb-8">
          Executive Reporting
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

          <Link
            href="/invoice-aging"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            <div className="text-sm text-gray-500">
              Collections
            </div>
            <div className="text-2xl font-bold">
              Invoice Aging
            </div>
          </Link>

          <Link
            href="/collections"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            <div className="text-sm text-gray-500">
              Finance
            </div>
            <div className="text-2xl font-bold">
              Collections Dashboard
            </div>
          </Link>

          <Link
            href="/deal-engine"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            <div className="text-sm text-gray-500">
              Sales
            </div>
            <div className="text-2xl font-bold">
              Deal Engine
            </div>
          </Link>

          <Link
            href="/vehicle-360"
            className="bg-white p-6 rounded shadow hover:shadow-lg"
          >
            <div className="text-sm text-gray-500">
              Operations
            </div>
            <div className="text-2xl font-bold">
              Vehicle 360
            </div>
          </Link>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">
              Sales Intelligence
            </h2>

            <div className="space-y-3">

              <Link href="/top-customers" className="block text-blue-600">
                Top Customers
              </Link>

              <Link href="/top-vehicles" className="block text-blue-600">
                Top Vehicles
              </Link>

              <Link href="/top-sources" className="block text-blue-600">
                Top Sources
              </Link>

              <Link href="/deal-engine" className="block text-blue-600">
                Deal Engine
              </Link>

            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">
              Finance & Collections
            </h2>

            <div className="space-y-3">

              <Link href="/invoice-aging" className="block text-blue-600">
                Invoice Aging
              </Link>

              <Link href="/receipts" className="block text-blue-600">
                Receipts
              </Link>

              <Link href="/payment-vouchers" className="block text-blue-600">
                Payment Vouchers
              </Link>

              <Link href="/collections" className="block text-blue-600">
                Collections Dashboard
              </Link>

            </div>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">
              Operations
            </h2>

            <div className="space-y-3">

              <Link href="/customer-360" className="block text-blue-600">
                Customer 360
              </Link>

              <Link href="/vehicle-360" className="block text-blue-600">
                Vehicle 360
              </Link>

              <Link href="/deal-intelligence" className="block text-blue-600">
                Deal Intelligence
              </Link>

            </div>
          </div>

        </div>

      </main>
    </>
  );
}
