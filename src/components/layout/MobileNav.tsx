"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";

type MobileNavProps = {
  items: ReadonlyArray<{ href: string; label: string }>;
};

/**
 * Phone/tablet menu (below lg). A single Menu button that opens a panel
 * listing every section, so all destinations are one tap away and the sticky
 * header stays one row tall. Closes when a link is chosen and on Escape.
 */
export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 items-center gap-2 rounded-md border border-ink-300 bg-white px-3 text-sm font-semibold text-navy-900"
      >
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
        <span className="max-[389px]:sr-only">{open ? "Close" : "Menu"}</span>
      </button>
      <nav
        id={panelId}
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-ink-200 bg-white shadow-lg"
      >
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 px-6 py-3 text-base font-semibold text-navy-900">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 no-underline hover:text-amber-700"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/search"
              onClick={() => setOpen(false)}
              className="block py-3 no-underline hover:text-amber-700"
            >
              Search
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
