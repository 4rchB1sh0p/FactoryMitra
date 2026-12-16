'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
export default function Analytics() {
  const path = usePathname();
  useEffect(() => {
    if (localStorage.getItem('fm-consent') !== 'accepted') return;
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path }),
    }).catch(() => {});
  }, [path]);
  return null;
}
