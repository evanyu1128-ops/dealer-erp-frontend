'use client';

import { useEffect,useState } from 'react';
import { apiFetch } from '../../lib/api';

export default function CollectionsTest() {

  const [data,setData] =
    useState<any>(null);

  useEffect(() => {

    apiFetch(
      'https://dealer-erp-production.up.railway.app/reports/collections-dashboard'
    )
      .then(r => r.json())
      .then(setData)
      .catch(console.error);

  }, []);

  return (
    <pre>
      {JSON.stringify(data,null,2)}
    </pre>
  );
}
