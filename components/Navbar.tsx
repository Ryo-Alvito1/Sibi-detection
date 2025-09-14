"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/petunjuk", label: "Petunjuk" },
  { href: "/daftar-sibi", label: "Daftar SIBI" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="w-full border-b bg-white/80 backdrop-blur sticky top-0 z-40">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold text-blue-700 text-lg tracking-tight">
          SIBI Web
        </Link>
        <button
          onClick={() => setOpen(o => !o)}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md border text-gray-600 hover:bg-gray-100"
          aria-label="Toggle menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          {navItems.map(item => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative px-1 py-2 transition-colors ${active ? "text-blue-600" : "text-gray-600 hover:text-gray-900"}`}
                >
                  {item.label}
                  {active && <span className="absolute left-0 -bottom-1 h-0.5 w-full bg-blue-600" />}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="hidden md:block">
          <Link href="/deteksi" className="inline-flex items-center rounded-md bg-blue-600 text-white text-sm font-medium px-4 py-2 shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            Mulai Deteksi
          </Link>
        </div>
      </nav>
      {open && (
        <div className="md:hidden border-t bg-white">
          <ul className="px-4 py-3 space-y-1">
            {navItems.map(item => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    onClick={() => setOpen(false)}
                    href={item.href}
                    className={`block rounded-md px-3 py-2 text-sm font-medium ${active ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-100"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link onClick={() => setOpen(false)} href="/deteksi" className="block rounded-md px-3 py-2 text-sm font-medium bg-blue-600 text-white text-center hover:bg-blue-700">
                Mulai Deteksi
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
