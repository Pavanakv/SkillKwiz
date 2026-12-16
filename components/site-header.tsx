"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    // sticky (not fixed): the header takes up its own space, so page content
    // and banners can never slide underneath it.
    // White background: the official logo is purple (#69226F) + black text,
    // which is only clearly visible on a light background.
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Official logo: icon + "SkillKwiz" + "How much do you know ?" */}
        <Link
          href="/"
          className="flex items-center"
          aria-label="SkillKwiz home"
          onClick={() => setIsMenuOpen(false)}
        >
          <Image
            src="/brand/skillkwiz-logo.svg"
            alt="SkillKwiz - How much do you know?"
            width={451}
            height={117}
            priority
            unoptimized
            className="h-14 w-auto md:h-16"
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`group relative px-4 py-7 text-sm transition-all lg:text-base ${
                pathname === href
                  ? "font-semibold text-[#f73c5c]"
                  : "text-[#272727] hover:text-[#00418d]"
              }`}
            >
              <span>{label}</span>
              <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 transform bg-gradient-to-r from-[#2a8bea] to-[#ff9d00] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
          <Link
            href="/services"
            className="ml-3 rounded-full bg-[#f73c5c] px-5 py-2 text-sm font-medium text-white transition hover:bg-opacity-90 lg:text-base"
          >
            Sign Up
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="text-[#272727] focus:outline-none md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <nav
          className="flex flex-col items-center gap-1 border-t border-gray-200 bg-white pb-4 pt-2 md:hidden"
          aria-label="Mobile"
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsMenuOpen(false)}
              className={`w-full py-3 text-center text-lg ${
                pathname === href
                  ? "font-semibold text-[#f73c5c]"
                  : "text-[#272727]"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/services"
            onClick={() => setIsMenuOpen(false)}
            className="mt-2 rounded-full bg-[#f73c5c] px-8 py-2.5 font-medium text-white"
          >
            Sign Up
          </Link>
        </nav>
      )}
    </header>
  );
}