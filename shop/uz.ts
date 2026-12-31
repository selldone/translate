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
  product_embed: {
    buy_in_store: "Do'kondan sotib olish",
    buy_handoff: "Xaridni yakunlash uchun do'konga o'ting.",
    open_image: "Mahsulot rasmini ochish",
    select_media: "{number}-mediani tanlash",
    previous_media: "Oldingi media",
    next_media: "Keyingi media",
    price_unavailable: "Narx mavjud emas",
    price_unavailable_help: "Ushbu tanlov uchun narx mavjud emas. Joriy narxni bilish uchun do'konni oching.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Juda yomon", "Yomon", "O‘rtacha", "Yaxshi", "A’lo"],

  /** @see SFooterSection **/
  footer: {
    map: "Xarita",
    email: "Elektron pochta",
    phone: "Telefon",
    address: "Manzil",

    copyright:
      "Kontentdan faqat notijorat maqsadlarda va manbaga murojaat qilish uchun foydalanish ({shop_title} bilan havola). Barcha huquqlar {shop_title} ga tegishli.",
    powered_by: "Tomonidan qo'llab-quvvatlanadi",
    privacy: "Maxfiylik siyosati",
    term_of_use: "Foydalanish shartlari",
    shop_app_setting: "Do'kon sozlamalari va GDPR",

    dialog_setting: {
      title: "Do'kon ilovalari sozlamalari",
      app_list: "Ilovalar ro'yxati",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Sotilib bo'ldi",
    review_unit: "Ko‘rib chiqish",
    not_original: "Asl emas",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filtr",
    native: {
      title: "Ilovaga kirish",
      message:
        "Bu ilova doʻkon hisobingiz maʼlumotlariga kirishni talab qiladi. Bunga ism, aloqa raqami, manzili, elektron pochta manzili, buyurtmalar tarixi, buyurtma berish va ushbu do'konga sharhlar joylashtirish kiradi.",
      message_bold:
        "Ushbu doʻkonga kirish uchun rasmiy doʻkon ilovasidan foydalanganingizga ishonch hosil qiling.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Saralash turi",
    title_small: "Saralash turi..",
    nothing: "Hech narsa",
    most_views: "Eng ko'p ko'rishlar",
    most_likes: "Eng mashhur",
    most_recent: "Eng yangi",
    most_sell: "Eng ko'p sotilgan",
    cheapest: "Eng arzon",
    most_expensive: "Eng qimmat",
    only_available: "Mavjud",
    view_mode: {
      normal: "Oddiy",
      grid: "To‘r",
      list: "Roʻyxat",
      insta: "Instagram ko‘rinishi",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Soxta",
    action: "Auktsion",
    compare_limit: "10 ta element chegarasi",
    compare_add: "Taqqoslash uchun qo'shing",
    compare_be_in_list: "Taqqoslash ro'yxatida",

    type: "Turi",
    brand: "Brend",
    category: "Turkum",
    discount: "Chegirma",
    track_price: "Narxni kuzatish",
    waiting_for_auction: "Auktsionni kutyapsizmi?",
    inform_auction: "Auktsion haqida gapirib bering",
    return_in_days: "{days} kunlik kafolatli qaytarish",
    support24h7: "24 soat 7 kun qo'llab-quvvatlash",
    support_normal: "Ish soatlarini qo'llab-quvvatlash",
    original_guarantee: "Asl kafolat",
    cod_payment: "Yetkazib berishda naqd pulni qo'llab-quvvatlash",

    pros: "Taroziga soling",
    cons: "Kamchiliklari",

    external_link: "Ko'proq o'qish",
    notifications: {
      congratulation: "Tabriklaymiz",
      waiting_list_add_success:
        "Ushbu mahsulot kim oshdi savdosiga qo'yilganda sizga xabar beramiz.",
      waiting_list_delete_success: "Siz auktsion kutish roʻyxatidan chiqdingiz.",
    },

    offer_message: "{min_quantity} xarid qiling, bu mahsulotlarga {percent}% chegirma oling",
    up_to: "Har bir buyurtma uchun {per_order}x gacha",
    get_free: "BEPUL OLING",
    get_off: "{percent}% CHEGIRMA OLING",
    select_a_vendor_message: "Iltimos, sotuvchini tanlang.",
    product_description_header: "{product} taqdim etilmoqda",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Hisoblanadigan miqdor · {count} {unit}",
    estimated_total: "Taxminiy jami",
    enter_area: "Eni va uzunligini kiriting",
    enter_volume: "Eni, uzunligi va balandligini kiriting",
    check_dimensions: "Belgilangan o'lchamlarni tekshiring",
    minimum_size: "Eng kam hisoblanadigan miqdor · {count} {unit}",
    invalid_dimension: "{range} {unit} kiriting",
    min_dimension: "Kamida {min} {unit}",
    max_dimension: "Ko'pi bilan {max} {unit}",
    size_unavailable: "Bu o'lcham mavjud miqdordan tashqarida. O'lchamlarni tekshiring.",
    update_size: "Savatdagi o'lchamni yangilash",
    waiting_for_availability: "Mavjudligi kutilmoqda",
    inform_me_when_available: "Buni kutyapsizmi?",
    pay_buy: "Toʻlash va sotib olish",
    quantity: "Hisoblash",
    quantity_in_basket: "Savatdagi narsalar",
    count_unit: "dona",
    remove: "O'chirish",
    add_to_basket: "Savatchaga qo'shish",
    buy: "Sotib olish",
    subscribe_now: "Hozir obuna bo'ling",
    unsubscribe: "Obunani bekor qilish",
    select_a_subscription_plan: "Avval rejani tanlang!",
    manage_subscriptions: "Obunalarni boshqarish",
    notifications: {
      inform_add_success: "U mavjud boʻlganda sizga xabar beramiz.",
      inform_remove_success: "Siz kutish roʻyxatidan oʻchirildingiz.",
    },
    zip_pin_input: "Pochta indeksi / PIN",
    zip_pin_not_available_msg: "Bu joyda mavjud emas!",
    zip_pin_placeholder: "Pochta indeksi/PIN kodini tanlang...",
    sales_location: "Qayerdan xarid qilyapsiz?",
    sales_location_country: "Mamlakat",
    sales_location_state: "Viloyat yoki hudud",
    sales_location_postal: "Pochta indeksi",
    sales_location_use: "Shu joylashuvdan foydalanish",
    sales_location_saved: "Joylashuv tanlandi",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Ko‘rib chiqish",
    spec: "Spesifik",
    comments: "Izohlar",
    price: "Narxi",
    rate: "Baho",
    comment: "Izoh",
    warranty: "Kafolat",
    return_policy: "Qaytarish siyosati",
    guide: "Qoʻllanma",
    shipping: "yuk tashish; yetkazib berish",
    related_products_title: "Tegishli mahsulotlar",
    related_categories_title: "To'plamlarda kashf qiling",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Buyurtmalar tarixi",
      profile: "Mening profilim",
      favorites: "Sevimli narsalar",
      gift_cards: "Sovg'a kartalari",
      return_requests: "Qaytarilgan Buyurtmalar",
      basket: "Xarid savati",
    },
    user_menu: {
      my_shops: "Mening do'konlarim",
      go_to_admin: "{shop_name} boshqaruvi",
      exit_from: "Hisobdan chiqish {shop_name}",
      logout_failed: "Chiqib bo'lmadi. Qaytadan urinib ko'ring.",
      chips: "{chips} chip",
    },
    login_to_shop: "Do'konga kiring",
    login_to_shop_short: "tizimga kirish",
    item_in_basket_message: "{count} Bu narsa savatda.",
    search_title: "{shop_name} doʻkonida qidiring",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Arava",
    basket_is_empty: "Savatingiz boʻsh.",
    total_price: "Jami",
    view_basket: "Sizning savatingiz",
    more: "Ko'proq ...",
    accept_and_pay: "Ro'yxatdan o'chirilish",
    items: "Element(lar)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Rad etilgan",
    table: {
      code: "Buyurtma kodi",
      reserved: "Sana",
      delivery_state: "Yetkazib berish holati",
      price: "Umumiy narx",
      status: "To'lov holati",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Buyurtma kodi",
      items: "Elementlar",
      reserved: "Sana",
      delivery_state: "Oxirgi holat",
      price: "Umumiy narx",
      status: "To'lov holati",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Sovg'a kartasi",
      comments: "Izohlar",
      favorites: "Sevimlilar",
      return_requests: "Qaytadi",
      addresses: "Manzillar",
      profile: "profil",
      orders: "Buyurtmalar",
      wallets: "Hamyonlar",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Mening hamyonlarim",
    subtitle: "Agar talabga javob bersangiz va pulni qaytarish dasturi faol bo‘lsa, buyurtmangizning bir qismi hamyoningizga o‘tkaziladi. Bu mablag‘lardan keyingi xaridingizda foydalanishingiz mumkin."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Hamyonim balansi",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Buyurtma",

    hero: {
      placed: "Berilgan sana: {date}",
      items: "{count} ta mahsulot | {count} ta mahsulot",
      track: "Posilkani kuzatish",
      cancel_countdown: "Bu buyurtma bekor qilinishiga qolgan vaqt:",
      pay: { title: "To'lovni yakunlang", lead: "Buyurtmangiz saqlandi. Hozir to'lang, biz uni sotuvchiga yuboramiz." },
      review: { title: "Buyurtma qabul qilindi", lead: "Sotuvchi buyurtmangizni ko'rib chiqmoqda va tez orada tasdiqlaydi." },
      confirmed: { title: "Buyurtma tasdiqlandi", lead: "Sotuvchi buyurtmangizni tasdiqladi va uni tayyorlashni boshlaydi." },
      preparing: { title: "Buyurtmangiz tayyorlanmoqda", lead: "Sotuvchi buyurtmangizni tayyorlamoqda." },
      sent: { title: "Sizga yo'lda", lead: "Buyurtmangiz jo'natildi. Uni quyidagi kuzatuv ma'lumotlari orqali kuzatib boring." },
      pickup: { title: "Olib ketishga tayyor", lead: "Buyurtmangiz topshirish punktida sizni kutmoqda." },
      pickup_action: "Olib ketish tafsilotlari",
      delivered: {
        title: "Yetkazildi",
        lead: "Buyurtmangiz yakunlandi. Xaridingiz uchun rahmat.",
        lead_dated: "Buyurtmangiz {date} kuni yetkazildi.",
        lead_return: "Mos mahsulotlarni qaytarishning oxirgi sanasi: {date}.",
      },
      cancelled: { title: "Buyurtma bekor qilindi", lead: "Bu buyurtma bekor qilindi." },
    },

    credit_notes: {
      title: "Kredit-notalar",
      invoice: "Asl hisob-faktura",
      issued: "Berilgan sana: {date}",
      full: "To'liq pul qaytarish",
      partial: "Qisman pul qaytarish",
      preview: "PDF ni ko'rish",
      preview_named: "{number} kredit-notasining PDF faylini ko'rish",
      download: "PDF ni yuklab olish",
      download_named: "{number} kredit-notasining PDF faylini yuklab olish",
      unavailable: "Kredit-notalarni yuklab bo'lmadi.",
      denied: "Buyurtmaga bunday kirish huquqi bilan kredit-notalar mavjud emas.",
      pdf_unavailable: "Bu PDF faylni ochib bo'lmadi. Qaytadan urinib ko'ring.",
      retry: "Qayta urinish",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "To'lov",
      payment_waiting: "To'lov kutilmoqda",
      payment_completed: "To'langan",
      table: {
        title: "Sarlavha",
        amount: "Miqdori",
        description: "Tavsif",
      },
      total_payment: "To'langan miqdor",
      discount: "Chegirma",
      discount_code: "Chegirma kodi",
      delivery_fee: "Yetkazib berish narxi",
      delivery_fee_after: "Yetkazib berish to'lanmagan",

      total_price: "Tovarlarning umumiy narxi",
      total_items_discount: "Elementlarga chegirma",
      total_price_after_offers: "Takliflarni qo'llashdan keyin jami",
      total_order_price_before_tax: "Soliqdan oldingi umumiy narx",

      buyer_payment: "Xaridorning to'lov miqdori",

      payment_is_in_require_capture_message:
        "To‘lovingizni qabul qildik, ammo u hali yechib olinmagan.",
      settle_the_earlier_bill_first: "Avval oldingi hisobni to‘lang!",
      total: "Jami",
      invoice_pdf: "Hisob-fakturani yuklab olish (PDF)",
      details: "To'lov tafsilotlari",
      subscribed: "Obuna faol",
      unsubscribed: "Obuna bekor qilindi",
      not_paid_yet: "Hali to'lanmagan",
      cash_review_pending: "Naqd to‘lov tekshirilmoqda",
      by_subscription: "Obuna orqali",
      portal: "Obunani boshqarish",
      portal_note: "To'lovlar tarixi, joriy tariflar va saqlangan to'lov usullari.",
    },
    billing: {
      title: "Hisob-kitob ma'lumotlari",
      tax_id: "Soliq raqami",
    },
    chat: {
      empty: "Bu buyurtma bo'yicha savolingiz bormi? Sotuvchiga shu yerda yozing.",
      placeholder: "Sotuvchiga xabar yozing",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Mijoz kelmadi",
      your_timezone: "Vaqt mintaqangiz",
      provider_time: "Xizmat ko‘rsatuvchining vaqti",
      add_to_calendar: "Taqvimga qo‘shish",
      appointment_reminder: "Uchrashuvdan bir soat oldin menga elektron xat yuboring",
      title: "Xizmat jarayoni",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Qaytarish so'rovlari",
    },
    files: {
      scan_note: "Yuklab olingan fayllarni ochishdan oldin antivirus bilan tekshiring.",
      count: "{count} ta fayl | {count} ta fayl",
      contact: "Do'kon bilan bog'lanish",
      paused: "Yuklab olish vaqtincha to'xtatilgan.",
      paused_until: "Yuklab olish {date} kunigacha to'xtatilgan.",
      paused_note: "Faylingiz xavfsiz, buyurtmangiz esa hisobingizda qoladi. Do'kon bilan bog'laning.",
      paused_until_note: "Do'konning yuklab olish limiti hozircha tugagan. Faylingiz xavfsiz, buyurtmangiz esa hisobingizda qoladi. Fayl sizga ertaroq kerak bo'lsa, do'kon bilan bog'laning.",
      paused_list_note: "Fayl sizga ertaroq kerak bo'lsa, do'kon bilan bog'laning.",
      gone: "Bu fayl endi mavjud emas.",
      gone_note: "Do'kon bilan bog'laning. Buyurtmangiz va uning kvitansiyasi hisobingizda qoladi.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Buyurtmadan voz kechish",
      withdrawn: "Bu buyurtmadan voz kechildi.",
      until: "Bu buyurtmadan voz kechishning oxirgi sanasi: {date}.",
      expired: "Bu buyurtmadan voz kechish muddati tugagan.",
      expired_on: "Bu buyurtmadan voz kechish muddati {date} kuni tugagan.",
      no_auto_refund:
        "Bu to'lov usuli uchun pulni avtomatik qaytarish qo'llab-quvvatlanmaydi. Sotuvchiga murojaat qiling.",
      action: "Buyurtmadan voz kechish",
      confirm_title: "Buyurtmadan voz kechishni tasdiqlash",
      confirm_message:
        "Bu amal to'langan summani to'liq avtomatik qaytarishni so'raydi. Agar buyurtma hali jo'natilmagan bo'lsa, u avtomatik ravishda bekor qilinadi.",
      confirm_check:
        "Bu buyurtmadan voz kechib, pulni to'liq qaytarishni so'rashimni tasdiqlayman.",
      confirm_action: "Voz kechishni tasdiqlash",
      submitted: "Buyurtmadan voz kechish so'rovi yuborildi.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Yetkazib berish",
      subtitle: "Xaridor haqida ma'lumot",
      confirm_received_action: "Mahsulotni qabul qilishni tasdiqlang",
      confirm_received_info:
        "Buyurtmani olgan bo'lsangiz, tasdiqlash tugmasini bosing. Agar kerak bo'lsa, tasdiqlashni olsangiz, siz tavsiyanoma yuborishingiz mumkin.",
      confirm_title: "Buyurtmangizni oldingizmi?",
      confirm_pickup_title: "Buyurtmangizni olib ketdingizmi?",
      confirm_auto: "Aks holda u {when} avtomatik ravishda yakunlanadi.",
      Recipient: "Qabul qiluvchi",
      bill: "Hisob-faktura",
      name: "Ism",
      tel: "Telefon",
      email: "Elektron pochta",
      country: "Mamlakat",
      state: "Davlat",
      city: "Shahar",
      address: "Manzil",
      building_no: "Bino raqami",
      unit_no: "Birlik raqami",
      postal_code: "Pochta indeksi",
      description: "Tavsif",
      order_delivered: "Buyurtma yetkazib berildi.",
      delivery_time: "Yetkazib berish vaqti",
      tracking_code: "Kuzatuv kodi",
      tracking_url: "Kuzatuv URL manzili",
      copy: "Nusxa olish",
      copied: "Nusxa olindi",
      track_carrier: "Tashuvchi saytida kuzatish",
      delivered_on: "Yetkazildi: {date}.",
      picked_up_on: "Olib ketildi: {date}.",
      cancelled_before_ship:
        "Bu buyurtma jo'natilishidan oldin bekor qilindi. Hech narsa yetkazilmaydi.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Jo'natma holati",
        pickup_title: "Olib ketish holati",
        carrier: "Tashuvchi",
        service: "Yetkazib berish xizmati",
        courier: "Do'kon kuryeri",
        store: "Do'konning o'z yetkazib berishi",
        call_courier: "Kuryerga qo'ng'iroq qilish",
        waiting: "Buyurtma jo'natilgach, kuzatuv ma'lumotlari shu yerda paydo bo'ladi.",
        waiting_pickup:
          "Buyurtmangiz olib ketishga tayyor bo'lganda, buni shu yerda ko'rasiz.",
        placed: "Buyurtma berildi",
        scheduled: "Tashuvchining olib ketishi rejalashtirildi",
        sent_service: "{carrier} xizmatiga topshirildi",
        sent_courier: "Kuryerga topshirildi",
        sent_store: "Jo'natuvchi: {seller}",
        ready: "Olib ketishga tayyor",
        ready_note: "Buyurtmangiz topshirish punktida sizni kutmoqda.",
        transit: "Yo'lda",
        transit_service:
          "{carrier} posilkangizni olib kelmoqda. Tashuvchining yangi belgilari shu yerda paydo bo'ladi.",
        transit_courier: "{carrier} buyurtmangiz bilan yo'lda.",
        transit_store:
          "{seller} bu buyurtmani o'zi yetkazadi. Bu usulda jonli kuzatuv yo'q.",
        scan: "Tashuvchi yangilanishi",
        cod_paid: "To'lov yetkazib berishda olindi",
        delivered: "Yetkazildi",
        delivered_note: "Qabul qiluvchiga topshirildi",
        picked_up: "Olib ketildi",
        picked_up_note: "Topshirish punktidan olindi",
        returned: "Sotuvchiga qaytarildi",
        returned_note: "Posilka qaytarib yuborildi va sizga yetib bormadi.",
        canceled: "Jo'natma bekor qilindi",
        canceled_note: "Sotuvchi yoki tashuvchi bu jo'natmani bekor qildi.",
        next_delivery: "Yetkazib berish",
        next_pickup: "Olib ketish",
      },

      notifications: {
        confirm_delivery: "Buyurtmangiz tasdiqlandi.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Tovarlarning originalligi kafolati",
      return: "Qaytish",
      return_item: "Mahsulotni qaytarish",
      customized: "Moslashtirilgan",
      waiting_confirm: "Sotuvchi bu mahsulotni tasdiqlashi kutilmoqda",
      returnable_until: "Qaytarishning oxirgi sanasi: {date}",
      return_requested: "Qaytarish so'raldi",
      view_request: "So'rovni ko'rish",
      table: {
        product: "Mahsulot nomi",
        count: "Hisoblash",
        unit_price: "Donasining narxi",
        total_price: "Umumiy narx",
        discount: "Chegirma",
        final_price: "Yakuniy narx",
        returned: "Qaytgan",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Qaytish",
    count_input: "Qaytarilgan narsalar soni",
    count_input_message: "Qancha mahsulotni qaytarasiz?",
    reason_input: "Qaytish sababi",
    reason_input_message: "Ushbu elementni qaytarish sababini tanlang.",
    note_input: "Tavsif",
    note_input_hint: "Qaytish sababini tasvirlab bering ..",
    note_input_message:
      "Agar kerak bo'lsa, ushbu elementni qaytarish sababini tasvirlab bering.",
    media_message:
      "Mahsulot holati haqidagi maʼlumotni yaxshiroq qoʻllab-quvvatlash uchun bu yerga mahsulotning rasm, audio yoki videosini yuklashingiz mumkin. Faylni tanlash avtomatik ravishda yuboriladi va tasdiqlanadi.",
    video: "Lavha",
    voice: "Ovoz",
    add_action: "Qaytish so'rovini yuborish",
    notifications: "Qaytish so'rovingiz muvaffaqiyatli ro'yxatga olindi.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Buyurtma",
    info: {
      title: "Sotib olingan virtual mahsulot",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Mening shaxsiy ma'lumotlarim",
    name: "Ism",
    email: "Elektron pochta",
    tel: "Telefon",
    identity: "Autentifikatsiya",
    success_kyc: "Tasdiqlangan KYC",
    no_kyc: "KYC yo‘q",
    club: "Foydalanuvchi darajasi",
    subscription: "Yangiliklarga obuna",
    leave_shop: "Bu doʻkonni tark eting va barcha mijozlar darajasini olib tashlang",
    leave_shop_action: "Do'konni tark eting",
    edit_personal_info: "Shaxsiy ma'lumotlarni tahrirlash",
    leave_dialog: {
      title: "Do'konni tark eting",
      message:
        "Ushbu doʻkonga obunani bekor qilish buyurtma maʼlumotlari va yozuvlarni oʻchirib tashlamaydi.",
      action: "Tashlab ket",
    },
    notifications: {
      leave_success: "Do'konni tark eting",
    },
    club_table: {
      discount: "Chegirma",
      limit: "Cheklash",
      currency: "Valyuta",
      free_shipping: "Yetkazib berish bepul",
    },

    my_profile: {
      title: "Mening profilim",
      subtitle: "Bu do‘kon uchun mening mijoz profilim maʼlumotlari.",
      edit_action: "Profilni tahrirlash"
    },
    subscribe_status: {
      subscribed: "Men eng so‘nggi yangiliklar va aksiyalarni elektron pochta orqali olishga obuna bo‘lganman.",
      unsubscribed: "Men elektron pochta orqali yangiliklar yoki aksiyalarni olishga obuna bo‘lmaganman."
    },
    my_club: {
      subtitle: "Mening klub darajam va uning afzalliklari."
    },
    kyc: {
      subtitle: "Bu mening global identifikatsiya maʼlumotlarim."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Band qilish uchun oldindan toʻlov",
    deposit_preview: {
      now: "Hozir oldindan toʻlov",
      confirms: "Sotuvchi tasdiqlaydi",
      manual: "Pul avtomatik yechilmaydi",
      later: "Tasdiqdan soʻng toʻlang",
      note: "Oldindan toʻlov umumiy summadan ayriladi. Qolgan summani buyurtma sahifangizda toʻlang.",
      refunds: "Oldindan toʻlovni qaytarish",
      rate: "Oldindan toʻlovingizning {percent}% qismi",
      kept: "Sotuvchida qoladi",
    },
    service_balance: "Sotuvchi tasdiqlagandan keyingi qoldiq",
    service_cancel_refund: "Bekor qilsangiz qaytariladigan summa",
    service_no_show_refund: "Kelmasangiz qaytariladigan summa",
    service_other_refund: "Boshqa barcha toʻlovlar toʻliq qaytariladi.",
    service_deposit_separate: "Oldindan toʻlov talab qiladigan xizmatlarga alohida buyurtma bering.",
    vendor_service_contact_notice: "Bu buyurtmani bajaruvchi sotuvchilar elektron pochta manzilingiz va siz kiritgan ism yoki telefon raqamini ko‘ra oladi.",
    order_summary: "Buyurtma xulosasi",
    bill_unavailable: "Jami summani hisoblab bo'lmadi.",
    retry_bill: "Qayta urinish",
    title: "Xarid savati",
    total_price: "Umumiy hisob",
    shipping: "Yetkazib berish narxi",
    free_shipping: "Yetkazib berish bepul",
    shipping_not_pay: "Kirilmagan",
    total_discount: "Umumiy chegirma",
    customer_club: "Mijozlar klubi a'zosi",
    customer_club_discount: "A'zolar uchun chegirma",
    final_price: "Yakuniy to'lov",
    lead_time: "Tayyorgarlik vaqti",
    lead_time_unit: "Soat",
    receive_time: "Afzal yetkazib berish muddati",
    select_time: "Etkazib berish vaqtini tanlang",
    no_select_time: "Iloji boricha tez",
    transportation_type: "Yuk tashish turi",
    days_input: "Yetkazib berish kunlari",
    days_input_label: "kunlar",
    days_input_no_data: "Kamida bir kunni tanlang",
    time_input: "Yetkazib berish vaqti",
    time_input_label: "Yetkazib berish:",
    time_input_label_no_data: "Kamida bitta vaqt oralig'ini tanlang",
    support_cod: "Yetkazib berishda naqd pul",
    not_support_cod: "Mahalliy to'lovni amalga oshirib bo'lmaydi!",
    final_confirm_action: "Yakuniy buyurtmani tasdiqlash",
    pay_and_complete_action: "Hozir to'lang",
    pre_confirm_service: "So'rov yuboring",
    cross_selling_discount: "Yig'ish uchun chegirma",

    errors: {
      no_address: "Buyurtmani jo'natmoqchi bo'lgan manzilni tanlang.",
      no_phone: "Tovarlarni qabul qilishni muvofiqlashtirish uchun aloqa raqamini kiriting.",
      select_billing_country: "Hisob-kitob mamlakatingizni tanlang",
      select_billing_state: "Soliq hududingizni tanlang",
    },
    same_billing_address: "Toʻlov maʼlumotlari qabul qiluvchi maʼlumotlari bilan bir xil",
    invoice_recipient: "Hisob-faktura oluvchi",
    same_billing_address_desc:
      "Hisob-kitob manzili etkazib berish manzili bilan bir xil.",
    custom_billing_info: "Turli xil hisob-kitob ma'lumotlari",
    custom_billing_info_desc:
      "Soliq raqamingizni kiritishingiz va hisob-kitob uchun boshqa manzilni belgilashingiz mumkin.",
    basket_empty: "Savat bo'sh",
    browse_products: "Xaridni davom ettirish",
    extra_shipping_count: "Siz {count} ta paket olasiz.",
    select_location_error:
      "Xaritada jo'natishni qabul qilish joyini toping va qabul qiluvchining aniq manzilini aniqlash uchun xaritaning o'rtasida joylashgan ko'rsatkichni bosing.",

    billing_business_desc: "Bu soliq raqamiga ega biznes hisobi.",
    billing_personal_desc: "Bu shaxsiy hisob.",
    business_vat: {
      enter_details: "Hisob-kitob ma'lumotlarini kiriting",
      street_address: "Ko'cha manzili",
      number_hint: "YeI QQS tekshiruvi uchun mamlakat prefiksini qo'shing.",
      verification_details:
        "Tekshirishda QQS raqamingiz va kompaniya ma'lumotlari YeI QQS axborot almashinuv tizimiga (VIES) yuboriladi.",
      verify: "QQS raqamini tekshirish",
      complete_details: "Tekshirish uchun kompaniyaning ro'yxatdan o'tgan nomi va to'liq hisob-kitob manzilini kiriting.",
      verified: "QQS raqami va kompaniya ma'lumotlari tasdiqlandi. Bu buyurtmaga standart soliq qoidalari qo'llanadi.",
      reverse_charge: "QQS tasdiqlandi. Bu buyurtmadagi mos mahsulotlarga QQSni teskari hisoblash qo'llanadi.",
      invalid: "QQS raqamini tasdiqlab bo'lmadi. Raqam va mamlakatni tekshiring. Standart soliq qoidalari qo'llanadi.",
      unavailable: "QQS tekshiruvi vaqtincha mavjud emas. Standart soliq qoidalari qo'llanadi.",
      identity_unconfirmed: "VIES bu kompaniya ma'lumotlarini tasdiqlay olmadi. Ro'yxatdan o'tgan nom va manzilni tekshiring. Standart soliq qoidalari qo'llanadi.",
      not_eligible: "Bu buyurtma YeI QQS tekshiruviga mos kelmaydi. Standart soliq qoidalari qo'llanadi.",
      save_failed: "Hisob-kitob ma'lumotlaridagi o'zgarishlarni saqlab bo'lmadi.",
      retry_save: "Qayta saqlash",
    },
    removed_items: {
      title: "Bu buyurtmaga kiritilmagan",
      hint: "Savatingizdagi qolgan mahsulotlarni baribir xarid qilishingiz mumkin. Joylashuvingiz yoki manzilingiz noto'g'ri bo'lsa, uni to'g'rilang va mahsulot savatga qaytadi.",
    },

    no_billing_title: "To‘lov yo‘q",
    no_billing_desc: "Hisob-kitob manzilini bo'sh qoldiring.",

    can_pay_cod_message:"Bu buyurtma uchun yetkazib berilganda naqd pulda to‘lashingiz mumkin.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "dona",
    lead_unit: "Soat",
    count_input: "Hisoblash",
    edit_add_ons: "Qo'shimchalarni tahrirlash",

    price_changed: "Narx o'zgardi. yangi narx:",
    offer: "{count}x mahsulotga {percent}% chegirma oling",
    offer_free: "{count}x bepul",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Mening manzillarim",
    subtitle:"Saqlangan manzillaringizni shu yerda ko‘ring va yangisini oson qo‘shing.",
    new_action: "Yangi manzil",
    receiver: "Qabul qiluvchi",
    address: "Manzil",
    building_no: "davlat raqami",
    building_unit: "birlik",
    postcode: "Pochta indeksi",
    tel: "Telefon",
    description: "Eslatma",

    map: {
      title: "Mening manzillarim",
      confirm: "Manzilni ro'yxatdan o'tkazish",
      address_type: "Manzil",
      receptor_type: "Qabul qiluvchi",
    },
    add_dialog: {
      title: "Yangi manzil nomi",
      message: "Yangi manzil uchun sarlavha kiriting.",
      address_name_input: "Manzil (majburiy)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Qaytish so'rovlari",
    subtitle:"Qaytarish so‘rovlaringizni shu yerda ko‘ring. Qaytarish siyosati mavjud mahsulotlar uchun buyurtma sahifasida qaytarish so‘rovini yuborishingiz mumkin.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Istaklar roʻyxati",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Mening sharhlarim",
    first_post: "Birinchi post",
    last_edit: "Oxirgi tahrir",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Mening sovg'a kartalarim",
    add_action: "Karta qo'shing",
    add_card_dialog: {
      title: "Sovg'a kartasini qo'shing",
      message:
        "Karta raqami va xavfsizlik kodini kiriting. Hisobingizga sovg'a kartasi qo'shiladi.",
      card_number_input: "Karta raqami",
      info: "Eslatma: Do'kondan xarid qilishda sizga sovg'a kartalari bilan to'lash imkoniyati ko'rsatiladi. Ushbu parametrni tanlagan holda, to'ldirish balansingiz miqdori buyurtma miqdoridan yechib olinadi.",
      add_action: "Kartani ro'yxatdan o'tkazish",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Mahsulotni solishtiring",
    action_button: "Taqqoslash",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Taqqoslash ro'yxatiga hech qanday mahsulot qo'shilmagan.",
      price: "Narxi",
      type: "Turi",
      brand: "Brend",
      warranty: "Kafolat",
      variants_comparison: "Mahsulot variantlarini solishtiring",
      spec: "Texnik spetsifikatsiyalar",
      pros: "Taroziga soling",
      cons: "Kamchiliklari",
      user_review: "Foydalanuvchi sharhlari",
      rating: "Reyting",
      rating_count: "Ko'rib chiqishlar soni",
      info: "Siz ushbu mahsulot taqqoslash jadvalini quyidagi havolani yuborish orqali doʻstlaringiz bilan baham koʻrishingiz yoki keyinroq ushbu havolani saqlash orqali unga kirishingiz mumkin.",
      copy_action: "Taqqoslash havolasidan nusxa oling",
      check_list: ["Ha", "bor"],
      cross_list: ["Yo'q", "Yo'q"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Faqat asl nusxalar",
    only_has_discount: "Faqat chegirmali",
    price_range: "Narx diapazoni",
    brands: "Brend",
    main_shop_page: "Do'konning asosiy sahifasi",
    home: "Uy",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Hurmatli {user}, siz ushbu mahsulotni xarid qildingiz. Ushbu mahsulot haqida qanday fikrdasiz?",
    notification: {
      title: "Tabriklaymiz",
      message: "Fikringiz yozib olindi.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Maqolalar",
    add_new_blog: "Yangi maqola",
    popular: "Mashhur",
    topics: "Mavzular",
    suggestions: "Takliflar",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Biz haqimizda",
    terms: "Foydalanish shartlari",
    privacy: "Maxfiylik siyosati",
    contact_us: "Biz bilan bog'lanish",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Biz bilan bog'lanish shakli",
    name: "Ism",
    email: "Elektron pochta",
    phone: "Telefon",
    message: "Xabar",
    notifications: {
      success: "Xabaringiz yuborildi.",
    },
    submitted_title: "Bizga murojaat qilganingiz uchun tashakkur!",
    submitted_message:
      "Biz bilan bog'lanishga vaqt ajratganingiz uchun minnatdormiz. Sizning xabaringiz qabul qilindi va jamoamiz hozirda uni ko'rib chiqmoqda. Biz imkon qadar tezroq javob beramiz va shu vaqt ichida sabr-toqatingiz uchun rahmat. Sizning qiziqishingiz va fikr-mulohazalaringiz biz uchun muhim va biz sizga eng yaxshi yordamni taqdim etishga intilamiz.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Bizga yozing",
    close: "Chatni yopish",
    write: "Xabar yozing",
    photo: "Rasm qo'shish",
    photo_sign_in: "Rasm qo'shish uchun tizimga kiring",
    photo_invalid: "5 MB gacha bo'lgan PNG, JPEG yoki WebP rasm tanlang.",
    photo_label: "Rasm",
    remove_photo: "Rasmni olib tashlash",
    emoji: "Emoji",
    hello: "Salom, {name},",
    hello_guest: "Salom,",
    help: "qanday yordam bera olamiz?",
    open: "Hozir ochiq",
    open_until: "Hozir ochiq, yopilish vaqti: {time}",
    closed: "Hozir yopiq",
    closed_until: "Yopiq, ochilish: {time}",
    back_at: "Qaytamiz: {time}",
    day_time: "{day}, soat {time}",
    answer_minutes: "Odatda bir necha daqiqada javob beramiz",
    answer_hours: "Odatda bir soat ichida javob beramiz | Odatda {count} soat ichida javob beramiz",
    answer_days: "Odatda bir kun ichida javob beramiz | Odatda {count} kun ichida javob beramiz",
    answer_morning: "Ertalab javob beramiz",
    answer_open: "Yana ochilganimizda javob beramiz",
    team: "Bu yerda javob beradi: {names} | Bu yerda javob beradilar: {names}",
    answered: "{name} sizga javob yozdi",
    typing: "Yozmoqda…",
    from: "{name}, {shop}",
    about: "Mavzu: {name}",
    this_product: "Shu mahsulot",
    order: "Buyurtma {code}",
    quick: "Tezkor javoblar",
    conversations: "Suhbatlaringiz",
    sign_in: "Kirish",
    sign_in_help: "Suhbat va buyurtmalaringizni ko'ring",
    fresh: "Yangi suhbat",
    start: "Yangi suhbat boshlash",
    end: "Suhbatni yakunlash",
    ended: "Suhbat yakunlandi: {day}",
    rate: "Xizmatimiz qanday bo'ldi?",
    rate_help: "Bahoyingizni {name} va jamoa ko'radi.",
    rate_help_team: "Bahoyingizni jamoamiz ko'radi.",
    thanks: "Rahmat!",
    rate_1: "Yomon",
    rate_2: "Qoniqarsiz",
    rate_3: "O'rtacha",
    rate_4: "Yaxshi",
    rate_5: "A'lo",
    where: "Javobni qayerga yuboraylik?",
    where_help: "Javobimiz shu yerga va elektron pochtaga keladi.",
    name: "Ismingiz",
    send_message: "Xabar yuborish",
    sent_title: "Xabar yuborildi",
    away: "Hozir yopiqmiz. Javobimiz elektron pochtaga ham keladi.",
    away_until: "Hozir yopiqmiz, ochilish: {time}. Javobimiz elektron pochtaga ham keladi.",
    sent: "Yuborildi",
    not_sent: "Yuborilmadi",
    retry: "Qayta urinish",
    copy_code: "Kodni nusxalash",
    off: "chegirma",
    use_in_cart: "Savatchada ishlatish",
    used: "Savatchangizda qo'llandi",
    cart_empty: "Avval savatchaga mahsulot qo'shing, keyin bu koddan foydalaning.",
    from_price: "Kamida {price}",
    up_to: "Ko'pi bilan {price}",
    until: "oxirgi muddat: {date}",
    gift_card: "Sovg'a kartasi",
    gift_added: "Hisobingizga qo'shildi",
    gift_cards: "Sovg'a kartalarimni ko'rish",
    in_cart: "Savatchangizda",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "To'lovni tasdiqlash",
      payment_success: "Toʻlov yakunlandi.",
      buy_title: "Sotib olish",
      pay_by_giftcards: "Buyurtmangiz sovg'a kartasi bilan to'landi.",
      free_order: "Buyurtmangiz bepul.",
      pay_by_cod: "Buyurtmangiz yetkazib berishda naqd pul sifatida qo'shildi.",
      pay_by_dir:
        "Buyurtmangiz muvaffaqiyatli qo'shildi. Endi siz to'g'ridan-to'g'ri pul o'tkazmasi orqali to'lashingiz va keyin to'lov kvitansiyasini buyurtma sahifasiga yuklashingiz mumkin.",
      pay_title: "To'lov",
      qr_code_payment: "Toʻlov QR kod manzili yaratildi.",
      connecting_to_online_gateway: "Onlayn to'lov shlyuziga ulanish.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Boshiga qoldi",
    title_between_start_end: "Oxirigacha qoldi",
    title_after_end: "Tugallandi",
    title_no_start_end: "Vaqtsiz!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Har bir buyurtma uchun bitta sovg'a olishingiz mumkin.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Kuponni tanlash",
    coupon_code: "Kupon kodi",
    add_coupon: "Kupon qo'shing",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Avakado shakli yoqilmagan!",
    last_update: "Oxirgi yangilanish:",
    step1:
      "1. Buyurtma bermoqchi bo'lgan mahsulot nomi va tafsilotlarini kiriting va Qo'shish tugmasini bosing.",
    title_plc: "Mahsulot nomini kiriting.",
    description_plc: "Sizda ko'proq mahsulot tavsiflari bormi?",
    link_plc: "Sizda mahsulotga havola bormi?",
    image: "Mahsulot tasviri",
    image_msg: "Agar kerak bo'lsa, mahsulot tasvirini yuborishingiz mumkin.",
    add_item: "Element qo'shish",
    items_list: "So'ralgan mahsulotlar ro'yxati",
    currency_msg: "Siz ushbu valyuta bilan ushbu buyurtma miqdorini to'lashingiz kerak.",
    step2:
      "2. Barcha kerakli narsalarni qo'shgandan so'ng, buyurtmani ko'rib chiqish so'rovi tugmasini bosing. Ushbu bosqichda biz buyurtmani ko'rib chiqamiz va sizga narx haqida xabar beramiz. Ushbu havolani bosish orqali siz narx va to'lov havolasini ko'rishingiz mumkin bo'ladi.",
    order_action: "Buyurtmani ro'yxatdan o'tkazish",
    show_all: "Hammasini ko'rsatish",
    show_accepted: "Tasdiqlangan narsalarni ko'rsatish",
    last_orders: "Sizning oxirgi buyurtmalaringiz ro'yxati",
    pending_status: "ko'rib chiqilmoqda",
    check_now: "Buyurtmani tekshiring",
    add_new_order: "Yangi buyurtma berish",
    pay_online: "Onlayn to'lash",
    pricing_not_completed_message:
      "Buyurtmangiz tekshirilmoqda. Buyurtmangiz tez orada ko'rib chiqiladi va narxlanadi va siz buyurtmani to'lashingiz mumkin bo'ladi.",

    select_address_message:
      "Iltimos, manzilingizni kiriting va keyin buyurtmani yuborishingiz mumkin.",

    delete_item_dialog: {
      title: "Savatdan mahsulotni olib tashlang",
      message: "Bu narsani savatdan oʻchirib tashlamoqchimisiz?",
      action: "Ha, o'chirish",
    },

    notifications: {
      order_success: "Buyurtmangiz muvaffaqiyatli joylashtirildi.",
      delete_success: "Element oʻchirildi.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Buyurtma yaratish",
    message:
      "Mahsulot kodini skanerlash orqali sotib olmoqchi bo'lgan mahsulotlar ro'yxatini yarating.",

    currency_msg: "Siz to'lamoqchi bo'lgan valyuta.",
    order_action: "To'lov",
    add_new_order: "Yangi buyurtma",
    continue_order: "Buyurtmani davom ettiring",

    delete_item_dialog: {
      title: "Savatdan mahsulotni olib tashlang",
      message: "Bu narsani savatdan oʻchirib tashlamoqchimisiz?",
      action: "Ha, o'chirish",
    },
    notifications: {
      order_success: "Buyurtmangiz muvaffaqiyatli joylashtirildi.",
      delete_success: "Element oʻchirildi.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "To'lov kvitansiyasining rasmini yuklang.",
    upload_payment_receipt_done:
      "✔ Siz kvitansiya rasmini allaqachon yuklagansiz, bizning tasdiqlashimizni kuting. Agar siz o'zgartirishingiz kerak bo'lsa, oldingi rasmni yangisi bilan almashtirishingiz mumkin.",
    public_form_title: "Pul o'tkazish uchun hisob ma'lumotlari",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Ro'yxatini qilish",
      message: "Bajarmoqchi bo'lgan ishning sarlavhalarini belgilang va xaridorga uning qanchalik rivojlanganligini bildiring.",
    },
    booking: {
      title: "Rezervasyon / bron qilish",
      message: "Bu buyurtma belgilangan vaqtda qayta ishlanadi, mijoz kerakli davrni tanladi, agar siz tanlangan davrda biron bir o'zgartirish kiritmoqchi bo'lsangiz, mijozga xabar bering.",

      selected_checkin: "Mijoz tomonidan tanlangan ro'yxatdan o'tish",
      selected_checkout: "Mijoz tomonidan tanlangan chek",
      change_days_question:
        "Mijoz tanlagan kunlarda o'zgartirish kerakmi?",
      show_calendar: "Buyurtmalar kalendarini ko'rsatish",
    },
    pricing: {
      title: "Narxlash",
      message: "Ushbu xizmat uchun qancha to'laysiz?",
    },
    subscription: {
      title: "Obuna",
      message:
        "Ushbu xizmatni har kuni sotib olib, obuna muddatini tanlashingiz mumkin. Siz allaqachon kiritgan standart qiymatlarni o'zgartirmoqchi bo'lsangiz, xaridorga xabar bering.",
      duration: "Obuna muddati",
    },
    charge: {
      title: "Zaryadlash",
      message:
        "Siz ushbu mahsulot uchun toʻlovni belgilagansiz. Siz mijoz tomonidan sotib olingan mahsulot uchun to'lov miqdorini o'zgartirishingiz mumkin.",
      charge: "Zaryadlash",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Kirishni tekshirish kutilmoqda...",
    no_access_message:
      "Afsuski, siz bizning do'konimizga kira olmaysiz.<br/> Iltimos, biz bilan bog'laning.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Buyurtmani baham ko'ring",
    title: "Bu buyurtmani boshqalar bilan baham ko'ring.",
    message:
      "Bu xavfsiz havola, uni faqat tanishlaringiz bilan baham ko'ring. Bu havolaga ega boʻlgan har bir kishi buyurtmangizni nusxalashi va tanlangan manzilni koʻrishi mumkin. U sizning joriy savatingiz haqidagi ma'lumotlarni o'z ichiga oladi.",
    valid_period: "Bu havola 48 soatdan keyin tugaydi.",
    import_order_action: "Import buyurtmasi",
    retrieve_dialog_title: "Tashqi buyurtmani oling",
    address_included: "Savatdagi narsalarni ulashish + Manzil",
    address_excluded: "Faqat savatdagi narsalarni baham ko'ring",
    shared_cart_title: "Siz bilan ulashilgan savat",
    shared_cart_help: "Bu mahsulotlarni ko'rib chiqing va tayyor bo'lganingizda savatingizga qo'shing.",
    shared_cart_quantity: "Miqdori: {count}",
    shared_cart_action: "Savatimga qo'shish",
    shared_cart_added: "Mahsulotlar savatingizga qo'shildi",
    shared_cart_add_failed: "Mahsulotlarni qo'shib bo'lmadi. Qaytadan urinib ko'ring.",
    shared_cart_unavailable: "Bu savat havolasi mavjud emas. Do'kondan yangi havola yuborishini so'rang.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Narxlar",
    inventory: "Inventarizatsiya",
    discount: "Chegirma",
  },

  rating: {
    product_rating_message:
      "Bu mahsulot 5 yulduzdan {rate} ball oldi va {rate_count} kishi tomonidan baholandi.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Tashrif qiling!",
      same_tags_subtitle: "Ko'proq diqqatga sazovor narsalarni toping.",
      same_category_subtitle: "Ushbu turkumdagi boshqa diqqatga sazovor narsalarni toping.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product} bilan birga buyurtma qiling",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "{vendor} do‘konini ko‘rish",
  },

  login: {
    welcome: "Xush kelibsiz",
  },


};
