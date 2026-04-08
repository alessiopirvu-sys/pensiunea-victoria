"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/struttura", label: "La Struttura" },
  { href: "/camere", label: "Camere" },
  { href: "/esperienze", label: "Esperienze" },
  { href: "/contatti", label: "Contatti" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-30 px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8 lg:pt-8">
        <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-6 text-[#F5F0EA]">
          <Link
            href="/"
            aria-label="Pensiunea Victoria"
            className="shrink-0 rounded-full border border-white/12 bg-white/8 px-4 py-2 backdrop-blur-[10px] transition-colors hover:bg-white/12"
          >
            <Image
              src="/logo.svg"
              alt="Pensiunea Victoria"
              width={756}
              height={629}
              priority
              className="h-8 w-auto sm:h-9 lg:h-10"
            />
          </Link>

          <nav
            className="hidden lg:flex items-center rounded-full border border-white/12 bg-black/10 px-7 py-3 backdrop-blur-[14px]"
            aria-label="Navigazione principale"
          >
            <ul className="flex items-center gap-8 xl:gap-10">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[11px] font-light uppercase tracking-[0.3em] text-white/78 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden lg:flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-white/68">
            <span>RO</span>
            <span className="text-white/24">|</span>
            <span>EN</span>
          </div>

          <button
            type="button"
            aria-label={open ? "Chiudi menu" : "Apri menu"}
            aria-expanded={open}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/14 bg-black/10 backdrop-blur-[12px] lg:hidden"
            onClick={() => setOpen((current) => !current)}
          >
            <span
              className={`absolute h-px w-4 bg-white transition-all duration-300 ${
                open ? "rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute h-px w-4 bg-white transition-all duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-px w-4 bg-white transition-all duration-300 ${
                open ? "-rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-[#161714]/96 px-6 pb-10 pt-28 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto flex h-full max-w-md flex-col">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.32em] text-white/50">
              Menu
            </span>
            <button
              type="button"
              aria-label="Chiudi menu"
              className="text-[11px] uppercase tracking-[0.28em] text-white/70"
              onClick={() => setOpen(false)}
            >
              Chiudi
            </button>
          </div>

          <nav className="mt-12" aria-label="Menu mobile">
            <ul className="space-y-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-serif text-[2rem] leading-none text-[#F5F0EA] transition-colors hover:text-white/70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto flex items-center gap-3 pt-10 text-[10px] uppercase tracking-[0.32em] text-white/55">
            <span>RO</span>
            <span className="text-white/24">|</span>
            <span>EN</span>
          </div>
        </div>
      </div>
    </>
  );
}
