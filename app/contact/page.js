"use client";

import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const branches = {
  ar: [
    {
      name: "الفرع الرئيسي — التجمع الخامس",
      address: "محور التسعين الشمالي، بجوار بوابة 3، القاهرة الجديدة",
      hours: "يومياً: 6:00 صباحاً – 12:00 منتصف الليل",
      phone: "+20 100 998 4420",
    },
    {
      name: "فرع الشيخ زايد",
      address: "محور 26 يوليو، منطقة الأندية الرياضية، الشيخ زايد",
      hours: "يومياً: 6:00 صباحاً – 12:00 منتصف الليل",
      phone: "+20 100 998 4425",
    },
  ],
  en: [
    {
      name: "Flagship Branch — New Cairo",
      address: "North 90th Street, Gate 3, New Cairo, Egypt",
      hours: "Daily: 6:00 AM – 12:00 Midnight",
      phone: "+20 100 998 4420",
    },
    {
      name: "Sheikh Zayed Branch",
      address: "26th of July Corridor, Sports District, Sheikh Zayed",
      hours: "Daily: 6:00 AM – 12:00 Midnight",
      phone: "+20 100 998 4425",
    },
  ],
};

export default function ContactPage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const [form, setForm] = useState({ name: "", phone: "", topic: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSent(true);
    setForm({ name: "", phone: "", topic: "", message: "" });
  };

  return (
    <div className="pt-28 pb-24 bg-grid-pattern min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 animate-fade-up">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#B8FF2C]">
            {isAr ? "نحن هنا لخدمتك" : "GET IN TOUCH"}
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white">
            {isAr ? "تواصل معنا أو زر أحد فروعنا" : "Contact Us & Club Branches"}
          </h1>
          <p className="mt-3 text-slate-400">
            {isAr
              ? "فريق خدمة الأعضاء جاهز للرد على استفسارات العضويات، الأكاديميات، وحجوزات الملاعب."
              : "Our member concierge team is ready to assist with memberships, academies, and court bookings."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Branches */}
          <div className="lg:col-span-5 space-y-5">
            {branches[lang].map((b, i) => (
              <div
                key={i}
                className="rounded-3xl border border-white/10 bg-[#0F131A] p-7 space-y-2.5"
              >
                <span className="inline-block rounded-full bg-[#B8FF2C]/15 px-3 py-1 text-xs font-bold text-[#B8FF2C]">
                  {isAr ? `فرع ${i + 1}` : `Branch ${i + 1}`}
                </span>
                <h2 className="text-xl font-extrabold text-white">{b.name}</h2>
                <p className="text-sm text-slate-400">{b.address}</p>
                <p className="text-xs text-[#E5B85B] font-semibold">{b.hours}</p>
                <p dir="ltr" className="text-sm font-bold text-white pt-1">
                  {b.phone}
                </p>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0F131A] p-7 sm:p-10">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#B8FF2C]/20 text-[#B8FF2C] text-2xl font-black">
                  ✓
                </div>
                <h3 className="text-2xl font-black text-white">
                  {isAr ? "تم إرسال رسالتك بنجاح!" : "Message Sent Successfully!"}
                </h3>
                <p className="text-sm text-slate-400">
                  {isAr
                    ? "سيتواصل معك فريق نادي القمة في أقرب وقت."
                    : "Our team will get back to you shortly."}
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="rounded-xl border border-white/15 px-6 py-2.5 text-sm font-bold text-white hover:border-[#B8FF2C] cursor-pointer"
                >
                  {isAr ? "إرسال رسالة أخرى" : "Send Another Message"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-xl font-extrabold text-white mb-2">
                  {isAr ? "أرسل لنا رسالة" : "Send Us a Message"}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={isAr ? "الاسم الكامل" : "Full Name"}
                    className="rounded-xl border border-white/15 bg-[#07090C] px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#B8FF2C] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={isAr ? "رقم الهاتف" : "Phone Number"}
                    className="rounded-xl border border-white/15 bg-[#07090C] px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#B8FF2C] focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  placeholder={
                    isAr
                      ? "الموضوع (عضوية، أكاديمية، حجز ملعب...)"
                      : "Subject (Membership, Academy, Court Booking...)"
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#07090C] px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#B8FF2C] focus:outline-none"
                />
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={isAr ? "اكتب رسالتك هنا..." : "Write your message..."}
                  className="w-full rounded-xl border border-white/15 bg-[#07090C] px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#B8FF2C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto rounded-xl bg-[#B8FF2C] px-8 py-3.5 text-sm font-extrabold text-[#07090C] transition hover:bg-[#ccff66] neon-glow cursor-pointer"
                >
                  {isAr ? "إرسال الرسالة" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
