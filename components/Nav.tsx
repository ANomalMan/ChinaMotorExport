"use client";

import Link from "next/link";
import { useState } from "react";

const NAV = [
  { href: "/cars", label: "Cars" },
  { href: "/about", label: "About" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("EN");
  const [langOpen, setLangOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-ink-900/85 backdrop-blur border-b border-ink-700">
      <div className="container-x flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-accent-500 text-white font-bold">
            C
          </span>
          <span className="font-semibold tracking-tight text-white">
            ChinaMotor<span className="text-accent-500">Export</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm text-slate-300 hover:text-white transition"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="text-xs px-2.5 py-1.5 rounded-md border border-ink-600 text-slate-300 hover:border-ink-500"
            >
              {lang} ▾
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-1 w-24 bg-ink-800 border border-ink-700 rounded-md shadow-lg overflow-hidden">
                {["EN", "FR", "AR"].map((l) => (
                  <button
                    key={l}
                    onClick={() => {
                      setLang(l);
                      setLangOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 text-xs text-slate-300 hover:bg-ink-700"
                  >
                    {l}
                  </button>
                ))}
              </div>
            )}
          </div>
          <a
            href="https://wa.me/8613800000000"
            target="_blank"
            rel="noreferrer"
            className="btn-primary text-sm py-2 px-4"
          >
            WhatsApp
          </a>
        </div>

        <button
          className="md:hidden text-slate-200"
          onClick={() => setOpen((v) => !v)}
          aria-label="menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink-700 bg-ink-900">
          <div className="container-x py-3 flex flex-col gap-2">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-2 text-slate-300"
              >
                {n.label}
              </Link>
            ))}
            <a
              href="https://wa.me/8613800000000"
              className="btn-primary mt-2 text-sm"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
