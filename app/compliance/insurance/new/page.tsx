'use client';

import { useState } from 'react';
import NavBar from '../../../../components/NavBar';

export default function NewInsurancePage() {

  const [vehicle,setVehicle] =
    useState('');

  const [provider,setProvider] =
    useState('');

  const [policyNo,setPolicyNo] =
    useState('');

  const [expiry,setExpiry] =
    useState('');

  function save() {

    console.log({
      vehicle,
      provider,
      policyNo,
      expiry,
    });

    alert(
      'Insurance record saved (foundation)'
    );
  }

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-6">
          New Insurance Record
        </h1>

        <div className="space-y-4 max-w-xl">

          <input
            className="border p-2 w-full"
            placeholder="Vehicle Stock No"
            value={vehicle}
            onChange={(e)=>
              setVehicle(e.target.value)
            }
          />

          <input
            className="border p-2 w-full"
            placeholder="Provider"
            value={provider}
            onChange={(e)=>
              setProvider(e.target.value)
            }
          />

          <input
            className="border p-2 w-full"
            placeholder="Policy Number"
            value={policyNo}
            onChange={(e)=>
              setPolicyNo(e.target.value)
            }
          />

          <input
            type="date"
            className="border p-2 w-full"
            value={expiry}
            onChange={(e)=>
              setExpiry(e.target.value)
            }
          />

          <button
            onClick={save}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>

        </div>

      </main>
    </>
  );
}
