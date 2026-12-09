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
      .then(async r => {
  const text = await r.text();

  if (!r.ok) {
    throw new Error(
      `API ${r.status}: ${text.slice(0, 300)}`
    );
  }

  if (!text.trim()) {
    throw new Error('Empty API response');
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new Error('Invalid API JSON response');
  }
})
      .then(setData)
      .catch(console.error);

  }, []);

  return (
    <pre>
      {JSON.stringify(data,null,2)}
    </pre>
  );
}
