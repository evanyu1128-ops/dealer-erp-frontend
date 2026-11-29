'use client';

import { useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function NewVehicle() {

  const [stockNo,setStockNo] =
    useState('');

  const [registrationNo,setRegistrationNo] =
    useState('');

  const [chassisNo,setChassisNo] =
    useState('');

  const [engineNo,setEngineNo] =
    useState('');

  const [year,setYear] =
    useState('');

  const [purchasePrice,setPurchasePrice] =
    useState('');

  const [sellingPrice,setSellingPrice] =
    useState('');

  async function save() {

    const token =
      localStorage.getItem('token');

    const response =
      await fetch(
        'https://dealer-erp-production.up.railway.app/vehicles',
        {
          method:'POST',

          headers:{
            'Content-Type':'application/json',
            Authorization:`Bearer ${token}`,
          },

          body:JSON.stringify({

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

            registration_no:
              registrationNo,

            chassis_no:
              chassisNo,

            engine_no:
              engineNo,

            year:
              Number(year),

            purchase_price:
              Number(purchasePrice),

            selling_price:
              Number(sellingPrice),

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
            onChange={(e)=>
              setStockNo(e.target.value)
            }
          />

          <input
            className="border p-2 w-full"
            placeholder="Registration No"
            value={registrationNo}
            onChange={(e)=>
              setRegistrationNo(e.target.value)
            }
          />

          <input
            className="border p-2 w-full"
            placeholder="Chassis No"
            value={chassisNo}
            onChange={(e)=>
              setChassisNo(e.target.value)
            }
          />

          <input
            className="border p-2 w-full"
            placeholder="Engine No"
            value={engineNo}
            onChange={(e)=>
              setEngineNo(e.target.value)
            }
          />

          <input
            className="border p-2 w-full"
            placeholder="Year"
            value={year}
            onChange={(e)=>
              setYear(e.target.value)
            }
          />

          <input
            className="border p-2 w-full"
            placeholder="Purchase Price"
            value={purchasePrice}
            onChange={(e)=>
              setPurchasePrice(e.target.value)
            }
          />

          <input
            className="border p-2 w-full"
            placeholder="Selling Price"
            value={sellingPrice}
            onChange={(e)=>
              setSellingPrice(e.target.value)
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
