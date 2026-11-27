export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-4">
        Wangsa Auto Trading ERP
      </h1>

      <p className="text-gray-600 mb-10">
        Dealership Management Dashboard
      </p>

      <div className="grid grid-cols-2 gap-4 max-w-2xl">

        <div className="bg-white p-6 rounded shadow">
          <h2 className="font-semibold">
            Vehicles Purchased
          </h2>

          <p className="text-3xl mt-2">
            1
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="font-semibold">
            Vehicles Delivered
          </h2>

          <p className="text-3xl mt-2">
            2
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="font-semibold">
            Purchase Cost
          </h2>

          <p className="text-3xl mt-2">
            RM55,000
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="font-semibold">
            Gross Profit
          </h2>

          <p className="text-3xl mt-2 text-green-600">
            RM2,950
          </p>
        </div>

      </div>

      <div className="mt-10 flex gap-4 flex-wrap">

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Vehicles
        </button>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Purchases
        </button>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Workshop
        </button>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Sales
        </button>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Reports
        </button>

      </div>
    </main>
  );
}
