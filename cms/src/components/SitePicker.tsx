'use client';
// The site picker at the top of every screen: only the user's own sites. Lists show the picked site (admin/plain.ts).
import { useAuth } from '@payloadcms/ui';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SITE_COOKIE, pickedSite } from '../admin/plain';

type Site = { value: string; label: string };

export function SitePicker() {
  const { user } = useAuth<{ role?: string }>();
  const router = useRouter();
  const [sites, setSites] = useState<Site[]>([]);
  const [site, setSite] = useState('');
  const isSuper = user?.role === 'super_admin';

  useEffect(() => {
    if (!user) return;
    setSite(pickedSite(document.cookie) ?? '');
    // the franchises this user may read; the main site is the super admin's
    fetch('/api/franchises?limit=100&depth=0&sort=name&select[name]=true', { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : { docs: [] }))
      .then((d: { docs: { id: string; name: string }[] }) => {
        const list = [...(isSuper ? [{ value: 'main', label: 'Main site' }] : []), ...d.docs.map((f) => ({ value: f.id, label: f.name }))];
        setSites(list);
        // a site picked before that this user no longer has
        const picked = pickedSite(document.cookie);
        if (picked && !list.some((s) => s.value === picked)) pick('');
      });
  }, [user, isSuper]); // eslint-disable-line react-hooks/exhaustive-deps

  function pick(value: string) {
    document.cookie = `${SITE_COOKIE}=${value}; path=/; max-age=${value ? 31536000 : 0}; samesite=lax`;
    setSite(value);
    router.refresh();
  }
  if (!user || !sites.length) return null;
  return (
    <label className="imk-site-picker">
      <span>Site</span>
      <select value={site} onChange={(e) => pick(e.target.value)} aria-label="Site to work on">
        {(sites.length > 1 || isSuper) && <option value="">All my sites</option>}
        {sites.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </label>
  );
}
