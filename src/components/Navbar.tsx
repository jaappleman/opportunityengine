
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Events", href: "/events" },
  { name: "Radar", href: "/radar" },
  { name: "Build", href: "/build" },
  { name: "Connect", href: "/connect" },
  { name: "Showcase", href: "/showcase" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101F35]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">

        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-orange-400 text-xl font-bold text-orange-400">
            OE
          </div>

          <div>
            <p className="text-lg font-bold tracking-wide text-[#F4F0E5]">
              OPPORTUNITY ENGINE
            </p>
            <p className="font-mono text-[9px] tracking-[0.3em] text-blue-300">
              TURN POTENTIAL INTO MOMENTUM
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:flex">
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`border-b-2 py-2 text-sm transition-colors ${
                  isActive
                    ? "border-orange-400 text-orange-400"
                    : "border-transparent text-slate-300 hover:text-orange-300"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="rounded-md border border-white/20 px-4 py-2 text-sm font-bold text-orange-400 transition-colors hover:border-orange-400 lg:hidden"
        >
          {menuOpen ? "CLOSE ✕" : "MENU ☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-white/10 bg-[#182E4B] px-6 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col">
            {navigation.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`border-b border-white/10 px-2 py-4 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-orange-400"
                      : "text-slate-300 hover:text-orange-300"
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="ml-2 text-orange-400">●</span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
