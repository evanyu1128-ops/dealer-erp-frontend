'use client';

import { useEffect, useState } from 'react';
import NavBar from '../../components/NavBar';
import StatusBadge from '../../components/StatusBadge';
import { apiFetch } from '../../lib/api';

export default function WorkshopPage() {

  const [jobs,setJobs] =
    useState<any[]>([]);

  useEffect(() => {

    const token =
      localStorage.getItem('token');

    apiFetch(
      'https://dealer-erp-production.up.railway.app/job-cards',
      {
        headers:{
          Authorization:
            `Bearer ${token}`,
        },
      },
    )
      .then((r)=>r.json())
      .then(setJobs);

  }, []);

  return (
    <>
      <NavBar />

      <main className="p-10 min-h-screen bg-gray-100">

        <h1 className="text-4xl font-bold mb-6">
          Workshop
        </h1>

        <div className="space-y-4">

          {jobs.map((job)=>(
            <div
              key={job.id}
              className="bg-white rounded shadow p-6"
            >

              <div className="flex justify-between">

                <h2 className="text-xl font-bold">
                  {job.job_no}
                </h2>

                <StatusBadge
                  status={job.status}
                />

              </div>

              <p>
                Description:
                {' '}
                {job.description}
              </p>

              <p>
                Vehicle ID:
                {' '}
                {job.vehicle_id}
              </p>

              <p>
                Labour Cost:
                RM {job.labour_cost}
              </p>

            </div>
          ))}

        </div>

      </main>
    </>
  );
}
