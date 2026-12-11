"use client";

import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const facilities = {
  ar: [
    {
      id: "football",
      name: "ملعب كرة قدم خماسي / سباعي",
      price: 450,
      duration: "60 دقيقة",
      image: "/images/sport-football.jpg",
      tag: "عشب FIFA هجين",
    },
    {
      id: "padel",
      name: "ملعب بادل بانورامي",
      price: 380,
      duration: "60 دقيقة",
      image: "/images/sport-tennis.jpg",
      tag: "إضاءة LED احترافية",
    },
    {
      id: "tennis",
      name: "ملعب تنس أرضي دولي",
      price: 320,
      duration: "60 دقيقة",
      image: "/images/sport-tennis.jpg",
      tag: "أرضية صلبة",
    },
    {
      id: "swimming",
      name: "حارة سباحة أولمبية خاصة",
      price: 250,
      duration: "60 دقيقة",
      image: "/images/sport-swimming.jpg",
      tag: "مسبح 50م مدفأ",
    },
    {
      id: "recovery",
      name: "جلسة استشفاء رياضي وساونا",
      price: 500,
      duration: "45 دقيقة",
      image: "/images/sport-gym.jpg",
      tag: "حمام ثلج + ساونا",
    },
  ],
  en: [
    {
      id: "football",
      name: "5v5 / 7v7 Football Pitch",
      price: 450,
      duration: "60 mins",
      image: "/images/sport-football.jpg",
      tag: "FIFA Hybrid Turf",
    },
    {
      id: "padel",
      name: "Panoramic Padel Court",
      price: 380,
      duration: "60 mins",
      image: "/images/sport-tennis.jpg",
      tag: "Pro LED Lighting",
    },
    {
      id: "tennis",
      name: "Championship Tennis Court",
      price: 320,
      duration: "60 mins",
      image: "/images/sport-tennis.jpg",
      tag: "Pro Hardcourt",
    },
    {
      id: "swimming",
      name: "Private Olympic Pool Lane",
      price: 250,
      duration: "60 mins",
      image: "/images/sport-swimming.jpg",
      tag: "50m Heated Indoor",
    },
    {
      id: "recovery",
      name: "Athletic Recovery & Sauna",
      price: 500,
      duration: "45 mins",
      image: "/images/sport-gym.jpg",
      tag: "Cold Plunge + Sauna",
    },
  ],
};

const timeSlots = [
  "09:00 AM",
  "11:00 AM",
  "02:00 PM",
  "04:00 PM",
  "06:00 PM",
  "07:30 PM",
  "09:00 PM",
  "10:30 PM",
];

export default function BookingPage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const list = facilities[lang];

  const [selectedFacility, setSelectedFacility] = useState(list[0].id);
  const [selectedDate, setSelectedDate] = useState("2026-12-12");
  const [selectedSlot, setSelectedSlot] = useState("07:30 PM");
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [bookingRef, setBookingRef] = useState(null);

  const activeFacility =
    list.find((f) => f.id === selectedFacility) || list[0];

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) return;
    const ref = `AQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(ref);
  };

  return (
    <div className="pt-28 pb-24 bg-grid-pattern min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 animate-fade-up">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#B8FF2C]">
            {isAr ? "الحجز الإلكتروني الفوري" : "INSTANT ONLINE BOOKING"}
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white">
            {isAr ? "احجز ملعبك أو خدمتك في ثوانٍ" : "Book Your Court or Service"}
          </h1>
          <p className="mt-3 text-slate-400">
            {isAr
              ? "اختر الملعب أو خدمة الاستشفاء، حدد اليوم والوقت المناسب، واحصل على تأكيد فوري برقم حجز."
              : "Choose your arena or recovery session, pick a date and time slot, and get instant digital confirmation."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Facility Selection */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-lg font-extrabold text-white mb-2">
              {isAr ? "1. اختر الملعب أو الخدمة" : "1. Select Facility or Service"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {list.map((fac) => {
                const isSelected = fac.id === selectedFacility;
                return (
                  <button
                    key={fac.id}
                    type="button"
                    onClick={() => {
                      setSelectedFacility(fac.id);
                      setBookingRef(null);
                    }}
                    className={`card-shine text-start overflow-hidden rounded-2xl border transition duration-300 cursor-pointer ${
                      isSelected
                        ? "border-[#B8FF2C] bg-[#121912] neon-glow -translate-y-0.5"
                        : "border-white/10 bg-[#0F131A] hover:border-white/30"
                    }`}
                  >
                    <div className="relative h-32 w-full overflow-hidden">
                      <img
                        src={fac.image}
                        alt={fac.name}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F131A] via-transparent to-transparent" />
                      <span className="absolute top-3 start-3 rounded-full bg-[#07090C]/80 border border-white/15 px-2.5 py-0.5 text-[11px] font-bold text-[#E5B85B]">
                        {fac.tag}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-extrabold text-white text-base">
                        {fac.name}
                      </h3>
                      <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                        <span>{fac.duration}</span>
                        <span className="text-sm font-black text-[#B8FF2C]">
                          {fac.price} {isAr ? "ج.م" : "EGP"}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Date, Time & Checkout */}
          <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0F131A] p-6 sm:p-8 sticky top-24">
            {bookingRef ? (
              <div className="text-center py-6 space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#B8FF2C]/20 text-[#B8FF2C] text-3xl font-black">
                  ✓
                </div>
                <h3 className="text-2xl font-black text-white">
                  {isAr ? "تم تأكيد حجزك بنجاح!" : "Booking Confirmed!"}
                </h3>
                <p className="text-sm text-slate-400">
                  {isAr
                    ? "يرجى إظهار كود الحجز عند بوابة الدخول:"
                    : "Present this booking code at the club reception:"}
                </p>
                <div className="rounded-2xl border border-[#B8FF2C]/40 bg-[#07090C] py-4 px-6">
                  <span className="text-2xl font-black tracking-widest text-[#B8FF2C]">
                    {bookingRef}
                  </span>
                </div>
                <div className="text-start rounded-2xl bg-white/5 p-4 text-sm space-y-1.5 text-slate-300">
                  <div>
                    <strong className="text-white">
                      {isAr ? "الخدمة:" : "Service:"}
                    </strong>{" "}
                    {activeFacility.name}
                  </div>
                  <div>
                    <strong className="text-white">
                      {isAr ? "التاريخ والوقت:" : "Date & Time:"}
                    </strong>{" "}
                    {selectedDate} • {selectedSlot}
                  </div>
                  <div>
                    <strong className="text-white">
                      {isAr ? "الإجمالي:" : "Total:"}
                    </strong>{" "}
                    {activeFacility.price} {isAr ? "ج.م" : "EGP"}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setBookingRef(null);
                    setGuestName("");
                    setGuestPhone("");
                  }}
                  className="mt-4 w-full rounded-xl border border-white/15 py-3 text-sm font-bold text-white hover:border-[#B8FF2C] hover:text-[#B8FF2C] cursor-pointer"
                >
                  {isAr ? "حجز موعد آخر" : "Book Another Slot"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirm} className="space-y-6">
                <div>
                  <h2 className="text-lg font-extrabold text-white">
                    {isAr ? "2. تفاصيل الموعد" : "2. Schedule Details"}
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    {activeFacility.name} —{" "}
                    <span className="text-[#B8FF2C] font-bold">
                      {activeFacility.price} {isAr ? "ج.م" : "EGP"}
                    </span>
                  </p>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">
                    {isAr ? "التاريخ" : "Date"}
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#07090C] px-4 py-3 text-sm text-white focus:border-[#B8FF2C] focus:outline-none"
                  />
                </div>

                {/* Time Slots */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">
                    {isAr ? "اختر التوقيت المتاح" : "Select Available Time"}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`rounded-xl py-2.5 text-xs font-bold transition cursor-pointer ${
                          selectedSlot === slot
                            ? "bg-[#B8FF2C] text-[#07090C]"
                            : "border border-white/10 bg-[#07090C] text-slate-300 hover:border-white/30"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Guest Info */}
                <div className="space-y-3">
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={isAr ? "الاسم الكامل" : "Full Name"}
                    className="w-full rounded-xl border border-white/15 bg-[#07090C] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#B8FF2C] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder={isAr ? "رقم الهاتف" : "Phone Number"}
                    className="w-full rounded-xl border border-white/15 bg-[#07090C] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#B8FF2C] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#B8FF2C] py-3.5 text-sm font-extrabold text-[#07090C] transition hover:bg-[#ccff66] neon-glow cursor-pointer"
                >
                  {isAr
                    ? `تأكيد الحجز (${activeFacility.price} ج.م)`
                    : `Confirm Booking (${activeFacility.price} EGP)`}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
