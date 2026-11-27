'use client';

import { useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function NewVehicle() {

  const [stockNo, setStockNo] =
    useState('');

  const [chassisNo, setChassisNo] =
    useState('');

  async function save() {

    const token =
      localStorage.getItem('token');

    const response =
      await fetch(
        'https://dealer-erp-production.up.railway.app/vehicles',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',

            Authorization:
              `Bearer ${token}`,
          },

          body: JSON.stringify({
            company_id:
              '1102fe67-6ee7-4a4a-97fb-f36b6dce11c3',

            stock_no:
              stockNo,

            vehicle_brand_id:
              'a288dbf4-5ec8-40ca-adff-dd45fd5e275e',

            vehicle_model_id:
              '1ec9e2f2-c580-4e0d-8343-0c504a26f72c',

            vehicle_variant_id:
              'fd8c058e-c62f-410d-a037-f5a92d158296',

            chassis_no:
              chassisNo,

            status:
              'AVAILABLE',
          }),
        },
      );

    if (response.ok) {

      alert(
        'Vehicle Created',
      );

      window.location.href =
        '/vehicles';

    } else {

      const error =
        await response.text();

      console.log(error);

      alert(
        'Save Failed',
      );

    }
  }

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-6">
          New Vehicle
        </h1>

        <div className="space-y-4 max-w-lg">

          <input
            className="border p-2 w-full"
            placeholder="Stock No"
            value={stockNo}
            onChange={(e) =>
              setStockNo(
                e.target.value,
              )
            }
          />

          <input
            className="border p-2 w-full"
            placeholder="Chassis No"
            value={chassisNo}
            onChange={(e) =>
              setChassisNo(
                e.target.value,
              )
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
