'use client';

import Link from 'next/link';
import { Activity, Menu } from 'lucide-react';
import { Button } from '../ui/button';

const links = [
  ['Search', '/search'],
  ['Results', '/results'],
  ['Compare', '/compare'],
  ['Dashboard', '/dashboard'],
  ['Admin', '/admin']
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-950">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600 text-white">
            <Activity size={20} />
          </span>
          CareCompare
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-sky-700">
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 sm:flex">
          <Button asChild variant="ghost">
            <Link href="/auth/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/auth/register">Register</Link>
          </Button>
        </div>
        <Button variant="secondary" size="sm" className="md:hidden" aria-label="Open menu">
          <Menu size={18} />
        </Button>
      </div>
    </header>
  );
}

