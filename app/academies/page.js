"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

const academiesData = {
  ar: {
    eyebrow: "برامج تدريب احترافية",
    title: "الأكاديميات ونخبة المدربين",
    subtitle:
      "مناهج تدريبية معتمدة دولياً لبناء الأبطال من الناشئين حتى المحترفين.",
    programs: [
      {
        name: "أكاديمية كرة القدم",
        ages: "6 – 18 سنة",
        schedule: "الأحد، الثلاثاء، الخميس — 5:00 مساءً",
        coach: "كابتن طارق منصور (رخصة UEFA A)",
        image: "/images/sport-football.jpg",
        price: "950 ج.م / شهر",
      },
      {
        name: "أكاديمية السباحة الأولمبية",
        ages: "4 سنوات فأكثر",
        schedule: "السبت، الإثنين، الأربعاء — 4:30 مساءً",
        coach: "كابتن سارة النجار (بطلة أفريقيا السابقة)",
        image: "/images/sport-swimming.jpg",
        price: "850 ج.م / شهر",
      },
      {
        name: "أكاديمية التنس والبادل",
        ages: "7 سنوات فأكثر",
        schedule: "الجمعة والسبت — 10:00 صباحاً",
        coach: "كابتن كريم الشريف (مدرب ITF معتمد)",
        image: "/images/sport-tennis.jpg",
        price: "1,100 ج.م / شهر",
      },
      {
        name: "برنامج الإعداد البدني والكروس فت",
        ages: "16 سنة فأكثر",
        schedule: "يومياً — 7:00 صباحاً و 7:00 مساءً",
        coach: "كابتن عمر حسن (أخصائي أداء رياضي NSCA)",
        image: "/images/sport-gym.jpg",
        price: "1,200 ج.م / شهر",
      },
    ],
  },
  en: {
    eyebrow: "PRO TRAINING PROGRAMS",
    title: "Academies & Certified Coaches",
    subtitle:
      "Internationally accredited training curricula designed to forge champions from youth to pro levels.",
    programs: [
      {
        name: "Football Academy",
        ages: "Ages 6 – 18",
        schedule: "Sun, Tue, Thu — 5:00 PM",
        coach: "Coach Tarek Mansour (UEFA A License)",
        image: "/images/sport-football.jpg",
        price: "950 EGP / mo",
      },
      {
        name: "Olympic Aquatics Academy",
        ages: "Ages 4+",
        schedule: "Sat, Mon, Wed — 4:30 PM",
        coach: "Coach Sara El-Naggar (Former African Champion)",
        image: "/images/sport-swimming.jpg",
        price: "850 EGP / mo",
      },
      {
        name: "Tennis & Padel Academy",
        ages: "Ages 7+",
        schedule: "Fri & Sat — 10:00 AM",
        coach: "Coach Karim El-Sherif (ITF Certified)",
        image: "/images/sport-tennis.jpg",
        price: "1,100 EGP / mo",
      },
      {
        name: "Performance & CrossFit Lab",
        ages: "Ages 16+",
        schedule: "Daily — 7:00 AM & 7:00 PM",
        coach: "Coach Omar Hassan (NSCA Performance Specialist)",
        image: "/images/sport-gym.jpg",
        price: "1,200 EGP / mo",
      },
    ],
  },
};

export default function AcademiesPage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const data = academiesData[lang];
  const [registered, setRegistered] = useState(null);

  return (
    <div className="pt-28 pb-24 bg-grid-pattern min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14 animate-fade-up">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#B8FF2C]">
            {data.eyebrow}
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white">
            {data.title}
          </h1>
          <p className="mt-3 text-slate-400">{data.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {data.programs.map((prog, idx) => (
            <div
              key={idx}
              className="card-shine group overflow-hidden rounded-3xl border border-white/10 bg-[#0F131A] transition duration-300 hover:border-[#B8FF2C]/50 hover:-translate-y-1.5"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={prog.image}
                  alt={prog.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F131A] via-[#0F131A]/30 to-transparent" />
                <span className="absolute top-4 start-4 rounded-full bg-[#B8FF2C] px-3.5 py-1 text-xs font-black text-[#07090C]">
                  {prog.price}
                </span>
              </div>

              <div className="p-7 space-y-3">
                <h2 className="text-2xl font-extrabold text-white">
                  {prog.name}
                </h2>
                <div className="space-y-1.5 text-sm text-slate-300">
                  <p>
                    <span className="text-[#E5B85B] font-bold">
                      {isAr ? "الفئة العمرية: " : "Age Group: "}
                    </span>
                    {prog.ages}
                  </p>
                  <p>
                    <span className="text-[#E5B85B] font-bold">
                      {isAr ? "المواعيد: " : "Schedule: "}
                    </span>
                    {prog.schedule}
                  </p>
                  <p>
                    <span className="text-[#E5B85B] font-bold">
                      {isAr ? "المدرب الرئيسي: " : "Head Coach: "}
                    </span>
                    {prog.coach}
                  </p>
                </div>

                <div className="pt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setRegistered(prog.name)}
                    className="rounded-xl bg-[#B8FF2C] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#07090C] transition hover:bg-[#ccff66] cursor-pointer"
                  >
                    {isAr ? "سجّل حصة تجريبية مجانية" : "Book Free Trial"}
                  </button>
                  <Link
                    href="/booking"
                    className="rounded-xl border border-white/15 px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
                  >
                    {isAr ? "احجز ملعب" : "Book a Court"}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {registered && (
          <div className="mt-10 rounded-2xl border border-[#B8FF2C]/40 bg-[#B8FF2C]/10 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm font-bold text-[#B8FF2C]">
              {isAr
                ? `تم تسجيل رغبتك في حصة تجريبية لـ "${registered}"! يمكنك إكمال بياناتك في صفحة التواصل.`
                : `Trial interest noted for "${registered}"! Complete your details on the Contact page.`}
            </p>
            <Link
              href="/contact"
              className="shrink-0 rounded-xl bg-[#B8FF2C] px-5 py-2.5 text-xs font-extrabold text-[#07090C]"
            >
              {isAr ? "إكمال التسجيل" : "Complete Registration"}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
