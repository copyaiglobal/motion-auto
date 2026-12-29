"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="absolute left-0 top-0 z-50 w-full border-b border-white/10 bg-[#090909]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:grid md:grid-cols-[1fr_auto_1fr] md:px-10 md:py-5">

        {/* LOGO */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center border border-[#C8A45D] transition duration-300 group-hover:bg-[#C8A45D] sm:h-11 sm:w-11">
            <span className="text-2xl font-semibold text-[#C8A45D] transition group-hover:text-black">
              M
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-[0.19em] text-white sm:text-xl">
              MOTION
            </span>
            <span className="mt-0.5 text-[8px] font-semibold tracking-[0.42em] text-[#C8A45D] sm:text-[9px]">
              AUTOMOTIVE
            </span>
          </div>
        </Link>

        {/* DESKTOP BOOK BUTTON */}
        <Link
          href="/contact"
          className="hidden border border-[#C8A45D] px-5 py-2.5 text-[10px] font-bold tracking-wider text-[#C8A45D] transition duration-300 hover:bg-[#C8A45D] hover:text-black md:col-start-3 md:row-start-1 md:block md:justify-self-end"
        >
          BOOK A SERVICE
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center justify-center gap-8 text-xs font-medium tracking-wider text-gray-300 md:flex">
          <Link href="/" className="transition hover:text-[#C8A45D]">
            HOME
          </Link>
          <Link href="/about" className="transition hover:text-[#C8A45D]">
            ABOUT
          </Link>
          <Link href="/services" className="transition hover:text-[#C8A45D]">
            SERVICES
          </Link>
          <Link href="/contact" className="transition hover:text-[#C8A45D]">
            CONTACT
          </Link>
        </nav>

        {/* MOBILE HAMBURGER */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#C8A45D] transition hover:border-[#C8A45D] md:hidden"
        >
          <div className="flex w-5 flex-col gap-[5px]">
            <span
              className={`h-[1.5px] w-full bg-current transition-all duration-300 ${
                menuOpen ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-full bg-current transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-full bg-current transition-all duration-300 ${
                menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[#090909] transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-[400px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-5">
          {[
            { label: "HOME", href: "/" },
            { label: "ABOUT", href: "/about" },
            { label: "SERVICES", href: "/services" },
            { label: "CONTACT", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="border-b border-white/10 py-4 text-xs font-medium tracking-[0.18em] text-gray-300 transition hover:text-[#C8A45D]"
            >
              {item.label}
            </Link>
          ))}

        </nav>
      </div>
    </header>
  );
}