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
    buy_in_store: "خرید از فروشگاه",
    buy_handoff: "برای تکمیل خرید به فروشگاه منتقل می‌شوید.",
    open_image: "باز کردن تصویر محصول",
    select_media: "انتخاب رسانهٔ {number}",
    previous_media: "رسانهٔ قبلی",
    next_media: "رسانهٔ بعدی",
    price_unavailable: "قیمت در دسترس نیست",
    price_unavailable_help: "قیمت این انتخاب در دسترس نیست. برای بررسی قیمت فعلی، محصول را در فروشگاه باز کنید.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["خیلی ضعیف", "ضعیف", "معمولی", "خوب", "عالی"],

  /** @see SFooterSection **/
  footer: {
    map: "نقشه",
    email: "ایمیل",
    phone: "شماره تماس",
    address: "آدرس",

    copyright:
      "استفاده از مطالب فروشگاه اینترنتی {shop_title} فقط برای مقاصد غیرتجاری و با ذکر منبع (لینک به همراه نام) بلامانع است. کلیه حقوق این سایت متعلق به {shop_title} می‌باشد.",
    powered_by: "قدرت گرفته از",

    privacy: "حریم خصوصی",
    term_of_use: "قوانین استفاده",
    shop_app_setting: "تنظیمات فروشگاه و GDPR",

    dialog_setting: {
      title: "تنظیمات اپلیکیشن‌های فروشگاه",
      app_list: "فهرست اپلیکیشن‌ها",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "تمام شد!",
    review_unit: "نفر",
    not_original: "کالای غیر اصل",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "فیلتر",
    native: {
      title: "ورود به فروشگاه در اپلیکیشن",
      message:
        "این اپلیکیشن درخواست دسترسی به اطلاعات حساب شما در این فروشگاه را دارد. این دسترسی شامل دسترسی به نام، شماره تماس،آدرس، ایمیل، تاریخچه سفارشات، ثبت سفارش و ارسال نظر در این فروشگاه می باشد.",
      message_bold:
        "حتماً از اپلیکیشن رسمی فروشگاه برای وارد شدن به این فروشگاه استفاده نمایید.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "مرتب سازی بر اساس",
    title_small: "مرتب سازی..",
    nothing: "هیچکدام",
    most_views: "پربازدید ترین",
    most_likes: "محبوب ترین",
    most_recent: "جدید ترین",
    most_sell: "پرفروش ترین",
    cheapest: "ارزان ترین",
    most_expensive: "گران ترین",
    only_available: "فقط موجود",
    view_mode: {
      normal: "عادی",
      grid: "فشرده",
      list: "لیست",
      insta: "اینستا",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "غیر اصل",
    action: "حراج",
    compare_limit: "حداکثر 10 کالا",
    compare_add: "افزودن به مقایسه",
    compare_be_in_list: "در لیست مقایسه",

    type: "نوع",
    brand: "برند",
    category: "دسته بندی",
    discount: "تخفیف",
    track_price: "دنبال کردن",
    waiting_for_auction: "منتظر حراجید؟",
    inform_auction: "از حراج با خبرم کن",
    return_in_days: "{days} روز ضمانت بازگشت",
    support24h7: "پشتیبانی 24 ساعت 7 روز",
    support_normal: "پشتیبانی در ساعات اداری",
    original_guarantee: "ضمانت اصل بودن کالا",
    cod_payment: "امکان پرداخت در محل",

    pros: "ویژگی ها",
    cons: "معایب",

    external_link: "اطلاعات بیشتر",
    notifications: {
      congratulation: "تبریک",
      waiting_list_add_success: "موقع حراج این محصول خبرتان می کنیم.",
      waiting_list_delete_success: "از لیست منتظران تخفیف خارج شدید",
    },

    offer_message:
      "با خرید {min_quantity} عدد از این محصول {percent}% از محصولات زیر تخفیف بگیرید",
    up_to: "تا {per_order} مرتبه در هر سفارش",
    get_free: "رایگان",
    get_off: "تا {percent}% تخفیف بگیرید",
    select_a_vendor_message: "لطفا یک فروشنده را انتخاب نمایید.",
    product_description_header: "معرفی {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "مبنای قیمت · \u2066{count} {unit}\u2069",
    estimated_total: "مبلغ تقریبی",
    enter_area: "عرض و طول را وارد کنید",
    enter_volume: "عرض، طول و ارتفاع را وارد کنید",
    check_dimensions: "ابعاد مشخص‌شده را اصلاح کنید",
    minimum_size: "حداقل مبنای قیمت · \u2066{count} {unit}\u2069",
    invalid_dimension: "اندازهٔ مجاز \u2066{range} {unit}\u2069 است",
    min_dimension: "حداقل \u2066{min} {unit}\u2069",
    max_dimension: "حداکثر \u2066{max} {unit}\u2069",
    size_unavailable: "این اندازه خارج از محدودهٔ قابل سفارش است. ابعاد را بررسی کنید.",
    update_size: "تغییر ابعاد در سبد خرید",
    waiting_for_availability: "منتظر این کالا هستم",
    inform_me_when_available: "منتظرید موجود بشه؟",
    pay_buy: "خرید و پرداخت",
    quantity: "تعداد",
    quantity_in_basket: "تعداد در سبد خرید",
    count_unit: "عدد",
    remove: "حذف",
    add_to_basket: "افزودن به سبد خرید",
    buy: "خرید",
    subscribe_now: "مشترک شدن",
    unsubscribe: "لغو اشتراک",
    select_a_subscription_plan: "یک پلن را انتخاب کنید!",
    manage_subscriptions: "مدیریت اشتراک",
    notifications: {
      inform_add_success: "هر وقت موجود شد خبرتان می کنیم.",
      inform_remove_success: "از لیست در انتظار موجود شدن خارج شدید.",
    },
    zip_pin_input: "شهر / محله",
    zip_pin_not_available_msg: "در این مکان موجود نیست!",
    zip_pin_placeholder: "محل خود را انتخاب کنید...",
    sales_location: "از کجا خرید می‌کنید؟",
    sales_location_country: "کشور",
    sales_location_state: "ایالت یا استان",
    sales_location_postal: "کد پستی",
    sales_location_use: "انتخاب این مکان",
    sales_location_saved: "مکان انتخاب شد",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "بررسی",
    spec: "مشخصات",
    comments: "نظرات",
    price: "قیمت",
    rate: "امتیاز",
    comment: "نظر",
    warranty: "ضمانتنامه",
    return_policy: "سیاست بازگشت",
    guide: "راهنما",
    shipping: "حمل و نقل",
    related_products_title: "محصولات مرتبط با این محصول",
    related_categories_title: "جستجو در مجموعه های مرتبط",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "تاریخچه سفارشات",
      profile: "پروفایل",
      favorites: "علاقه مندی های من",
      gift_cards: "کارت های هدیه",
      return_requests: "درخواست های مرجوعی",
      basket: "سبد خرید",
    },
    user_menu: {
      my_shops: "فروشگاه های من",
      go_to_admin: "مدیریت {shop_name}",
      exit_from: "خروج از {shop_name}",
      logout_failed: "خروج از حساب انجام نشد. دوباره تلاش کنید.",
      chips: "{chips} ژتون",
    },
    login_to_shop: "ورود به فروشگاه",
    login_to_shop_short: "ورود",
    item_in_basket_message:
      "{count} عدد از این کالا در سبد خرید شما موجود است.",
    search_title: "جستجو در فروشگاه {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "سبد خرید",
    basket_is_empty: "سبد خرید شما خالی است.",
    total_price: "مبلغ کل خرید",
    view_basket: "سبد خرید شما",
    more: "مورد بیشتر...",
    accept_and_pay: "تایید سفارش و دریافت",
    items: "عدد",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "رد شده است",
    table: {
      code: "کد سفارش",
      reserved: "تاریخ ثبت سفارش",
      delivery_state: "آخرین وضعیت",
      price: "مبلغ کل",
      status: "وضعیت پرداخت",
    },
  },

  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "کد سفارش",
      items: "محتویات",
      reserved: "تاریخ ثبت سفارش",
      delivery_state: "آخرین وضعیت",
      price: "مبلغ کل",
      status: "وضعیت پرداخت",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "کارت هدیه",
      comments: "نظرات",
      favorites: "علاقه مندی",
      return_requests: "مرجوعی",
      addresses: "آدرس ها",
      profile: "پروفایل",
      orders: "سفارشات",
      wallets: "کیف پول",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "کیف پول‌های من",
    subtitle: "در صورت واجد شرایط بودن و فعال بودن برنامه بازگشت وجه، بخشی از سفارش شما به کیف پولتان اضافه خواهد شد. می‌توانید از این مبلغ در خرید بعدی استفاده کنید.",
  },
  /**
   * @see SWalletInput
   */
  wallet_input: {
    my_wallet_balance: "موجودی کیف پول من",
  },

  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "سفارش",

    hero: {
      placed: "ثبت در {date}",
      items: "{count} کالا",
      track: "رهگیری بسته",
      cancel_countdown: "زمان باقی‌مانده تا لغو این سفارش:",
      pay: { title: "پرداخت را کامل کنید", lead: "سفارش شما ثبت شده است. با پرداخت آن، سفارش برای فروشنده ارسال می‌شود." },
      review: { title: "سفارش دریافت شد", lead: "فروشنده در حال بررسی سفارش شماست و به‌زودی آن را تأیید می‌کند." },
      confirmed: { title: "سفارش تأیید شد", lead: "فروشنده سفارش شما را تأیید کرده و آماده‌سازی آن را شروع می‌کند." },
      preparing: { title: "سفارش شما در حال آماده‌سازی است", lead: "فروشنده در حال آماده کردن سفارش شماست." },
      sent: { title: "سفارش در راه است", lead: "سفارش شما ارسال شده است. با اطلاعات رهگیری پایین صفحه آن را دنبال کنید." },
      pickup: { title: "آمادهٔ تحویل حضوری", lead: "سفارش شما در محل تحویل منتظر شماست." },
      pickup_action: "جزئیات تحویل حضوری",
      delivered: {
        title: "تحویل شد",
        lead: "سفارش شما کامل شده است. از خرید شما سپاسگزاریم.",
        lead_dated: "سفارش شما در {date} تحویل شد.",
        lead_return: "کالاهای مشمول را تا {date} می‌توانید مرجوع کنید.",
      },
      cancelled: { title: "سفارش لغو شد", lead: "این سفارش لغو شده است." },
    },

    credit_notes: {
      title: "برگه‌های بستانکاری",
      invoice: "فاکتور اصلی",
      issued: "صادرشده در {date}",
      full: "بازپرداخت کامل",
      partial: "بازپرداخت جزئی",
      preview: "نمایش PDF",
      preview_named: "نمایش PDF برگهٔ بستانکاری {number}",
      download: "دانلود PDF",
      download_named: "دانلود PDF برگهٔ بستانکاری {number}",
      unavailable: "بارگیری برگه‌های بستانکاری ممکن نشد.",
      denied: "با این دسترسی به سفارش، برگه‌های بستانکاری در دسترس نیستند.",
      pdf_unavailable: "باز کردن این PDF ممکن نشد. دوباره تلاش کنید.",
      retry: "تلاش دوباره",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "پرداخت",
      payment_waiting: "در انتظار پرداخت",
      payment_completed: "پرداخت شده",
      table: {
        title: "عنوان",
        amount: "مقدار",
        description: "توضیحات",
      },
      total_payment: "مبلغ پرداختی",
      discount: "تخفیف",
      discount_code: "کد تخفیف",
      delivery_fee: "هزینه ارسال",
      delivery_fee_after: "پس کرایه",

      total_price: "قیمت مجموع اقلام",
      total_items_discount: "تخفیف محصولات",
      total_price_after_offers: "قیمت مجموع بعد از اعمال آفر",
      total_order_price_before_tax: "مجموع قبل از اعمال مالیات",

      buyer_payment: "مبلغ پرداختی خریدار",

      payment_is_in_require_capture_message:
        "ما پرداخت شما را تایید کردیم، اما هنوز مبلغ از حساب شما کسر نشده است.",
      settle_the_earlier_bill_first: "ابتدا صورت حساب قبلی را تسویه کنید!",
      total: "جمع کل",
      invoice_pdf: "دانلود فاکتور (PDF)",
      details: "جزئیات پرداخت",
      subscribed: "اشتراک فعال",
      unsubscribed: "اشتراک لغو شده",
      not_paid_yet: "هنوز پرداخت نشده",
      cash_review_pending: "پرداخت نقدی در حال بررسی است",
      by_subscription: "از طریق اشتراک",
      portal: "مدیریت اشتراک",
      portal_note: "سوابق صورتحساب، طرح‌های فعال و روش‌های پرداخت ذخیره‌شده.",
    },
    billing: {
      title: "اطلاعات صورت‌حساب",
      tax_id: "شناسهٔ مالیاتی",
    },
    chat: {
      empty: "دربارهٔ این سفارش سؤالی دارید؟ همین‌جا به فروشنده پیام بدهید.",
      placeholder: "پیام خود را برای فروشنده بنویسید",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "عدم حضور مشتری",
      your_timezone: "منطقهٔ زمانی شما",
      provider_time: "به وقت ارائه‌دهندهٔ خدمت",
      add_to_calendar: "افزودن به تقویم",
      appointment_reminder: "یک ساعت پیش از نوبت، با ایمیل یادآوری کن",
      title: "روند انجام خدمت",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "درخواست‌های مرجوعی",
    },
    files: {
      scan_note: "فایل‌های دانلودشده را پیش از باز کردن با آنتی‌ویروس بررسی کنید.",
      count: "{count} فایل | {count} فایل",
      contact: "تماس با فروشگاه",
      paused: "دانلود موقتاً متوقف است.",
      paused_until: "دانلود تا {date} متوقف است.",
      paused_note: "فایل شما محفوظ است و سفارشتان در حساب شما می‌ماند. با فروشگاه تماس بگیرید.",
      paused_until_note: "سهمیهٔ دانلود فروشگاه فعلاً تمام شده است. فایل شما محفوظ است و سفارشتان در حساب شما می‌ماند. اگر آن را زودتر لازم دارید، با فروشگاه تماس بگیرید.",
      paused_list_note: "اگر فایلی را زودتر لازم دارید، با فروشگاه تماس بگیرید.",
      gone: "این فایل دیگر در دسترس نیست.",
      gone_note: "با فروشگاه تماس بگیرید. سفارش و رسید آن در حساب شما می‌ماند.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "انصراف از سفارش",
      withdrawn: "از این سفارش انصراف داده شده است.",
      until: "تا {date} می‌توانید از این سفارش انصراف دهید.",
      expired: "مهلت انصراف از این سفارش به پایان رسیده است.",
      expired_on: "مهلت انصراف از این سفارش در {date} به پایان رسید.",
      no_auto_refund:
        "بازپرداخت خودکار برای این روش پرداخت پشتیبانی نمی‌شود. لطفاً با فروشنده تماس بگیرید.",
      action: "انصراف از سفارش",
      confirm_title: "تأیید انصراف از سفارش",
      confirm_message:
        "با این کار، بازپرداخت خودکار کل مبلغ پرداخت‌شده درخواست می‌شود. اگر سفارش هنوز ارسال نشده باشد، به‌طور خودکار لغو می‌شود.",
      confirm_check:
        "تأیید می‌کنم که می‌خواهم از این سفارش انصراف دهم و کل مبلغ را پس بگیرم.",
      confirm_action: "تأیید انصراف",
      submitted: "درخواست انصراف از سفارش ثبت شد.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "دریافت",
      subtitle: "مشخصات خریدار  ",
      confirm_received_action: "تایید دریافت محصول",
      confirm_title: "سفارش به دستتان رسید؟",
      confirm_pickup_title: "سفارش را تحویل گرفتید؟",
      confirm_auto: "در غیر این صورت سفارش {when} خودکار تکمیل می‌شود.",
      confirm_received_info:
        "در صورتی که سفارش را دریافت نموده اید کلید تایید سفارش را کلیک نمایید. درصورت نیاز پس از تایید دریافت، قادر خواهید بود درخواست مرجوعی ارسال نمایید.",
      Recipient: "گیرنده",
      receiver: "گیرنده",
      bill: "فاکتور",
      name: "نام",
      tel: "تلفن",
      email: "ایمیل",
      country: "کشور",
      state: "استان",
      city: "شهر",
      address: "آدرس",
      building_no: "پلاک",
      unit_no: "واحد",
      postal_code: "کدپستی",
      description: "توضیحات",
      order_delivered: "سفارش تحویل داده شد.",
      delivery_time: "زمان تحویل",
      tracking_code: "کد رهگیری",
      tracking_url: "لینک رهگیری",
      copy: "کپی",
      copied: "کپی شد",
      track_carrier: "رهگیری در سایت شرکت حمل",
      delivered_on: "تحویل شد: {date}.",
      picked_up_on: "تحویل حضوری انجام شد: {date}.",
      cancelled_before_ship:
        "این سفارش پیش از ارسال لغو شد و چیزی تحویل داده نمی‌شود.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "وضعیت مرسوله",
        pickup_title: "وضعیت تحویل حضوری",
        carrier: "ارسال با",
        service: "سرویس ارسال",
        courier: "پیک فروشگاه",
        store: "ارسال توسط فروشگاه",
        call_courier: "تماس با پیک",
        waiting: "پس از ارسال سفارش، وضعیت مرسوله اینجا نمایش داده می‌شود.",
        waiting_pickup:
          "وقتی سفارش برای تحویل حضوری آماده شود، همین‌جا می‌بینید.",
        placed: "سفارش ثبت شد",
        scheduled: "زمان تحویل به شرکت حمل تعیین شد",
        sent_service: "تحویل به {carrier}",
        sent_courier: "تحویل به پیک",
        sent_store: "ارسال توسط {seller}",
        ready: "آمادهٔ تحویل حضوری",
        ready_note: "سفارش شما در محل تحویل منتظر شماست.",
        transit: "در مسیر",
        transit_service:
          "بسته در اختیار {carrier} است. به‌روزرسانی‌های شرکت حمل اینجا نمایش داده می‌شود.",
        transit_courier: "{carrier} با سفارش شما در راه است.",
        transit_store:
          "{seller} این سفارش را خودش تحویل می‌دهد. این روش رهگیری لحظه‌ای ندارد.",
        scan: "به‌روزرسانی شرکت حمل",
        cod_paid: "مبلغ هنگام تحویل دریافت شد",
        delivered: "تحویل شد",
        delivered_note: "به گیرنده تحویل داده شد",
        picked_up: "تحویل حضوری انجام شد",
        picked_up_note: "در محل تحویل دریافت شد",
        returned: "به فروشنده برگشت",
        returned_note: "بسته برگشت داده شد و به دست شما نرسید.",
        canceled: "ارسال لغو شد",
        canceled_note: "فروشنده یا شرکت حمل این ارسال را لغو کرد.",
        next_delivery: "تحویل",
        next_pickup: "تحویل حضوری",
      },
      notifications: {
        confirm_delivery: "دریافت سفارش توسط شما تایید گردید.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "ضمانت اصل بودن کالا",
      return: "مرجوع کردن",
      return_item: "مرجوع کردن کالا",
      customized: "سفارشی‌سازی‌شده",
      waiting_confirm: "در انتظار تأیید این کالا توسط فروشنده",
      returnable_until: "مهلت مرجوعی تا {date}",
      return_requested: "درخواست مرجوعی ثبت شد",
      view_request: "مشاهدهٔ درخواست",
      table: {
        product: "نام محصول",
        count: "تعداد",
        unit_price: "قیمت واحد",
        total_price: "قیمت کل",
        discount: "تخفیف",
        final_price: "قیمت نهایی",
        returned: "مرجوعی",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "کالای مرجوعی",
    count_input: "تعداد کالای مرجوعی",
    count_input_message: "چه تعداد از این کالا را مرجوع می نمایید؟",
    reason_input: "دلیل مرجوعی",
    reason_input_message: "دلیل مرجوع نمودن این کالا را از لیست انتخاب نمایید.",
    note_input: "توضیحات",
    note_input_hint: "دلیل مرجوع کردن این کالا را شرح دهید..",
    note_input_message: "درصورت نیاز دلیل مرجوع نمودن این کالا را شرح دهید.",
    media_message:
      "می توانید تصویر، صوت و یا فیلم از محصول را در اینجا آپلود نمایید تا مسئول پشتیبانی اطلاعات بهتری از وضعیت محصول بدست آورد. با انتخاب فایل، مراحل ارسال و تایید به صورت خودکار صورت می گیرد.",
    video: "فیلم",
    voice: "فایل صوتی",
    add_action: "ثبت درخواست مرجوعی",
    notifications: "درخواست مرجوعی شما با موفقیت ثبت گردید.",
  },

  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "سفارش",
    info: {
      title: "محصول خریداری شده",
    },
  },
  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "اطلاعات شخصی من",
    name: "نام",
    email: "پست الکترونیک",
    tel: "شماره تماس",
    identity: "تایید هویت",
    success_kyc: "تایید هویت",
    no_kyc: "بدون تایید هویت",

    club: "سطح کاربری",
    subscription: "عضویت در خبرنامه",
    leave_shop: "لغو عضویت در فروشگاه و حذف تمام امتیازات کاربری",
    leave_shop_action: "لغو عضویت",
    edit_personal_info: "ویرایش اطلاعات هویتی",
    leave_dialog: {
      title: "لغو عضویت",
      message:
        "با لغو عضویت در این فروشگاه اطلاعات و سوابق سفارشات شما حذف نخواهند شد.",
      action: "لغو عضویت",
    },
    notifications: {
      leave_success: "لغو عضویت",
    },

    club_table: {
      discount: "تخفیف",
      limit: "سقف",
      currency: "ارز",
      free_shipping: "ارسال رایگان",
    },

    my_profile: {
      title: "پروفایل من",
      subtitle: "این اطلاعات پروفایل مشتری من در فروشگاه است.",
      edit_action: "ویرایش پروفایل"
    },
    subscribe_status: {
      subscribed: "من مشترک دریافت جدیدترین اخبار و تبلیغات از طریق ایمیل هستم.",
      unsubscribed: "من مشترک دریافت هیچ‌گونه اخبار یا تبلیغات از طریق ایمیل نیستم."
    },
    my_club: {
      subtitle: "سطح و مزایای باشگاه من."
    },
    kyc: {
      subtitle: "این اطلاعات شناسایی جهانی من است."
    }


  },

  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "پیش‌پرداخت رزرو",
    deposit_preview: {
      now: "بیعانه هنگام سفارش",
      confirms: "تأیید فروشنده",
      manual: "مبلغی خودکار کسر نمی‌شود",
      later: "پرداخت پس از تأیید",
      note: "بیعانه از مبلغ کل کم می‌شود. مانده را در صفحهٔ سفارش پرداخت کنید.",
      refunds: "بازپرداخت بیعانه",
      rate: "{percent}٪ از بیعانه",
      kept: "نزد فروشنده می‌ماند",
    },
    service_balance: "مانده پس از تأیید فروشنده",
    service_cancel_refund: "بازپرداخت در صورت لغو از طرف شما",
    service_no_show_refund: "بازپرداخت در صورت عدم حضور",
    service_other_refund: "سایر پرداخت‌ها به‌طور کامل بازگردانده می‌شوند.",
    service_deposit_separate: "خدماتی را که پیش‌پرداخت دارند در سفارشی جداگانه ثبت کنید.",
    vendor_service_contact_notice: "فروشندگانی که این سفارش را انجام می‌دهند ایمیل شما را می‌بینند. اگر نام یا شماره تلفن وارد کنید، آن را هم می‌بینند.",
    browse_products: "ادامهٔ خرید",
    order_summary: "خلاصه سفارش",
    bill_unavailable: "محاسبه مبلغ سفارش انجام نشد.",
    retry_bill: "تلاش دوباره",
    title: "سبد خرید",
    total_price: "مبلغ کل",
    shipping: "هزینه ارسال",
    free_shipping: "ارسال رایگان",
    shipping_not_pay: "پس کرایه",
    total_discount: "مجموع تخفیف",
    customer_club: "عضو باشگاه مشتریان",
    customer_club_discount: "تخفیف ویژه اعضا",
    final_price: "مبلغ قابل پرداخت",
    lead_time: "زمان آماده سازی",
    lead_time_unit: "ساعت",
    receive_time: "زمان دریافت",
    select_time: "انتخاب زمان تحویل",
    no_select_time: "هر زمان که آماده شد",
    transportation_type: "نوع وسیله نقلیه",
    days_input: "روزهایی که میتوانم تحویل بگیرم",
    days_input_label: "روزها",
    days_input_no_data: "حداقل یک روز را انتخاب نمایید",
    time_input: "ساعت های مناسب جهت دریافت سفارشم",
    time_input_label: "بازه های زمانی",
    time_input_label_no_data: "حداقل یک بازه زمانی را انتخاب نمایید",
    support_cod: "در محل پرداخت می کنم.",
    not_support_cod: "عدم امکان پرداخت در محل!",
    final_confirm_action: "تایید نهایی سفارش",
    pay_and_complete_action: "پرداخت و تکمیل سفارش",
    pre_confirm_service: "ثبت درخواست",
    cross_selling_discount: "تخفیف خرید ست",

    errors: {
      no_address:
        "آدرسی که می خواهید سفارش شما به آن ارسال گردد را انتخاب نمایید.",
      no_phone: "یک شماره تماس جهت هماهنگی دریافت کالا وارد نمایید.",
      select_billing_country: "کشور  برای صدور صورتحساب خود را انتخاب کنید",
      select_billing_state: "منطقه مالیاتی خود را انتخاب کنید",
    },
    same_billing_address: "استفاده از نشانی تحویل",
    invoice_recipient: "صورتحساب به نام",
    same_billing_address_desc: "آدرس صورتحساب همان آدرس ارسال است.",

    custom_billing_info: "آدرس متفاوت برای صورت حساب",
    custom_billing_info_desc:
      "می توانید شماره مالیات خود را وارد کنید و آدرس دیگری را برای صورتحساب تنظیم کنید.",

    basket_empty: "سبد خالی است",
    extra_shipping_count: "شما {count} بسته دریافت خواهید کرد.",
    extra_shipping_message:
      "در سریعترین زمان ممکن پس از آماده سازی سفارش تان، بسته های سفارش برای شما ارسال خواهد شد. ممکن است بسته ها در زمان های متفاوتی به دست شما برسد.",
    select_location_error:
      "محل دریافت مرسوله را بر روی نقشه یافته و بر روی نشانگر وسط نقشه کلیک نمایید تا آدرس دقیق دریافت کننده مشخص شود.",

    billing_business_desc: "این یک حساب تجاری با شماره مالیات است.",
    billing_personal_desc: "این یک حساب شخصی است.",
    business_vat: {
      enter_details: "وارد کردن اطلاعات صورتحساب",
      street_address: "نشانی خیابان و پلاک",
      number_hint: "برای اعتبارسنجی شمارهٔ مالیات بر ارزش افزودهٔ اتحادیهٔ اروپا، پیش‌شمارهٔ کشور را هم وارد کنید.",
      verification_details:
        "با انتخاب اعتبارسنجی، شمارهٔ مالیات و اطلاعات کسب‌وکار شما به سامانهٔ تبادل اطلاعات مالیات بر ارزش افزودهٔ اتحادیهٔ اروپا (VIES) ارسال می‌شود.",
      verify: "اعتبارسنجی شمارهٔ مالیات",
      complete_details: "برای اعتبارسنجی، نام ثبت‌شدهٔ کسب‌وکار و نشانی کامل صورتحساب را وارد کنید.",
      verified: "شمارهٔ مالیات و اطلاعات کسب‌وکار تأیید شد. قواعد معمول مالیات برای این سفارش اعمال می‌شود.",
      reverse_charge: "شناسهٔ مالیاتی تأیید شد. مالیات اقلام مشمول این سفارش را خریدار محاسبه و پرداخت می‌کند (Reverse Charge).",
      invalid: "شمارهٔ مالیات تأیید نشد. شماره و کشور را بررسی کنید. قواعد معمول مالیات اعمال می‌شود.",
      unavailable: "اعتبارسنجی شمارهٔ مالیات موقتاً در دسترس نیست. قواعد معمول مالیات اعمال می‌شود.",
      identity_unconfirmed: "سامانهٔ VIES نتوانست این اطلاعات را تأیید کند. نام و نشانی ثبت‌شده را بررسی کنید. قواعد معمول مالیات اعمال می‌شود.",
      not_eligible: "این سفارش مشمول اعتبارسنجی مالیات اتحادیهٔ اروپا نیست. قواعد معمول مالیات اعمال می‌شود.",
      save_failed: "تغییرات صورتحساب ذخیره نشد.",
      retry_save: "تلاش دوباره برای ذخیره",
    },
    removed_items: {
      title: "در این سفارش نیست",
      hint: "بقیهٔ سبد را می‌توانید بخرید. اگر مکان یا نشانی‌تان اشتباه است، آن را اصلاح کنید تا محصول به سبد برگردد.",
    },

    no_billing_title: "ادامه بدون اطلاعات صورتحساب",
    no_billing_desc: "خالی رها کردن آدرس صورت حساب.",

    can_pay_cod_message: "شما می‌توانید هزینه این سفارش را هنگام تحویل به صورت نقدی پرداخت کنید.",


  },

  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "عدد",
    lead_unit: "ساعت",
    count_input: "تعداد",
    edit_add_ons: "ویرایش افزودنی‌ها",
    price_changed: "قیمت تغییر کرده است. قیمت جدید:",
    offer: "دریافت {count} عدد با {percent}% تخفیف",
    offer_free: "دریافت {count} عدد رایگان",
  },
  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "آدرس های من",
    subtitle: "اینجا می‌توانید فهرست آدرس‌های ذخیره شده خود را مشاهده کنید و به راحتی یک آدرس جدید اضافه کنید.",

    new_action: "آدرس جدید",
    receiver: "گیرنده",
    address: "آدرس",
    building_no: "پلاک",
    building_unit: "واحد",
    postcode: "کد پستی",
    tel: "شماره تماس",
    description: "توضیحات",

    map: {
      title: "آدرس های من",
      confirm: "ثبت آدرس",
      address_type: "آدرس",
      receptor_type: "گیرنده",
    },
    add_dialog: {
      title: "نام آدرس جدید",
      message: "یک عنوان برای آدرس جدید وارد نمایید.",
      address_name_input: "عنوان آدرسی (الزامی)",
    },
  },

  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "درخواست های مرجوعی",
    subtitle: "درخواست‌های بازگشت خود را اینجا مشاهده کنید. برای اقلامی که سیاست بازگشت دارند، می‌توانید درخواست بازگشت را در صفحه سفارش ثبت کنید.",

  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "لیست علاقه مندی ها",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "نظرات من",
    first_post: "اولین ارسال",
    last_edit: "آخرین ویرایش",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "کارت های هدیه من",
    add_action: "افزودن کارت",
    add_card_dialog: {
      title: "افزودن کارت هدیه",
      message:
        "شماره کارت و کد امنیتی آن را وارد نمایید. کارت هدیه به حساب شما افزوده خواهد شد.",
      card_number_input: "شماره کارت",
      info: "توجه: هنگام خرید از فروشگاه گزینه پرداخت با کارت های هدیه برای شما نمایش داده خواهد شد. با انتخاب این گزینه مبلغ موجودی شارژ های شما از مبلغ سفارش کسر می گردد.",
      add_action: "ثبت کارت",
    },
  },
  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "مقایسه محصول",
    action_button: "مقایسه",

    /** {@see SComparisonList} **/
    list: {
      no_data: "هیچ محصولی به لیست مقایسه افزوده نشده است.",
      price: "قیمت",
      type: "نوع",
      brand: "برند",
      warranty: "گارانتی",
      variants_comparison: "مقایسه تنوع محصول",
      spec: "مشخصات",
      pros: "مزایا",
      cons: "معایب",
      user_review: "نظر کاربران",
      rating: "ارزیابی",
      rating_count: "تعداد نظرات",
      info: "شما می توانید با ارسال لینک زیر برای دوستان خود، این جدول مقایسه محصولات را با آن ها به اشتراک بگذارید و یا با ذخیره این لینک بعدا به این لیست دسترسی داشته باشید.",
      copy_action: "کپی لینک مقایسه",
      check_list: ["بله", "دارد"],
      cross_list: ["خیر", "ندارد"],
    },
  },

  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "کالاهای اصل",
    only_has_discount: "کالاهای دارای تخفیف",
    price_range: "محدوده قیمت مورد نظر",
    brands: "برند",
    main_shop_page: "صفحه اصلی فروشگاه",
    home: "خانه",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      " {user} عزیز، شما این محصول را خریداری نموده اید. نظر شما در رابطه با این محصول چیست؟",
    notification: {
      title: "تبریک",
      message: "نظر شما ثبت گردید.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "وبلاگ",

    add_new_blog: "وبلاگ جدید",
    popular: "پرخواننده ترین ها",
    topics: "موضوعات",
    suggestions: "پیشنهادها",
  },
  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "درباره ما",
    terms: "قوانین و مقررات",
    privacy: "حریم خصوصی",
    contact_us: "تماس با ما",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "فرم تماس با ما",
    name: "نام",
    email: "ایمیل",
    phone: "شماره تماس",
    message: "متن پیام",
    notifications: {
      success: "پیغام شما ارسال گردید.",
    },
    submitted_title: "از تماس شما متشکریم!",
    submitted_message:
      "ما از وقتی که برای تماس با ما صرف کردید، قدردانی می کنیم. پیام شما دریافت شده و تیم ما در حال بررسی آن است. ما در اسرع وقت پاسخ خواهیم داد و از صبر شما در این زمان سپاسگزاریم. علاقه و بازخورد شما برای ما مهم است و ما به تعهد خود برای ارائه بهترین پشتیبانی ممکن، پایبند هستیم.",
  },
  store_chat: {
    title: "گفتگو",
    open_chat: "گفتگو با ما",
    close: "بستن گفتگو",
    write: "پیام خود را بنویسید",
    photo: "افزودن عکس",
    photo_sign_in: "برای افزودن عکس وارد شوید",
    photo_invalid: "یک عکس PNG، JPEG یا WebP تا ۵ مگابایت انتخاب کنید.",
    photo_label: "عکس",
    remove_photo: "حذف عکس",
    emoji: "ایموجی",
    hello: "سلام {name}،",
    hello_guest: "سلام،",
    help: "چطور کمک کنیم؟",
    open: "الان باز است",
    open_until: "باز است تا {time}",
    closed: "الان تعطیل است",
    closed_until: "تعطیل است، {time} باز می‌شود",
    back_at: "{time} برمی‌گردیم",
    day_time: "{day} {time}",
    answer_minutes: "معمولاً تا چند دقیقه پاسخ می‌دهیم",
    answer_hours: "معمولاً تا یک ساعت پاسخ می‌دهیم | معمولاً تا {count} ساعت پاسخ می‌دهیم",
    answer_days: "معمولاً تا یک روز پاسخ می‌دهیم | معمولاً تا {count} روز پاسخ می‌دهیم",
    answer_morning: "صبح پاسخ می‌دهیم",
    answer_open: "وقتی باز شویم پاسخ می‌دهیم",
    team: "{names} پاسخ می‌دهد | {names} پاسخ می‌دهند",
    answered: "{name} پاسخ داد",
    typing: "در حال نوشتن…",
    from: "{name} از {shop}",
    about: "درباره {name}",
    this_product: "همین محصول",
    order: "سفارش {code}",
    quick: "پاسخ‌های سریع",
    conversations: "گفتگوهای شما",
    sign_in: "ورود",
    sign_in_help: "گفتگوها و سفارش‌های خود را ببینید",
    fresh: "گفتگوی جدید",
    start: "شروع گفتگوی جدید",
    end: "پایان گفتگو",
    ended: "گفتگو {day} پایان یافت",
    rate: "از پاسخ ما راضی بودید؟",
    rate_help: "امتیاز شما را {name} و تیم می‌بینند.",
    rate_help_team: "امتیاز شما را تیم ما می‌بیند.",
    thanks: "ممنون از شما!",
    rate_1: "بد",
    rate_2: "ضعیف",
    rate_3: "معمولی",
    rate_4: "خوب",
    rate_5: "عالی",
    where: "پاسخ را کجا بفرستیم؟",
    where_help: "پاسخ ما همین‌جا و با ایمیل می‌رسد.",
    name: "نام شما",
    send_message: "ارسال پیام",
    sent_title: "پیام ارسال شد",
    away: "الان تعطیل هستیم. پاسخ ما با ایمیل هم می‌رسد.",
    away_until: "الان تعطیل هستیم و {time} باز می‌شویم. پاسخ ما با ایمیل هم می‌رسد.",
    sent: "ارسال شد",
    not_sent: "ارسال نشد",
    retry: "تلاش دوباره",
    copy_code: "کپی کد",
    off: "تخفیف",
    use_in_cart: "استفاده در سبد",
    used: "در سبد شما اعمال شد",
    cart_empty: "اول یک کالا به سبد اضافه کنید، بعد از این کد استفاده کنید.",
    from_price: "از {price}",
    up_to: "تا سقف {price}",
    until: "تا {date}",
    gift_card: "کارت هدیه",
    gift_added: "به حساب شما اضافه شد",
    gift_cards: "کارت‌های هدیه من",
    in_cart: "در سبد شما",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "تایید پرداخت",
      payment_success: "پرداخت تکمیل شده است.",
      buy_title: "خرید",
      pay_by_giftcards: "سفارش شما با کارت هدیه پرداخت گردید.",
      free_order: "سفارش شما رایگان می باشد.",
      pay_by_cod:
        "سفارش شما ثبت گردید. هزینه سفارش در زمان تحویل کالا از شما دریافت خواهد شد.",
      pay_by_dir:
        "سفارش شما با موفقیت ثبت گردید. مبلغ سفارش را از طریق کارت به کارت یا واریز به حساب پرداخت کرده و تصویر فیش را در صفحه سفارش آپلود نمایید.",
      pay_title: "پرداخت",
      qr_code_payment: "آدرس پرداخت ایجاد گردید.",
      connecting_to_online_gateway: "در حال اتصال به درگاه پرداخت.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "مانده تا شروع",
    title_between_start_end: "مانده تا پایان",
    title_after_end: "پایان یافته",
    title_no_start_end: "بدون بازه زمانی",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message:
      "شما می توانید یک کادو را به انتخاب خود، در هر بار سفارش دریافت نمایید.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "انتخاب کوپن",
    coupon_code: "کد کوپن",
    add_coupon: "افزودن کوپن",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "فرم دریافت سفارشات آووکادو فعال نیست!",
    last_update: "آخرین به روز رسانی",
    step1:
      "1. نام و مشخصات کالایی که قصد سفارش آن را دارید وارد نموده و کلید افزودن را بزنید.",
    title_plc: "نام کالا را بنویسید.",
    description_plc: "توضیحات بیشتری در مورد محصول دارید؟",
    link_plc: "لینکی از محصول دارید؟",
    image: "تصویر محصول",
    image_msg: "در صورت نیاز می توانید تصویر محصول را ارسال نمایید.",
    add_item: "افزودن آیتم",
    items_list: "لیست محصولات درخواستی",
    currency_msg: "مبلغ این سفارش را بایستی با این ارز پرداخت نمایید.",
    step2:
      "2. بعد از افزودن تمام اقلام مورد نظر کلید درخواست بررسی سفارش را بزنید. در این مرحله سفارش توسط ما بررسی و قیمت گذاری خواهد شد. با سر زدن به همین لینک قادر به دیدن قیمت و لینک پرداخت خواهید بود.",
    order_action: "ثبت سفارش",
    show_all: "نمایش همه",
    show_accepted: "نمایش موارد تایید شده",
    last_orders: "لیست آخرین سفارشات شما",
    pending_status: "در حال بررسی",
    check_now: "بررسی سفارش",
    add_new_order: "ثبت سفارش جدید",
    pay_online: "پرداخت آنلاین",
    pricing_not_completed_message:
      "کاربر گرامی، سفارش شما در حال بررسی است. به زودی سفارش شما بررسی و قیمت گذاری شده و قادر به پرداخت آن می باشید.",

    select_address_message:
      "لطفا آدرس خود را وارد کنید و سپس می توانید سفارش را ارسال کنید.",

    delete_item_dialog: {
      title: "حذف کالا از سبد خرید",
      message: "آیا می خواهید این آیتم را از سبد خرید حذف نمایید؟",
      action: "بله، حذف شود",
    },

    notifications: {
      order_success: "سفارش شما با موفقیت ثبت شد.",
      delete_success: "آیتم حذف گردید.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "ثبت سفارش",
    message:
      "لیست محصولاتی که قصد خرید آن را دارید با اسکن کد محصول ثبت نمایید.",

    currency_msg: "ارزی که قصد پرداخت با آن را دارید.",
    order_action: "پرداخت",
    add_new_order: "سفارش جدید",
    continue_order: "ادامه خرید",

    delete_item_dialog: {
      title: "حذف کالا از سبد خرید",
      message: "آیا می خواهید این آیتم را از سبد خرید حذف نمایید؟",
      action: "بله، حذف شود",
    },
    notifications: {
      order_success: "سفارش شما با موفقیت ثبت شد.",
      delete_success: "آیتم حذف گردید.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "تصویر فیش واریزی را آپلود نمایید.",
    upload_payment_receipt_done:
      "✔ شما قبلا تصویر فیش را آپلود کرده اید، منتظر تایید ما باشید. در صورت نیاز به تغییر، می توانید تصویر جدیدی جایگزین تصویر قبلی نمایید.",
    public_form_title: "اطلاعات حساب جهت واریز وجه",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "لیست کارها",
      message: "لیست وظایف موجود در بسته خدمات سفارش داده شده.",
    },
    booking: {
      title: "رزرو",
      message: "بازه زمانی دریافت این سفارش توسط من انتخاب شده است.",

      selected_checkin: "تاریخ انتخابی ورود مشتری",
      selected_checkout: "تاریخ انتخابی خروج مشتری",
      change_days_question:
        "آیا نیاز به تغییر در بازه روزهای انتخابی مشتری دارید؟",
      show_calendar: "نمایش تقویم سفارشات",
    },
    pricing: {
      title: "قیمت‌گذاری سرویس",
      message: "چه مبلغی برای این سرویس تعیین می کنید؟",
    },
    subscription: {
      title: "اشتراک",
      message:
        "مدت زمان اشتراک با خرید این سرویس رابر اساس روز می توانید انتخاب نمایید. در صورتی که می خواهید مقادیر پیش فرضی که قبلا وارد کرده اید را تغییر دهید، خریدار را مطلع سازید.",
      duration: "دوره اشتراک",
    },
    charge: {
      title: "شارژ",
      message:
        "شما برای این آیتم یک مقدار شارژ مشخص کرده اید. می توانید مقدار شارژ را برای آیتم خریداری شده توسط مشتری تغییر دهید.",
      charge: "شارژ",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "در انتظار بررسی دسترسی...",
    no_access_message:
      "متاسفانه شما به فروشگاه ما دسترسی ندارید. <br/>لطفاً با ما تماس بگیرید.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "اشتراک گذاری سفارش",
    title: "این سفارش را با دیگران به اشتراک بگذارید.",
    message:
      "این یک لینک رمز گذاری شده است، فقط آن را با کسانی که می شناسید به اشتراک بگذارید. همه افراد با این لینک می توانند سفارش شما را کپی کرده و آدرس انتخابی را مشاهده کنند. اطلاعات نمایش داده شده حاوی اطلاعاتی درباره سبد خرید فعلی شما خواهد بود.",
    valid_period: "این لینک بعد از 48 ساعت منقضی می شود.",
    import_order_action: "وارد کردن سفارش",
    retrieve_dialog_title: "بازیابی سفارش",
    address_included: "اشتراک اقلام سبد + آدرس",
    address_excluded: "اشتراک اقلام سبد",
    shared_cart_title: "سبد خرید اشتراکی شما",
    shared_cart_help: "محصولات را بررسی کنید و در صورت تمایل به سبد خریدتان اضافه کنید.",
    shared_cart_quantity: "تعداد: {count}",
    shared_cart_action: "افزودن به سبد خرید من",
    shared_cart_added: "محصولات به سبد خریدتان اضافه شدند",
    shared_cart_add_failed: "افزودن محصولات به سبد ممکن نشد. دوباره تلاش کنید.",
    shared_cart_unavailable: "این لینک سبد خرید در دسترس نیست. از فروشگاه بخواهید لینک جدیدی برایتان بفرستد.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "قیمت",
    inventory: "موجودی",
    discount: "تخفیف",
  },

  rating: {
    product_rating_message:
      "این محصول امتیاز {rate} از 5 ستاره دریافت کرده است و توسط {rate_count} نفر امتیازدهی شده است.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "کاوش کنید!",
      same_tags_subtitle: "موارد مرتبط جذاب بیشتری پیدا کنید.",
      same_category_subtitle: "موارد جذاب بیشتری در این دسته بندی پیدا کنید.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "محصولات پیشنهادی با {product}",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "مشاهده فروشگاه {vendor}",
  },
  login: {
    welcome: "خوش آمدید",
  },


};
