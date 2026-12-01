'use client';

import { useState } from 'react';
import NavBar from '../../../components/NavBar';

export default function NewCustomerPage() {

  const [customerCode, setCustomerCode] =
    useState('');

  const [name, setName] =
    useState('');

  const [mobile, setMobile] =
    useState('');

  const [email, setEmail] =
    useState('');

  const [address, setAddress] =
    useState('');

  async function save() {

    const token =
      localStorage.getItem('token');

    const response =
      await fetch(
        'https://dealer-erp-production.up.railway.app/customers',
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

            customer_code:
              customerCode,

            name,

            mobile,

            email,

            address,
          }),
        },
      );

    const data =
      await response.json();

    console.log(data);

    if (response.ok) {

      alert(
        'Customer Created',
      );

      window.location.href =
        '/customers';

    } else {

      alert(
        JSON.stringify(data),
      );

    }

  }

  return (
    <>
      <NavBar />

      <main className="p-10">

        <h1 className="text-4xl font-bold mb-6">
          New Customer
        </h1>

        <div className="space-y-4 max-w-lg">

          <input
            className="border p-2 w-full"
            placeholder="Customer Code"
            value={customerCode}
            onChange={(e) =>
              setCustomerCode(
                e.target.value,
              )
            }
          />

          <input
            className="border p-2 w-full"
            placeholder="Customer Name"
            value={name}
            onChange={(e) =>
              setName(
                e.target.value,
              )
            }
          />

          <input
            className="border p-2 w-full"
            placeholder="Mobile"
            value={mobile}
            onChange={(e) =>
              setMobile(
                e.target.value,
              )
            }
          />

          <input
            className="border p-2 w-full"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value,
              )
            }
          />

          <textarea
            className="border p-2 w-full"
            placeholder="Address"
            value={address}
            onChange={(e) =>
              setAddress(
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
