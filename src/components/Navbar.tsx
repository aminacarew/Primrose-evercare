"use client";

import { useState, useEffect } from "react";
import { Menu, X, Search, ShoppingBag, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections/goddess-globe", label: "Goddess Globe Collection" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className="flex items-center justify-center px-3 py-2 text-center"
        style={{
          backgroundImage: "url('/goddess-silk-header.PNG')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <p className="font-heading text-base font-semibold tracking-[0.12em] text-[#71304F]">
          Welcome to GODDESS EMPIRE
        </p>
      </div>

      <nav
        className={`relative border-b border-[#D43185]/15 transition-all duration-300 ${
          scrolled ? "shadow-md" : ""
        }`}
        style={{
          backgroundColor: "#FFFFFF",
        }}
      >
        <div className="mx-auto flex min-h-[104px] max-w-[1500px] items-center justify-between gap-5 px-5 py-3 lg:px-10">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/goddess-empire-logo-transparent.PNG"
              alt="Goddess Empire"
              width={230}
              height={90}
              priority
              className="h-auto max-h-[82px] w-auto max-w-[190px] object-contain"
            />
          </Link>

          <div className="hidden items-center gap-5 xl:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap font-heading text-base font-semibold tracking-wide text-[#D43185] transition-colors hover:text-[#71304F]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden shrink-0 items-center gap-4 text-[#D43185] md:flex">
            <button aria-label="Search" className="transition-colors hover:text-[#71304F]">
              <Search size={21} strokeWidth={1.6} />
            </button>
            <button aria-label="My account" className="transition-colors hover:text-[#71304F]">
              <UserRound size={21} strokeWidth={1.6} />
            </button>
            <button aria-label="Shopping bag" className="transition-colors hover:text-[#71304F]">
              <ShoppingBag size={21} strokeWidth={1.6} />
            </button>
          </div>

          <button
            className="p-2 text-[#D43185] md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        <div className="hidden justify-center gap-7 border-t border-[#D43185]/10 px-4 py-3 md:flex xl:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-heading text-base font-semibold text-[#D43185] hover:text-[#71304F]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {isOpen && (
          <div className="border-t border-[#D43185]/15 bg-[#FFF1FC]/95 px-6 py-5 shadow-lg md:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-[#D43185] hover:text-[#71304F]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-6 border-t border-[#D43185]/15 pt-4 text-[#71304F]">
                <Search size={21} />
                <UserRound size={21} />
                <ShoppingBag size={21} />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

Then follow these steps
