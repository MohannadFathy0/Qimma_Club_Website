"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { clubData } from "../data/clubData";
import { useLanguage } from "../context/LanguageContext";

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [state, setState] = useState("initial"); // "initial" | "hidden" | "visible"

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setState("visible");
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      setState("visible");
      return;
    }

    setState("hidden");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    const fallback = setTimeout(() => setState("visible"), 1800);
    return () => {
      clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);

  const stateClass =
    state === "hidden" ? "reveal-hidden" : "reveal-visible";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${stateClass} ${className}`}
    >
      {children}
    </div>
  );
}

function HeroTypewriter({ line1, highlight, line2, subtitle }) {
  const fullHeadline = `${line1} ${highlight}\n${line2}`;
  const [charCount, setCharCount] = useState(0);
  const [subCount, setSubCount] = useState(0);

  useEffect(() => {
    setCharCount(0);
    setSubCount(0);
  }, [fullHeadline, subtitle]);

  useEffect(() => {
    if (charCount < fullHeadline.length) {
      const timer = setTimeout(() => {
        setCharCount((c) => c + 1);
      }, 48);
      return () => clearTimeout(timer);
    }
    if (subCount < subtitle.length) {
      const timer = setTimeout(() => {
        setSubCount((c) => Math.min(subtitle.length, c + 2));
      }, 22);
      return () => clearTimeout(timer);
    }
  }, [charCount, subCount, fullHeadline.length, subtitle.length]);

  const len1 = line1.length;
  const highlightStart = len1 + 1;
  const highlightEnd = highlightStart + highlight.length;
  const line2Start = highlightEnd + 1;

  const typedLine1 = fullHeadline.slice(0, Math.min(charCount, len1));
  const typedHighlight =
    charCount > highlightStart
      ? fullHeadline.slice(highlightStart, Math.min(charCount, highlightEnd))
      : "";
  const typedLine2 =
    charCount > line2Start ? fullHeadline.slice(line2Start, charCount) : "";

  const headlineDone = charCount >= fullHeadline.length;
  const subtitleDone = subCount >= subtitle.length;

  return (
    <>
      <h1 className="min-h-[2.4em] text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.15] text-white">
        <span>{typedLine1}</span>
        {typedHighlight && (
          <>
            {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B8FF2C] via-[#d9ff80] to-[#E5B85B]">
              {typedHighlight}
            </span>
          </>
        )}
        {charCount > highlightEnd && (
          <span className="block mt-2">
            {typedLine2}
            {!headlineDone && (
              <span className="inline-block w-[3px] h-[0.9em] align-middle bg-[#B8FF2C] ms-1.5 animate-cursor-blink" />
            )}
          </span>
        )}
        {charCount <= highlightEnd && (
          <span className="inline-block w-[3px] h-[0.9em] align-middle bg-[#B8FF2C] ms-1.5 animate-cursor-blink" />
        )}
      </h1>

      <p className="mt-6 min-h-[4.5rem] text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
        {subtitle.slice(0, subCount)}
        {headlineDone && !subtitleDone && (
          <span className="inline-block w-[2px] h-[1.05em] align-middle bg-[#B8FF2C] ms-1 animate-cursor-blink" />
        )}
      </p>
    </>
  );
}

const HERO_SLIDES = [
  "/images/hero-club.jpg",
  "/images/sport-football.jpg",
  "/images/sport-swimming.jpg",
  "/images/sport-tennis.jpg",
  "/images/sport-gym.jpg",
];

export default function SportsClubLanding() {
  const { lang, isRtl } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");
  const [billingCycle, setBillingCycle] = useState("yearly");
  const [formState, setFormState] = useState({ name: "", phone: "", sport: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const t = clubData[lang];

  const filteredSports =
    activeCategory === "all"
      ? t.sports.items
      : t.sports.items.filter((item) => item.category === activeCategory);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim()) return;
    setFormSubmitted(true);
    setFormState({ name: "", phone: "", sport: "" });
  };

  return (
    <div className="bg-[#07090C] text-[#F8FAFC]">

      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden">
        {/* Animated Ken Burns Background Slideshow */}
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((src, idx) => {
            const active = idx === heroSlide;
            return (
              <img
                key={src}
                src={src}
                alt={t.brand.name}
                className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1800ms] ease-in-out ${
                  active
                    ? "opacity-50 scale-110"
                    : "opacity-0 scale-100 pointer-events-none"
                }`}
              />
            );
          })}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090C] via-[#07090C]/70 to-[#07090C]/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07090C]/85 via-[#07090C]/35 to-transparent" />
          {/* Ambient Animated Glow Orbs */}
          <div className="pointer-events-none absolute -top-16 start-1/4 h-96 w-96 rounded-full bg-[#B8FF2C]/25 blur-[110px] animate-float-slow" />
          <div className="pointer-events-none absolute bottom-10 end-1/4 h-80 w-80 rounded-full bg-[#E5B85B]/25 blur-[110px] animate-float-delayed" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div
              style={{ animationDelay: "80ms" }}
              className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#B8FF2C]/30 bg-[#B8FF2C]/10 px-4 py-1.5 text-xs font-bold text-[#B8FF2C] mb-6 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#B8FF2C] animate-pulse" />
              <span>{t.hero.badge}</span>
            </div>

            <HeroTypewriter
              line1={t.hero.titleLine1}
              highlight={t.hero.titleHighlight}
              line2={t.hero.titleLine2}
              subtitle={t.hero.subtitle}
            />

            <div
              style={{ animationDelay: "380ms" }}
              className="animate-fade-up mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/booking"
                className="inline-flex items-center justify-center rounded-xl bg-[#B8FF2C] px-7 py-4 text-sm sm:text-base font-extrabold text-[#07090C] transition duration-300 hover:bg-[#ccff66] hover:-translate-y-1 hover:scale-[1.02] active:scale-95 neon-glow"
              >
                {isRtl ? "احجز ملعبك الآن" : "Book a Court Now"}
              </Link>
              <Link
                href="/membership"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm sm:text-base font-bold text-white backdrop-blur-md transition duration-300 hover:border-[#E5B85B] hover:text-[#E5B85B] hover:-translate-y-1"
              >
                {t.hero.primaryCta}
              </Link>
            </div>
          </div>

          {/* Stats Bar */}
          <div
            style={{ animationDelay: "480ms" }}
            className="animate-fade-up mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {t.hero.stats.map((stat, idx) => {
              const icons = [
                <svg key="members" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>,
                <svg key="trophy" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 21h8m-4-4v4m-5-9a5 5 0 0010 0V5H7v7zm10-5h2a2 2 0 012 2v1a3 3 0 01-3 3h-1M7 7H5a2 2 0 00-2 2v1a3 3 0 003 3h1" />
                </svg>,
                <svg key="coach" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>,
                <svg key="clock" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>,
              ];

              return (
                <div
                  key={idx}
                  className="card-shine group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0F131A]/85 p-5 sm:p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-[#B8FF2C]/50 hover:shadow-xl hover:shadow-[#B8FF2C]/10"
                >
                  <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#B8FF2C]/70 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B8FF2C]/25 bg-[#B8FF2C]/10 text-[#B8FF2C] transition-transform duration-300 group-hover:scale-110">
                      {icons[idx % icons.length]}
                    </div>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E5B85B]/70" />
                  </div>
                  <div className="mt-4">
                    <span
                      dir="ltr"
                      className="inline-block text-3xl sm:text-4xl font-black tracking-tight text-white transition-colors group-hover:text-[#B8FF2C]"
                    >
                      {stat.value}
                    </span>
                    <p className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Animated Sports Marquee Ticker */}
      <div className="relative overflow-hidden border-y border-[#B8FF2C]/20 bg-[#0B0F15] py-4">
        <div className={isRtl ? "animate-marquee-rtl" : "animate-marquee-ltr"}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-10 px-5">
              {(isRtl
                ? [
                    "⚽ أكاديمية كرة القدم FIFA",
                    "🏊 مسبح أولمبي 50 متر",
                    "🎾 ملاعب تنس وبادل بانورامية",
                    "🏋️ مركز الأداء واللياقة 2026",
                    "🧖 سبا واستشفاء رياضي",
                    "🏆 بطولات شهرية للأعضاء",
                  ]
                : [
                    "⚽ FIFA Football Academy",
                    "🏊 50m Olympic Aquatics",
                    "🎾 Panoramic Tennis & Padel",
                    "🏋️ 2026 Performance Lab",
                    "🧖 Spa & Cryo Recovery",
                    "🏆 Monthly Club Championships",
                  ]
              ).map((label, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-3 text-sm sm:text-base font-extrabold tracking-wide text-slate-200 whitespace-nowrap"
                >
                  <span className="h-2 w-2 rounded-full bg-[#B8FF2C]" />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Sports & Academies Section */}
      <section id="sports" className="relative py-24 bg-grid-pattern">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#B8FF2C]">
                {t.sports.eyebrow}
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">
                {t.sports.title}
              </h2>
              <p className="mt-3 text-slate-400 max-w-xl">
                {t.sports.subtitle}
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {t.sports.categories.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                      active
                        ? "bg-[#B8FF2C] text-[#07090C] neon-glow"
                        : "border border-white/10 bg-[#0F131A] text-slate-300 hover:border-white/30"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sports Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredSports.map((sport, idx) => (
              <Reveal key={sport.id} delay={idx * 100}>
                <div className="card-shine group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#0F131A] transition duration-300 hover:border-[#B8FF2C]/50 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#B8FF2C]/10">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={sport.image}
                      alt={sport.name}
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F131A] via-[#0F131A]/30 to-transparent" />
                    <span className="absolute top-4 start-4 rounded-full border border-[#E5B85B]/40 bg-[#07090C]/80 px-3.5 py-1 text-xs font-bold text-[#E5B85B] backdrop-blur-md">
                      {sport.badge}
                    </span>
                  </div>

                  <div className="p-7">
                    <h3 className="text-2xl font-extrabold text-white transition-colors group-hover:text-[#B8FF2C]">
                      {sport.name}
                    </h3>
                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                      {sport.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {sport.metrics.map((metric, i) => (
                        <span
                          key={i}
                          className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors group-hover:border-white/20"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                      <Link
                        href="/academies"
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#B8FF2C] group/link"
                      >
                        <span>{t.sports.bookBtn}</span>
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform duration-300 group-hover/link:translate-x-1 rtl:group-hover/link:-translate-x-1"
                        >
                          {isRtl ? "←" : "→"}
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social & Lifestyle Highlights */}
      <section id="facilities" className="py-24 bg-[#0B0E14] border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E5B85B]">
              {t.social.eyebrow}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">
              {t.social.title}
            </h2>
            <p className="mt-3 text-slate-400">{t.social.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.social.highlights.map((item, idx) => (
              <Reveal key={idx} delay={idx * 120}>
                <div className="card-shine h-full rounded-3xl border border-white/10 bg-[#0F131A] p-8 transition duration-300 hover:border-[#E5B85B]/50 hover:-translate-y-1.5">
                  <span className="inline-block rounded-full bg-[#E5B85B]/10 border border-[#E5B85B]/30 px-3 py-1 text-xs font-bold text-[#E5B85B]">
                    {item.tag}
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Events & Schedule */}
      <section id="schedule" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#B8FF2C]">
              {t.schedule.eyebrow}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">
              {t.schedule.title}
            </h2>
            <p className="mt-3 text-slate-400">{t.schedule.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.schedule.events.map((ev, idx) => (
              <Reveal key={idx} delay={idx * 90}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0F131A] p-6 transition duration-300 hover:border-[#B8FF2C]/50 hover:-translate-y-1">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-md bg-[#B8FF2C]/15 px-2.5 py-1 text-xs font-bold text-[#B8FF2C]">
                        {ev.tag}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {ev.day} • {ev.time}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-white">
                      {ev.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{ev.location}</p>
                  </div>
                  <a
                    href="#contact"
                    className="shrink-0 rounded-xl border border-white/15 px-4 py-2 text-xs font-bold text-white transition hover:border-[#B8FF2C] hover:text-[#B8FF2C] text-center"
                  >
                    {t.navCta}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Pricing */}
      <section id="membership" className="py-24 bg-[#0B0E14] border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#B8FF2C]">
              {t.membership.eyebrow}
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">
              {t.membership.title}
            </h2>
            <p className="mt-3 text-slate-400">{t.membership.subtitle}</p>

            {/* Billing Cycle Switch */}
            <div className="mt-8 inline-flex items-center rounded-full border border-white/10 bg-[#0F131A] p-1.5">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-white text-[#07090C]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {t.membership.billing.monthly}
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("yearly")}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  billingCycle === "yearly"
                    ? "bg-[#B8FF2C] text-[#07090C]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {t.membership.billing.yearly}
              </button>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {t.membership.plans.map((plan, idx) => (
              <Reveal key={idx} delay={idx * 120} className="h-full">
                <div
                  className={`card-shine relative flex h-full flex-col rounded-3xl p-8 transition duration-300 hover:-translate-y-2 ${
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

                  <h3 className="text-xl font-extrabold text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm text-slate-400">{plan.desc}</p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-4xl font-black text-white">
                      {billingCycle === "yearly" ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-sm font-medium text-slate-400">
                      {plan.currency}
                    </span>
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

                  <a
                    href="#contact"
                    className={`mt-8 block w-full rounded-xl py-3.5 text-center text-sm font-extrabold transition duration-300 active:scale-95 ${
                      plan.featured
                        ? "bg-[#B8FF2C] text-[#07090C] hover:bg-[#ccff66]"
                        : "border border-white/15 bg-white/5 text-white hover:border-[#B8FF2C] hover:text-[#B8FF2C]"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Book Free Tour CTA */}
      <section id="contact" className="py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#B8FF2C]/30 bg-gradient-to-br from-[#121821] via-[#0F131A] to-[#0B110D] p-8 sm:p-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-black text-white">
                {t.ctaBanner.title}
              </h2>
              <p className="mt-3 text-slate-300">{t.ctaBanner.subtitle}</p>
            </div>

            {formSubmitted ? (
              <div className="mt-8 rounded-2xl border border-[#B8FF2C]/40 bg-[#B8FF2C]/10 p-6 text-[#B8FF2C] font-bold">
                {t.ctaBanner.successMsg}
              </div>
            ) : (
              <form
                onSubmit={handleFormSubmit}
                className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4"
              >
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, name: e.target.value }))
                  }
                  placeholder={t.ctaBanner.namePlaceholder}
                  className="rounded-xl border border-white/15 bg-[#07090C]/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#B8FF2C] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  value={formState.phone}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, phone: e.target.value }))
                  }
                  placeholder={t.ctaBanner.phonePlaceholder}
                  className="rounded-xl border border-white/15 bg-[#07090C]/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#B8FF2C] focus:outline-none"
                />
                <input
                  type="text"
                  value={formState.sport}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, sport: e.target.value }))
                  }
                  placeholder={t.ctaBanner.sportPlaceholder}
                  className="rounded-xl border border-white/15 bg-[#07090C]/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#B8FF2C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="sm:col-span-3 md:col-span-1 rounded-xl bg-[#B8FF2C] px-6 py-3.5 text-sm font-extrabold text-[#07090C] transition hover:bg-[#ccff66] neon-glow cursor-pointer"
                >
                  {t.ctaBanner.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
