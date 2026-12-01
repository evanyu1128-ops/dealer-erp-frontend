'use client';

import NavBar from '../../components/NavBar';

export default function DealEngine() {

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-8">
          Deal Intelligence Engine
        </h1>

        <div className="bg-white p-6 rounded shadow">

          <p>Vehicle</p>
          <p>Customer</p>
          <p>Source</p>

          <p>Purchase</p>
          <p>Labour</p>
          <p>Parts</p>

          <p>Investment</p>

          <p>Sale</p>

          <p>Paid</p>

          <p>Outstanding</p>

          <p>Profit</p>

          <p>Margin</p>

          <p>Current Stage</p>

        </div>

      </main>
    </>
  );
}
