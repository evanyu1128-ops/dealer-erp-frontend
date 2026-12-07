'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import LogoutButton from './LogoutButton';

export default function NavBar() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  return (
    <nav className="bg-slate-800 text-white p-4">
      <div className="flex gap-6 items-center flex-wrap">

        <Link href="/dashboard">Dashboard</Link>
        <Link href="/vehicles">Vehicles</Link>
        <Link href="/customers">Customers</Link>
        <Link href="/bookings">Bookings</Link>
        <Link href="/deliveries">Deliveries</Link>
        <Link href="/workshop">Workshop</Link>
        <Link href="/sales">Sales</Link>
        <Link href="/invoices">Invoices</Link>
        <Link href="/receipts">Receipts</Link>
        <Link href="/payment-vouchers">Payment Vouchers</Link>
        <Link href="/invoice-aging">Invoice Aging</Link>
        <Link href="/reports">Reports</Link>

        <Link href="/compliance">
          Compliance
        </Link>

        <Link
          href="/audit-logs"
          className="font-semibold text-yellow-300"
        >
          Audit History
        </Link>

        <input
          type="text"
          placeholder="Customer / Vehicle"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-2 py-1 rounded text-black"
        />

        <button
          onClick={() =>
            router.push(
              `/customers?search=${encodeURIComponent(search)}`
            )
          }
          className="bg-blue-600 px-3 py-1 rounded"
        >
          Search
        </button>

        <LogoutButton />
      </div>
    </nav>
  );
}
