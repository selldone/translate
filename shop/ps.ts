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
    buy_in_store: "په پلورنځي کې یې واخلئ",
    buy_handoff: "د خپل پېرود بشپړولو لپاره پلورنځي ته لاړ شئ.",
    open_image: "د محصول انځور پرانیزئ",
    select_media: "رسنۍ {number} وټاکئ",
    previous_media: "مخکینۍ رسنۍ",
    next_media: "بله رسنۍ",
    price_unavailable: "بیه شتون نه لري",
    price_unavailable_help: "د دې انتخاب بیه شتون نه لري. د اوسنۍ بیې د لیدو لپاره پلورنځی پرانیزئ.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["ډیر غریب", "غریب", "نورمال", "ښه", "ډیر ښه"],

  /** @see SFooterSection **/
  footer: {
    map: "نقشه",
    email: "ایمیل",
    phone: "تلیفون",
    address: "پته",

    copyright:
      "د منځپانګې کارول یوازې د غیر سوداګریزو موخو لپاره او د سرچینې په حواله (د {shop_title} سره اړیکه). ټول حقونه {shop_title} ته خوندي دي.",
    powered_by: "لخوا ځواکمن شوی",
    privacy: "د پټتیا تګلاره",
    term_of_use: "د کارولو شرایط",
    shop_app_setting: "د پلورنځي ترتیب او GDPR",

    dialog_setting: {
      title: "د پلورنځي غوښتنلیکونو ترتیب",
      app_list: "د غوښتنلیکونو لیست",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "خرڅ شوي",
    review_unit: "بیاکتنه",
    not_original: "اصلي نه",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "فلټر",
    native: {
      title: "د غوښتنلیک ننوتل",
      message:
        "دا ایپ ستاسو د پلورنځي حساب معلوماتو ته لاسرسي ته اړتیا لري. پدې کې نوم، د اړیکو شمیره، پته، بریښنالیک، د امر تاریخ، امر کول او پدې پلورنځي کې د نظرونو پوسټ کول شامل دي.",
      message_bold:
        "ډاډ ترلاسه کړئ چې دې پلورنځي ته د ننوتلو لپاره د رسمي پلورنځي ایپ وکاروئ.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "ترتیب یی کړه په",
    title_small: "ترتیب یی کړه په..",
    nothing: "هیڅ نه",
    most_views: "ډیری لیدونه",
    most_likes: "ډیر مشهور",
    most_recent: "تازه",
    most_sell: "غوره پلورل",
    cheapest: "ارزانه",
    most_expensive: "ډیر ګران بیه",
    only_available: "شته",
    view_mode: {
      normal: "نورمال",
      grid: "گرډ",
      list: "لیست",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "جعل",
    action: "نیلام",
    compare_limit: "د 10 توکو حد",
    compare_add: "د پرتله کولو لپاره اضافه کړئ",
    compare_be_in_list: "په لیست کې پرتله کول",

    type: "ډول",
    brand: "برانډ",
    category: "کټګوري",
    discount: "تخفیف",
    track_price: "نرخ تعقیب کړئ",
    waiting_for_auction: "لیلام ته انتظار یاست؟",
    inform_auction: "د لیلام په اړه راته ووایه",
    return_in_days: "{days} ورځو تضمین بیرته راستنیدل",
    support24h7: "24 ساعته 7 ورځې ملاتړ وکړئ",
    support_normal: "د کاري ساعتونو ملاتړ",
    original_guarantee: "اصلي تضمین",
    cod_payment: "د تحویلۍ په اړه نغدي ملاتړ",

    pros: "پرو",
    cons: "زیانونه",

    external_link: "نور یی ولوله",
    notifications: {
      congratulation: "مبارک شه",
      waiting_list_add_success:
        "موږ به تاسو ته خبر درکړو کله چې دا محصول لیلام شي.",
      waiting_list_delete_success: "تاسو د لیلام انتظار لیست څخه وتلی.",
    },

    offer_message: "{min_quantity} واخلئ د دې توکو لپاره {percent}% تخفیف ترلاسه کړئ",
    up_to: "په هر امر تر {per_order}x پورې",
    get_free: "وړیا ترلاسه کړئ",
    get_off: "{percent}% تخفیف ترلاسه کړئ",
    select_a_vendor_message: "مهرباني وکړئ یو پلورونکی وټاکئ.",
    product_description_header: "معرفي کول {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "محاسبه شوې اندازه · {count} {unit}",
    estimated_total: "اټکلي ټولټال",
    enter_area: "سور او اوږدوالی ولیکئ",
    enter_volume: "سور، اوږدوالی او لوړوالی ولیکئ",
    check_dimensions: "نښه شوي ابعاد وګورئ",
    minimum_size: "د محاسبې لږترلږه · {count} {unit}",
    invalid_dimension: "{range} {unit} ولیکئ",
    min_dimension: "لږترلږه {min} {unit}",
    max_dimension: "تر ډېره {max} {unit}",
    size_unavailable: "دا اندازه له شته مقدار څخه بهر ده. ابعاد وګورئ.",
    update_size: "په کارټ کې اندازه تازه کړئ",
    waiting_for_availability: "د شتون په تمه",
    inform_me_when_available: "د دې لپاره انتظار؟",
    pay_buy: "تادیه او پیرود",
    quantity: "شمېرل",
    quantity_in_basket: "په کارټ کې توکي",
    count_unit: "x",
    remove: "لرې کړئ",
    add_to_basket: "کارټ ته یی اضافه کړه",
    buy: "پېرود",
    subscribe_now: "همدا اوس ګډون وکړئ",
    unsubscribe: "ګډون نه کول",
    select_a_subscription_plan: "لومړی پلان غوره کړئ!",
    manage_subscriptions: "ګډونونه اداره کړئ",
    notifications: {
      inform_add_success: "موږ به تاسو ته خبر درکړو کله چې دا شتون ولري.",
      inform_remove_success: "تاسو د انتظار لیست څخه لیرې شوي یاست.",
    },
    zip_pin_input: "ZIP / PIN",
    zip_pin_not_available_msg: "په دې ځای کې شتون نه لري!",
    zip_pin_placeholder: "د ZIP/PIN کوډ وټاکئ...",
    sales_location: "له کوم ځای څخه پېرود کوئ؟",
    sales_location_country: "هېواد",
    sales_location_state: "ایالت یا سیمه",
    sales_location_postal: "زیپ یا پوستي کوډ",
    sales_location_use: "دا ځای وکاروئ",
    sales_location_saved: "ځای وټاکل شو",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "بیاکتنه",
    spec: "سپیک",
    comments: "تبصرې",
    price: "قیمت",
    rate: "نرخ",
    comment: "تبصره",
    warranty: "تضمین",
    return_policy: "د راګرځولو شرايت",
    guide: "لارښود",
    shipping: "لېږدول",
    related_products_title: "اړوند توليدات",
    related_categories_title: "په ټولګه کې کشف کړئ",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "د امر تاریخ",
      profile: "زما پېژنيال",
      favorites: "د خوښې توکي",
      gift_cards: "د ډالۍ کارتونه",
      return_requests: "بیرته راستانه شوي امرونه",
      basket: "د سودا لاس ګاډی",
    },
    user_menu: {
      my_shops: "زما پلورنځي",
      go_to_admin: "د {shop_name} اداره کول",
      exit_from: "لاګ آوټ {shop_name}",
      logout_failed: "وتل ونه شول. مهرباني وکړئ بیا هڅه وکړئ.",
      chips: "{chips} چپس",
    },
    login_to_shop: "پلورنځي ته ننوتل",
    login_to_shop_short: "د ننه کیدل",
    item_in_basket_message: "{count} دا توکي ستاسو په کارټ کې دي.",
    search_title: "په پلورنځي کې لټون وکړئ {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "کارټ",
    basket_is_empty: "ستاسو کارټ خالي دی.",
    total_price: "ټول",
    view_basket: "ستاسو کارټ",
    more: "نور…",
    accept_and_pay: "بشپړ ی وګوره",
    items: "توکي",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "رد کړل",
    table: {
      code: "د امر کوډ",
      reserved: "نیټه",
      delivery_state: "د سپارلو حالت",
      price: "ټول قیمت",
      status: "د تادیاتو حالت",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "د امر کوډ",
      items: "توکي",
      reserved: "نیټه",
      delivery_state: "وروستی حالت",
      price: "ټول قیمت",
      status: "د تادیاتو حالت",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "د ډالۍ کارت",
      comments: "تبصرې",
      favorites: "د خوښې وړ",
      return_requests: "بیرته راګرځي",
      addresses: "ادرسونه",
      profile: "پروفایل",
      orders: "امرونه",
      wallets: "بټوې",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "زما بټوې",
    subtitle: "که وړ یاست او د کېش‌بک پروګرام فعال وي، ستاسو د امر یوه برخه به ستاسو بټوې ته جمع شي. تاسو کولی شئ دا پیسې په خپل راتلونکي پیرود کې وکاروئ."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"زما د بټوې بیلانس",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "امر",

    hero: {
      placed: "په {date} ثبت شو",
      items: "{count} توکی | {count} توکي",
      track: "کڅوړه تعقیب کړئ",
      cancel_countdown: "د دې امر تر لغوه کېدو پاتې وخت:",
      pay: { title: "خپله تادیه بشپړه کړئ", lead: "ستاسو امر خوندي شو. اوس تادیه وکړئ او موږ به یې پلورونکي ته ولېږو." },
      review: { title: "امر ترلاسه شو", lead: "پلورونکی ستاسو امر کتل کوي او ډېر ژر به یې تایید کړي." },
      confirmed: { title: "امر تایید شو", lead: "پلورونکي ستاسو امر تایید کړ او چمتو کول به یې پیل کړي." },
      preparing: { title: "ستاسو امر چمتو کېږي", lead: "پلورونکی ستاسو امر چمتو کوي." },
      sent: { title: "تاسو ته په لاره کې دی", lead: "ستاسو امر ولېږل شو. لاندې د تعقیب جزئیاتو له لارې یې تعقیب کړئ." },
      pickup: { title: "د اخیستو لپاره چمتو", lead: "ستاسو امر د اخیستو په ځای کې ستاسو په تمه دی." },
      pickup_action: "د اخیستو جزئیات",
      delivered: {
        title: "وسپارل شو",
        lead: "ستاسو امر بشپړ شو. د پېرود مننه.",
        lead_dated: "ستاسو امر په {date} وسپارل شو.",
        lead_return: "وړ توکي تر {date} پورې بېرته ورکول کېدای شي.",
      },
      cancelled: { title: "امر لغوه شو", lead: "دا امر لغوه شو." },
    },

    credit_notes: {
      title: "کریډیټ یادښتونه",
      invoice: "اصلي بل",
      issued: "په {date} صادر شو",
      full: "د پیسو بشپړ ستنول",
      partial: "د پیسو جزوي ستنول",
      preview: "PDF وګورئ",
      preview_named: "د کریډیټ یادښت {number} PDF وګورئ",
      download: "PDF ښکته کړئ",
      download_named: "د کریډیټ یادښت {number} PDF ښکته کړئ",
      unavailable: "کریډیټ یادښتونه بار نه شول.",
      denied: "د امر په دې لاسرسي سره کریډیټ یادښتونه شتون نه لري.",
      pdf_unavailable: "دا PDF پرانیستل نه شو. بیا هڅه وکړئ.",
      retry: "بیا هڅه وکړئ",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "تادیه",
      payment_waiting: "د تادیې انتظار",
      payment_completed: "ورکړې",
      table: {
        title: "عنوان",
        amount: "مقدار",
        description: "تفصیل",
      },
      total_payment: "پيسې ورکړل شوې",
      discount: "تخفیف",
      discount_code: "د تخفیف کوډ",
      delivery_fee: "د لېږد کرایه",
      delivery_fee_after: "هیڅ تحویلي ندي ورکړل شوي",

      total_price: "د توکو ټول قیمت",
      total_items_discount: "د توکو تخفیف",
      total_price_after_offers: "د وړاندیزونو پلي کولو وروسته ټولټال",
      total_order_price_before_tax: "مخکې له مالیې ټول قیمت",

      buyer_payment: "د پیرودونکي تادیه اندازه",

      payment_is_in_require_capture_message:
        "موږ ستاسو تادیه ترلاسه کړې، خو لا نهايي شوې نه ده.",
      settle_the_earlier_bill_first: "لومړی پخوانی بل تصفیه کړئ!",
      total: "ټولټال",
      invoice_pdf: "بل ښکته کړئ (PDF)",
      details: "د تادیې جزئیات",
      subscribed: "ګډون فعال دی",
      unsubscribed: "ګډون لغوه شو",
      not_paid_yet: "لا تادیه شوی نه دی",
      cash_review_pending: "نغدي تادیه تر کتنې لاندې ده",
      by_subscription: "د ګډون له لارې",
      portal: "ګډون اداره کړئ",
      portal_note: "د بلونو تاریخچه، اوسني پلانونه او خوندي شوې د تادیې طریقې.",
    },
    billing: {
      title: "د بل جزئیات",
      tax_id: "د مالیې پېژند شمېره",
    },
    chat: {
      empty: "د دې امر په اړه پوښتنې لرئ؟ دلته پلورونکي ته پیغام ولېږئ.",
      placeholder: "پلورونکي ته پیغام ولیکئ",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "پېرودونکی حاضر نه شو",
      your_timezone: "ستاسو وخت سیمه",
      provider_time: "د خدمت وړاندې کوونکي وخت",
      add_to_calendar: "کلیز ته ورزیات کړئ",
      appointment_reminder: "له ټاکلي وخت څخه یو ساعت مخکې راته برېښنالیک واستوئ",
      title: "د خدمت پرمختګ",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "د راستنولو غوښتنې",
    },
    files: {
      scan_note: "ښکته شوې فایلونه د پرانیستلو مخکې په خپل انټي ویروس سکین کړئ.",
      count: "{count} فایل | {count} فایلونه",
      contact: "له پلورنځي سره اړیکه",
      paused: "ډاونلوډونه درول شوي دي.",
      paused_until: "ډاونلوډونه تر {date} پورې درول شوي دي.",
      paused_note: "ستاسو فایل خوندي دی او امر مو په حساب کې پاتې کېږي. له پلورنځي سره اړیکه ونیسئ.",
      paused_until_note: "د پلورنځي د ډاونلوډ حد اوس مهال پوره شوی دی. ستاسو فایل خوندي دی او امر مو په حساب کې پاتې کېږي. که فایل ژر ته اړتیا لرئ، له پلورنځي سره اړیکه ونیسئ.",
      paused_list_note: "که فایل ژر ته اړتیا لرئ، له پلورنځي سره اړیکه ونیسئ.",
      gone: "دا فایل نور نشته.",
      gone_note: "له پلورنځي سره اړیکه ونیسئ. ستاسو امر او رسید یې په حساب کې پاتې کېږي.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "له امر څخه انصراف",
      withdrawn: "له دې امر څخه انصراف شوی دی.",
      until: "تاسو تر {date} پورې له دې امر څخه انصراف کولی شئ.",
      expired: "د دې امر د انصراف موده پای ته رسېدلې ده.",
      expired_on: "د دې امر د انصراف موده په {date} پای ته ورسېده.",
      no_auto_refund:
        "د دې تادیې طریقې لپاره د پیسو اتوماتیک ستنول نه ملاتړ کېږي. مهرباني وکړئ له پلورونکي سره اړیکه ونیسئ.",
      action: "له امر انصراف وکړئ",
      confirm_title: "له امر څخه د انصراف تایید",
      confirm_message:
        "دا کړنه د ورکړل شوې پیسو د بشپړ او اتوماتیک ستنولو غوښتنه کوي. که امر لا نه وي لېږل شوی، په اتوماتیک ډول به لغوه شي.",
      confirm_check:
        "زه تاییدوم چې غواړم له دې امر څخه انصراف وکړم او د پیسو د بشپړ ستنولو غوښتنه وکړم.",
      confirm_action: "انصراف تایید کړئ",
      submitted: "له امر څخه د انصراف غوښتنه وسپارل شوه.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "تحویلي",
      subtitle: "د پیرودونکي معلومات",
      confirm_received_action: "د محصول رسید تایید کړئ",
      confirm_received_info:
        "د تایید تڼۍ کلیک وکړئ که تاسو امر ترلاسه کړ. که اړتیا وي، تاسو به د دې وړتیا ولرئ چې یو راجع کړئ که تاسو تایید ترلاسه کړئ.",
      confirm_title: "خپل امر مو ترلاسه کړ؟",
      confirm_pickup_title: "خپل امر مو واخیست؟",
      confirm_auto: "که نه، په اتوماتیک ډول به {when} بشپړ شي.",
      Recipient: "ترلاسه کوونکی",
      bill: "رسید",
      name: "نوم",
      tel: "تلیفون",
      email: "ایمیل",
      country: "هیواد",
      state: "ریاست",
      city: "ښار",
      address: "پته",
      building_no: "د ودانۍ شمیره",
      unit_no: "د واحد شمیره",
      postal_code: "پوسټ کوډ",
      description: "تفصیل",
      order_delivered: "امر سپارل شوی دی.",
      delivery_time: "د لېږدون وخت",
      tracking_code: "د تعقیب کوډ",
      tracking_url: "د URL تعقیب کول",
      copy: "کاپي کړئ",
      copied: "کاپي شو",
      track_carrier: "د لېږد شرکت په سایټ کې تعقیب کړئ",
      delivered_on: "په {date} وسپارل شو.",
      picked_up_on: "په {date} واخیستل شو.",
      cancelled_before_ship:
        "دا امر د لېږلو مخکې لغوه شو. هېڅ شی به ونه سپارل شي.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "د لېږد تازه معلومات",
        pickup_title: "د اخیستو تازه معلومات",
        carrier: "د لېږد شرکت",
        service: "د لېږد خدمت",
        courier: "د پلورنځي پیک",
        store: "د پلورنځي لخوا سپارنه",
        call_courier: "پیک ته زنګ ووهئ",
        waiting: "کله چې امر ولېږل شي، د تعقیب تازه معلومات به دلته ښکاره شي.",
        waiting_pickup:
          "کله چې مو امر د اخیستو لپاره چمتو شي، دلته به یې وګورئ.",
        placed: "امر ثبت شو",
        scheduled: "د لېږد شرکت لخوا د اخیستو وخت وټاکل شو",
        sent_service: "{carrier} ته وسپارل شو",
        sent_courier: "پیک ته وسپارل شو",
        sent_store: "د {seller} لخوا ولېږل شو",
        ready: "د اخیستو لپاره چمتو",
        ready_note: "ستاسو امر د اخیستو په ځای کې ستاسو په تمه دی.",
        transit: "په لاره کې",
        transit_service:
          "{carrier} ستاسو کڅوړه وړي. د لېږد شرکت نوي سکینونه به دلته ښکاره شي.",
        transit_courier: "{carrier} ستاسو د امر سره په لاره کې دی.",
        transit_store:
          "{seller} دا امر پخپله سپاري. دا طریقه ژوندی تعقیب نه لري.",
        scan: "د لېږد شرکت تازه معلومات",
        cod_paid: "تادیه د سپارلو پر مهال ترلاسه شوه",
        delivered: "وسپارل شو",
        delivered_note: "ترلاسه کوونکي ته وسپارل شو",
        picked_up: "واخیستل شو",
        picked_up_note: "د اخیستو له ځای څخه واخیستل شو",
        returned: "پلورونکي ته بېرته ولېږل شو",
        returned_note: "کڅوړه بېرته ولېږل شوه او تاسو ته ونه رسېده.",
        canceled: "لېږد لغوه شو",
        canceled_note: "پلورونکي یا د لېږد شرکت دا لېږد لغوه کړ.",
        next_delivery: "سپارنه",
        next_pickup: "اخیستل",
      },

      notifications: {
        confirm_delivery: "ستاسو امر تایید شوی.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "د توکو اصليت تضمین",
      return: "بیرته راګرځي",
      return_item: "توکی بېرته ورکړئ",
      customized: "ځانګړی شوی",
      waiting_confirm: "د دې توکي د تایید لپاره د پلورونکي په تمه",
      returnable_until: "تر {date} پورې د راستنولو وړ",
      return_requested: "د راستنولو غوښتنه شوې",
      view_request: "غوښتنه وګورئ",
      table: {
        product: "د محصول نوم",
        count: "شمېرل",
        unit_price: "د واحد قیمت",
        total_price: "ټول قیمت",
        discount: "تخفیف",
        final_price: "وروستی قیمت",
        returned: "راستانه شول",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "بیرته راګرځي",
    count_input: "د بیرته راستنیدونکو توکو شمیر",
    count_input_message: "تاسو څومره توکي بیرته راګرځوئ؟",
    reason_input: "د بیرته راستنیدو دلیل",
    reason_input_message: "د دې توکي د بیرته راستنیدو دلیل وټاکئ.",
    note_input: "تفصیل",
    note_input_hint: "د بیرته راستنیدو دلیل بیان کړئ ..",
    note_input_message:
      "د اړتیا په صورت کې د دې توکي د بیرته راستنیدو دلیل تشریح کړئ.",
    media_message:
      "تاسو کولی شئ دلته د محصول عکس ، آډیو یا ویډیو اپلوډ کړئ ترڅو د محصول وضعیت معلوماتو لپاره غوره ملاتړ ترلاسه کړئ. د فایل غوره کول به په اوتومات ډول لیږل او تایید کړي.",
    video: "ویډیو",
    voice: "غږ",
    add_action: "د بیرته ستنیدو غوښتنه واستوئ",
    notifications: "ستاسو د بیرته ستنیدو غوښتنه په بریالیتوب سره ثبت شوه.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "امر",
    info: {
      title: "د مجازی محصول پیرود",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "زما شخصي معلومات",
    name: "نوم",
    email: "ایمیل",
    tel: "ټیلیفون",
    identity: "تصدیق کول",
    success_kyc: "تایید شوی KYC",
    no_kyc: "KYC نشته",
    club: "د کارن کچه",
    subscription: "د خبرونو ګډون",
    leave_shop: "دا پلورنځي پریږدئ او د ټولو پیرودونکو کچه لرې کړئ",
    leave_shop_action: "هټۍ پریږده",
    edit_personal_info: "شخصي معلومات سم کړئ",
    leave_dialog: {
      title: "هټۍ پریږده",
      message:
        "دې پلورنځي کې ګډون کول به ستاسو د امر معلومات او ریکارډونه حذف نکړي.",
      action: "پریږده",
    },
    notifications: {
      leave_success: "هټۍ پریږده",
    },
    club_table: {
      discount: "تخفیف",
      limit: "حد",
      currency: "اسعارو",
      free_shipping: "وړیا بار وړل",
    },

    my_profile: {
      title: "زما پروفایل",
      subtitle: "دا د پلورنځي لپاره زما د پیرودونکي پروفایل معلومات دي.",
      edit_action: "پروفایل سمول"
    },
    subscribe_status: {
      subscribed: "زه د وروستیو خبرونو او پروموشنونو د ترلاسه کولو لپاره د برېښنالیک له لارې ګډون کړی یم.",
      unsubscribed: "زه د برېښنالیک له لارې د خبرونو یا پروموشنونو د ترلاسه کولو ګډون نه لرم."
    },
    my_club: {
      subtitle: "زما د کلب کچه او ګټې یې."
    },
    kyc: {
      subtitle: "دا زما د نړیوال هویت معلومات دي."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "د ریزرف لپاره مخکېنۍ تادیه",
    deposit_preview: {
      now: "اوس مخکېنۍ تادیه",
      confirms: "پلورونکی یې تاییدوي",
      manual: "پیسې په خپله نه کسرېږي",
      later: "له تایید وروسته پیسې ورکړئ",
      note: "مخکېنۍ تادیه له ټول مبلغ څخه کمېږي. پاتې پیسې د خپل فرمایش له پاڼې ورکړئ.",
      refunds: "د مخکېنۍ تادیې بېرته ورکول",
      rate: "ستاسو د مخکېنۍ تادیې {percent}٪",
      kept: "له پلورونکي سره پاتې کېږي",
    },
    service_balance: "د پلورونکي له تایید وروسته پاتې پیسې",
    service_cancel_refund: "د لغوه کولو په صورت کې بېرته ستنېدونکې پیسې",
    service_no_show_refund: "د نه حاضرېدو په صورت کې بېرته ستنېدونکې پیسې",
    service_other_refund: "نورې ټولې پیسې په بشپړ ډول بېرته درکول کېږي.",
    service_deposit_separate: "هغه خدمتونه چې مخکېنۍ تادیه غواړي په جلا توګه فرمایش کړئ.",
    vendor_service_contact_notice: "هغه پلورونکي چې دا فرمایش پوره کوي، ستاسو د برېښنالیک پته او هغه نوم یا د ټیلیفون شمېره لیدلی شي چې تاسو یې لیکئ.",
    order_summary: "د امر لنډیز",
    bill_unavailable: "موږ ستاسو ټولټال محاسبه نه کړای شو.",
    retry_bill: "بیا هڅه وکړئ",
    title: "د سودا لاس ګاډی",
    total_price: "جمله پیسی",
    shipping: "د لېږد کرایه",
    free_shipping: "وړیا بار وړل",
    shipping_not_pay: "پکې شامل نه دی",
    total_discount: "ټول تخفیف",
    customer_club: "د پیرودونکي کلب غړی",
    customer_club_discount: "د غړو تخفیف",
    final_price: "وروستی تادیه",
    lead_time: "د چمتووالي وخت",
    lead_time_unit: "ساعت",
    receive_time: "د سپارلو غوره وخت",
    select_time: "د سپارلو وخت وټاکئ",
    no_select_time: "چې څومره زر کېدې شي",
    transportation_type: "د بار وړلو ډول",
    days_input: "د تحویلۍ ورځې",
    days_input_label: "ورځې",
    days_input_no_data: "لږترلږه یوه ورځ غوره کړئ",
    time_input: "د لېږدون وخت",
    time_input_label: "تحویلي په وخت",
    time_input_label_no_data: "لږترلږه یو وخت وقفه وټاکئ",
    support_cod: "په تحویلي کې نغدي",
    not_support_cod: "په محلي توګه د پیسو ورکولو توان نلري!",
    final_confirm_action: "د وروستي امر تایید",
    pay_and_complete_action: "اوس تادیه وکړئ",
    pre_confirm_service: "غوښتنه وسپاري",
    cross_selling_discount: "د راټولولو تخفیف",

    errors: {
      no_address: "هغه پته وټاکئ چې تاسو غواړئ خپل امر ورته واستول شي.",
      no_phone: "د توکو رسید همغږي کولو لپاره د اړیکې شمیره دننه کړئ.",
      select_billing_country: "خپل د بلینګ هیواد وټاکئ",
      select_billing_state: "د خپل مالیې سیمه وټاکئ",
    },
    same_billing_address: "د بلینګ معلومات د ترلاسه کونکي معلوماتو په څیر",
    invoice_recipient: "د بل ترلاسه کوونکی",
    same_billing_address_desc:
      "د بل کولو پته د بار وړلو پته سره ورته ده.",
    custom_billing_info: "د بیل کولو مختلف معلومات",
    custom_billing_info_desc:
      "تاسو کولی شئ خپل د مالیې شمیره دننه کړئ او د بل کولو لپاره مختلف پته وټاکئ.",
    basket_empty: "کڅوړه خالي ده",
    browse_products: "پېرود ته دوام ورکړئ",
    extra_shipping_count: "تاسو به {count} کڅوړې ترلاسه کړئ.",
    select_location_error:
      "په نقشه کې د بار وړلو د رسیدلو ځای ومومئ او د نقشې په مینځ کې په شاخص باندې کلیک وکړئ ترڅو د ترلاسه کونکي دقیق پته معلومه کړئ.",

    billing_business_desc: "دا د مالیاتي شمېرې لرونکی سوداګریز حساب دی.",
    billing_personal_desc: "دا یو شخصي حساب دی.",
    business_vat: {
      enter_details: "د بل جزئیات ولیکئ",
      street_address: "د کوڅې پته",
      number_hint: "د اروپايي اتحادیې د VAT تایید لپاره، د هېواد مختاړی ورسره شامل کړئ.",
      verification_details:
        "تایید ستاسو د VAT شمېره او سوداګریز جزئیات د اروپايي اتحادیې د VAT معلوماتو د تبادلې سیسټم (VIES) ته لېږي.",
      verify: "د VAT شمېره تایید کړئ",
      complete_details: "د تایید لپاره د خپلې سوداګرۍ ثبت شوی نوم او د بل بشپړه پته ولیکئ.",
      verified: "د VAT شمېره او سوداګریز جزئیات تایید شول. په دې امر معیاري مالیاتي قواعد پلي کېږي.",
      reverse_charge: "VAT تایید شو. د دې امر په وړ توکو معکوس چارج پلي کېږي.",
      invalid: "د VAT شمېره تایید نه شوه. شمېره او هېواد وګورئ. معیاري مالیاتي قواعد پلي کېږي.",
      unavailable: "د VAT تایید په لنډمهاله توګه شتون نه لري. معیاري مالیاتي قواعد پلي کېږي.",
      identity_unconfirmed: "VIES دا سوداګریز جزئیات تایید نه کړل. خپل ثبت شوی نوم او پته وګورئ. معیاري مالیاتي قواعد پلي کېږي.",
      not_eligible: "دا امر د اروپايي اتحادیې د VAT تایید وړ نه دی. معیاري مالیاتي قواعد پلي کېږي.",
      save_failed: "ستاسو د بل بدلونونه خوندي نه شول.",
      retry_save: "بیا خوندي کړئ",
    },
    removed_items: {
      title: "په دې امر کې شامل نه دی",
      hint: "تاسو لا هم کولی شئ د خپل کارټ پاتې توکي وپېرئ. که ستاسو ځای یا پته ناسمه وي، سمه یې کړئ او توکی به بېرته کارټ ته راشي.",
    },

    no_billing_title: "هیڅ بلینګ نشته",
    no_billing_desc: "د بل کولو پته خالي پریږدئ.",

    can_pay_cod_message:"تاسو کولی شئ د دې امر پیسې د سپارلو پر مهال نغدې ورکړئ.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "ساعت",
    count_input: "شمېرل",
    edit_add_ons: "اضافي انتخابونه سم کړئ",

    price_changed: "قیمت بدل شوی دی. نوی قیمت:",
    offer: "{count}x توکي د {percent}% تخفیف ترلاسه کړئ",
    offer_free: "ترلاسه کړئ {count}x وړیا",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "زما پته",
    subtitle:"خپل خوندي شوي پتې دلته وګورئ، او په اسانۍ سره نوې پته اضافه کړئ.",
    new_action: "نوی ادرس",
    receiver: "ترلاسه کوونکی",
    address: "پته",
    building_no: "د جواز تخته",
    building_unit: "واحد",
    postcode: "پوسټ کوډ",
    tel: "ټیلیفون",
    description: "نوټ",

    map: {
      title: "زما پته",
      confirm: "ادرس ثبتول",
      address_type: "پته",
      receptor_type: "ترلاسه کوونکی",
    },
    add_dialog: {
      title: "د نوي ادرس نوم",
      message: "د نوي ادرس لپاره سرلیک دننه کړئ.",
      address_name_input: "پته (اړین)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "بیرته غوښتنې",
    subtitle:"خپل د راستنولو غوښتنې دلته وګورئ. د هغو توکو لپاره چې د راستنولو پالیسي لري، تاسو کولی شئ د امر په پاڼه کې د راستنولو غوښتنه وسپارئ.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "د خوښې لیست",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "زما نظرونه",
    first_post: "لومړی پوسټ",
    last_edit: "وروستی تدوین",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "زما د ډالۍ کارتونه",
    add_action: "کارت اضافه کړئ",
    add_card_dialog: {
      title: "د ډالۍ کارت اضافه کړئ",
      message:
        "د کارت شمیره او امنیتي کوډ دننه کړئ. یو ډالۍ کارت به ستاسو حساب ته اضافه شي.",
      card_number_input: "د کارت نمره",
      info: "یادونه: کله چې له پلورنځي څخه پیرود کوئ ، تاسو ته به د ډالۍ کارتونو سره د تادیې اختیار وښودل شي. د دې اختیار په غوره کولو سره، ستاسو د ریچارج بیلانس مقدار به د امر مقدار څخه کم شي.",
      add_action: "د کارت ثبت کول",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "محصول پرتله کړئ",
    action_button: "پرتله کول",

    /** {@see SComparisonList} **/
    list: {
      no_data: "د پرتله کولو لیست کې هیڅ محصول ندی اضافه شوی.",
      price: "قیمت",
      type: "ډول",
      brand: "برانډ",
      warranty: "تضمین",
      variants_comparison: "د محصول ډولونه پرتله کړئ",
      spec: "تخنیکي مشخصات",
      pros: "پرو",
      cons: "زیانونه",
      user_review: "د کارونکي نظرونه",
      rating: "درجه بندي",
      rating_count: "د بیاکتنې شمیر",
      info: "تاسو کولی شئ د دې محصول پرتله کولو جدول د لاندې لینک په لیږلو له خپلو ملګرو سره شریک کړئ ، یا د دې لینک خوندي کولو سره وروسته ورته لاسرسی ومومئ.",
      copy_action: "د پرتله کولو لینک کاپي کړئ",
      check_list: ["هو", "لري"],
      cross_list: ["نه", "نه لري"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "یوازې اصلي",
    only_has_discount: "یوازې تخفیف",
    price_range: "د قیمت سلسله",
    brands: "برانډ",
    main_shop_page: "اصلي پاڼه ذخیره کړئ",
    home: "کور",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "ګرانه {user}، تاسو دا محصول اخیستی دی. تاسو د دې محصول په اړه څه فکر کوئ؟",
    notification: {
      title: "مبارکي",
      message: "ستاسو نظر ثبت شوی دی.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "بلاګ",
    add_new_blog: "نوی بلاګ",
    popular: "مشهور",
    topics: "موضوعات",
    suggestions: "وړاندیزونه",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "زموږ په اړه",
    terms: "د کارولو شرایط",
    privacy: "د پټتیا تګلاره",
    contact_us: "موږ سره اړیکه ونیسئ",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "موږ سره اړیکه ونیسئ فورمه",
    name: "نوم",
    email: "ایمیل",
    phone: "تلیفون",
    message: "پیغام",
    notifications: {
      success: "ستاسو پیغام لیږل شوی.",
    },
    submitted_title: "موږ ته د رسیدو لپاره مننه!",
    submitted_message:
      "موږ له موږ سره په اړیکه کې ستاسو د وخت ستاینه کوو. ستاسو پیغام ترلاسه شوی او زموږ ټیم اوس د هغې بیاکتنه کوي. موږ به ژر تر ژره ځواب ووایو، او موږ پدې وخت کې ستاسو د صبر لپاره مننه کوو. ستاسو علاقه او فیډبیک زموږ لپاره مهم دی، او موږ ژمن یو چې تاسو ته تر ټولو غوره ملاتړ چمتو کړو.",
  },
  store_chat: {
    title: "خبرې اترې",
    open_chat: "موږ سره خبرې وکړئ",
    close: "چټ بند کړئ",
    write: "پیغام ولیکئ",
    photo: "عکس ورزیات کړئ",
    photo_sign_in: "د عکس زیاتولو لپاره ننوځئ",
    photo_invalid: "د PNG، JPEG یا WebP عکس تر 5 MB پورې وټاکئ.",
    photo_label: "عکس",
    remove_photo: "عکس لرې کړئ",
    emoji: "ایموجي",
    hello: "سلام {name}،",
    hello_guest: "سلام،",
    help: "څنګه درسره مرسته وکړو؟",
    open: "اوس خلاص دی",
    open_until: "اوس خلاص دی، تر {time} پورې",
    closed: "اوس تړلی دی",
    closed_until: "تړلی دی، {time} خلاصیږي",
    back_at: "{time} بېرته راځو",
    day_time: "{day} په {time}",
    answer_minutes: "معمولاً په څو دقیقو کې ځواب ورکوو",
    answer_hours: "معمولاً په یوه ساعت کې ځواب ورکوو | معمولاً په {count} ساعتونو کې ځواب ورکوو",
    answer_days: "معمولاً په یوه ورځ کې ځواب ورکوو | معمولاً په {count} ورځو کې ځواب ورکوو",
    answer_morning: "سهار ځواب درکوو",
    answer_open: "کله چې بیا خلاص شو ځواب درکوو",
    team: "دلته ځواب ورکوي: {names} | دلته ځواب ورکوي: {names}",
    answered: "د {name} ځواب راغلی",
    typing: "لیکي…",
    from: "{name} له {shop} څخه",
    about: "د {name} په اړه",
    this_product: "دا توکی",
    order: "فرمایش {code}",
    quick: "چټک ځوابونه",
    conversations: "ستاسو خبرې اترې",
    sign_in: "ننوتل",
    sign_in_help: "خپلې خبرې اترې او فرمایشونه وګورئ",
    fresh: "نوې خبرې",
    start: "نوې خبرې پیل کړئ",
    end: "خبرې پای ته ورسوئ",
    ended: "خبرې پای ته ورسېدې: {day}",
    rate: "زموږ خدمت څنګه و؟",
    rate_help: "ستاسو درجه {name} او ټیم ویني.",
    rate_help_team: "ستاسو درجه زموږ ټیم ویني.",
    thanks: "مننه!",
    rate_1: "خراب",
    rate_2: "کمزوری",
    rate_3: "منځنی",
    rate_4: "ښه",
    rate_5: "ډېر ښه",
    where: "ځواب چېرته درولېږو؟",
    where_help: "زموږ ځواب دلته او په ایمیل درځي.",
    name: "ستاسو نوم",
    send_message: "پیغام ولېږئ",
    sent_title: "پیغام ولېږل شو",
    away: "موږ اوس تړلي یو. زموږ ځواب په ایمیل هم درځي.",
    away_until: "موږ اوس تړلي یو او {time} خلاصیږو. زموږ ځواب په ایمیل هم درځي.",
    sent: "ولېږل شو",
    not_sent: "ونه لېږل شو",
    retry: "بیا هڅه وکړئ",
    copy_code: "کوډ کاپي کړئ",
    off: "تخفیف",
    use_in_cart: "په کارټ کې وکاروئ",
    used: "ستاسو په کارټ کې کارول شوی",
    cart_empty: "لومړی کارټ ته یو توکی ورزیات کړئ، بیا دا کوډ وکاروئ.",
    from_price: "له {price} څخه",
    up_to: "تر {price} پورې",
    until: "تر {date} پورې",
    gift_card: "د ډالۍ کارت",
    gift_added: "ستاسو حساب ته ورزیات شو",
    gift_cards: "زما د ډالۍ کارتونه",
    in_cart: "ستاسو په کارټ کې",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "د تادیې تصدیق",
      payment_success: "تادیه بشپړه شوه.",
      buy_title: "پېرود",
      pay_by_giftcards: "ستاسو امر د ډالۍ کارت سره تادیه شوی.",
      free_order: "ستاسو امر وړیا دی.",
      pay_by_cod: "ستاسو امر د تحویلي نغدي په توګه اضافه شوی.",
      pay_by_dir:
        "ستاسو امر په بریالیتوب سره اضافه شوی. اوس تاسو کولی شئ د مستقیم پیسو لیږد له لارې تادیه وکړئ او بیا د تادیې رسید د فرمایش په پاڼه کې اپلوډ کړئ.",
      pay_title: "تادیه",
      qr_code_payment: "د تادیې QR کوډ پته جوړه شوه.",
      connecting_to_online_gateway: "د آنلاین تادیې دروازې سره نښلول.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "پیل ته پاتې شو",
    title_between_start_end: "تر پایه پاتې شو",
    title_after_end: "ختم شو",
    title_no_start_end: "د وخت مودې پرته!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "تاسو کولی شئ په هر امر یوه ډالۍ ترلاسه کړئ.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "کوپن وټاکئ",
    coupon_code: "د کوپن کوډ",
    add_coupon: "کوپن اضافه کړئ",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "د ایوکاډو فارم فعال ندی!",
    last_update: "وروستی تازه:",
    step1:
      "1. د هغه محصول نوم او توضیحات دننه کړئ چې تاسو یې امر کول غواړئ او د زیاتولو تڼۍ کلیک کړئ.",
    title_plc: "د محصول نوم دننه کړئ.",
    description_plc: "ایا تاسو د محصول نور توضیحات لرئ؟",
    link_plc: "ایا تاسو د محصول لپاره لینک لرئ؟",
    image: "د محصول انځور",
    image_msg: "تاسو کولی شئ د اړتیا په صورت کې د محصول عکس واستوئ.",
    add_item: "توکي اضافه کړئ",
    items_list: "د غوښتل شوي محصولاتو لیست",
    currency_msg: "تاسو باید د دې پیسو سره د دې امر مقدار تادیه کړئ.",
    step2:
      "2. وروسته له دې چې ټول مطلوب توکي اضافه کړئ، د امر بیاکتنې غوښتنې تڼۍ باندې کلیک وکړئ. پدې مرحله کې، موږ به امر بیاکتنه وکړو او تاسو ته به د قیمت په اړه خبر درکړو. د دې لینک په کلیک کولو سره، تاسو به وکولی شئ د قیمت او تادیې لینک وګورئ.",
    order_action: "د ثبت امر",
    show_all: "ټول ښکاره کړه",
    show_accepted: "تایید شوي توکي وښایاست",
    last_orders: "ستاسو د وروستي امرونو لیست",
    pending_status: "د بیاکتنې لاندې",
    check_now: "امر چک کړئ",
    add_new_order: "نوی امر وکړئ",
    pay_online: "آنلاین پیسې ورکړئ",
    pricing_not_completed_message:
      "ستاسو امر بیاکتنه کیږي. ستاسو امر به ډیر ژر وڅیړل شي او قیمت به یې وڅیړل شي او تاسو به وکولی شئ امر تادیه کړئ.",

    select_address_message:
      "مهرباني وکړئ خپل پته ولیکئ، او بیا تاسو امر کولی شئ.",

    delete_item_dialog: {
      title: "د پیرود کارټ څخه توکي لرې کړئ",
      message: "ایا تاسو غواړئ دا توکي له کارټ څخه حذف کړئ؟",
      action: "هو، حذف کړئ",
    },

    notifications: {
      order_success: "ستاسو امر په بریالیتوب سره کیښودل شو.",
      delete_success: "توکي ړنګ کړل.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "د امر جوړول",
    message:
      "د محصول کوډ سکین کولو سره د محصولاتو لیست جوړ کړئ چې تاسو یې غواړئ وپیرئ.",

    currency_msg: "هغه اسعار چې تاسو یې غواړئ پیسې ورکړئ.",
    order_action: "تادیه",
    add_new_order: "نوی امر",
    continue_order: "امر ته دوام ورکړئ",

    delete_item_dialog: {
      title: "د پیرود کارټ څخه توکي لرې کړئ",
      message: "ایا تاسو غواړئ دا توکي له کارټ څخه حذف کړئ؟",
      action: "هو، حذف کړئ",
    },
    notifications: {
      order_success: "ستاسو امر په بریالیتوب سره کیښودل شو.",
      delete_success: "توکي ړنګ کړل.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "د تادیې رسید عکس پورته کړئ.",
    upload_payment_receipt_done:
      "✔ تاسو دمخه د رسید عکس اپلوډ کړی ، زموږ تصویب ته انتظار وکړئ. که تاسو بدلون ته اړتیا لرئ، تاسو کولی شئ پخوانی عکس د نوي سره بدل کړئ.",
    public_form_title: "د پیسو لیږد لپاره د حساب معلومات",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "د کړنو لړ",
      message: "د هغه کار سرلیکونه مشخص کړئ چې تاسو یې کول غواړئ او پیرودونکي ته خبر ورکړئ چې دا څومره پرمختګ کړی.",
    },
    booking: {
      title: "بکنگ / ریزرویشن",
      message: "دا امر به په ټاکلي وخت کې پروسس کیږي، پیرودونکي مطلوب موده ټاکلې ده، که تاسو غواړئ په ټاکل شوې موده کې کوم بدلون راولي، پیرودونکي ته خبر ورکړئ.",

      selected_checkin: "د پیرودونکي لخوا ټاکل شوی چیک ان",
      selected_checkout: "د پیرودونکي لخوا ټاکل شوی چیک آوټ",
      change_days_question:
        "ایا تاسو اړتیا لرئ د پیرودونکي ټاکل شوي ورځو کې بدلون وکړئ؟",
      show_calendar: "د امرونو کیلنڈر ښکاره کړئ",
    },
    pricing: {
      title: "نرخونه",
      message: "تاسو د دې خدمت لپاره څومره پیسې اخلئ؟",
    },
    subscription: {
      title: "ګډون",
      message:
        "تاسو کولی شئ هره ورځ د دې خدمت پیرودلو سره د ګډون موده وټاکئ. اجازه راکړئ پیرودونکي خبر کړئ که تاسو غواړئ هغه ډیفالټ ارزښتونه بدل کړئ چې تاسو دمخه داخل کړي دي.",
      duration: "د ګډون موده",
    },
    charge: {
      title: "چارج",
      message:
        "تاسو د دې توکي لپاره چارج ټاکلی دی. تاسو کولی شئ د پیرودونکي لخوا پیرود شوي توکي لپاره د چارج مقدار بدل کړئ.",
      charge: "چارج",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "د لاسرسي چک کولو ته انتظار کول...",
    no_access_message:
      "له بده مرغه، تاسو زموږ پلورنځي ته لاسرسی نلرئ.<br/> مهرباني وکړئ موږ سره اړیکه ونیسئ.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "امر شریک کړئ",
    title: "دا نظم له نورو سره شریک کړئ.",
    message:
      "دا یو خوندي لینک دی، یوازې د هغه چا سره یې شریک کړئ چې تاسو یې پیژنئ. هرڅوک چې د دې لینک سره کولی شي ستاسو امر نقل کړي او ټاکل شوی پته وګوري. دا به ستاسو د اوسني کارټ په اړه معلومات ولري.",
    valid_period: "دا لینک به د 48 ساعتونو وروسته پای ته ورسیږي.",
    import_order_action: "د واردولو امر",
    retrieve_dialog_title: "بهرنۍ امر ترلاسه کړئ",
    address_included: "د ټوکر توکي شریک کړئ + پته",
    address_excluded: "یوازې د ټوکر توکي شریک کړئ",
    shared_cart_title: "ستاسو شریک شوی کارټ",
    shared_cart_help: "دا محصولات وګورئ او کله چې چمتو یاست خپل کارټ ته یې اضافه کړئ.",
    shared_cart_quantity: "مقدار: {count}",
    shared_cart_action: "زما کارټ ته یې اضافه کړئ",
    shared_cart_added: "توکي ستاسو کارټ ته اضافه شول",
    shared_cart_add_failed: "توکي اضافه نه شول. مهرباني وکړئ بیا هڅه وکړئ.",
    shared_cart_unavailable: "د دې کارټ لینک شتون نه لري. له پلورنځي وغواړئ چې تاسو ته نوی لینک ولېږي.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "قیمتونه",
    inventory: "انوینٹری",
    discount: "تخفیف",
  },

  rating: {
    product_rating_message:
      "دې محصول له 5 ستورو څخه {rate} درجه ترلاسه کړې او د {rate_count} خلکو لخوا درجه بندي شوې.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "سپړنه!",
      same_tags_subtitle: "نور د پام وړ اړوند توکي ومومئ.",
      same_category_subtitle: "په دې کټګورۍ کې نور د پام وړ توکي ومومئ.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product} له دې سره امر کړئ",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "د {vendor} پلورنځی وګورئ",
  },

  login: {
    welcome: "ښه راغلاست",
  },


};
