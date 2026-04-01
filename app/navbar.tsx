"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const links = [
  { href: "#storia", label: "La Struttura" },
  { href: "#camere", label: "Camere" },
  { href: "#esperienze", label: "Esperienze" },
  { href: "#contatti", label: "Contatti" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* When menu is open, force solid bg + dark text even on hero */
  const solid = scrolled || open;

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-[#F5F0EA]/90 backdrop-blur-md border-b border-[#1A1A18]/5"
          : "bg-transparent border-b border-transparent"
      }`}
      role="navigation"
      aria-label="Navigazione principale"
    >
      <div className="mx-auto max-w-[1400px] flex items-center justify-between px-5 py-4 sm:px-6 sm:py-5 lg:px-12">
        <Link
          href="/"
          className={`font-serif text-lg tracking-[0.04em] lg:text-xl transition-colors duration-500 ${
            solid ? "text-[#1A1A18]" : "text-white"
          }`}
        >
          Pensiunea Victoria
        </Link>

        {/* Desktop */}
        <div
          className={`hidden lg:flex items-center gap-10 text-[13px] tracking-[0.08em] uppercase transition-colors duration-500 ${
            solid ? "text-[#1A1A18]" : "text-white/90"
          }`}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:opacity-60 transition-opacity"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contatti"
            className={`ml-4 px-6 py-2.5 border transition-all duration-500 ${
              solid
                ? "border-[#1A1A18] hover:bg-[#1A1A18] hover:text-[#F5F0EA]"
                : "border-white/40 hover:bg-white/10"
            }`}
          >
            Prenota
          </a>
        </div>

        {/* Hamburger */}
        <button
          aria-label={open ? "Chiudi menu" : "Apri menu"}
          aria-expanded={open}
          className="lg:hidden flex flex-col gap-[5px] w-6"
          onClick={() => setOpen(!open)}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-[1px] transition-all duration-300 ${
                solid ? "bg-[#1A1A18]" : "bg-white"
              } ${open && i === 0 ? "rotate-45 translate-y-[6px]" : ""} ${
                open && i === 1 ? "opacity-0" : ""
              } ${open && i === 2 ? "-rotate-45 -translate-y-[6px]" : ""}`}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 bg-[#F5F0EA] ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-7 px-6 pb-10 pt-4 text-[13px] tracking-[0.08em] uppercase">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-[#1A1A18] hover:text-[#4A5D3A] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contatti"
            onClick={() => setOpen(false)}
            className="inline-flex w-fit border border-[#1A1A18] px-6 py-2.5 hover:bg-[#1A1A18] hover:text-[#F5F0EA] transition-colors"
          >
            Prenota
          </a>
        </div>
      </div>
    </nav>
  );
}
