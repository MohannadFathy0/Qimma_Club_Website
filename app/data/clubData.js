export const clubData = {
  ar: {
    dir: "rtl",
    brand: {
      name: "نادي القمة",
      tagline: "رياضة • مجتمع • تميّز",
      est: "تأسس 1998",
    },
    nav: [
      { id: "sports", label: "الرياضات والأكاديميات" },
      { id: "facilities", label: "المرافق والاجتماعيات" },
      { id: "schedule", label: "الفعاليات والمواعيد" },
      { id: "membership", label: "العضويات" },
      { id: "contact", label: "تواصل معنا" },
    ],
    navCta: "انضم للنادي",
    langToggle: "EN",
    hero: {
      badge: "موسم 2026 — التسجيل مفتوح الآن",
      titleLine1: "حيث يُصنع",
      titleHighlight: "الأبطال",
      titleLine2: "وتُبنى المجتمعات",
      subtitle:
        "تجربة رياضية واجتماعية متكاملة بمواصفات أولمبية. ملاعب كرة قدم احترافية، مسابح أولمبية مغطاة، ملاعب تنس دولية، وأحدث صالات اللياقة البدنية في مكان واحد.",
      primaryCta: "استكشف العضويات",
      secondaryCta: "احجز جولة مجانية",
      stats: [
        { value: "+15,000", label: "عضو نشط" },
        { value: "12", label: "لعبة وأكاديمية" },
        { value: "45", label: "مدرب دولي معتمد" },
        { value: "24/7", label: "مرافق لياقة واستشفاء" },
      ],
    },
    sports: {
      eyebrow: "الأكاديميات والملاعب",
      title: "مرافق بمعايير عالمية لكل شغف",
      subtitle:
        "برامج تدريبية مصممة لجميع الأعمار والمستويات بإشراف نخبة من المدربين المعتمدين دولياً.",
      categories: [
        { id: "all", label: "الكل" },
        { id: "team", label: "ألعاب جماعية" },
        { id: "aquatics", label: "سباحة" },
        { id: "racket", label: "ألعاب المضرب" },
        { id: "fitness", label: "لياقة وقوة" },
      ],
      items: [
        {
          id: "football",
          category: "team",
          name: "أكاديمية كرة القدم",
          badge: "ملاعب FIFA المعتمدة",
          image: "/images/sport-football.jpg",
          description:
            "3 ملاعب عشب طبيعي وهجين بإضاءة ليلية احترافية، وأكاديمية للناشئين من عمر 6 إلى 18 عاماً.",
          metrics: ["3 ملاعب دولية", "تحليل أداء بالفيديو", "دوري داخلي شهري"],
        },
        {
          id: "swimming",
          category: "aquatics",
          name: "مجمع السباحة الأولمبي",
          badge: "مسبح 50 متر مغطى",
          image: "/images/sport-swimming.jpg",
          description:
            "مسبح أولمبي مدفأ طوال العام بنظام تنقية أوزون حديث، بالإضافة إلى مسبح مخصص للأطفال والتدريب.",
          metrics: ["8 حارات أولمبية", "تدفئة طوال العام", "مدربو إنقاذ دوليون"],
        },
        {
          id: "tennis",
          category: "racket",
          name: "ملاعب التنس والبادل",
          badge: "بطولات مفتوحة",
          image: "/images/sport-tennis.jpg",
          description:
            "6 ملاعب تنس أرضي صلب وترابي و4 ملاعب بادل بانورامية بإضاءة LED غير مبهرة وحجز فوري عبر التطبيق.",
          metrics: ["6 ملاعب تنس", "4 ملاعب بادل", "تدريب فردي وجماعي"],
        },
        {
          id: "gym",
          category: "fitness",
          name: "مركز الأداء واللياقة",
          badge: "أحدث أجهزة 2026",
          image: "/images/sport-gym.jpg",
          description:
            "مساحة 2,500 متر مربع تضم أجهزة القوة والكارديو، منطقة كروس فت، ساونا، وحمامات استشفاء باردة.",
          metrics: ["تدريب شخصي", "استشفاء رياضي", "قياسات InBody مجانية"],
        },
      ],
      bookBtn: "احجز حصة تجريبية",
    },
    social: {
      eyebrow: "الحياة الاجتماعية",
      title: "أكثر من مجرد نادي رياضي",
      subtitle:
        "مساحات راقية مصممة للعائلة والأصدقاء للاسترخاء بعد التمرين أو قضاء عطلة نهاية أسبوع استثنائية.",
      highlights: [
        {
          title: "لاونج الأعضاء والمطاعم الصحية",
          desc: "قوائم طعام مصممة بالتعاون مع أخصائيي التغذية الرياضية وإطلالة مباشرة على الملاعب الرئيسية.",
          tag: "ضيافة فاخرة",
        },
        {
          title: "منطقة العائلة والأطفال",
          desc: "مساحات آمنة ومراقبة للأطفال مع أنشطة إبداعية ورياضية ممتعة طوال اليوم.",
          tag: "بيئة عائلية",
        },
        {
          title: "السبا والاستشفاء الرياضي",
          desc: "غرف بخار، ساونا فنلندية، جلسات مساج رياضي، وأحواض ثلج لتسريع الاستشفاء العضلي.",
          tag: "استشفاء متكامل",
        },
      ],
    },
    schedule: {
      eyebrow: "الجدول الأسبوعي",
      title: "أبرز الفعاليات والحصص القادمة",
      subtitle: "تابع مواعيد البطولات الداخلية والحصص الجماعية المفتوحة للأعضاء.",
      events: [
        {
          day: "الجمعة",
          time: "07:00 مساءً",
          title: "نهائي كأس القمة لكرة القدم",
          location: "الملعب الرئيسي — بوابة 1",
          tag: "بطولة",
        },
        {
          day: "السبت",
          time: "09:30 صباحاً",
          title: "تحدي السباحة المفتوح للأعضاء",
          location: "المجمع الأولمبي المغطى",
          tag: "سباحة",
        },
        {
          day: "الإثنين",
          time: "06:00 مساءً",
          title: "حصة HIIT وحرق الدهون الجماعية",
          location: "صالة الأداء — الدور الثاني",
          tag: "لياقة",
        },
        {
          day: "الأربعاء",
          time: "08:00 مساءً",
          title: "أمسية البادل الزوجي المفتوحة",
          location: "ملاعب البادل البانورامية",
          tag: "بادل وتنس",
        },
      ],
    },
    membership: {
      eyebrow: "باقات العضوية",
      title: "اختر العضوية المناسبة لك ولعائلتك",
      subtitle:
        "شفافية كاملة ومزايا حصرية تبدأ من اليوم الأول. يمكنك الترقية أو التجميد بمرونة تامة.",
      billing: {
        monthly: "شهري",
        yearly: "سنوي (وفر 20%)",
      },
      plans: [
        {
          name: "العضوية الرياضية",
          desc: "مثالية للأفراد الباحثين عن اللياقة والتمارين اليومية.",
          monthlyPrice: "1,200",
          yearlyPrice: "960",
          currency: "ج.م / شهر",
          featured: false,
          features: [
            "دخول غير محدود لصالة الجيم واللياقة",
            "استخدام المسبح الأولمبي في الأوقات المفتوحة",
            "تقييم لياقة وقياس InBody شهرياً",
            "خصم 15% على حجز ملاعب التنس والبادل",
          ],
          cta: "اشترك الآن",
        },
        {
          name: "العضوية الذهبية الشاملة",
          desc: "التجربة الكاملة للأبطال مع أولوية الحجز والاستشفاء.",
          monthlyPrice: "2,100",
          yearlyPrice: "1,680",
          currency: "ج.م / شهر",
          featured: true,
          badge: "الأكثر اختياراً",
          features: [
            "جميع مزايا العضوية الرياضية",
            "4 جلسات تدريب شخصي شهرياً",
            "دخول غير محدود للسبا والاستشفاء البارد",
            "حجز مجاني أسبوعي لملاعب البادل أو التنس",
            "4 دعوات مجانية للضيوف شهرياً",
          ],
          cta: "احصل على الذهبية",
        },
        {
          name: "العضوية العائلية VIP",
          desc: "مصممة للعائلات حتى 5 أفراد مع اشتراك أكاديميات الأطفال.",
          monthlyPrice: "3,800",
          yearlyPrice: "3,040",
          currency: "ج.م / شهر",
          featured: false,
          features: [
            "تشمل الزوجين و3 أطفال حتى 18 عاماً",
            "خصم 30% على جميع أكاديميات الناشئين",
            "دخول حصري للاونج الأعضاء VIP",
            "مواقف سيارات مخصصة وخدمة صف السيارات",
          ],
          cta: "تواصل لعضوية العائلة",
        },
      ],
    },
    ctaBanner: {
      title: "جاهز تبدأ رحلتك الرياضية؟",
      subtitle:
        "احجز جولة مجانية داخل النادي وتعرّف على الملاعب والمدربين قبل الاشتراك.",
      namePlaceholder: "الاسم الكامل",
      phonePlaceholder: "رقم الهاتف",
      sportPlaceholder: "الرياضة المفضلة (كرة قدم، سباحة، جيم...)",
      submitBtn: "تأكيد حجز الجولة",
      successMsg: "تم استلام طلبك بنجاح! سيتواصل معك فريق العضويات خلال ساعتين.",
    },
    footer: {
      about:
        "نادي القمة الرياضي والاجتماعي — وجهتك الأولى للرياضة الاحترافية والحياة الصحية الراقية منذ عام 1998.",
      linksTitle: "روابط سريعة",
      contactTitle: "معلومات التواصل",
      address: "التجمع الخامس، محور التسعين الشمالي، القاهرة",
      hours: "يومياً من 6:00 صباحاً حتى 12:00 منتصف الليل",
      phone: "+20 100 998 4420",
      email: "membership@alqimmaclub.com",
      rights: "© 2026 نادي القمة الرياضي. جميع الحقوق محفوظة.",
    },
  },
  en: {
    dir: "ltr",
    brand: {
      name: "AL-QIMMA CLUB",
      tagline: "SPORT • COMMUNITY • EXCELLENCE",
      est: "EST. 1998",
    },
    nav: [
      { id: "sports", label: "Sports & Academies" },
      { id: "facilities", label: "Social & Facilities" },
      { id: "schedule", label: "Events & Schedule" },
      { id: "membership", label: "Memberships" },
      { id: "contact", label: "Contact" },
    ],
    navCta: "Join the Club",
    langToggle: "عربي",
    hero: {
      badge: "2026 SEASON — REGISTRATION NOW OPEN",
      titleLine1: "WHERE",
      titleHighlight: "CHAMPIONS",
      titleLine2: "ARE FORGED",
      subtitle:
        "An integrated Olympic-standard sports and social sanctuary. Pro football pitches, indoor Olympic aquatics, championship tennis courts, and next-gen performance fitness under one roof.",
      primaryCta: "Explore Memberships",
      secondaryCta: "Book a Free Tour",
      stats: [
        { value: "15,000+", label: "Active Members" },
        { value: "12", label: "Sports & Academies" },
        { value: "45", label: "Certified Pro Coaches" },
        { value: "24/7", label: "Fitness & Recovery" },
      ],
    },
    sports: {
      eyebrow: "ACADEMIES & ARENAS",
      title: "World-Class Facilities for Every Passion",
      subtitle:
        "Structured training programs tailored for all ages and skill levels, led by internationally accredited coaches.",
      categories: [
        { id: "all", label: "All Sports" },
        { id: "team", label: "Team Sports" },
        { id: "aquatics", label: "Aquatics" },
        { id: "racket", label: "Racket Sports" },
        { id: "fitness", label: "Performance" },
      ],
      items: [
        {
          id: "football",
          category: "team",
          name: "Football Academy",
          badge: "FIFA Certified Pitches",
          image: "/images/sport-football.jpg",
          description:
            "3 hybrid & natural grass pitches with broadcast-grade floodlights, plus youth academies for ages 6–18.",
          metrics: ["3 Pro Pitches", "Video Analytics", "Monthly Club League"],
        },
        {
          id: "swimming",
          category: "aquatics",
          name: "Olympic Aquatics Center",
          badge: "50m Heated Indoor Pool",
          image: "/images/sport-swimming.jpg",
          description:
            "Year-round heated 50m Olympic pool with ozone filtration, alongside a dedicated kids and learn-to-swim pool.",
          metrics: ["8 Olympic Lanes", "Heated Year-Round", "Pro Lifeguards"],
        },
        {
          id: "tennis",
          category: "racket",
          name: "Tennis & Padel Courts",
          badge: "Championship Grade",
          image: "/images/sport-tennis.jpg",
          description:
            "6 hard & clay tennis courts and 4 panoramic padel courts with glare-free LED lighting and instant booking.",
          metrics: ["6 Tennis Courts", "4 Padel Courts", "Private & Group Clinics"],
        },
        {
          id: "gym",
          category: "fitness",
          name: "Performance & Fitness Lab",
          badge: "2026 Flagship Gear",
          image: "/images/sport-gym.jpg",
          description:
            "2,500 sqm performance floor featuring strength & cardio zones, CrossFit turf, sauna, and cold-plunge recovery.",
          metrics: ["Personal Training", "Cryo & Recovery", "Monthly InBody"],
        },
      ],
      bookBtn: "Book Trial Session",
    },
    social: {
      eyebrow: "CLUB LIFESTYLE",
      title: "More Than Just a Sports Club",
      subtitle:
        "Refined social spaces crafted for families and friends to unwind after training or elevate every weekend.",
      highlights: [
        {
          title: "Members Lounge & Nutrition Bar",
          desc: "Chef-crafted, nutritionist-approved menus with panoramic terraces overlooking the main stadium pitch.",
          tag: "Fine Hospitality",
        },
        {
          title: "Family & Junior Zone",
          desc: "Safe, supervised kids spaces with creative workshops and active play zones throughout the day.",
          tag: "Family First",
        },
        {
          title: "Spa & Athletic Recovery",
          desc: "Finnish saunas, steam rooms, sports massage therapy, and cold-plunge pools for rapid muscle recovery.",
          tag: "Full Recovery",
        },
      ],
    },
    schedule: {
      eyebrow: "WEEKLY CALENDAR",
      title: "Upcoming Tournaments & Group Sessions",
      subtitle: "Stay up to date with club championships and open member classes.",
      events: [
        {
          day: "Friday",
          time: "07:00 PM",
          title: "Al-Qimma Cup Football Final",
          location: "Main Stadium — Gate 1",
          tag: "Tournament",
        },
        {
          day: "Saturday",
          time: "09:30 AM",
          title: "Open Members Swimming Challenge",
          location: "Indoor Olympic Aquatics",
          tag: "Aquatics",
        },
        {
          day: "Monday",
          time: "06:00 PM",
          title: "High-Intensity HIIT & Conditioning",
          location: "Performance Lab — Level 2",
          tag: "Fitness",
        },
        {
          day: "Wednesday",
          time: "08:00 PM",
          title: "Panoramic Padel Doubles Night",
          location: "Padel Arena",
          tag: "Padel & Tennis",
        },
      ],
    },
    membership: {
      eyebrow: "MEMBERSHIP TIERS",
      title: "Choose the Membership Built for You",
      subtitle:
        "Transparent pricing with exclusive privileges from day one. Upgrade or freeze anytime with zero friction.",
      billing: {
        monthly: "Monthly",
        yearly: "Annual (Save 20%)",
      },
      plans: [
        {
          name: "Athletic Pass",
          desc: "Ideal for individuals focused on daily training and fitness.",
          monthlyPrice: "1,200",
          yearlyPrice: "960",
          currency: "EGP / mo",
          featured: false,
          features: [
            "Unlimited Performance Gym & Fitness access",
            "Olympic swimming pool open-lane access",
            "Monthly InBody & fitness assessment",
            "15% off Tennis & Padel court bookings",
          ],
          cta: "Get Started",
        },
        {
          name: "Gold All-Access",
          desc: "The complete champion experience with priority booking & recovery.",
          monthlyPrice: "2,100",
          yearlyPrice: "1,680",
          currency: "EGP / mo",
          featured: true,
          badge: "Most Popular",
          features: [
            "Everything in Athletic Pass",
            "4 personal training sessions per month",
            "Unlimited Spa, Sauna & Cold-Plunge access",
            "1 complimentary weekly Padel or Tennis booking",
            "4 monthly guest passes included",
          ],
          cta: "Go Gold",
        },
        {
          name: "Family VIP",
          desc: "Tailored for families up to 5 members with junior academy perks.",
          monthlyPrice: "3,800",
          yearlyPrice: "3,040",
          currency: "EGP / mo",
          featured: false,
          features: [
            "Covers 2 adults + up to 3 juniors (under 18)",
            "30% off all youth sports academies",
            "Exclusive VIP Members Lounge access",
            "Dedicated parking & complimentary valet",
          ],
          cta: "Inquire for Family",
        },
      ],
    },
    ctaBanner: {
      title: "Ready to Elevate Your Game?",
      subtitle:
        "Schedule a complimentary private tour of our arenas and meet our coaches before you join.",
      namePlaceholder: "Full Name",
      phonePlaceholder: "Phone Number",
      sportPlaceholder: "Preferred Sport (Football, Swimming, Gym...)",
      submitBtn: "Confirm Private Tour",
      successMsg:
        "Request received! Our membership concierge will contact you within 2 hours.",
    },
    footer: {
      about:
        "Al-Qimma Sports & Social Club — Cairo's premier destination for competitive athletics and elevated community living since 1998.",
      linksTitle: "Quick Links",
      contactTitle: "Contact Info",
      address: "New Cairo, North 90th Street, Egypt",
      hours: "Daily from 6:00 AM to 12:00 Midnight",
      phone: "+20 100 998 4420",
      email: "membership@alqimmaclub.com",
      rights: "© 2026 Al-Qimma Sports Club. All rights reserved.",
    },
  },
};
