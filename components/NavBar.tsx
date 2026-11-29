import Link from 'next/link';
import LogoutButton from './LogoutButton';

export default function NavBar() {
  return (
    <nav className="bg-slate-800 text-white p-4">
      <div className="flex gap-6 items-center">

        <Link href="/dashboard">
          Dashboard
        </Link>

        <Link href="/vehicles">
          Vehicles
        </Link>

        <Link href="/customers">
          Customers
        </Link>

        <Link href="/bookings">
          Bookings
        </Link>

        <Link href="/deliveries">
          Deliveries
        </Link>

        <Link href="/workshop">
          Workshop
        </Link>

        <Link href="/sales">
          Sales
        </Link>

        <Link href="/reports">
          Reports
        </Link>

        <LogoutButton />
      </div>
    </nav>
  );
}
