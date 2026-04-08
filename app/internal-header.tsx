"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home", key: "home" },
  { href: "/struttura", label: "La Struttura", key: "struttura" },
  { href: "/camere", label: "Camere", key: "camere" },
  { href: "/esperienze", label: "Esperienze", key: "esperienze" },
  { href: "/contatti", label: "Contatti", key: "contatti" },
] as const;

type InternalHeaderProps = {
  active: "struttura" | "camere" | "esperienze" | "contatti";
};

export default function InternalHeader({ active }: InternalHeaderProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="px-5 pb-4 pt-5 sm:px-6 sm:pb-5 sm:pt-6 lg:px-8 lg:pb-6 lg:pt-8 xl:px-12">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 border-b border-[#4A5D3A]/12 pb-5 sm:pb-6">
          <Link
            href="/"
            aria-label="Pensiunea Victoria"
            className="inline-flex items-center py-1"
          >
            <Image
              src="/logo.svg"
              alt="Pensiunea Victoria"
              width={756}
              height={629}
              priority
              className="h-9 w-auto brightness-0 saturate-100 sm:h-10"
            />
          </Link>

          <nav
            className="hidden items-center gap-8 text-[11px] uppercase tracking-[0.24em] text-[#1A1A18]/62 lg:flex"
            aria-label="Navigazione principale"
          >
            {navLinks.map((link) => {
              const isActive = link.key === active;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`transition-colors ${
                    isActive
                      ? "text-[#4A5D3A] hover:text-[#3C4B2F]"
                      : "hover:text-[#1A1A18]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden text-[10px] uppercase tracking-[0.28em] text-[#1A1A18]/48 lg:block">
            Sâmbăta de Sus
          </div>

          <button
            type="button"
            aria-label={open ? "Chiudi menu" : "Apri menu"}
            aria-expanded={open}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#4A5D3A]/16 bg-white/80 text-[#1A1A18] backdrop-blur-[10px] lg:hidden"
            onClick={() => setOpen((current) => !current)}
          >
            <span
              className={`absolute h-px w-4 bg-current transition-all duration-300 ${
                open ? "rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute h-px w-4 bg-current transition-all duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-px w-4 bg-current transition-all duration-300 ${
                open ? "-rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-[#F5F0EA]/96 px-6 pb-10 pt-28 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto flex h-full max-w-md flex-col">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.32em] text-[#1A1A18]/42">
              Menu
            </span>
            <button
              type="button"
              aria-label="Chiudi menu"
              className="text-[11px] uppercase tracking-[0.28em] text-[#1A1A18]/62"
              onClick={() => setOpen(false)}
            >
              Chiudi
            </button>
          </div>

          <nav className="mt-12" aria-label="Menu mobile">
            <ul className="space-y-6">
              {navLinks.map((link) => {
                const isActive = link.key === active;

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`font-serif text-[2rem] leading-none transition-colors ${
                        isActive
                          ? "text-[#4A5D3A]"
                          : "text-[#171815] hover:text-[#4A5D3A]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto flex items-center gap-3 pt-10 text-[10px] uppercase tracking-[0.32em] text-[#1A1A18]/45">
            <span>Sâmbăta de Sus</span>
            <span className="text-[#1A1A18]/22">|</span>
            <span>Monti Făgăraș</span>
          </div>
        </div>
      </div>
    </>
  );
}
