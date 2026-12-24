/*
 * Copyright (c) 2023. Selldone® Business OS™
 *
 * Author: M.Pajuhaan
 * Web: https://selldone.com
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *
 * All rights reserved. In the weave of time, where traditions and innovations intermingle, this content was crafted.
 * From the essence of thought, through the corridors of creativity, each word, and sentiment has been molded.
 * Not just to exist, but to inspire. Like an artist's stroke or a sculptor's chisel, every nuance is deliberate.
 * Our journey is not just about reaching a destination, but about creating a masterpiece.
 * Tread carefully, for you're treading on dreams.
 */

export default {
  /** @see FeedbackPopup **/
  feedback: {
    region: "نظر شما دربارهٔ سلدان",
    question: "چقدر احتمال دارد سلدان را به یک دوست پیشنهاد کنید؟",
    lowest: "اصلاً",
    highest: "حتماً",
    out_of: "{score} از ۱۰",
    no_score: "؟",
    change: "تغییر امتیاز",
    more: "چیز دیگری هم هست؟ (اختیاری)",
    skip: "رد شدن",
    send: "ارسال",

    // Score 0 to 6
    low: {
      question: "اول چه چیزی را درست کنیم؟",
      reasons: [
        "کار با آن سخت است",
        "امکانی که می‌خواهم نیست",
        "بخشی درست کار نمی‌کند",
        "کند است",
        "قیمت",
        "در راه‌اندازی کمک می‌خواهم",
      ],
      thanks: "ممنون که گفتید",
      next: "اگر همین حالا کمک می‌خواهید، از اینجا شروع کنید.",
      community: "پرسیدن در انجمن سلدان",
      setup: "سپردن راه‌اندازی به تیم سلدان",
    },
    // Score 7 and 8
    mid: {
      question: "چه چیزی آن را ۱۰ می‌کند؟",
      reasons: [
        "ساده‌تر شدن",
        "امکانات بیشتر",
        "سرعت بیشتر",
        "قیمت بهتر",
        "راهنمای بیشتر",
      ],
      thanks: "ممنون از شما",
      next: "اگر ایده‌ای برای بهتر شدن سلدان دارید، در انجمن بنویسید.",
      community: "نوشتن ایده در انجمن",
    },
    // Score 9 and 10
    high: {
      question: "چه چیزی را بیشتر دوست دارید؟",
      reasons: ["سادگی", "امکانات", "طراحی", "قیمت", "پشتیبانی"],
      thanks: "سپاس از شما!",
      next: "خوشحالیم که همراه مایید. خبرهای تازه را اینجا ببینید.",
      x: "سلدان در X",
      linkedin: "سلدان در لینکدین",
    },
  },
};
