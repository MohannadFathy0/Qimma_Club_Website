"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "../context/LanguageContext";

const navItems = {
  ar: [
    { href: "/", label: "الرئيسية" },
    { href: "/academies", label: "الأكاديميات والمدربون" },
    { href: "/booking", label: "حجز الملاعب" },
    { href: "/membership", label: "العضويات" },
    { href: "/contact", label: "تواصل معنا" },
  ],
  en: [
    { href: "/", label: "Home" },
    { href: "/academies", label: "Academies & Coaches" },
    { href: "/booking", label: "Court Booking" },
    { href: "/membership", label: "Memberships" },
    { href: "/contact", label: "Contact" },
  ],
};

export default function Navbar() {
  const { lang, toggleLang } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const items = navItems[lang];
  const isAr = lang === "ar";

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#07090C]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#B8FF2C] to-[#76B900] text-[#07090C] font-black text-lg shadow-lg neon-glow transition-transform group-hover:scale-105">
            Q
          </div>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-white leading-none">
              {isAr ? "نادي القمة" : "AL-QIMMA CLUB"}
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-wider text-[#E5B85B]">
              {isAr ? "رياضة • مجتمع • تميّز" : "SPORT • COMMUNITY • EXCELLENCE"}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#B8FF2C]"
                    : "text-slate-300 hover:text-[#B8FF2C]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold tracking-wider text-slate-200 transition hover:border-[#B8FF2C]/60 hover:text-[#B8FF2C] cursor-pointer"
          >
            {isAr ? "EN" : "عربي"}
          </button>
          <Link
            href="/booking"
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#B8FF2C] px-4 py-2 text-xs sm:text-sm font-extrabold text-[#07090C] transition hover:bg-[#ccff66] neon-glow"
          >
            {isAr ? "احجز ملعبك" : "Book a Court"}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-white/15 p-2 text-slate-200 hover:border-[#B8FF2C]"
            aria-label="Menu"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-white/10 bg-[#0B0E14] px-6 py-5 space-y-3">
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block py-1.5 text-base font-semibold ${
                  active ? "text-[#B8FF2C]" : "text-slate-200 hover:text-[#B8FF2C]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/booking"
            onClick={() => setOpen(false)}
            className="mt-2 block w-full rounded-xl bg-[#B8FF2C] py-3 text-center text-sm font-extrabold text-[#07090C]"
          >
            {isAr ? "احجز ملعبك الآن" : "Book Your Court"}
          </Link>
        </div>
      )}
    </header>
  );
}
