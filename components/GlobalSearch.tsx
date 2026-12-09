'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

type SearchItem = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  type: string;
};

type SearchResponse = {
  vehicles?: any[];
  customers?: any[];
  quotations?: any[];
  bookings?: any[];
  salesOrders?: any[];
  invoices?: any[];
 compliance?: any[];
};

export default function GlobalSearch() {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<SearchItem[]>([]);
  const [selected, setSelected] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const inputRef = useRef<HTMLInputElement>(null);
  const requestRef = useRef(0);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) &&
          event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(value => !value);
      }

      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handler);

    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0);
    } else {
      setQuery('');
      setItems([]);
      setError('');
    }
  }, [open]);

  useEffect(() => {
    const current = ++requestRef.current;

    if (!open || !query.trim()) {
      setItems([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(
          `https://dealer-erp-production.up.railway.app/search?q=${encodeURIComponent(query.trim())}`,
          {
 signal: controller.signal,
 headers: {
   Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
 },
}
        );

        if (!response.ok) {
          throw new Error(`Search API ${response.status}`);
        }

        const data: SearchResponse = await response.json();

        if (current !== requestRef.current) return;

        const results: SearchItem[] = [];

        const add = (
          records: any[] | undefined,
          type: string,
          route: string,
          field: string,
          secondary: string
        ) => {
          for (const record of records || []) {
            results.push({
              id: record.id,
              title: String(record[field] || record.id),
              subtitle: String(record[secondary] || ''),
              href: `/${route}/${record.id}`,
              type
            });
          }
        };

        add(data.vehicles, 'Vehicle', 'vehicles',
            'registration_no', 'stock_no');

        add(data.customers, 'Customer', 'customers',
            'name', 'customer_code');

        add(data.quotations, 'Quotation', 'quotations',
            'quotation_no', 'status');

        add(data.bookings, 'Booking', 'bookings',
            'booking_no', 'status');

        add(data.salesOrders, 'Sales Order', 'sales-orders',
            'sales_order_no', 'status');

        add(data.invoices, 'Invoice', 'invoices',
            'invoice_no', 'status');

 for (const record of data.compliance || []) {
   results.push({
     id: record.id,
     title: String(
       record.reference_no ||
       record.compliance_type ||
       'Compliance'
     ),
     subtitle: String(record.status || ''),
     href: `/vehicles/${record.vehicle_id}`,
     type: 'Compliance',
   });
 }


        setItems(results);
        setSelected(0);

      } catch (err) {
        if (controller.signal.aborted) return;

        if (current === requestRef.current) {
          setError(
            err instanceof Error ? err.message : 'Search failed'
          );
          setItems([]);
        }
      } finally {
        if (current === requestRef.current) {
          setLoading(false);
        }
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, open]);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelected(value =>
        Math.min(value + 1, items.length - 1)
      );
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelected(value => Math.max(value - 1, 0));
    }

    if (event.key === 'Enter' && items[selected]) {
      navigate(items[selected].href);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 rounded-xl bg-blue-700 px-4 py-3 text-white shadow-lg"
        aria-label="Open global search"
      >
        Search ⌘K
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[10vh]"
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              setOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Global search"
            className="w-full max-w-2xl overflow-hidden rounded-xl bg-white text-gray-900 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b p-4">
              <input
                ref={inputRef}
                value={query}
                onChange={event => setQuery(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search vehicles, customers, bookings, invoices..."
                className="w-full rounded-lg border p-3 text-gray-900"
                aria-label="Search ERP records"
              />

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded border px-3 py-2"
              >
                Esc
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-3">
              {loading && (
                <p className="p-3 text-gray-500">Searching...</p>
              )}

              {error && (
                <p className="p-3 text-red-600">{error}</p>
              )}

              {!loading && !error && query && items.length === 0 && (
                <p className="p-3 text-gray-500">No results found.</p>
              )}

              {items.map((item, index) => (
                <button
                  key={`${item.type}-${item.id}`}
                  type="button"
                  onMouseEnter={() => setSelected(index)}
                  onClick={() => navigate(item.href)}
                  className={`mb-1 flex w-full items-center justify-between rounded-lg p-3 text-left ${
                    selected === index
                      ? 'bg-blue-100'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <div>
                    <div className="font-semibold">{item.title}</div>
                    <div className="text-sm text-gray-500">
                      {item.subtitle}
                    </div>
                  </div>

                  <span className="text-xs text-blue-700">
                    {item.type}
                  </span>
                </button>
              ))}
            </div>

            <div className="border-t p-3 text-xs text-gray-500">
              ↑ ↓ Navigate · Enter Open · Esc Close
            </div>
          </div>
        </div>
      )}
    </>
  );
}
