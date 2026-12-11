"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { clubData } from "../data/clubData";

const faqs = {
  ar: [
    {
      q: "هل يمكن تجميد العضوية أثناء السفر؟",
      a: "نعم، تتيح جميع العضويات السنوية تجميد الاشتراك حتى 60 يوماً مجاناً عبر التطبيق أو مكتب شؤون الأعضاء.",
    },
    {
      q: "هل تشمل العضوية العائلية خصومات على الأكاديميات؟",
      a: "نعم، تحصل العائلة على خصم 30% على جميع أكاديميات كرة القدم والسباحة والتنس للأطفال.",
    },
    {
      q: "هل يمكن تجربة النادي قبل الاشتراك؟",
      a: "بالتأكيد! يمكنك حجز جولة مجانية وتجربة المرافق لمدة يوم كامل بالتنسيق مع فريق العضويات.",
    },
  ],
  en: [
    {
      q: "Can I freeze my membership while traveling?",
      a: "Yes, all annual memberships include up to 60 days of complimentary freeze via our app or member desk.",
    },
    {
      q: "Does the Family VIP tier include junior academy discounts?",
      a: "Yes, Family VIP members enjoy 30% off all youth football, swimming, and tennis academies.",
    },
    {
      q: "Can I tour the club before signing up?",
      a: "Absolutely! Schedule a complimentary private tour and day pass with our membership concierge.",
    },
  ],
};

export default function MembershipPage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const t = clubData[lang].membership;
  const [billing, setBilling] = useState("yearly");
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="pt-28 pb-24 bg-grid-pattern min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto animate-fade-up">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#B8FF2C]">
            {t.eyebrow}
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white">
            {t.title}
          </h1>
          <p className="mt-3 text-slate-400">{t.subtitle}</p>

          <div className="mt-8 inline-flex items-center rounded-full border border-white/10 bg-[#0F131A] p-1.5">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                billing === "monthly"
                  ? "bg-white text-[#07090C]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {t.billing.monthly}
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                billing === "yearly"
                  ? "bg-[#B8FF2C] text-[#07090C]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {t.billing.yearly}
            </button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {t.plans.map((plan, idx) => (
            <div
              key={idx}
              className={`card-shine relative flex flex-col rounded-3xl p-8 transition duration-300 hover:-translate-y-2 ${
                plan.featured
                  ? "border-2 border-[#B8FF2C] bg-gradient-to-b from-[#131A14] to-[#0F131A] neon-glow"
                  : "border border-white/10 bg-[#0F131A] hover:border-white/25"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3.5 start-8 rounded-full bg-[#B8FF2C] px-4 py-1 text-xs font-black text-[#07090C]">
                  {plan.badge}
                </span>
              )}
              <h2 className="text-xl font-extrabold text-white">{plan.name}</h2>
              <p className="mt-2 text-sm text-slate-400">{plan.desc}</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-4xl font-black text-white">
                  {billing === "yearly" ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                <span className="text-sm text-slate-400">{plan.currency}</span>
              </div>
              <ul className="mt-8 space-y-3.5 flex-1">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-200">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B8FF2C]/15 text-[#B8FF2C] text-xs font-bold">
                      ✓
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`mt-8 block w-full rounded-xl py-3.5 text-center text-sm font-extrabold transition ${
                  plan.featured
                    ? "bg-[#B8FF2C] text-[#07090C] hover:bg-[#ccff66]"
                    : "border border-white/15 bg-white/5 text-white hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-24 max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-8">
            {isAr ? "الأسئلة الشائعة حول العضوية" : "Membership FAQs"}
          </h2>
          <div className="space-y-3">
            {faqs[lang].map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-[#0F131A] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between px-6 py-4 text-start font-bold text-white cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <span className="text-[#B8FF2C] text-xl">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-400 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
