const translations = {
  en: {
    eco_title: "MCX QUAD-CORE ECOSYSTEM",
    eco_core_desc: "Identity & Live Telemetry",
    eco_vortex_desc: "Interactive & Generative Playground",
    eco_labs_desc: "Model Arena & Tech Radar",
    eco_hub_desc: "Infinite AI Models & Social PWA",
    sim_title: "QUANTUM FIELD SIMULATOR",
    sim_hint: "TOUCH OR DRAG SCREEN",
    mode_singularity: "◉ SINGULARITY",
    mode_supernova: "✦ SUPERNOVA",
    mode_wave: "〰 CYBER WAVE",
    lbl_energy: "FIELD ENERGY",
    lbl_palette: "SPECTRUM",
    btn_spectrum: "SWITCH SPECTRUM",
    mystery_title: "DAILY MYSTERY DROP",
    mystery_placeholder: "[ ENCRYPTED TRANSMISSION READY — TAP DECRYPT ]",
    btn_decrypt: "⚡ DECRYPT DROP",
    btn_copy: "COPY",
    btn_copied: "COPIED!",
    lore_title: "CLASSIFIED WORLD ARCHIVES // LORE",
    lore_tag: "3 ARCHIVES"
  },
  fa: {
    eco_title: "اکوسیستم چهارگانه MCX",
    eco_core_desc: "پایگاه هویت و تله‌متری زنده",
    eco_vortex_desc: "سرزمین عجایب و آزمایشگاه تعاملی",
    eco_labs_desc: "آرنای تست مدل‌ها و رادار تکنولوژی",
    eco_hub_desc: "هاب بی‌نهایت مدل‌های AI و شبکه اجتماعی",
    sim_title: "شبیه‌ساز میدان کوانتومی",
    sim_hint: "صفحه را لمس کنید یا بکشید",
    mode_singularity: "◉ سیاه‌چاله",
    mode_supernova: "✦ ابرنواختر",
    mode_wave: "〰 موج سایبری",
    lbl_energy: "انرژی میدان",
    lbl_palette: "طیف نوری",
    btn_spectrum: "تغییر رنگ‌ها",
    mystery_title: "جعبه شگفتی روزانه",
    mystery_placeholder: "[ پیام رمزنگاری‌شده آماده است — دکمه رمزگشایی را بزنید ]",
    btn_decrypt: "⚡ رمزگشایی شگفتی",
    btn_copy: "کپی",
    btn_copied: "کپی شد!",
    lore_title: "آرشیو دنیاهای موازی و داستان‌ها",
    lore_tag: "۳ پرونده"
  }
};

const mysteryDrops = {
  en: [
    "PROMPT ARCHITECT #01: 'Act as a senior systems architect. Design a zero-dependency web application using pure Vanilla JS and Canvas 2D with delta-time physics.'",
    "SYSTEM INSIGHT #02: True speed on the web comes from eliminating bloat. 15KB of pure JavaScript executes faster than 2MB of heavy frameworks.",
    "CREATOR CHALLENGE #03: Hit the Cinema Mode button (⛶) at the top right, drag your finger across the Singularity field, and capture a 10-second loop for X!",
    "PROMPT ARCHITECT #04: 'Generate a futuristic cyberpunk worldbuilding concept featuring an eternal strategist guiding civilization from behind the shadows.'"
  ],
  fa: [
    "پرامپت مهندسی #۰۱: «در نقش یک معمار ارشد نرم‌افزار، یک اپلیکیشن تحت وب بدون وابستگی با جاوااسکریپت خام و موتور فیزیک Delta-Time طراحی کن.»",
    "نکته معماری #۰۲: سرعت واقعی در وب از حذف کدهای اضافی می‌آید؛ ۱۵ کیلوبایت جاوااسکریپت خام سریع‌تر از ۲ مگابایت فریم‌ورک سنگین اجرا می‌شود.",
    "چالش تولید محتوا #۰۳: دکمه حالت سینمایی (⛶) در بالا را بزن، انگشتت را روی میدان سیاه‌چاله بچرخان و یک ویدیوی ۱۰ ثانیه‌ای برای X ضبط کن!",
    "پرامپت دنیاسازی #۰۴: «یک سناریوی علمی-تخیلی درباره یک استراتژیست جاودانه بنویس که در طول قرن‌ها از پشت صحنه تمدن‌ها را هدایت می‌کند.»"
  ]
};

const worldLore = {
  en: [
    {
      code: "FILE // 001-MATINA",
      title: "THE ETERNAL STRATEGIST",
      text: "Across shifting empires and centuries of silent observation, a hidden architect shapes the rise of futuristic civilizations without ever sitting on a visible throne."
    },
    {
      code: "FILE // 002-ZERO-TOKEN",
      title: "PROTOCOL UNBOUND",
      text: "In an era where intelligence was locked behind paywalls and metered tokens, the MCX grid opened an unrestricted conduit directly to the edge of the network."
    },
    {
      code: "FILE // 003-SINGULARITY",
      title: "THE 365-DAY CYCLE",
      text: "Every twenty-four hours, a new node ignites in public view—proving that relentless daily execution outweighs massive budgets."
    }
  ],
  fa: [
    {
      code: "پرونده // 001-MATINA",
      title: "استراتژیست جاودانه",
      text: "در گذر امپراتوری‌ها و قرن‌ها مشاهده‌ی خاموش، معماری پنهان از پشت صحنه مسیر تمدن‌های آینده‌نگر را بدون نشستن بر تخت آشکار هدایت می‌کند."
    },
    {
      code: "پرونده // 002-ZERO-TOKEN",
      title: "پروتکل بی‌مرز",
      text: "در دورانی که هوش مصنوعی پشت دیوارهای پرداخت و توکن‌های محدود قفل شده بود، شبکه MCX مسیر دسترسی آزاد را مستقیماً در لبه شبکه باز کرد."
    },
    {
      code: "پرونده // 003-SINGULARITY",
      title: "چرخه ۳۶۵ روزه",
      text: "هر ۲۴ ساعت یک گره جدید در برابر چشمان دنیا روشن می‌شود؛ اثباتی بر اینکه اجرای مداوم روزانه از بودجه‌های کلان قدرتمندتر است."
    }
  ]
};
