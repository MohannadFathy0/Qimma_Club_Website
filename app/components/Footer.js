"use client";

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { clubData } from "../data/clubData";

export default function Footer() {
  const { lang } = useLanguage();
  const t = clubData[lang];
  const isAr = lang === "ar";

  const quickLinks = isAr
    ? [
        { href: "/", label: "الرئيسية" },
        { href: "/academies", label: "الأكاديميات والمدربون" },
        { href: "/booking", label: "حجز الملاعب والخدمات" },
        { href: "/membership", label: "باقات العضوية" },
        { href: "/contact", label: "تواصل معنا" },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/academies", label: "Academies & Coaches" },
        { href: "/booking", label: "Court & Service Booking" },
        { href: "/membership", label: "Membership Tiers" },
        { href: "/contact", label: "Contact Us" },
      ];

  return (
    <footer className="mt-auto border-t border-white/10 bg-[#050709] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B8FF2C] text-[#07090C] font-black text-lg">
                Q
              </div>
              <span className="text-lg font-extrabold text-white">
                {t.brand.name}
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              {t.footer.about}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">{t.footer.linksTitle}</h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 transition hover:text-[#B8FF2C]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">{t.footer.contactTitle}</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>{t.footer.address}</li>
              <li>{t.footer.hours}</li>
              <li dir="ltr" className="text-slate-200 font-semibold">
                {t.footer.phone}
              </li>
              <li>{t.footer.email}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
          {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
