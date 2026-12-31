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
    buy_in_store: "اسٹور میں خریدیں",
    buy_handoff: "خریداری مکمل کرنے کے لیے اسٹور پر جائیں۔",
    open_image: "پروڈکٹ کی تصویر کھولیں",
    select_media: "میڈیا {number} منتخب کریں",
    previous_media: "پچھلا میڈیا",
    next_media: "اگلا میڈیا",
    price_unavailable: "قیمت دستیاب نہیں",
    price_unavailable_help: "اس انتخاب کی قیمت دستیاب نہیں ہے۔ موجودہ قیمت دیکھنے کے لیے اسٹور کھولیں۔",
  },
  /** @see SShopProductRatingView **/
  surveys: ["بہت خراب", "خراب", "درمیانہ", "اچھا", "بہترین"],

  /** @see SFooterSection **/
  footer: {
    map: "نقشہ",
    email: "ای میل",
    phone: "فون",
    address: "پتہ",

    copyright:
      "مواد کا استعمال صرف غیر تجارتی مقاصد کے لیے اور ماخذ کے حوالے سے ({shop_title} کے ساتھ لنک)۔ جملہ حقوق {shop_title} کے پاس محفوظ ہیں۔",
    powered_by: "کی طرف سے طاقت",
    privacy: "رازداری کی پالیسی",
    term_of_use: "استعمال کی شرائط",
    shop_app_setting: "دکان کی ترتیب اور جی ڈی پی آر",

    dialog_setting: {
      title: "خریداری کی درخواستوں کی ترتیب",
      app_list: "درخواستوں کی فہرست",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "بک گیا",
    review_unit: "جائزہ لیں",
    not_original: "اصل نہیں۔",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "فلٹر",
    native: {
      title: "درخواست لاگ ان",
      message:
        "اس ایپ کو آپ کے اسٹور اکاؤنٹ کی معلومات تک رسائی درکار ہے۔ اس میں نام، رابطہ نمبر، پتہ، ای میل، آرڈر کی سرگزشت، آرڈر کرنے اور اس اسٹور پر تبصرے پوسٹ کرنے تک رسائی شامل ہے۔",
      message_bold:
        "اس اسٹور میں داخل ہونے کے لیے آفیشل اسٹور ایپ کا استعمال یقینی بنائیں۔",
    },
  },

  /** @see SortView **/
  sort: {
    title: "ترتیب دیں",
    title_small: "ترتیب دیں..",
    nothing: "کچھ نہیں",
    most_views: "زیادہ تر نظارے",
    most_likes: "سب سے زیادہ مقبول",
    most_recent: "تازہ ترین",
    most_sell: "بہترین فروخت ہونے والا",
    cheapest: "سب سے سستا",
    most_expensive: "سب سے مہنگا",
    only_available: "دستیاب",
    view_mode: {
      normal: "نارمل",
      grid: "گرڈ",
      list: "فہرست",
      insta: "انسٹا",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "جعلی",
    action: "نیلامی",
    compare_limit: "10 اشیاء کی حد",
    compare_add: "موازنہ میں شامل کریں۔",
    compare_be_in_list: "موازنہ کی فہرست میں",

    type: "قسم",
    brand: "برانڈ",
    category: "قسم",
    discount: "رعایت",
    track_price: "قیمت کو ٹریک کریں۔",
    waiting_for_auction: "نیلامی کا انتظار کر رہے ہیں؟",
    inform_auction: "مجھے نیلامی کے بارے میں بتائیں",
    return_in_days: "واپسی کی {days} دن کی وارنٹی",
    support24h7: "24 گھنٹے 7 دن سپورٹ کریں۔",
    support_normal: "کام کے اوقات کی حمایت",
    original_guarantee: "اصل ضمانت",
    cod_payment: "کیش آن ڈیلیوری سپورٹ",

    pros: "فوائد",
    cons: "خامیاں",

    external_link: "مزید پڑھ",
    notifications: {
      congratulation: "مبارک ہو",
      waiting_list_add_success:
        "اس پروڈکٹ کی نیلامی ہونے پر ہم آپ کو مطلع کریں گے۔",
      waiting_list_delete_success: "آپ نیلامی کی انتظار کی فہرست سے باہر ہو گئے۔",
    },

    offer_message: "{min_quantity} خریدیں ان آئٹمز پر {percent}% رعایت حاصل کریں۔",
    up_to: "ہر آرڈر میں {per_order} تک",
    get_free: "مفت حاصل",
    get_off: "{percent}% رعایت حاصل کریں۔",
    select_a_vendor_message: "براہ کرم ایک وینڈر منتخب کریں۔",
    product_description_header: "پیش ہے {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "بل کی جانے والی مقدار · {count} {unit}",
    estimated_total: "تخمینی کل",
    enter_area: "چوڑائی اور لمبائی درج کریں",
    enter_volume: "چوڑائی، لمبائی اور اونچائی درج کریں",
    check_dimensions: "نشان زدہ پیمائشیں چیک کریں",
    minimum_size: "بلنگ کی کم از کم حد · {count} {unit}",
    invalid_dimension: "{range} {unit} درج کریں",
    min_dimension: "کم از کم {min} {unit}",
    max_dimension: "زیادہ سے زیادہ {max} {unit}",
    size_unavailable: "یہ سائز دستیاب مقدار سے باہر ہے۔ پیمائشیں چیک کریں۔",
    update_size: "ٹوکری میں سائز اپ ڈیٹ کریں",
    waiting_for_availability: "دستیابی کا انتظار ہے۔",
    inform_me_when_available: "اس کا انتظار کر رہے ہیں؟",
    pay_buy: "ادائیگی کریں اور خریدیں۔",
    quantity: "شمار",
    quantity_in_basket: "ٹوکری میں اشیاء",
    count_unit: "عدد",
    remove: "دور",
    add_to_basket: "ٹوکری میں شامل کریں",
    buy: "خریدنے",
    subscribe_now: "اب سبسکرائب کریں",
    unsubscribe: "ان سبسکرائب کریں۔",
    select_a_subscription_plan: "پہلے ایک منصوبہ منتخب کریں!",
    manage_subscriptions: "سبسکرپشنز کا نظم کریں۔",
    notifications: {
      inform_add_success: "یہ دستیاب ہونے پر ہم آپ کو بتائیں گے۔",
      inform_remove_success: "آپ کو انتظار کی فہرست سے نکال دیا گیا ہے۔",
    },
    zip_pin_input: "زپ کوڈ / PIN",
    zip_pin_not_available_msg: "یہ مقام دستیاب نہیں ہے!",
    zip_pin_placeholder: "زپ/PIN کوڈ منتخب کریں...",
    sales_location: "آپ کہاں سے خرید رہے ہیں؟",
    sales_location_country: "ملک",
    sales_location_state: "صوبہ یا علاقہ",
    sales_location_postal: "زپ یا پوسٹل کوڈ",
    sales_location_use: "یہ مقام استعمال کریں",
    sales_location_saved: "مقام منتخب ہو گیا",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "جائزہ لیں",
    spec: "سپیک",
    comments: "تبصرے",
    price: "قیمت",
    rate: "شرح",
    comment: "تبصرہ",
    warranty: "وارنٹی",
    return_policy: "واپسی کی پالیسی",
    guide: "رہنما",
    shipping: "شپنگ",
    related_products_title: "متعلقہ مصنوعات",
    related_categories_title: "مجموعوں میں دریافت کریں۔",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "آرڈرز کی تاریخ",
      profile: "میری پروفائل",
      favorites: "پسندیدہ اشیاء",
      gift_cards: "گفٹ کارڈز",
      return_requests: "واپسی کے احکامات",
      basket: "خریداری کی ٹوکری",
    },
    user_menu: {
      my_shops: "میرے اسٹورز",
      go_to_admin: "{shop_name} کا نظم کریں",
      exit_from: "لاگ آؤٹ {shop_name}",
      logout_failed: "لاگ آؤٹ نہیں ہو سکا۔ براہ کرم دوبارہ کوشش کریں۔",
      chips: "{chips} ٹوکن",
    },
    login_to_shop: "اسٹور میں لاگ ان کریں۔",
    login_to_shop_short: "لاگ ان کریں",
    item_in_basket_message: "{count} یہ آئٹم آپ کی کارٹ میں ہے۔",
    search_title: "اسٹور میں تلاش کریں {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "ٹوکری",
    basket_is_empty: "آپ کی ٹوکری خالی ہے.",
    total_price: "کل",
    view_basket: "آپ کی ٹوکری",
    more: "مزید ...",
    accept_and_pay: "اس کو دیکھو",
    items: "اشیاء)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "مسترد",
    table: {
      code: "آرڈر کوڈ",
      reserved: "تاریخ",
      delivery_state: "موصول ہونے کی آگاہی",
      price: "کل قیمت",
      status: "ادائیگی کی حیثیت",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "آرڈر کوڈ",
      items: "اشیاء",
      reserved: "تاریخ",
      delivery_state: "تازہ ترین حیثیت",
      price: "کل قیمت",
      status: "ادائیگی کی حیثیت",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "تحفہ والا کارڈ",
      comments: "تبصرے",
      favorites: "پسندیدہ",
      return_requests: "واپسی",
      addresses: "پتے",
      profile: "پروفائل",
      orders: "احکامات",
      wallets: "والیٹس",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "میرے والیٹس",
    subtitle: "اگر آپ اہل ہیں اور کیش بیک پروگرام فعال ہے تو آپ کے آرڈر کا ایک حصہ آپ کے والیٹ میں جمع کر دیا جائے گا۔ آپ یہ رقم اپنی اگلی خریداری میں استعمال کر سکتے ہیں۔"
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"میرے والیٹ کا بیلنس",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "ترتیب",

    hero: {
      placed: "{date} کو دیا گیا",
      items: "{count} آئٹم | {count} آئٹمز",
      track: "پیکج ٹریک کریں",
      cancel_countdown: "اس آرڈر کے منسوخ ہونے میں باقی وقت:",
      pay: { title: "اپنی ادائیگی مکمل کریں", lead: "آپ کا آرڈر محفوظ ہو گیا ہے۔ ابھی ادائیگی کریں اور ہم اسے بیچنے والے کو بھیج دیں گے۔" },
      review: { title: "آرڈر موصول ہو گیا", lead: "بیچنے والا آپ کے آرڈر کا جائزہ لے رہا ہے اور جلد ہی اس کی تصدیق کرے گا۔" },
      confirmed: { title: "آرڈر کی تصدیق ہو گئی", lead: "بیچنے والے نے آپ کے آرڈر کی تصدیق کر دی ہے اور اسے تیار کرنا شروع کرے گا۔" },
      preparing: { title: "آپ کا آرڈر تیار کیا جا رہا ہے", lead: "بیچنے والا آپ کا آرڈر تیار کر رہا ہے۔" },
      sent: { title: "آپ کی طرف روانہ", lead: "آپ کا آرڈر بھیج دیا گیا ہے۔ نیچے دی گئی ٹریکنگ تفصیلات سے اسے ٹریک کریں۔" },
      pickup: { title: "وصولی کے لیے تیار", lead: "آپ کا آرڈر پک اپ پوائنٹ پر آپ کا منتظر ہے۔" },
      pickup_action: "پک اپ کی تفصیلات",
      delivered: {
        title: "ڈیلیور ہو گیا",
        lead: "آپ کا آرڈر مکمل ہو گیا ہے۔ خریداری کا شکریہ۔",
        lead_dated: "آپ کا آرڈر {date} کو ڈیلیور ہو گیا۔",
        lead_return: "اہل آئٹمز {date} تک واپس کیے جا سکتے ہیں۔",
      },
      cancelled: { title: "آرڈر منسوخ ہو گیا", lead: "یہ آرڈر منسوخ کر دیا گیا تھا۔" },
    },

    credit_notes: {
      title: "کریڈٹ نوٹس",
      invoice: "اصل انوائس",
      issued: "{date} کو جاری کیا گیا",
      full: "مکمل رقم کی واپسی",
      partial: "جزوی رقم کی واپسی",
      preview: "PDF دیکھیں",
      preview_named: "کریڈٹ نوٹ {number} کی PDF دیکھیں",
      download: "PDF ڈاؤن لوڈ کریں",
      download_named: "کریڈٹ نوٹ {number} کی PDF ڈاؤن لوڈ کریں",
      unavailable: "کریڈٹ نوٹس لوڈ نہیں ہو سکے۔",
      denied: "آرڈر تک اس رسائی کے ساتھ کریڈٹ نوٹس دستیاب نہیں ہیں۔",
      pdf_unavailable: "یہ PDF نہیں کھل سکی۔ دوبارہ کوشش کریں۔",
      retry: "دوبارہ کوشش کریں",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "ادائیگی",
      payment_waiting: "ادائیگی کا انتظار ہے۔",
      payment_completed: "ادا کیا",
      table: {
        title: "عنوان",
        amount: "رقم",
        description: "تفصیل",
      },
      total_payment: "رقم ادا کر دی",
      discount: "رعایت",
      discount_code: "رعایتی کوڈ",
      delivery_fee: "شپنگ کی قیمت",
      delivery_fee_after: "کوئی ڈیلیوری ادا نہیں کی گئی۔",

      total_price: "اشیاء کی کل قیمت",
      total_items_discount: "آئٹمز ڈسکاؤنٹ",
      total_price_after_offers: "آفرز کو لاگو کرنے کے بعد کل",
      total_order_price_before_tax: "قبل از ٹیکس کل قیمت",

      buyer_payment: "خریدار کی ادائیگی کی رقم",

      payment_is_in_require_capture_message:
        "ہمیں آپ کی ادائیگی موصول ہو گئی ہے، لیکن یہ ابھی تک پکڑا نہیں گیا ہے۔",
      settle_the_earlier_bill_first: "پہلے پہلے کا بل طے کریں!",
      total: "کل",
      invoice_pdf: "انوائس ڈاؤن لوڈ کریں (PDF)",
      details: "ادائیگی کی تفصیلات",
      subscribed: "سبسکرپشن فعال ہے",
      unsubscribed: "سبسکرپشن منسوخ ہو گئی",
      not_paid_yet: "ابھی ادائیگی نہیں ہوئی",
      cash_review_pending: "نقد ادائیگی کا جائزہ لیا جا رہا ہے",
      by_subscription: "سبسکرپشن کے ذریعے",
      portal: "سبسکرپشن کا انتظام کریں",
      portal_note: "بلنگ کی تاریخ، موجودہ پلانز اور محفوظ کردہ ادائیگی کے طریقے۔",
    },
    billing: {
      title: "بلنگ کی تفصیلات",
      tax_id: "ٹیکس آئی ڈی",
    },
    chat: {
      empty: "اس آرڈر کے بارے میں سوالات ہیں؟ یہاں بیچنے والے کو پیغام بھیجیں۔",
      placeholder: "بیچنے والے کو پیغام لکھیں",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "گاہک حاضر نہیں ہوا",
      your_timezone: "آپ کا ٹائم زون",
      provider_time: "خدمت فراہم کنندہ کا وقت",
      add_to_calendar: "کیلنڈر میں شامل کریں",
      appointment_reminder: "ملاقات سے ایک گھنٹہ پہلے مجھے ای میل بھیجیں",
      title: "سروس کی پیش رفت",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "واپسی کی درخواستیں",
    },
    files: {
      scan_note: "ڈاؤن لوڈ کی گئی فائلیں کھولنے سے پہلے اپنے اینٹی وائرس سے اسکین کریں۔",
      count: "{count} فائل | {count} فائلیں",
      contact: "اسٹور سے رابطہ کریں",
      paused: "ڈاؤن لوڈ عارضی طور پر رکے ہوئے ہیں۔",
      paused_until: "ڈاؤن لوڈ {date} تک رکے ہوئے ہیں۔",
      paused_note: "آپ کی فائل محفوظ ہے اور آپ کا آرڈر آپ کے اکاؤنٹ میں رہے گا۔ اسٹور سے رابطہ کریں۔",
      paused_until_note: "اسٹور کی ڈاؤن لوڈ کی حد فی الحال ختم ہو گئی ہے۔ آپ کی فائل محفوظ ہے اور آپ کا آرڈر آپ کے اکاؤنٹ میں رہے گا۔ اگر آپ کو فائل جلد چاہیے تو اسٹور سے رابطہ کریں۔",
      paused_list_note: "اگر آپ کو فائل جلد چاہیے تو اسٹور سے رابطہ کریں۔",
      gone: "یہ فائل اب دستیاب نہیں ہے۔",
      gone_note: "اسٹور سے رابطہ کریں۔ آپ کا آرڈر اور اس کی رسید آپ کے اکاؤنٹ میں رہیں گے۔",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "آرڈر سے دستبرداری",
      withdrawn: "اس آرڈر سے دستبرداری ہو چکی ہے۔",
      until: "آپ {date} تک اس آرڈر سے دستبردار ہو سکتے ہیں۔",
      expired: "اس آرڈر کے لیے دستبرداری کی مدت ختم ہو چکی ہے۔",
      expired_on: "اس آرڈر کے لیے دستبرداری کی مدت {date} کو ختم ہو گئی۔",
      no_auto_refund:
        "اس ادائیگی کے طریقے کے لیے خودکار رقم کی واپسی دستیاب نہیں ہے۔ براہ کرم بیچنے والے سے رابطہ کریں۔",
      action: "آرڈر سے دستبردار ہوں",
      confirm_title: "آرڈر سے دستبرداری کی تصدیق کریں",
      confirm_message:
        "یہ عمل ادا شدہ رقم کی مکمل خودکار واپسی کی درخواست کرتا ہے۔ اگر آرڈر ابھی نہیں بھیجا گیا تو یہ خود بخود منسوخ ہو جائے گا۔",
      confirm_check:
        "میں تصدیق کرتا ہوں کہ میں اس آرڈر سے دستبردار ہونا اور مکمل رقم کی واپسی کی درخواست کرنا چاہتا ہوں۔",
      confirm_action: "دستبرداری کی تصدیق کریں",
      submitted: "آرڈر سے دستبرداری کی درخواست جمع ہو گئی ہے۔",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "ترسیل",
      subtitle: "خریدار کی معلومات",
      confirm_received_action: "پروڈکٹ کی رسید کی تصدیق کریں۔",
      confirm_received_info:
        "اگر آپ کو آرڈر موصول ہوا تو تصدیق کے بٹن پر کلک کریں۔ اگر ضرورت ہو تو، آپ کو تصدیق موصول ہونے پر آپ ریفرل جمع کروا سکیں گے۔",
      confirm_title: "آرڈر مل گیا؟",
      confirm_pickup_title: "آرڈر وصول کر لیا؟",
      confirm_auto: "ورنہ یہ {when} خود بخود مکمل ہو جائے گا۔",
      Recipient: "وصول کنندہ",
      bill: "رسید",
      name: "نام",
      tel: "فون",
      email: "ای میل",
      country: "ملک",
      state: "حالت",
      city: "شہر",
      address: "پتہ",
      building_no: "عمارت نمبر",
      unit_no: "یونٹ نمبر",
      postal_code: "پوسٹ کوڈ",
      description: "تفصیل",
      order_delivered: "آرڈر پہنچا دیا گیا ہے۔",
      delivery_time: "ڈیلیوری کا وقت",
      tracking_code: "ٹریکنگ کوڈ",
      tracking_url: "ٹریکنگ یو آر ایل",
      copy: "کاپی کریں",
      copied: "کاپی ہو گیا",
      track_carrier: "کیریئر کی سائٹ پر ٹریک کریں",
      delivered_on: "{date} کو ڈیلیور ہوا۔",
      picked_up_on: "{date} کو وصول کیا گیا۔",
      cancelled_before_ship:
        "یہ آرڈر بھیجے جانے سے پہلے منسوخ کر دیا گیا تھا۔ کچھ بھی ڈیلیور نہیں کیا جائے گا۔",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "شپمنٹ اپ ڈیٹس",
        pickup_title: "پک اپ اپ ڈیٹس",
        carrier: "ترسیل بذریعہ",
        service: "شپنگ سروس",
        courier: "اسٹور کا کوریئر",
        store: "اسٹور کی ڈیلیوری",
        call_courier: "کوریئر کو کال کریں",
        waiting: "آرڈر بھیجے جانے کے بعد ٹریکنگ اپ ڈیٹس یہاں دکھائی دیں گی۔",
        waiting_pickup:
          "جب آپ کا آرڈر وصولی کے لیے تیار ہوگا تو آپ یہاں دیکھ سکیں گے۔",
        placed: "آرڈر دیا گیا",
        scheduled: "کیریئر کا پک اپ طے ہو گیا",
        sent_service: "{carrier} کے حوالے کیا گیا",
        sent_courier: "کوریئر کے حوالے کیا گیا",
        sent_store: "{seller} نے بھیجا",
        ready: "وصولی کے لیے تیار",
        ready_note: "آپ کا آرڈر پک اپ پوائنٹ پر آپ کا منتظر ہے۔",
        transit: "راستے میں",
        transit_service:
          "{carrier} آپ کا پیکج لے جا رہا ہے۔ کیریئر کے نئے اسکین یہاں دکھائی دیں گے۔",
        transit_courier: "{carrier} آپ کا آرڈر لے کر راستے میں ہے۔",
        transit_store:
          "{seller} یہ آرڈر خود ڈیلیور کرتا ہے۔ اس طریقے میں لائیو ٹریکنگ نہیں ہے۔",
        scan: "کیریئر اپ ڈیٹ",
        cod_paid: "ادائیگی ڈیلیوری پر وصول کی گئی",
        delivered: "ڈیلیور ہو گیا",
        delivered_note: "وصول کنندہ کے حوالے کیا گیا",
        picked_up: "وصول کر لیا گیا",
        picked_up_note: "پک اپ پوائنٹ سے وصول کیا گیا",
        returned: "بیچنے والے کو واپس بھیج دیا گیا",
        returned_note: "پیکج واپس بھیج دیا گیا اور آپ تک نہیں پہنچا۔",
        canceled: "شپمنٹ منسوخ ہو گئی",
        canceled_note: "بیچنے والے یا کیریئر نے یہ شپمنٹ منسوخ کر دی۔",
        next_delivery: "ڈیلیوری",
        next_pickup: "پک اپ",
      },

      notifications: {
        confirm_delivery: "آپ کے آرڈر کی تصدیق ہو گئی ہے۔",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "سامان کی اصلیت کی گارنٹی",
      return: "واپسی",
      return_item: "آئٹم واپس کریں",
      customized: "حسبِ ضرورت",
      waiting_confirm: "بیچنے والے کی جانب سے اس آئٹم کی تصدیق کا انتظار ہے",
      returnable_until: "{date} تک قابلِ واپسی",
      return_requested: "واپسی کی درخواست کی گئی",
      view_request: "درخواست دیکھیں",
      table: {
        product: "پروڈکٹ کا نام",
        count: "شمار",
        unit_price: "اکائی قیمت",
        total_price: "کل قیمت",
        discount: "رعایت",
        final_price: "حتمی قیمت",
        returned: "واپس آ گیا۔",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "واپسی",
    count_input: "لوٹائی گئی اشیاء کی تعداد",
    count_input_message: "آپ کتنی اشیاء واپس کرتے ہیں؟",
    reason_input: "واپسی کی وجہ",
    reason_input_message: "اس آئٹم کو واپس کرنے کی وجہ منتخب کریں۔",
    note_input: "تفصیل",
    note_input_hint: "واپسی کی وجہ بیان کریں..",
    note_input_message:
      "اگر ضرورت ہو تو اس چیز کو واپس کرنے کی وجہ بیان کریں۔",
    media_message:
      "آپ پروڈکٹ کی حالت کی معلومات کے لیے بہتر تعاون حاصل کرنے کے لیے پروڈکٹ کی تصویر، آڈیو یا ویڈیو یہاں اپ لوڈ کر سکتے ہیں۔ فائل کا انتخاب خود بخود بھیجے گا اور تصدیق کرے گا۔",
    video: "ویڈیو",
    voice: "آواز",
    add_action: "واپسی کی درخواست بھیجیں۔",
    notifications: "آپ کی واپسی کی درخواست کامیابی کے ساتھ رجسٹر ہو گئی ہے۔",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "ترتیب",
    info: {
      title: "ورچوئل پروڈکٹ خریدا۔",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "میری ذاتی معلومات",
    name: "نام",
    email: "ای میل",
    tel: "ٹیلی فون",
    identity: "تصدیق",
    success_kyc: "تصدیق شدہ KYC",
    no_kyc: "KYC نہیں",
    club: "صارف کی سطح",
    subscription: "نیوز سبسکرپشن",
    leave_shop: "اس اسٹور کو چھوڑیں اور تمام صارفین کی سطح کو ہٹا دیں۔",
    leave_shop_action: "دکان چھوڑو",
    edit_personal_info: "ذاتی معلومات میں ترمیم کریں۔",
    leave_dialog: {
      title: "دکان چھوڑو",
      message:
        "اس اسٹور کی رکنیت ختم کرنے سے آپ کے آرڈر کی معلومات اور ریکارڈز حذف نہیں ہوں گے۔",
      action: "چھوڑو",
    },
    notifications: {
      leave_success: "دکان چھوڑو",
    },
    club_table: {
      discount: "رعایت",
      limit: "حد",
      currency: "کرنسی",
      free_shipping: "مفت ترسیل",
    },

    my_profile: {
      title: "میرا پروفائل",
      subtitle: "یہ اسٹور کے لیے میری کسٹمر پروفائل معلومات ہے۔",
      edit_action: "پروفائل میں ترمیم کریں"
    },
    subscribe_status: {
      subscribed: "میں ای میل کے ذریعے تازہ ترین خبریں اور پروموشنز حاصل کرنے کے لیے سبسکرائب ہوں۔",
      unsubscribed: "میں ای میل کے ذریعے کوئی خبر یا پروموشن حاصل کرنے کے لیے سبسکرائب نہیں ہوں۔"
    },
    my_club: {
      subtitle: "میرے کلب کی سطح اور اس کے فوائد۔"
    },
    kyc: {
      subtitle: "یہ میری عالمی شناختی معلومات ہے۔"
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "بکنگ کی پیشگی ادائیگی",
    deposit_preview: {
      now: "ابھی پیشگی ادائیگی",
      confirms: "فروخت کنندہ تصدیق کرے گا",
      manual: "رقم خودبخود نہیں کٹے گی",
      later: "تصدیق کے بعد ادائیگی کریں",
      note: "پیشگی ادائیگی کل رقم سے منہا ہو جائے گی۔ باقی رقم اپنے آرڈر کے صفحے سے ادا کریں۔",
      refunds: "پیشگی رقم کی واپسی",
      rate: "آپ کی پیشگی رقم کا {percent}٪",
      kept: "فروخت کنندہ کے پاس رہے گا",
    },
    service_balance: "فروخت کنندہ کی تصدیق کے بعد باقی رقم",
    service_cancel_refund: "منسوخی پر واپس ملنے والی رقم",
    service_no_show_refund: "غیر حاضری پر واپس ملنے والی رقم",
    service_other_refund: "باقی تمام ادائیگیاں مکمل طور پر واپس کی جاتی ہیں۔",
    service_deposit_separate: "جن خدمات کے لیے پیشگی ادائیگی درکار ہے ان کا الگ آرڈر دیں۔",
    vendor_service_contact_notice: "یہ آرڈر مکمل کرنے والے فروخت کنندگان آپ کا ای میل پتا اور آپ کا درج کردہ نام یا فون نمبر دیکھ سکتے ہیں۔",
    order_summary: "آرڈر کا خلاصہ",
    bill_unavailable: "ہم آپ کی کل رقم کا حساب نہیں لگا سکے۔",
    retry_bill: "دوبارہ کوشش کریں",
    title: "خریداری کی ٹوکری",
    total_price: "کل رقم",
    shipping: "شپنگ کی قیمت",
    free_shipping: "مفت ترسیل",
    shipping_not_pay: "شامل نہیں",
    total_discount: "کل رعایت",
    customer_club: "کلائنٹ کلب ممبر",
    customer_club_discount: "ممبر ڈسکاؤنٹ",
    final_price: "آخری ادائیگی",
    lead_time: "تیاری کا وقت",
    lead_time_unit: "گھنٹہ",
    receive_time: "ترجیحی ترسیل کا وقت",
    select_time: "ڈیلیوری کا وقت منتخب کریں۔",
    no_select_time: "جتنی جلدی ہو سکے",
    transportation_type: "شپنگ کی قسم",
    days_input: "ترسیل کے دن",
    days_input_label: "دن",
    days_input_no_data: "کم از کم ایک دن منتخب کریں۔",
    time_input: "ڈیلیوری کا وقت",
    time_input_label: "پر ڈیلیوری",
    time_input_label_no_data: "کم از کم ایک وقت کا وقفہ منتخب کریں۔",
    support_cod: "ادائیگی وصولی کے وقت",
    not_support_cod: "مقامی طور پر ادائیگی کرنے سے قاصر!",
    final_confirm_action: "حتمی آرڈر کی تصدیق",
    pay_and_complete_action: "اب ادا",
    pre_confirm_service: "گزارش جمع کیجیے",
    cross_selling_discount: "کلیکشن ڈسکاؤنٹ",

    errors: {
      no_address: "وہ پتہ منتخب کریں جس پر آپ اپنا آرڈر بھیجنا چاہتے ہیں۔",
      no_phone: "سامان کی رسید کو مربوط کرنے کے لیے رابطہ نمبر درج کریں۔",
      select_billing_country: "اپنا بلنگ ملک منتخب کریں۔",
      select_billing_state: "اپنے ٹیکس کا علاقہ منتخب کریں۔",
    },
    same_billing_address: "بلنگ کی معلومات وصول کنندہ کی معلومات جیسی ہے۔",
    invoice_recipient: "انوائس وصول کنندہ",
    same_billing_address_desc:
      "بلنگ ایڈریس شپنگ ایڈریس جیسا ہی ہے۔",
    custom_billing_info: "بلنگ کی مختلف معلومات",
    custom_billing_info_desc:
      "آپ اپنا ٹیکس نمبر درج کر سکتے ہیں اور بلنگ کے لیے ایک مختلف پتہ سیٹ کر سکتے ہیں۔",
    basket_empty: "ٹوکری خالی ہے۔",
    browse_products: "خریداری جاری رکھیں",
    extra_shipping_count: "آپ کو {count} پیکیج موصول ہوں گے۔",
    select_location_error:
      "نقشے پر کھیپ کی وصولی کی جگہ تلاش کریں اور وصول کنندہ کا درست پتہ معلوم کرنے کے لیے نقشے کے بیچ میں اشارے پر کلک کریں۔",

    billing_business_desc: "یہ ایک کاروباری اکاؤنٹ ہے جس میں ٹیکس نمبر ہے۔",
    billing_personal_desc: "یہ ایک ذاتی اکاؤنٹ ہے۔",
    business_vat: {
      enter_details: "بلنگ کی تفصیلات درج کریں",
      street_address: "گلی کا پتہ",
      number_hint: "یورپی یونین VAT کی تصدیق کے لیے ملک کا سابقہ شامل کریں۔",
      verification_details:
        "تصدیق کے دوران آپ کا VAT نمبر اور کاروباری تفصیلات یورپی یونین کے VAT انفارمیشن ایکسچینج سسٹم (VIES) کو بھیجی جاتی ہیں۔",
      verify: "VAT نمبر کی تصدیق کریں",
      complete_details: "تصدیق کے لیے اپنے کاروبار کا رجسٹرڈ نام اور مکمل بلنگ پتہ درج کریں۔",
      verified: "VAT نمبر اور کاروباری تفصیلات کی تصدیق ہو گئی۔ اس آرڈر پر معیاری ٹیکس قواعد لاگو ہوتے ہیں۔",
      reverse_charge: "VAT کی تصدیق ہو گئی۔ اس آرڈر کے اہل آئٹمز پر ریورس چارج لاگو ہوتا ہے۔",
      invalid: "VAT نمبر کی توثیق نہیں ہو سکی۔ نمبر اور ملک چیک کریں۔ معیاری ٹیکس قواعد لاگو ہوتے ہیں۔",
      unavailable: "VAT کی تصدیق عارضی طور پر دستیاب نہیں ہے۔ معیاری ٹیکس قواعد لاگو ہوتے ہیں۔",
      identity_unconfirmed: "VIES ان کاروباری تفصیلات کی تصدیق نہیں کر سکا۔ اپنا رجسٹرڈ نام اور پتہ چیک کریں۔ معیاری ٹیکس قواعد لاگو ہوتے ہیں۔",
      not_eligible: "یہ آرڈر یورپی یونین VAT کی تصدیق کا اہل نہیں ہے۔ معیاری ٹیکس قواعد لاگو ہوتے ہیں۔",
      save_failed: "آپ کی بلنگ تبدیلیاں محفوظ نہیں ہو سکیں۔",
      retry_save: "دوبارہ محفوظ کرنے کی کوشش کریں",
    },
    removed_items: {
      title: "اس آرڈر میں شامل نہیں",
      hint: "آپ اب بھی اپنی ٹوکری کے باقی آئٹمز خرید سکتے ہیں۔ اگر آپ کا مقام یا پتہ غلط ہے تو اسے درست کریں اور آئٹم ٹوکری میں واپس آ جائے گا۔",
    },

    no_billing_title: "کوئی بلنگ نہیں۔",
    no_billing_desc: "بلنگ ایڈریس کو خالی چھوڑ دیں۔",

    can_pay_cod_message:"آپ اس آرڈر کی ادائیگی ڈیلیوری پر نقد کر سکتے ہیں۔",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "عدد",
    lead_unit: "گھنٹہ",
    count_input: "شمار",
    edit_add_ons: "ایڈ آنز میں ترمیم کریں",

    price_changed: "قیمت بدل گئی ہے۔ نئی قیمت:",
    offer: "{count} آئٹم {percent}% رعایت کے ساتھ حاصل کریں",
    offer_free: "{count} مفت حاصل کریں",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "میرے پتے",
    subtitle:"یہاں اپنے محفوظ شدہ پتے دیکھیں اور آسانی سے نیا پتہ شامل کریں۔",
    new_action: "نیا پتہ",
    receiver: "وصول کنندہ",
    address: "پتہ",
    building_no: "لائسنس پلیٹ",
    building_unit: "یونٹ",
    postcode: "پوسٹ کوڈ",
    tel: "ٹیلی فون",
    description: "نوٹ",

    map: {
      title: "میرے پتے",
      confirm: "ایڈریس رجسٹریشن",
      address_type: "پتہ",
      receptor_type: "وصول کنندہ",
    },
    add_dialog: {
      title: "نیا پتہ نام",
      message: "نئے پتے کے لیے عنوان درج کریں۔",
      address_name_input: "پتہ (ضروری)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "درخواستیں واپس کریں۔",
    subtitle:"اپنی واپسی کی درخواستیں یہاں دیکھیں۔ جن اشیاء پر واپسی کی پالیسی لاگو ہے، ان کے لیے آپ آرڈر کے صفحے پر واپسی کی درخواست جمع کرا سکتے ہیں۔",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "خواہش کی فہرست",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "میرے تبصرے",
    first_post: "پہلی پوسٹ",
    last_edit: "آخری ترمیم",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "میرے گفٹ کارڈز",
    add_action: "کارڈ شامل کریں۔",
    add_card_dialog: {
      title: "گفٹ کارڈ شامل کریں۔",
      message:
        "کارڈ نمبر اور سیکورٹی کوڈ درج کریں۔ آپ کے اکاؤنٹ میں گفٹ کارڈ شامل کر دیا جائے گا۔",
      card_number_input: "کارڈ نمبر",
      info: "نوٹ: اسٹور سے خریدتے وقت، آپ کو گفٹ کارڈز سے ادائیگی کرنے کا اختیار دکھایا جائے گا۔ اس اختیار کو منتخب کرنے سے، آپ کے ریچارج بیلنس کی رقم آرڈر کی رقم سے کاٹ لی جائے گی۔",
      add_action: "کارڈ رجسٹریشن",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "پروڈکٹ کا موازنہ کریں۔",
    action_button: "موازنہ کریں۔",

    /** {@see SComparisonList} **/
    list: {
      no_data: "موازنہ کی فہرست میں کوئی مصنوعات شامل نہیں کی گئیں۔",
      price: "قیمت",
      type: "قسم",
      brand: "برانڈ",
      warranty: "وارنٹی",
      variants_comparison: "مصنوعات کی مختلف حالتوں کا موازنہ کریں۔",
      spec: "تکنیکی خصوصیات",
      pros: "فوائد",
      cons: "خامیاں",
      user_review: "صارف کے تبصرے۔",
      rating: "درجہ بندی",
      rating_count: "جائزوں کی تعداد",
      info: "آپ مندرجہ ذیل لنک بھیج کر اس پروڈکٹ کے موازنہ کی میز کو اپنے دوستوں کے ساتھ شیئر کر سکتے ہیں، یا اس لنک کو محفوظ کر کے بعد میں اس تک رسائی حاصل کر سکتے ہیں۔",
      copy_action: "موازنہ لنک کاپی کریں۔",
      check_list: ["جی ہاں", "ہے"],
      cross_list: ["نہیں", "نہیں ہے۔"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "صرف اصل",
    only_has_discount: "صرف رعایتی ہے۔",
    price_range: "قیمت کی حد",
    brands: "برانڈ",
    main_shop_page: "مرکزی صفحہ اسٹور کریں۔",
    home: "گھر",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "محترم {user}، آپ نے یہ پروڈکٹ خریدی ہے۔ آپ اس پروڈکٹ کے بارے میں کیا سوچتے ہیں؟",
    notification: {
      title: "مبارک ہو۔",
      message: "آپ کا تبصرہ ریکارڈ کر لیا گیا ہے۔",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "بلاگ",
    add_new_blog: "نیا بلاگ",
    popular: "مقبول",
    topics: "عنوانات",
    suggestions: "تجاویز",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "ہمارے بارے میں",
    terms: "استعمال کی شرائط",
    privacy: "رازداری کی پالیسی",
    contact_us: "ہم سے رابطہ کریں۔",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "ہم سے رابطہ کریں فارم",
    name: "نام",
    email: "ای میل",
    phone: "فون",
    message: "پیغام",
    notifications: {
      success: "آپ کا پیغام بھیج دیا گیا ہے.",
    },
    submitted_title: "ہم تک پہنچنے کے لیے آپ کا شکریہ!",
    submitted_message:
      "ہم ہم سے رابطہ کرنے میں آپ کے وقت کی تعریف کرتے ہیں۔ آپ کا پیغام موصول ہو گیا ہے اور ہماری ٹیم فی الحال اس کا جائزہ لے رہی ہے۔ ہم جلد از جلد جواب دیں گے، اور اس دوران آپ کے صبر کے لیے ہم آپ کا شکریہ ادا کرتے ہیں۔ آپ کی دلچسپی اور تاثرات ہمارے لیے اہم ہیں، اور ہم آپ کو بہترین ممکنہ مدد فراہم کرنے کے لیے پرعزم ہیں۔",
  },
  store_chat: {
    title: "چیٹ",
    open_chat: "ہم سے بات کریں",
    close: "چیٹ بند کریں",
    write: "پیغام لکھیں",
    photo: "تصویر شامل کریں",
    photo_sign_in: "تصویر شامل کرنے کے لیے سائن ان کریں",
    photo_invalid: "5 MB تک کی PNG، JPEG یا WebP تصویر منتخب کریں۔",
    photo_label: "تصویر",
    remove_photo: "تصویر ہٹائیں",
    emoji: "ایموجی",
    hello: "سلام {name}،",
    hello_guest: "السلام علیکم،",
    help: "ہم کیا مدد کر سکتے ہیں؟",
    open: "ابھی کھلا ہے",
    open_until: "ابھی کھلا ہے، {time} تک",
    closed: "ابھی بند ہے",
    closed_until: "بند ہے، {time} کھلے گا",
    back_at: "ہم {time} واپس آئیں گے",
    day_time: "{day} {time} بجے",
    answer_minutes: "عموماً چند منٹ میں جواب ملتا ہے",
    answer_hours: "عموماً ایک گھنٹے میں جواب ملتا ہے | عموماً {count} گھنٹوں میں جواب ملتا ہے",
    answer_days: "عموماً ایک دن میں جواب ملتا ہے | عموماً {count} دنوں میں جواب ملتا ہے",
    answer_morning: "ہم صبح جواب دیں گے",
    answer_open: "دوبارہ کھلنے پر ہم جواب دیں گے",
    team: "یہاں جواب دیتے ہیں: {names} | یہاں جواب دیتے ہیں: {names}",
    answered: "{name} کی طرف سے جواب آیا ہے",
    typing: "لکھ رہے ہیں…",
    from: "{shop} سے {name}",
    about: "{name} کے بارے میں",
    this_product: "یہ پروڈکٹ",
    order: "آرڈر {code}",
    quick: "فوری جوابات",
    conversations: "آپ کی گفتگو",
    sign_in: "سائن ان",
    sign_in_help: "اپنی گفتگو اور آرڈرز دیکھیں",
    fresh: "نئی گفتگو",
    start: "نئی گفتگو شروع کریں",
    end: "گفتگو ختم کریں",
    ended: "گفتگو ختم ہوئی: {day}",
    rate: "ہماری خدمت کیسی رہی؟",
    rate_help: "آپ کی ریٹنگ {name} اور ٹیم دیکھتے ہیں۔",
    rate_help_team: "ہماری ٹیم آپ کی ریٹنگ دیکھتی ہے۔",
    thanks: "شکریہ!",
    rate_1: "خراب",
    rate_2: "کمزور",
    rate_3: "ٹھیک",
    rate_4: "اچھا",
    rate_5: "بہترین",
    where: "ہم جواب کہاں بھیجیں؟",
    where_help: "ہمارا جواب یہاں اور ای میل سے آئے گا۔",
    name: "آپ کا نام",
    send_message: "پیغام بھیجیں",
    sent_title: "پیغام بھیج دیا گیا",
    away: "ہم ابھی بند ہیں۔ ہمارا جواب ای میل سے بھی آئے گا۔",
    away_until: "ہم ابھی بند ہیں اور {time} کھلیں گے۔ ہمارا جواب ای میل سے بھی آئے گا۔",
    sent: "بھیج دیا",
    not_sent: "نہیں بھیجا گیا",
    retry: "دوبارہ کوشش کریں",
    copy_code: "کوڈ کاپی کریں",
    off: "رعایت",
    use_in_cart: "ٹوکری میں استعمال کریں",
    used: "آپ کی ٹوکری میں لاگو ہے",
    cart_empty: "پہلے ٹوکری میں کوئی چیز شامل کریں، پھر یہ کوڈ استعمال کریں۔",
    from_price: "{price} سے",
    up_to: "{price} تک",
    until: "{date} تک",
    gift_card: "گفٹ کارڈ",
    gift_added: "آپ کے اکاؤنٹ میں شامل ہو گیا",
    gift_cards: "میرے گفٹ کارڈز دیکھیں",
    in_cart: "آپ کی ٹوکری میں",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "ادائیگی کی تصدیق",
      payment_success: "ادائیگی مکمل ہو گئی۔",
      buy_title: "خریدنے",
      pay_by_giftcards: "آپ کے آرڈر کی ادائیگی گفٹ کارڈ سے کی گئی تھی۔",
      free_order: "آپ کا آرڈر مفت ہے۔",
      pay_by_cod: "آپ کا آرڈر کیش آن ڈیلیوری کے طور پر شامل کر دیا گیا ہے۔",
      pay_by_dir:
        "آپ کا آرڈر کامیابی کے ساتھ شامل کر دیا گیا ہے۔ اب آپ براہ راست رقم کی منتقلی کے ذریعے ادائیگی کر سکتے ہیں اور پھر آرڈر کے صفحے پر ادائیگی کی رسید اپ لوڈ کر سکتے ہیں۔",
      pay_title: "ادائیگی",
      qr_code_payment: "ادائیگی کا QR کوڈ پتہ بنایا گیا۔",
      connecting_to_online_gateway: "آن لائن ادائیگی کے گیٹ وے سے جڑ رہا ہے۔",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "شروع تک رہ گیا۔",
    title_between_start_end: "آخر تک رہا۔",
    title_after_end: "ختم",
    title_no_start_end: "مدت کے بغیر!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "آپ فی آرڈر ایک تحفہ وصول کر سکتے ہیں۔",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "کوپن منتخب کریں",
    coupon_code: "کوپن کوڈ",
    add_coupon: "کوپن شامل کریں۔",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "ایوکاڈو فارم فعال نہیں ہے!",
    last_update: "آخری اپ ڈیٹ:",
    step1:
      "1. آپ جس پروڈکٹ کا آرڈر دینا چاہتے ہیں اس کا نام اور تفصیلات درج کریں اور ایڈ بٹن پر کلک کریں۔",
    title_plc: "پروڈکٹ کا نام درج کریں۔",
    description_plc: "کیا آپ کے پاس مزید مصنوعات کی تفصیل ہے؟",
    link_plc: "کیا آپ کے پاس پروڈکٹ کا لنک ہے؟",
    image: "پروڈکٹ کی تصویر",
    image_msg: "اگر ضرورت ہو تو آپ پروڈکٹ کی تصویر بھیج سکتے ہیں۔",
    add_item: "آئٹم شامل کریں۔",
    items_list: "درخواست کردہ مصنوعات کی فہرست",
    currency_msg: "آپ کو اس آرڈر کی رقم اس کرنسی کے ساتھ ادا کرنی ہوگی۔",
    step2:
      "2. تمام مطلوبہ آئٹمز شامل کرنے کے بعد، آرڈر ریویو ریکوسٹ بٹن پر کلک کریں۔ اس مرحلے پر، ہم آرڈر کا جائزہ لیں گے اور آپ کو قیمت کے بارے میں بتائیں گے۔ اس لنک پر کلک کرنے سے، آپ قیمت اور ادائیگی کا لنک دیکھ سکیں گے۔",
    order_action: "رجسٹریشن کا آرڈر دیں۔",
    show_all: "سارے دکھاو",
    show_accepted: "تصدیق شدہ اشیاء دکھائیں۔",
    last_orders: "آپ کے حالیہ آرڈرز کی فہرست",
    pending_status: "زیر جائزہ",
    check_now: "آرڈر چیک کریں۔",
    add_new_order: "نیا آرڈر بنائیں",
    pay_online: "آن لائن ادائیگی کریں۔",
    pricing_not_completed_message:
      "آپ کے آرڈر کا جائزہ لیا جا رہا ہے۔ آپ کے آرڈر کا جلد ہی جائزہ لیا جائے گا اور اس کی قیمت مقرر کی جائے گی اور آپ آرڈر کی ادائیگی کر سکیں گے۔",

    select_address_message:
      "براہ کرم اپنا پتہ درج کریں، اور پھر آپ آرڈر جمع کر سکتے ہیں۔",

    delete_item_dialog: {
      title: "خریداری کی ٹوکری سے آئٹم کو ہٹا دیں۔",
      message: "کیا آپ اس آئٹم کو کارٹ سے حذف کرنا چاہتے ہیں؟",
      action: "ہاں، حذف کریں۔",
    },

    notifications: {
      order_success: "آپ کا آرڈر کامیابی کے ساتھ دیا گیا تھا۔",
      delete_success: "آئٹم کو حذف کر دیا گیا۔",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "ترتیب تخلیق",
    message:
      "پروڈکٹ کوڈ کو اسکین کرکے ان مصنوعات کی فہرست بنائیں جنہیں آپ خریدنا چاہتے ہیں۔",

    currency_msg: "جس کرنسی کے ساتھ آپ ادائیگی کرنا چاہتے ہیں۔",
    order_action: "ادائیگی",
    add_new_order: "نیا حکم",
    continue_order: "آرڈر جاری رکھیں",

    delete_item_dialog: {
      title: "خریداری کی ٹوکری سے آئٹم کو ہٹا دیں۔",
      message: "کیا آپ اس آئٹم کو کارٹ سے حذف کرنا چاہتے ہیں؟",
      action: "ہاں، حذف کریں۔",
    },
    notifications: {
      order_success: "آپ کا آرڈر کامیابی کے ساتھ دیا گیا تھا۔",
      delete_success: "آئٹم کو حذف کر دیا گیا۔",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "ادائیگی کی رسید کی تصویر اپ لوڈ کریں۔",
    upload_payment_receipt_done:
      "✔ آپ نے رسید کی تصویر پہلے ہی اپ لوڈ کر دی ہے، ہماری منظوری کا انتظار کریں۔ اگر آپ کو تبدیل کرنے کی ضرورت ہے، تو آپ پچھلی تصویر کو نئی تصویر سے بدل سکتے ہیں۔",
    public_form_title: "رقم کی منتقلی کے لیے اکاؤنٹ کی معلومات",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "فہرست کرنے کے لئے",
      message: "آپ جو کام کرنا چاہتے ہیں اس کے عنوانات کی وضاحت کریں اور خریدار کو بتائیں کہ اس نے کتنی ترقی کی ہے۔",
    },
    booking: {
      title: "بکنگ / بکنگ",
      message: "اس آرڈر پر ایک مقررہ وقت پر کارروائی کی جائے گی، گاہک نے مطلوبہ مدت کا انتخاب کیا ہے، اگر آپ منتخب مدت میں کوئی تبدیلی کرنا چاہتے ہیں تو کسٹمر کو بتائیں۔",

      selected_checkin: "کسٹمر کے ذریعہ منتخب کردہ چیک ان",
      selected_checkout: "گاہک کے ذریعہ منتخب کردہ چیک آؤٹ",
      change_days_question:
        "کیا آپ کو کسٹمر کے منتخب دنوں کے دوران تبدیل کرنے کی ضرورت ہے؟",
      show_calendar: "آرڈرز کا کیلنڈر دکھائیں۔",
    },
    pricing: {
      title: "قیمتوں کا تعین",
      message: "آپ اس سروس کے لیے کتنا چارج کرتے ہیں؟",
    },
    subscription: {
      title: "رکنیت",
      message:
        "آپ اس سروس کو روزانہ کی بنیاد پر خرید کر سبسکرپشن کی مدت کا انتخاب کر سکتے ہیں۔ خریدار کو بتائیں کہ کیا آپ پہلے سے درج شدہ اقدار کو تبدیل کرنا چاہتے ہیں۔",
      duration: "رکنیت کی مدت",
    },
    charge: {
      title: "چارج",
      message:
        "آپ نے اس شے کے لیے چارج متعین کیا ہے۔ آپ کسٹمر کی طرف سے خریدی گئی شے کے لیے چارج کی رقم کو تبدیل کر سکتے ہیں۔",
      charge: "چارج",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "رسائی چیک کرنے کا انتظار ہے...",
    no_access_message:
      "بدقسمتی سے، آپ کو ہمارے اسٹور تک رسائی نہیں ہے۔<br/> براے مہربانی ہم سے رابطہ کریں.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "آرڈر شیئر کریں۔",
    title: "اس آرڈر کو دوسروں کے ساتھ شیئر کریں۔",
    message:
      "یہ ایک محفوظ لنک ہے، اسے صرف ان لوگوں کے ساتھ شیئر کریں جنہیں آپ جانتے ہیں۔ اس لنک کے ساتھ ہر کوئی آپ کے آرڈر کی نقل بنا سکتا ہے اور منتخب کردہ پتہ دیکھ سکتا ہے۔ اس میں آپ کی موجودہ کارٹ کے بارے میں معلومات ہوں گی۔",
    valid_period: "یہ لنک 48 گھنٹے بعد ختم ہو جائے گا۔",
    import_order_action: "امپورٹ آرڈر",
    retrieve_dialog_title: "بیرونی آرڈر بازیافت کریں۔",
    address_included: "باسکٹ آئٹمز + ایڈریس شیئر کریں۔",
    address_excluded: "صرف ٹوکری کی اشیاء کا اشتراک کریں۔",
    shared_cart_title: "آپ کی شیئر کی گئی ٹوکری",
    shared_cart_help: "ان پروڈکٹس کا جائزہ لیں اور جب آپ تیار ہوں تو انہیں اپنی ٹوکری میں شامل کریں۔",
    shared_cart_quantity: "مقدار: {count}",
    shared_cart_action: "میری ٹوکری میں شامل کریں",
    shared_cart_added: "آئٹمز آپ کی ٹوکری میں شامل کر دیے گئے",
    shared_cart_add_failed: "آئٹمز شامل نہیں ہو سکے۔ براہ کرم دوبارہ کوشش کریں۔",
    shared_cart_unavailable: "ٹوکری کا یہ لنک دستیاب نہیں ہے۔ اسٹور سے نیا لنک بھیجنے کو کہیں۔",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "قیمتیں",
    inventory: "انوینٹری",
    discount: "رعایت",
  },

  rating: {
    product_rating_message:
      "اس پروڈکٹ کو 5 ستاروں میں سے {rate} کی درجہ بندی ملی ہے اور {rate_count} لوگوں نے درجہ بندی کی ہے۔",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "دریافت کریں!",
      same_tags_subtitle: "مزید قابل ذکر متعلقہ اشیاء تلاش کریں۔",
      same_category_subtitle: "اس زمرے میں مزید قابل ذکر اشیاء تلاش کریں۔",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "آرڈر {product} کے ساتھ",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "{vendor} کا اسٹور دیکھیں",
  },

  login: {
    welcome: "خوش آمدید",
  },


};
