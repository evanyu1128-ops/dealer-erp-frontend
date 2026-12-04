'use client';

import NavBar from '../../../components/NavBar';

export default function NewPaymentVoucherPage() {
  return (
    <>
      <NavBar />

      <main className="p-10">
        <h1 className="text-4xl font-bold mb-6">
          New Payment Voucher
        </h1>

        <div className="bg-yellow-100 border border-yellow-400 p-4 rounded max-w-2xl">
          Payment Voucher creation requires an existing receipt.

          <br /><br />

          Create a Receipt first, then generate a Payment Voucher
          from the receipt record.

          <br /><br />

          Current workflow:

          <br />

          Invoice → Receipt → Payment Voucher
        </div>
      </main>
    </>
  );
}
