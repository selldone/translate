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
    buy_in_store: "دۇكاندا سېتىۋېلىڭ",
    buy_handoff: "سېتىۋېلىشنى تاماملاش ئۈچۈن دۇكانغا ئۆتۈڭ.",
    open_image: "مەھسۇلات رەسىمىنى ئېچىڭ",
    select_media: "{number}-مېدىيانى تاللاڭ",
    previous_media: "ئالدىنقى مېدىيا",
    next_media: "كېيىنكى مېدىيا",
    price_unavailable: "باھا ئۇچۇرى يوق",
    price_unavailable_help: "بۇ تاللاشنىڭ باھا ئۇچۇرى يوق. نۆۋەتتىكى باھانى كۆرۈش ئۈچۈن دۇكاننى ئېچىڭ.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["بەك ناچار", "ناچار", "ئادەتتىكى", "ياخشى", "ناھايىتى ياخشى"],

  /** @see SFooterSection **/
  footer: {
    map: "خەرىتە",
    email: "ئېلخەت",
    phone: "تېلېفون",
    address: "ئادرېس",

    copyright:
      "مەزمۇننى پەقەت سودا بولمىغان مەقسەتلەردە ۋە مەنبەنى كۆرسىتىش بىلەن ({shop_title} غا ئۇلانما) ئىشلىتىشكە بولىدۇ. بارلىق ھوقۇقلار {shop_title} غا تەۋە.",
    powered_by: "تەمىنلىگۈچى",
    privacy: "مەخپىيەتلىك تۈزۈمى",
    term_of_use: "ئىشلىتىش شەرتلىرى",
    shop_app_setting: "دۇكان تەڭشىكى & GDPR",

    dialog_setting: {
      title: "دۇكان ئەپلىرىنى تەڭشەش",
      app_list: "ئىلتىماس تىزىملىكى",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "سېتىلدى",
    review_unit: "باھا",
    not_original: "ئەسلى ئەمەس",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "سۈزگۈچ",
    native: {
      title: "ئىلتىماس كىرىش",
      message:
        "بۇ ئەپ دۇكان ھېساباتىڭىزنىڭ ئۇچۇرلىرىنى زىيارەت قىلىشنى تەلەپ قىلىدۇ. بۇ ئىسىم ، ئالاقىلىشىش نومۇرى ، ئادرېس ، ئېلېكترونلۇق خەت ، زاكاز تارىخى ، زاكاز قىلىش ۋە بۇ دۇكانغا باھا يوللاشنى ئۆز ئىچىگە ئالىدۇ.",
      message_bold:
        "بۇ دۇكانغا كىرىش ئۈچۈن رەسمىي دۇكان ئەپلىرىنى ئىشلىتىڭ.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "تەرتىپلەش",
    title_small: "تەرتىپلەش ..",
    nothing: "ھېچنېمە يوق",
    most_views: "كۆپ قىسىم قاراشلار",
    most_likes: "ئەڭ ئالقىشقا ئېرىشكەن",
    most_recent: "ئەڭ يېڭى",
    most_sell: "ئەڭ كۆپ سېتىلىدىغان",
    cheapest: "ئەڭ ئەرزان",
    most_expensive: "ئەڭ قىممەت",
    only_available: "ئىشلەتكىلى بولىدۇ",
    view_mode: {
      normal: "ئادەتتىكى",
      grid: "تور",
      list: "تىزىملىك",
      insta: "Instagram كۆرۈنۈشى",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "ساختا",
    action: "كىمئارتۇق سودىسى",
    compare_limit: "10 تۈر چەكلىمىسى",
    compare_add: "سېلىشتۇرۇشقا قوشۇڭ",
    compare_be_in_list: "سېلىشتۇرۇش تىزىملىكىدە",

    type: "تىپ",
    brand: "ماركا",
    category: "سەھىپە",
    discount: "ئېتىبار",
    track_price: "ئىز قوغلاش باھاسى",
    waiting_for_auction: "كىمئارتۇق سودىسى ساقلاۋاتىدۇ؟",
    inform_auction: "كىمئارتۇق سودىسى توغرىسىدا سۆزلەپ بېرىڭ",
    return_in_days: "{days} كۈن قايتۇرۇش كاپالىتى",
    support24h7: "24 سائەت 7 كۈن قوللاڭ",
    support_normal: "خىزمەت ۋاقتىنى قوللاش",
    original_guarantee: "ئەسلى كاپالەت",
    cod_payment: "يەتكۈزۈپ بېرىش ياردەم پۇلى",

    pros: "ئەۋزەللىكلەر",
    cons: "كەمچىلىكلەر",

    external_link: "تېخىمۇ كۆپ ئوقۇڭ",
    notifications: {
      congratulation: "مۇبارەك بولسۇن",
      waiting_list_add_success:
        "بۇ مەھسۇلات كىمئارتۇق قىلىپ سېتىلغاندا سىزگە خەۋەر قىلىمىز.",
      waiting_list_delete_success: "سىز كىمئارتۇق سودىسى كۈتۈش تىزىملىكىدىن چىقتىڭىز.",
    },

    offer_message: "{min_quantity} دانە سېتىۋېلىپ، بۇ تۈرلەرگە {percent}% ئېتىبار ئېلىڭ",
    up_to: "ھەر بىر زاكاز ئۈچۈن {per_order} غىچە",
    get_free: "ھەقسىز",
    get_off: "{percent}% ئېتىبارغا ئېرىشىڭ",
    select_a_vendor_message: "ساتقۇچىنى تاللاڭ.",
    product_description_header: "{product} تونۇشتۇرۇش",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "ھېسابلىنىدىغان مىقدار · {count} {unit}",
    estimated_total: "مۆلچەرلەنگەن ئومۇمىي سومما",
    enter_area: "كەڭلىك ۋە ئۇزۇنلۇقنى كىرگۈزۈڭ",
    enter_volume: "كەڭلىك، ئۇزۇنلۇق ۋە ئېگىزلىكنى كىرگۈزۈڭ",
    check_dimensions: "بەلگە قويۇلغان ئۆلچەملەرنى تەكشۈرۈڭ",
    minimum_size: "ئەڭ تۆۋەن ھېسابلاش مىقدارى · {count} {unit}",
    invalid_dimension: "{range} {unit} كىرگۈزۈڭ",
    min_dimension: "كەم دېگەندە {min} {unit}",
    max_dimension: "كۆپ بولغاندا {max} {unit}",
    size_unavailable: "بۇ چوڭلۇق بار مىقداردىن ئېشىپ كەتتى. ئۆلچەملەرنى تەكشۈرۈڭ.",
    update_size: "ھارۋىدىكى چوڭلۇقنى يېڭىلاڭ",
    waiting_for_availability: "مەۋجۇتلۇقىنى ساقلاش",
    inform_me_when_available: "بۇنى ساقلاۋاتامسىز؟",
    pay_buy: "تۆلەش ۋە سېتىۋېلىش",
    quantity: "ساناپ بېقىڭ",
    quantity_in_basket: "ھارۋىدىكى بۇيۇملار",
    count_unit: "دانە",
    remove: "ئۆچۈرۈش",
    add_to_basket: "ھارۋىغا قوشۇڭ",
    buy: "سېتىۋېلىش",
    subscribe_now: "ھازىر مۇشتەرى بولۇڭ",
    unsubscribe: "مۇشتەرى بولۇش",
    select_a_subscription_plan: "ئالدى بىلەن پىلاننى تاللاڭ!",
    manage_subscriptions: "مۇشتەرىلىكنى باشقۇرۇش",
    notifications: {
      inform_add_success: "قاچان بولىدىغانلىقىنى سىزگە ئېيتىپ بېرىمىز.",
      inform_remove_success: "ساقلاش تىزىملىكىدىن ئۆچۈرۈلدىڭىز.",
    },
    zip_pin_input: "پوچتا كودى / PIN",
    zip_pin_not_available_msg: "بۇ ئورۇندا مەۋجۇت ئەمەس!",
    zip_pin_placeholder: "پوچتا كودى/PIN كودىنى تاللاڭ...",
    sales_location: "قەيەردىن سېتىۋالىسىز؟",
    sales_location_country: "دۆلەت",
    sales_location_state: "ئۆلكە ياكى رايون",
    sales_location_postal: "پوچتا نومۇرى",
    sales_location_use: "بۇ ئورۇننى ئىشلىتىڭ",
    sales_location_saved: "ئورۇن تاللاندى",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "چۈشەندۈرۈش",
    spec: "ئالاھىدىلىك",
    comments: "باھا",
    price: "باھاسى",
    rate: "باھا",
    comment: "باھا",
    warranty: "كېپىللىك",
    return_policy: "قايتىش سىياسىتى",
    guide: "يېتەكچى",
    shipping: "توشۇش",
    related_products_title: "مۇناسىۋەتلىك مەھسۇلاتلار",
    related_categories_title: "توپلاملاردا بايقاش",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "بۇيرۇق تارىخى",
      profile: "مېنىڭ ئارخىپىم",
      favorites: "ياقتۇرىدىغان تۈرلەر",
      gift_cards: "سوۋغات كارتىسى",
      return_requests: "قايتۇرۇلغان زاكاز",
      basket: "مال سېتىۋېلىش ھارۋىسى",
    },
    user_menu: {
      my_shops: "مېنىڭ دۇكانلىرىم",
      go_to_admin: "{shop_name} نى باشقۇرۇش",
      exit_from: "{shop_name} دىن چىقىش",
      logout_failed: "چېكىنىپ چىقالمىدى. قايتا سىناڭ.",
      chips: "{chips} ئۆزەك",
    },
    login_to_shop: "دۇكانغا كىرىش",
    login_to_shop_short: "كىرىش",
    item_in_basket_message: "بۇ تۈردىن {count} دانە ھارۋىڭىزدا بار.",
    search_title: "{shop_name} دۇكىنىدا ئىزدەش",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "ھارۋا",
    basket_is_empty: "ھارۋىڭىز قۇرۇق.",
    total_price: "ئومۇمىي",
    view_basket: "ھارۋىڭىز",
    more: "تېخىمۇ كۆپ ...",
    accept_and_pay: "چىقىمدان",
    items: "تۈر(لەر)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "رەت قىلىندى",
    table: {
      code: "زاكاز كودى",
      reserved: "چېسلا",
      delivery_state: "يەتكۈزۈش ھالىتى",
      price: "ئومۇمىي باھاسى",
      status: "ھەق تۆلەش ئەھۋالى",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "زاكاز كودى",
      items: "تۈرلەر",
      reserved: "چېسلا",
      delivery_state: "ئەڭ يېڭى ھالەت",
      price: "ئومۇمىي باھاسى",
      status: "ھەق تۆلەش ئەھۋالى",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "سوۋغات كارتىسى",
      comments: "باھا",
      favorites: "ياقتۇرىدىغانلار",
      return_requests: "قايتىدۇ",
      addresses: "ئادرېس",
      profile: "ئارخىپ",
      orders: "زاكاز",
      wallets: "ھەميانلار",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "ھەميانلىرىم",
    subtitle: "ئەگەر شەرتكە توشسىڭىز ۋە نەق پۇل قايتۇرۇش پروگراممىسى ئاكتىپ بولسا، زاكازىڭىزنىڭ بىر قىسمى ھەميانىڭىزغا كىرگۈزۈلىدۇ. بۇ مەبلەغنى كېيىنكى سېتىۋېلىشىڭىزدا ئىشلىتەلەيسىز."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"ھەميانىم قالدۇقى",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "زاكاز",

    hero: {
      placed: "{date} زاكاز قىلىندى",
      items: "{count} تۈر | {count} تۈر",
      track: "بوغچىنى ئىز قوغلاڭ",
      cancel_countdown: "بۇ زاكاز ئەمەلدىن قالدۇرۇلۇشقا قالغان ۋاقىت:",
      pay: { title: "پۇل تۆلەشنى تاماملاڭ", lead: "زاكازىڭىز ساقلاندى. ھازىر پۇل تۆلەڭ، بىز ئۇنى ساتقۇچىغا يوللايمىز." },
      review: { title: "زاكاز تاپشۇرۇۋېلىندى", lead: "ساتقۇچى زاكازىڭىزنى تەكشۈرۈۋاتىدۇ، ھايال ئۆتمەي جەزملەشتۈرىدۇ." },
      confirmed: { title: "زاكاز جەزملەشتى", lead: "ساتقۇچى زاكازىڭىزنى جەزملەشتۈردى ۋە ئۇنى تەييارلاشقا باشلايدۇ." },
      preparing: { title: "زاكازىڭىز تەييارلىنىۋاتىدۇ", lead: "ساتقۇچى زاكازىڭىزنى تەييارلاۋاتىدۇ." },
      sent: { title: "سىزگە قاراپ يولدا", lead: "زاكازىڭىز يولغا سېلىندى. تۆۋەندىكى ئىز قوغلاش ئۇچۇرى ئارقىلىق ئۇنى ئىز قوغلاڭ." },
      pickup: { title: "ئېلىپ كېتىشكە تەييار", lead: "زاكازىڭىز ئېلىش نۇقتىسىدا سىزنى كۈتۈۋاتىدۇ." },
      pickup_action: "ئېلىش تەپسىلاتى",
      delivered: {
        title: "يەتكۈزۈلدى",
        lead: "زاكازىڭىز تاماملاندى. سېتىۋالغىنىڭىزغا رەھمەت.",
        lead_dated: "زاكازىڭىز {date} يەتكۈزۈلدى.",
        lead_return: "شەرتكە ئۇيغۇن تۈرلەرنى {date} گىچە قايتۇرغىلى بولىدۇ.",
      },
      cancelled: { title: "زاكاز ئەمەلدىن قالدۇرۇلدى", lead: "بۇ زاكاز ئەمەلدىن قالدۇرۇلدى." },
    },

    credit_notes: {
      title: "پۇل قايتۇرۇش تالونلىرى",
      invoice: "ئەسلى تالون",
      issued: "تارقىتىلغان ۋاقتى: {date}",
      full: "تولۇق پۇل قايتۇرۇش",
      partial: "قىسمەن پۇل قايتۇرۇش",
      preview: "PDF نى كۆرۈش",
      preview_named: "{number} نومۇرلۇق پۇل قايتۇرۇش تالونىنىڭ PDF نى كۆرۈش",
      download: "PDF نى چۈشۈرۈش",
      download_named: "{number} نومۇرلۇق پۇل قايتۇرۇش تالونىنىڭ PDF نى چۈشۈرۈش",
      unavailable: "پۇل قايتۇرۇش تالونلىرىنى يۈكلىگىلى بولمىدى.",
      denied: "بۇ زاكاز زىيارەت ھوقۇقى بىلەن پۇل قايتۇرۇش تالونلىرىنى كۆرگىلى بولمايدۇ.",
      pdf_unavailable: "بۇ PDF نى ئاچقىلى بولمىدى. قايتا سىناڭ.",
      retry: "قايتا سىناش",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "چىقىم قىلىش",
      payment_waiting: "پۇل تۆلەشنى ساقلاش",
      payment_completed: "ھەقلىق",
      table: {
        title: "ماۋزۇ",
        amount: "سومما",
        description: "چۈشەندۈرۈش",
      },
      total_payment: "تۆلىگەن سومما",
      discount: "ئېتىبار",
      discount_code: "ئېتىبار كودى",
      delivery_fee: "توشۇش ھەققى",
      delivery_fee_after: "مال تاپشۇرمىدى",

      total_price: "ئومۇمىي تۈر باھاسى",
      total_items_discount: "تۈرلەر ئېتىبار قىلىنىدۇ",
      total_price_after_offers: "تەكلىپلەرنى ئىلتىماس قىلغاندىن كېيىنكى ئومۇمىي",
      total_order_price_before_tax: "باجدىن بۇرۇنقى ئومۇمىي باھا",

      buyer_payment: "سېتىۋالغۇچىنىڭ پۇل تۆلەش سوممىسى",

      payment_is_in_require_capture_message:
        "تۆلىمىڭىزنى تاپشۇرۇۋالدۇق، ئەمما تېخى تۇتۇپ قېلىنمىدى.",
      settle_the_earlier_bill_first: "ئالدى بىلەن بۇرۇنقى ھېسابنى تۆلەڭ!",
      total: "ئومۇمىي",
      invoice_pdf: "تالوننى چۈشۈرۈش (PDF)",
      details: "پۇل تۆلەش تەپسىلاتى",
      subscribed: "مۇشتەرىلىك ئاكتىپ",
      unsubscribed: "مۇشتەرىلىك ئەمەلدىن قالدۇرۇلدى",
      not_paid_yet: "تېخى تۆلەنمىدى",
      cash_review_pending: "نەق پۇل تۆلىمى تەكشۈرۈلۈۋاتىدۇ",
      by_subscription: "مۇشتەرىلىك ئارقىلىق",
      portal: "مۇشتەرىلىكنى باشقۇرۇش",
      portal_note: "ھېسابات تارىخى، نۆۋەتتىكى پىلانلار ۋە ساقلانغان پۇل تۆلەش ئۇسۇللىرى.",
    },
    billing: {
      title: "ھېسابات ئۇچۇرى",
      tax_id: "باج نومۇرى",
    },
    chat: {
      empty: "بۇ زاكاز ھەققىدە سوئالىڭىز بارمۇ؟ بۇ يەردە ساتقۇچىغا ئۇچۇر يوللاڭ.",
      placeholder: "ساتقۇچىغا ئۇچۇر يېزىڭ",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "خېرىدار كەلمىدى",
      your_timezone: "ۋاقىت رايونىڭىز",
      provider_time: "مۇلازىمەت تەمىنلىگۈچىنىڭ ۋاقتى",
      add_to_calendar: "يىلنامىگە قوشۇش",
      appointment_reminder: "ئۇچرىشىشتىن بىر سائەت بۇرۇن ماڭا ئېلخەت ئەۋەتىڭ",
      title: "مۇلازىمەت ئىلگىرىلىشى",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "قايتۇرۇش ئىلتىماسلىرى",
    },
    files: {
      scan_note: "چۈشۈرۈلگەن ھۆججەتلەرنى ئېچىشتىن بۇرۇن ۋىرۇسخورىڭىز بىلەن تەكشۈرۈڭ.",
      count: "{count} ھۆججەت | {count} ھۆججەت",
      contact: "دۇكان بىلەن ئالاقىلىشىش",
      paused: "چۈشۈرۈش ۋاقىتلىق توختىتىلدى.",
      paused_until: "چۈشۈرۈش {date} گىچە توختىتىلدى.",
      paused_note: "ھۆججىتىڭىز بىخەتەر، زاكازىڭىز ھېساباتىڭىزدا ساقلىنىدۇ. دۇكان بىلەن ئالاقىلىشىڭ.",
      paused_until_note: "دۇكاننىڭ چۈشۈرۈش چېكى ھازىرچە توشۇپ كەتتى. ھۆججىتىڭىز بىخەتەر، زاكازىڭىز ھېساباتىڭىزدا ساقلىنىدۇ. ھۆججەت بالدۇرراق لازىم بولسا، دۇكان بىلەن ئالاقىلىشىڭ.",
      paused_list_note: "ھۆججەت بالدۇرراق لازىم بولسا، دۇكان بىلەن ئالاقىلىشىڭ.",
      gone: "بۇ ھۆججەتنى ئەمدى چۈشۈرگىلى بولمايدۇ.",
      gone_note: "دۇكان بىلەن ئالاقىلىشىڭ. زاكازىڭىز ۋە تالونى ھېساباتىڭىزدا ساقلىنىدۇ.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "زاكازدىن ۋاز كېچىش",
      withdrawn: "بۇ زاكازدىن ۋاز كېچىلدى.",
      until: "{date} گىچە بۇ زاكازدىن ۋاز كېچەلەيسىز.",
      expired: "بۇ زاكازدىن ۋاز كېچىش مۇددىتى توشتى.",
      expired_on: "بۇ زاكازدىن ۋاز كېچىش مۇددىتى {date} ئاخىرلاشتى.",
      no_auto_refund:
        "بۇ پۇل تۆلەش ئۇسۇلى ئاپتوماتىك پۇل قايتۇرۇشنى قوللىمايدۇ. ساتقۇچى بىلەن ئالاقىلىشىڭ.",
      action: "زاكازدىن ۋاز كېچىش",
      confirm_title: "زاكازدىن ۋاز كېچىشنى جەزملەشتۈرۈش",
      confirm_message:
        "بۇ مەشغۇلات تۆلەنگەن سوممىنى تولۇق ۋە ئاپتوماتىك قايتۇرۇشنى ئىلتىماس قىلىدۇ. ئەگەر زاكاز تېخى يولغا سېلىنمىغان بولسا، ئاپتوماتىك ئەمەلدىن قالدۇرۇلىدۇ.",
      confirm_check:
        "بۇ زاكازدىن ۋاز كېچىپ، تولۇق پۇل قايتۇرۇشنى ئىلتىماس قىلىدىغانلىقىمنى جەزملەشتۈرىمەن.",
      confirm_action: "ۋاز كېچىشنى جەزملەشتۈرۈش",
      submitted: "زاكازدىن ۋاز كېچىش ئىلتىماسى يوللاندى.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "يەتكۈزۈش",
      subtitle: "سېتىۋالغۇچى ئۇچۇرى",
      confirm_received_action: "مەھسۇلات تالونىنى جەزملەشتۈرۈڭ",
      confirm_received_info:
        "زاكازنى تاپشۇرۇۋالغان بولسىڭىز جەزملەشتۈرۈش كۇنۇپكىسىنى بېسىڭ. ئەگەر ئېھتىياجلىق بولسا ، جەزملەشتۈرسىڭىز تاپشۇرۇۋالسىڭىز بولىدۇ.",
      confirm_title: "زاكازىڭىزنى تاپشۇرۇۋالدىڭىزمۇ؟",
      confirm_pickup_title: "زاكازىڭىزنى ئېلىپ كەتتىڭىزمۇ؟",
      confirm_auto: "بولمىسا {when} ئاپتوماتىك تاماملىنىدۇ.",
      Recipient: "تاپشۇرۇۋالغۇچى",
      bill: "تالون",
      name: "ئىسمى",
      tel: "تېلېفون",
      email: "ئېلخەت",
      country: "دۆلەت",
      state: "شىتات",
      city: "شەھەر",
      address: "ئادرېس",
      building_no: "قۇرۇلۇش نومۇرى",
      unit_no: "بىرلىك نومۇرى",
      postal_code: "پوچتا نومۇرى",
      description: "چۈشەندۈرۈش",
      order_delivered: "زاكاز يەتكۈزۈلدى.",
      delivery_time: "مال يەتكۈزۈش ۋاقتى",
      tracking_code: "ئىز قوغلاش كودى",
      tracking_url: "ئىز قوغلاش",
      copy: "كۆچۈرۈش",
      copied: "كۆچۈرۈلدى",
      track_carrier: "توشۇغۇچىنىڭ تور بېتىدە ئىز قوغلاش",
      delivered_on: "{date} يەتكۈزۈلدى.",
      picked_up_on: "{date} ئېلىپ كېتىلدى.",
      cancelled_before_ship:
        "بۇ زاكاز يولغا سېلىنىشتىن بۇرۇن ئەمەلدىن قالدۇرۇلدى. ھېچنەرسە يەتكۈزۈلمەيدۇ.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "توشۇش ئۇچۇرلىرى",
        pickup_title: "ئېلىش ئۇچۇرلىرى",
        carrier: "توشۇغۇچى",
        service: "توشۇش مۇلازىمىتى",
        courier: "دۇكان يەتكۈزگۈچىسى",
        store: "دۇكان يەتكۈزۈشى",
        call_courier: "يەتكۈزگۈچىگە تېلېفون قىلىش",
        waiting: "زاكاز يولغا سېلىنغاندىن كېيىن ئىز قوغلاش ئۇچۇرلىرى بۇ يەردە كۆرۈنىدۇ.",
        waiting_pickup:
          "زاكازىڭىز ئېلىشقا تەييار بولغاندا بۇ يەردە كۆرەلەيسىز.",
        placed: "زاكاز قىلىندى",
        scheduled: "توشۇغۇچىنىڭ ئېلىپ كېتىش ۋاقتى بېكىتىلدى",
        sent_service: "{carrier} غا تاپشۇرۇلدى",
        sent_courier: "يەتكۈزگۈچىگە تاپشۇرۇلدى",
        sent_store: "{seller} يولغا سالدى",
        ready: "ئېلىپ كېتىشكە تەييار",
        ready_note: "زاكازىڭىز ئېلىش نۇقتىسىدا سىزنى كۈتۈۋاتىدۇ.",
        transit: "يولدا",
        transit_service:
          "{carrier} بوغچىڭىزنى توشۇۋاتىدۇ. توشۇغۇچىنىڭ يېڭى سكانىرلاش ئۇچۇرلىرى بۇ يەردە كۆرۈنىدۇ.",
        transit_courier: "{carrier} زاكازىڭىزنى ئېلىپ يولدا كېلىۋاتىدۇ.",
        transit_store:
          "{seller} بۇ زاكازنى ئۆزى يەتكۈزىدۇ. بۇ ئۇسۇلدا رېئال ۋاقىتلىق ئىز قوغلاش يوق.",
        scan: "توشۇغۇچى ئۇچۇرى",
        cod_paid: "پۇل يەتكۈزگەندە تاپشۇرۇۋېلىندى",
        delivered: "يەتكۈزۈلدى",
        delivered_note: "تاپشۇرۇۋالغۇچىغا تاپشۇرۇلدى",
        picked_up: "ئېلىپ كېتىلدى",
        picked_up_note: "ئېلىش نۇقتىسىدىن ئېلىندى",
        returned: "ساتقۇچىغا قايتۇرۇلدى",
        returned_note: "بوغچا قايتۇرۇۋېتىلدى ۋە سىزگە يەتمىدى.",
        canceled: "توشۇش ئەمەلدىن قالدۇرۇلدى",
        canceled_note: "ساتقۇچى ياكى توشۇغۇچى بۇ توشۇشنى ئەمەلدىن قالدۇردى.",
        next_delivery: "يەتكۈزۈش",
        next_pickup: "ئېلىش",
      },

      notifications: {
        confirm_delivery: "زاكازڭىز جەزملەشتۈرۈلدى.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "مالنىڭ ئەسلى كاپالىتى",
      return: "قايتىش",
      return_item: "تۈرنى قايتۇرۇش",
      customized: "خاسلاشتۇرۇلغان",
      waiting_confirm: "ساتقۇچىنىڭ بۇ تۈرنى جەزملەشتۈرۈشىنى كۈتۈۋاتىدۇ",
      returnable_until: "{date} گىچە قايتۇرغىلى بولىدۇ",
      return_requested: "قايتۇرۇش ئىلتىماس قىلىندى",
      view_request: "ئىلتىماسنى كۆرۈش",
      table: {
        product: "مەھسۇلات ئىسمى",
        count: "ساناپ بېقىڭ",
        unit_price: "بىرلىك باھاسى",
        total_price: "ئومۇمىي باھاسى",
        discount: "ئېتىبار",
        final_price: "ئاخىرقى باھا",
        returned: "قايتىپ كەلدى",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "قايتىش",
    count_input: "قايتۇرۇلغان بۇيۇملارنىڭ سانى",
    count_input_message: "قانچە نەرسىنى قايتۇرىسىز؟",
    reason_input: "قايتىشنىڭ سەۋەبى",
    reason_input_message: "بۇ تۈرنى قايتۇرۇشنىڭ سەۋەبىنى تاللاڭ.",
    note_input: "چۈشەندۈرۈش",
    note_input_hint: "قايتىشنىڭ سەۋەبىنى بايان قىلىڭ ..",
    note_input_message:
      "ئەگەر لازىم بولسا بۇ تۈرنى قايتۇرۇشنىڭ سەۋەبىنى بايان قىلىڭ.",
    media_message:
      "مەھسۇلاتنىڭ ئۇچۇرلىرىنى تېخىمۇ ياخشى قوللاش ئۈچۈن بۇ يەرگە مەھسۇلاتنىڭ رەسىمى ، ئاۋازى ياكى سىنلىرىنى يۈكلىيەلەيسىز. ھۆججەتنى تاللىغاندا ئاپتوماتىك ئەۋەتىلىدۇ ۋە جەزملەشتۈرۈلىدۇ.",
    video: "سىن",
    voice: "ئاۋاز",
    add_action: "قايتۇرۇش تەلىپىنى ئەۋەتىڭ",
    notifications: "قايتۇرۇش تەلىپىڭىز مۇۋەپپەقىيەتلىك تىزىملىتىلدى.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "زاكاز",
    info: {
      title: "سېتىۋالغان مەۋھۇم مەھسۇلات",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "مېنىڭ شەخسىي ئۇچۇرلىرىم",
    name: "ئىسمى",
    email: "ئېلخەت",
    tel: "تېلېفون",
    identity: "دەلىللەش",
    success_kyc: "دەلىللەنگەن KYC",
    no_kyc: "KYC يوق",
    club: "ئىشلەتكۈچى دەرىجىسى",
    subscription: "خەۋەر مۇشتەرىلىكى",
    leave_shop: "بۇ دۇكاندىن چىقىپ بارلىق خېرىدارلارنىڭ سەۋىيىسىنى چىقىرىۋېتىڭ",
    leave_shop_action: "دۇكاندىن ئايرىلىش",
    edit_personal_info: "شەخسىي ئۇچۇرلارنى تەھرىرلەڭ",
    leave_dialog: {
      title: "دۇكاندىن ئايرىلىش",
      message:
        "بۇ دۇكانغا مۇشتەرى بولمىسىڭىز زاكاز ئۇچۇرلىرىڭىز ۋە خاتىرىلىرىڭىزنى ئۆچۈرمەيدۇ.",
      action: "ئايرىلىش",
    },
    notifications: {
      leave_success: "دۇكاندىن ئايرىلىش",
    },
    club_table: {
      discount: "ئېتىبار",
      limit: "چەك",
      currency: "پۇل",
      free_shipping: "ھەقسىز توشۇش",
    },

    my_profile: {
      title: "ئارخىپىم",
      subtitle: "بۇ مېنىڭ دۇكاندىكى خېرىدار ئارخىپ ئۇچۇرۇم.",
      edit_action: "ئارخىپنى تەھرىرلەش"
    },
    subscribe_status: {
      subscribed: "مەن ئەڭ يېڭى خەۋەرلەر ۋە تەشۋىقاتلارنى ئېلخەت ئارقىلىق قوبۇل قىلىشقا مۇشتەرى بولغان.",
      unsubscribed: "مەن ئېلخەت ئارقىلىق ھېچقانداق خەۋەر ياكى تەشۋىقات قوبۇل قىلىشقا مۇشتەرى ئەمەس."
    },
    my_club: {
      subtitle: "مېنىڭ كۇلۇب دەرىجەم ۋە پايدىلىرى."
    },
    kyc: {
      subtitle: "بۇ مېنىڭ دۇنياۋى كىملىك ئۇچۇرۇم."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "ئالدىن زاكاز پۇلى",
    deposit_preview: {
      now: "ھازىر ئالدىن تۆلەش",
      confirms: "ساتقۇچى جەزملەشتۈرىدۇ",
      manual: "ئاپتوماتىك پۇل تۇتۇلمايدۇ",
      later: "جەزملەشتۈرۈلگەندىن كېيىن تۆلەڭ",
      note: "ئالدىن تۆلىگەن پۇلىڭىز ئومۇمىي سوممىدىن چىقىرىۋېتىلىدۇ. قالغىنىنى زاكاز بېتىڭىزدە تۆلەڭ.",
      refunds: "ئالدىن تۆلەنگەن پۇلنى قايتۇرۇش",
      rate: "ئالدىن تۆلىگەن پۇلىڭىزنىڭ {percent}٪",
      kept: "ساتقۇچىدا قالىدۇ",
    },
    service_balance: "ساتقۇچى جەزملەشتۈرگەندىن كېيىنكى قالدۇق پۇل",
    service_cancel_refund: "ئەمەلدىن قالدۇرسىڭىز قايتۇرۇلىدىغان پۇل",
    service_no_show_refund: "كەلمىسىڭىز قايتۇرۇلىدىغان پۇل",
    service_other_refund: "باشقا بارلىق تۆلەملەر تولۇق قايتۇرۇلىدۇ.",
    service_deposit_separate: "ئالدىن پۇل تۆلەشنى تەلەپ قىلىدىغان مۇلازىمەتلەرنى ئايرىم زاكاز قىلىڭ.",
    vendor_service_contact_notice: "بۇ زاكازنى بىر تەرەپ قىلىدىغان ساتقۇچىلار ئېلخەت ئادرېسىڭىز ۋە سىز كىرگۈزگەن ئىسىم ياكى تېلېفون نومۇرىنى كۆرەلەيدۇ.",
    order_summary: "زاكاز خۇلاسىسى",
    bill_unavailable: "ئومۇمىي سوممىڭىزنى ھېسابلىيالمىدۇق.",
    retry_bill: "قايتا سىناڭ",
    title: "مال سېتىۋېلىش ھارۋىسى",
    total_price: "ئومۇمىي سومما",
    shipping: "توشۇش ھەققى",
    free_shipping: "ھەقسىز توشۇش",
    shipping_not_pay: "ئۆز ئىچىگە ئالمايدۇ",
    total_discount: "ئومۇمىي ئېتىبار",
    customer_club: "خېرىدارلار كۇلۇبىنىڭ ئەزاسى",
    customer_club_discount: "ئەزا ئېتىبار",
    final_price: "ئاخىرقى ھەق",
    lead_time: "تەييارلىق ۋاقتى",
    lead_time_unit: "سائەت",
    receive_time: "ياقتۇرىدىغان مال يەتكۈزۈش ۋاقتى",
    select_time: "يەتكۈزۈش ۋاقتىنى تاللاڭ",
    no_select_time: "ئىمكانقەدەر تېز",
    transportation_type: "توشۇش تىپى",
    days_input: "مال يەتكۈزۈش كۈنلىرى",
    days_input_label: "كۈنلەر",
    days_input_no_data: "كەم دېگەندە بىر كۈن تاللاڭ",
    time_input: "مال يەتكۈزۈش ۋاقتى",
    time_input_label: "يەتكۈزۈش ۋاقتى",
    time_input_label_no_data: "كەم دېگەندە بىر قېتىم ئارىلىقنى تاللاڭ",
    support_cod: "يەتكۈزۈپ بېرىشتىكى نەق پۇل",
    not_support_cod: "يەرلىكتە پۇل تۆلىيەلمىدى!",
    final_confirm_action: "ئاخىرقى زاكاز جەزملەشتۈرۈش",
    pay_and_complete_action: "ھازىر پۇل تۆلەڭ",
    pre_confirm_service: "تەلەپنى يوللاڭ",
    cross_selling_discount: "يىغىش ئېتىبار",

    errors: {
      no_address: "زاكازڭىزنىڭ ئەۋەتىلىشىنى خالايدىغان ئادرېسنى تاللاڭ.",
      no_phone: "ئالاقىلىشىش نومۇرىنى كىرگۈزۈپ مال تاپشۇرۇۋېلىشنى ماسلاشتۇرۇڭ.",
      select_billing_country: "ھەق تۆلەيدىغان دۆلەتنى تاللاڭ",
      select_billing_state: "باج رايونىڭىزنى تاللاڭ",
    },
    same_billing_address: "تالون ئۇچۇرى تاپشۇرۇۋالغۇچىنىڭ ئۇچۇرى بىلەن ئوخشاش",
    invoice_recipient: "تالون تاپشۇرۇۋالغۇچى",
    same_billing_address_desc:
      "چىقىم قىلىش ئادرېسى توشۇش ئادرېسى بىلەن ئوخشاش.",
    custom_billing_info: "ئوخشىمىغان ھېسابات ئۇچۇرلىرى",
    custom_billing_info_desc:
      "باج نومۇرىڭىزنى كىرگۈزۈپ، ھېسابات ئۈچۈن باشقا ئادرېس بېكىتەلەيسىز.",
    basket_empty: "سېۋەت قۇرۇق",
    browse_products: "داۋاملىق سېتىۋېلىش",
    extra_shipping_count: "سىز {count} بوغچا تاپشۇرۇپ ئالىسىز.",
    select_location_error:
      "خەرىتە مال تاپشۇرۇۋالغان جاينى تېپىپ ، خەرىتىنىڭ ئوتتۇرىسىدىكى كۆرسەتكۈچنى چېكىپ ، تاپشۇرۇۋالغۇچىنىڭ ئېنىق ئادرېسىنى ئېنىقلاڭ.",

    billing_business_desc: "بۇ باج نومۇرى بار سودا ھېساباتى.",
    billing_personal_desc: "بۇ شەخسىي ھېسابات.",
    business_vat: {
      enter_details: "ھېسابات ئۇچۇرىنى كىرگۈزۈڭ",
      street_address: "كوچا ئادرېسى",
      number_hint: "ياۋروپا ئىتتىپاقى قوشۇلما قىممەت بېجىنى دەلىللەش ئۈچۈن دۆلەت ئالدى قوشۇمچىسىنى قوشۇڭ.",
      verification_details:
        "دەلىللەش جەريانىدا قوشۇلما قىممەت بېجى نومۇرىڭىز ۋە كارخانا ئۇچۇرىڭىز ياۋروپا ئىتتىپاقىنىڭ قوشۇلما قىممەت بېجى ئۇچۇر ئالماشتۇرۇش سىستېمىسى (VIES) غا يوللىنىدۇ.",
      verify: "قوشۇلما قىممەت بېجى نومۇرىنى دەلىللەش",
      complete_details: "دەلىللەش ئۈچۈن كارخانىڭىزنىڭ تىزىملاتقان نامى ۋە تولۇق ھېسابات ئادرېسىنى كىرگۈزۈڭ.",
      verified: "قوشۇلما قىممەت بېجى نومۇرى ۋە كارخانا ئۇچۇرى دەلىللەندى. بۇ زاكازغا ئادەتتىكى باج قائىدىلىرى قوللىنىلىدۇ.",
      reverse_charge: "قوشۇلما قىممەت بېجى دەلىللەندى. بۇ زاكازدىكى شەرتكە ئۇيغۇن تۈرلەرگە تەتۈر باج ھېسابلاش قوللىنىلىدۇ.",
      invalid: "قوشۇلما قىممەت بېجى نومۇرىنى دەلىللىگىلى بولمىدى. نومۇر ۋە دۆلەتنى تەكشۈرۈڭ. ئادەتتىكى باج قائىدىلىرى قوللىنىلىدۇ.",
      unavailable: "قوشۇلما قىممەت بېجىنى دەلىللەش ۋاقتىنچە ئىشلىمەيدۇ. ئادەتتىكى باج قائىدىلىرى قوللىنىلىدۇ.",
      identity_unconfirmed: "VIES بۇ كارخانا ئۇچۇرلىرىنى جەزملەشتۈرەلمىدى. تىزىملاتقان نامىڭىز ۋە ئادرېسىڭىزنى تەكشۈرۈڭ. ئادەتتىكى باج قائىدىلىرى قوللىنىلىدۇ.",
      not_eligible: "بۇ زاكاز ياۋروپا ئىتتىپاقى قوشۇلما قىممەت بېجى دەلىللىشىگە ماس كەلمەيدۇ. ئادەتتىكى باج قائىدىلىرى قوللىنىلىدۇ.",
      save_failed: "ھېسابات ئۆزگەرتىشلىرىڭىزنى ساقلىغىلى بولمىدى.",
      retry_save: "قايتا ساقلاش",
    },
    removed_items: {
      title: "بۇ زاكازغا كىرگۈزۈلمىگەن",
      hint: "ھارۋىڭىزدىكى قالغان تۈرلەرنى يەنىلا سېتىۋالالايسىز. ئورنىڭىز ياكى ئادرېسىڭىز خاتا بولسا تۈزىتىڭ، شۇنىڭ بىلەن تۈر ھارۋىڭىزغا قايتىپ كېلىدۇ.",
    },

    no_billing_title: "تالون يوق",
    no_billing_desc: "ھېسابات ئادرېسىنى بوش قويۇڭ.",

    can_pay_cod_message:"بۇ زاكاز ئۈچۈن تاپشۇرۇپ ئالغاندا نەق پۇل تۆلىيەلەيسىز.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "دانە",
    lead_unit: "سائەت",
    count_input: "ساناپ بېقىڭ",
    edit_add_ons: "قوشۇمچە تاللانمىلارنى تەھرىرلەش",

    price_changed: "باھا ئۆزگەردى. يېڭى باھا:",
    offer: "{count} دانە تۈرنى {percent}% ئېتىبار بىلەن ئېلىڭ",
    offer_free: "{count} دانە ھەقسىز ئېلىڭ",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "مېنىڭ ئادرېسلىرىم",
    subtitle:"ساقلانغان ئادرېسلىرىڭىزنى بۇ يەردە كۆرۈپ، يېڭىسىنى ئاسانلا قوشۇڭ.",
    new_action: "يېڭى ئادرېس",
    receiver: "تاپشۇرۇۋالغۇچى",
    address: "ئادرېس",
    building_no: "نومۇر تاختىسى",
    building_unit: "بىرلىك",
    postcode: "پوچتا نومۇرى",
    tel: "تېلېفون",
    description: "دىققەت",

    map: {
      title: "مېنىڭ ئادرېسلىرىم",
      confirm: "ئادرېسنى تىزىملاش",
      address_type: "ئادرېس",
      receptor_type: "تاپشۇرۇۋالغۇچى",
    },
    add_dialog: {
      title: "يېڭى ئادرېس ئىسمى",
      message: "يېڭى ئادرېس ئۈچۈن تېما كىرگۈزۈڭ.",
      address_name_input: "ئادرېس (تەلەپ)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "تەلەپلەرنى قايتۇرۇش",
    subtitle:"قايتۇرۇش تەلەپلىرىڭىزنى بۇ يەردە كۆرۈڭ. قايتۇرۇش سىياسىتى بار بۇيۇملار ئۈچۈن زاكاز بېتىدە قايتۇرۇش تەلىپىنى يوللىيالايسىز.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "ئارزۇ تىزىملىكى",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "مېنىڭ باھالىرىم",
    first_post: "بىرىنچى يازما",
    last_edit: "ئاخىرقى تەھرىر",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "مېنىڭ سوۋغات كارتىلىرىم",
    add_action: "كارتا قوشۇڭ",
    add_card_dialog: {
      title: "سوۋغات كارتىسى قوشۇڭ",
      message:
        "كارتا نومۇرى ۋە بىخەتەرلىك كودىنى كىرگۈزۈڭ. ھېساباتىڭىزغا سوۋغات كارتىسى قوشۇلىدۇ.",
      card_number_input: "كارتا نومۇرى",
      info: "ئەسكەرتىش: دۇكاندىن سېتىۋالغاندا سىزگە سوۋغات كارتىسى ئارقىلىق پۇل تۆلەش تالونى كۆرسىتىلىدۇ. بۇ تاللاشنى تاللىسىڭىز ، تولۇقلىما پۇلىڭىزنىڭ سوممىسى زاكاز سوممىسىدىن تۇتۇپ قېلىنىدۇ.",
      add_action: "كارتا تىزىملاش",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "مەھسۇلاتنى سېلىشتۇرۇش",
    action_button: "سېلىشتۇرۇش",

    /** {@see SComparisonList} **/
    list: {
      no_data: "سېلىشتۇرۇش تىزىملىكىگە ھېچقانداق مەھسۇلات قوشۇلمىدى.",
      price: "باھاسى",
      type: "تىپ",
      brand: "ماركا",
      warranty: "كېپىللىك",
      variants_comparison: "مەھسۇلاتنىڭ ۋارىيانتلىرىنى سېلىشتۇرۇڭ",
      spec: "تېخنىكىلىق ئۆلچەم",
      pros: "ئەۋزەللىكلەر",
      cons: "كەمچىلىكلەر",
      user_review: "ئىشلەتكۈچى ئىنكاسلىرى",
      rating: "باھا",
      rating_count: "باھا سانى",
      info: "تۆۋەندىكى ئۇلىنىشنى ئەۋەتىش ئارقىلىق بۇ مەھسۇلات سېلىشتۇرۇش جەدۋىلىنى دوستلىرىڭىز بىلەن ئورتاقلىشالايسىز ياكى كېيىن بۇ ئۇلىنىشنى ساقلاش ئارقىلىق زىيارەت قىلالايسىز.",
      copy_action: "سېلىشتۇرۇش ئۇلانمىسىنى كۆچۈرۈڭ",
      check_list: ["ھەئە", "بار"],
      cross_list: ["ياق", "بولدى"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "پەقەت ئەسلى نۇسخىسى",
    only_has_discount: "پەقەت ئېتىبار قىلىنغان",
    price_range: "باھا دائىرىسى",
    brands: "ماركا",
    main_shop_page: "ئاساسلىق بەتنى ساقلاڭ",
    home: "ئۆي",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "ھۆرمەتلىك {user}، سىز بۇ مەھسۇلاتنى سېتىۋالدىڭىز. بۇ مەھسۇلات ھەققىدە قانداق ئويلايسىز؟",
    notification: {
      title: "مۇبارەك بولسۇن",
      message: "باھايىڭىز خاتىرىلەندى.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "بىلوگ",
    add_new_blog: "يېڭى بىلوگ",
    popular: "ئاممىباب",
    topics: "تېما",
    suggestions: "تەكلىپ",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "بىز ھەققىدە",
    terms: "ئىشلىتىش شەرتلىرى",
    privacy: "مەخپىيەتلىك تۈزۈمى",
    contact_us: "بىز بىلەن ئالاقىلىشىڭ",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "بىز بىلەن ئالاقىلىشىڭ",
    name: "ئىسمى",
    email: "ئېلخەت",
    phone: "تېلېفون",
    message: "ئۇچۇر",
    notifications: {
      success: "ئۇچۇرىڭىز ئەۋەتىلدى.",
    },
    submitted_title: "بىزگە يېتىپ كەلگەنلىكىڭىزگە رەھمەت!",
    submitted_message:
      "بىز بىلەن ئالاقىلاشقان ۋاقتىڭىزدىن مىننەتدارمىز. ئۇچۇرىڭىز تاپشۇرۇۋېلىندى ، گۇرۇپپىمىز ھازىر ئۇنى تەكشۈرۈۋاتىدۇ. بىز بالدۇرراق جاۋاب قايتۇرىمىز ، بۇ ۋاقىتتىكى سەۋرچانلىقىڭىزغا رەھمەت. قىزىقىشىڭىز ۋە ئىنكاسىڭىز بىز ئۈچۈن مۇھىم ، بىز سىزنى ئەڭ ياخشى قوللاشقا ۋەدە بېرىمىز.",
  },
  store_chat: {
    title: "پاراڭ",
    open_chat: "بىز بىلەن پاراڭلىشىڭ",
    close: "پاراڭنى تاقاش",
    write: "ئۇچۇر يېزىڭ",
    photo: "رەسىم قوشۇش",
    photo_sign_in: "رەسىم قوشۇش ئۈچۈن كىرىڭ",
    photo_invalid: "5 MB تىن ئاشمايدىغان PNG، JPEG ياكى WebP رەسىم تاللاڭ.",
    photo_label: "رەسىم",
    remove_photo: "رەسىمنى ئۆچۈرۈش",
    emoji: "ئىموجى",
    hello: "ياخشىمۇسىز، {name}،",
    hello_guest: "ياخشىمۇسىز،",
    help: "قانداق ياردەم قىلالايمىز؟",
    open: "ھازىر ئوچۇق",
    open_until: "ھازىر ئوچۇق، تاقىلىش ۋاقتى: {time}",
    closed: "ھازىر تاقاق",
    closed_until: "تاقاق، ئېچىلىش ۋاقتى: {time}",
    back_at: "قايتىپ كېلىمىز: {time}",
    day_time: "{day} سائەت {time}",
    answer_minutes: "ئادەتتە بىر نەچچە مىنۇتتا جاۋاب بېرىمىز",
    answer_hours: "ئادەتتە بىر سائەت ئىچىدە جاۋاب بېرىمىز | ئادەتتە {count} سائەت ئىچىدە جاۋاب بېرىمىز",
    answer_days: "ئادەتتە بىر كۈن ئىچىدە جاۋاب بېرىمىز | ئادەتتە {count} كۈن ئىچىدە جاۋاب بېرىمىز",
    answer_morning: "ئەتىگەندە جاۋاب بېرىمىز",
    answer_open: "قايتا ئېچىلغاندا جاۋاب بېرىمىز",
    team: "بۇ يەردە جاۋاب بېرىدىغان: {names} | بۇ يەردە جاۋاب بېرىدىغانلار: {names}",
    answered: "{name} سىزگە جاۋاب يازدى",
    typing: "يېزىۋاتىدۇ…",
    from: "{name}، {shop}",
    about: "تېما: {name}",
    this_product: "بۇ مەھسۇلات",
    order: "زاكاز {code}",
    quick: "تېز جاۋابلار",
    conversations: "پاراڭلىرىڭىز",
    sign_in: "كىرىش",
    sign_in_help: "پاراڭ ۋە زاكازلىرىڭىزنى كۆرۈڭ",
    fresh: "يېڭى پاراڭ",
    start: "يېڭى پاراڭ باشلاش",
    end: "پاراڭنى ئاخىرلاشتۇرۇش",
    ended: "پاراڭ ئاخىرلاشتى: {day}",
    rate: "مۇلازىمىتىمىز قانداق بولدى؟",
    rate_help: "باھايىڭىزنى {name} ۋە گۇرۇپپا كۆرىدۇ.",
    rate_help_team: "باھايىڭىزنى گۇرۇپپىمىز كۆرىدۇ.",
    thanks: "رەھمەت!",
    rate_1: "ناچار",
    rate_2: "ئاجىز",
    rate_3: "ئوتتۇراھال",
    rate_4: "ياخشى",
    rate_5: "ئەلا",
    where: "جاۋابنى نەگە ئەۋەتەيلى؟",
    where_help: "جاۋابىمىز بۇ يەرگە ۋە ئېلخەت ئارقىلىق كېلىدۇ.",
    name: "ئىسمىڭىز",
    send_message: "ئۇچۇر ئەۋەتىش",
    sent_title: "ئۇچۇر ئەۋەتىلدى",
    away: "ھازىر تاقاقمىز. جاۋابىمىز ئېلخەت ئارقىلىقمۇ كېلىدۇ.",
    away_until: "ھازىر تاقاقمىز، ئېچىلىش ۋاقتى: {time}. جاۋابىمىز ئېلخەت ئارقىلىقمۇ كېلىدۇ.",
    sent: "ئەۋەتىلدى",
    not_sent: "ئەۋەتىلمىدى",
    retry: "قايتا سىناش",
    copy_code: "كودنى كۆچۈرۈش",
    off: "ئېتىبار",
    use_in_cart: "ھارۋىدا ئىشلىتىش",
    used: "ھارۋىڭىزدا ئىشلىتىلدى",
    cart_empty: "ئاۋۋال ھارۋىغا مەھسۇلات قوشۇڭ، ئاندىن بۇ كودنى ئىشلىتىڭ.",
    from_price: "ئەڭ ئاز {price}",
    up_to: "ئەڭ كۆپ {price}",
    until: "ئاخىرقى مۆھلەت: {date}",
    gift_card: "سوۋغات كارتىسى",
    gift_added: "ھېساباتىڭىزغا قوشۇلدى",
    gift_cards: "سوۋغات كارتىلىرىمنى كۆرۈش",
    in_cart: "ھارۋىڭىزدا",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "چىقىم جەزملەشتۈرۈش",
      payment_success: "پۇل تۆلەش تاماملاندى.",
      buy_title: "سېتىۋېلىش",
      pay_by_giftcards: "زاكازڭىز سوۋغات كارتىسى بىلەن تۆلەندى.",
      free_order: "زاكازڭىز ھەقسىز.",
      pay_by_cod: "مال تاپشۇرۇۋالغاندا نەق پۇل سۈپىتىدە زاكازڭىز قوشۇلدى.",
      pay_by_dir:
        "زاكازڭىز مۇۋەپپەقىيەتلىك قوشۇلدى. ھازىر بىۋاسىتە پۇل يۆتكەش ئارقىلىق پۇل تۆلىسىڭىز ، ئاندىن پۇل تاپشۇرۇش تالونىنى زاكاز بېتىگە يۈكلىسىڭىز بولىدۇ.",
      pay_title: "چىقىم قىلىش",
      qr_code_payment: "ھەق تۆلەش QR كود ئادرېسى قۇرۇلدى.",
      connecting_to_online_gateway: "توردا پۇل تۆلەش ئېغىزىغا ئۇلىنىش.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "باشلىنىشقا قالدى",
    title_between_start_end: "ئاخىرىغىچە قالدى",
    title_after_end: "تاماملاندى",
    title_no_start_end: "ۋاقىت بولمىسا!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "ھەر بىر زاكازدىن بىر سوۋغات تاپشۇرۇۋالالايسىز.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "كوپون تاللاش",
    coupon_code: "كوپون كودى",
    add_coupon: "تالون قوشۇڭ",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "ئۆرۈك شەكلى قوزغىتىلمىغان!",
    last_update: "ئاخىرقى يېڭىلاش:",
    step1:
      "1. زاكاز قىلماقچى بولغان مەھسۇلاتنىڭ ئىسمى ۋە تەپسىلاتلىرىنى كىرگۈزۈپ «قوشۇش» كۇنۇپكىسىنى بېسىڭ.",
    title_plc: "مەھسۇلاتنىڭ نامىنى كىرگۈزۈڭ.",
    description_plc: "تېخىمۇ كۆپ مەھسۇلات چۈشەندۈرۈشىڭىز بارمۇ؟",
    link_plc: "بۇ مەھسۇلاتقا ئۇلىنىشىڭىز بارمۇ؟",
    image: "مەھسۇلات رەسىمى",
    image_msg: "ئەگەر لازىم بولسا مەھسۇلات رەسىمىنى ئەۋەتەلەيسىز.",
    add_item: "تۈر قوشۇڭ",
    items_list: "تەلەپ قىلىنغان مەھسۇلاتلارنىڭ تىزىملىكى",
    currency_msg: "سىز چوقۇم بۇ پۇل بىلەن بۇ زاكازنىڭ سوممىسىنى تۆلىشىڭىز كېرەك.",
    step2:
      "2. لازىملىق بارلىق نەرسىلەرنى قوشقاندىن كېيىن ، زاكازنى تەكشۈرۈش تەلەپ قىلىش كۇنۇپكىسىنى بېسىڭ. بۇ باسقۇچتا بىز زاكازنى كۆرۈپ چىقىمىز ھەمدە باھاسى ھەققىدە سىزگە خەۋەر قىلىمىز. بۇ ئۇلىنىشنى چەكسىڭىز ، باھا ۋە پۇل تۆلەش ئۇلانمىسىنى كۆرەلەيسىز.",
    order_action: "تىزىملىتىش",
    show_all: "ھەممىنى كۆرسەت",
    show_accepted: "جەزملەشتۈرۈلگەن تۈرلەرنى كۆرسىتىش",
    last_orders: "يېقىنقى زاكازلىرىڭىزنىڭ تىزىملىكى",
    pending_status: "تەكشۈرۈلۈۋاتىدۇ",
    check_now: "تەرتىپنى تەكشۈرۈڭ",
    add_new_order: "يېڭى زاكاز قىلىڭ",
    pay_online: "توردا پۇل تۆلەڭ",
    pricing_not_completed_message:
      "زاكازڭىز تەكشۈرۈلۈۋاتىدۇ. زاكازڭىز پات يېقىندا تەكشۈرۈلۈپ باھالىنىدۇ ، زاكازنى تۆلىيەلەيسىز.",

    select_address_message:
      "ئادرېسىڭىزنى كىرگۈزۈڭ ، ئاندىن زاكازنى تاپشۇرسىڭىز بولىدۇ.",

    delete_item_dialog: {
      title: "مال ھارۋىسىدىكى نەرسىلەرنى ئېلىڭ",
      message: "بۇ نەرسىنى ھارۋىدىن ئۆچۈرمەكچىمۇ؟",
      action: "ھەئە ، ئۆچۈرۈڭ",
    },

    notifications: {
      order_success: "زاكازڭىز مۇۋەپپەقىيەتلىك قويۇلدى.",
      delete_success: "تۈر ئۆچۈرۈلدى.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "زاكاز قۇرۇش",
    message:
      "مەھسۇلات كودىنى سايىلەش ئارقىلىق سېتىۋالماقچى بولغان مەھسۇلاتلارنىڭ تىزىملىكىنى تۈزۈڭ.",

    currency_msg: "سىز تۆلىمەكچى بولغان پۇل.",
    order_action: "چىقىم قىلىش",
    add_new_order: "يېڭى تەرتىپ",
    continue_order: "تەرتىپنى داۋاملاشتۇرۇڭ",

    delete_item_dialog: {
      title: "مال ھارۋىسىدىكى نەرسىلەرنى ئېلىڭ",
      message: "بۇ نەرسىنى ھارۋىدىن ئۆچۈرمەكچىمۇ؟",
      action: "ھەئە ، ئۆچۈرۈڭ",
    },
    notifications: {
      order_success: "زاكازڭىز مۇۋەپپەقىيەتلىك قويۇلدى.",
      delete_success: "تۈر ئۆچۈرۈلدى.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "ھەق تاپشۇرۇش تالونىنىڭ رەسىمىنى يۈكلەڭ.",
    upload_payment_receipt_done:
      "✔ تالون رەسىمىنى ئاللىقاچان يۈكلىدىڭىز، تەستىقىمىزنى كۈتۈڭ. ئۆزگەرتىش كېرەك بولسا، ئالدىنقى رەسىمنى يېڭىسى بىلەن ئالماشتۇرالايسىز.",
    public_form_title: "پۇل يۆتكەشتىكى ھېسابات ئۇچۇرلىرى",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "قىلىشقا تېگىشلىك ئىشلار تىزىملىكى",
      message: "قىلماقچى بولغان خىزمەتنىڭ ماۋزۇسىنى بەلگىلەڭ ھەمدە سېتىۋالغۇچىغا ئۇنىڭ قانچىلىك ئىلگىرىلىگەنلىكىنى بىلدۈرۈڭ.",
    },
    booking: {
      title: "زاكاز قىلىش / زاكاس قىلىش",
      message: "بۇ زاكاز بەلگىلەنگەن ۋاقىتتا بىر تەرەپ قىلىنىدۇ ، خېرىدار خالىغان ۋاقىتنى تاللىدى ، ئەگەر سىز تاللانغان مەزگىلدە ئۆزگەرتىش ئېلىپ بارماقچى بولسىڭىز ، خېرىدارغا خەۋەر قىلىڭ.",

      selected_checkin: "خېرىدار تەرىپىدىن تاللانغان تەكشۈرۈش",
      selected_checkout: "خېرىدار تەرىپىدىن تاللانغان تەكشۈرۈش",
      change_days_question:
        "خېرىدار تاللانغان كۈنلەردە ئۆزگەرتىش كېرەكمۇ؟",
      show_calendar: "زاكاز كالېندارىنى كۆرسەت",
    },
    pricing: {
      title: "باھا",
      message: "بۇ مۇلازىمەت ئۈچۈن قانچىلىك ھەق ئالىسىز؟",
    },
    subscription: {
      title: "مۇشتەرى بولۇش",
      message:
        "كۈندىلىك مۇلازىمەتنى سېتىۋېلىش ئارقىلىق مۇشتەرى بولۇش مۇددىتىنى تاللىيالايسىز. سىز كىرگۈزگەن كۆڭۈلدىكى قىممەتنى ئۆزگەرتمەكچى بولسىڭىز سېتىۋالغۇچىغا خەۋەر قىلىڭ.",
      duration: "مۇشتەرى بولۇش مۇددىتى",
    },
    charge: {
      title: "ھەق ئېلىش",
      message:
        "بۇ تۈر ئۈچۈن ھەق بەلگىلىدىڭىز. خېرىدار سېتىۋالغان بۇيۇمنىڭ ھەق سوممىسىنى ئۆزگەرتەلەيسىز.",
      charge: "ھەق ئېلىش",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "زىيارەتنى تەكشۈرۈشنى ساقلاۋاتىدۇ ...",
    no_access_message:
      "ئەپسۇسكى، دۇكىنىمىزغا كىرىش ھوقۇقىڭىز يوق. <br/>بىز بىلەن ئالاقىلىشىڭ.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "ئورتاقلىشىش تەرتىپى",
    title: "بۇ بۇيرۇقنى باشقىلار بىلەن ئورتاقلىشىڭ.",
    message:
      "ئۇ بىخەتەر ئۇلىنىش ، پەقەت ئۆزىڭىز بىلىدىغان كىشىلەر بىلەن ئورتاقلىشىڭ. بۇ ئۇلىنىش بارلارنىڭ ھەممىسى سىزنىڭ زاكاسلىرىڭىزنى كۆپەيتىپ ، تاللانغان ئادرېسنى كۆرەلەيدۇ. ئۇ سىزنىڭ ھازىرقى ھارۋىڭىزغا مۇناسىۋەتلىك ئۇچۇرلارنى ئۆز ئىچىگە ئالىدۇ.",
    valid_period: "بۇ ئۇلىنىش 48 سائەتتىن كېيىن توشىدۇ.",
    import_order_action: "زاكاز ئەكىرىش",
    retrieve_dialog_title: "تاشقى تەرتىپنى ئېلىڭ",
    address_included: "سېۋەت تۈرلىرىنى ئورتاقلىشىش + ئادرېس",
    address_excluded: "سېۋەت تۈرلىرىنىلا ھەمبەھىرلەڭ",
    shared_cart_title: "ھەمبەھىرلەنگەن ھارۋىڭىز",
    shared_cart_help: "بۇ مەھسۇلاتلارنى كۆرۈپ چىقىڭ، تەييار بولغاندا ھارۋىڭىزغا قوشۇڭ.",
    shared_cart_quantity: "سانى: {count}",
    shared_cart_action: "ھارۋامغا قوشۇش",
    shared_cart_added: "تۈرلەر ھارۋىڭىزغا قوشۇلدى",
    shared_cart_add_failed: "تۈرلەرنى قوشقىلى بولمىدى. قايتا سىناڭ.",
    shared_cart_unavailable: "بۇ ھارۋا ئۇلانمىسى ئىشلىمەيدۇ. دۇكاندىن سىزگە يېڭى ئۇلانما ئەۋەتىشنى سوراڭ.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "باھاسى",
    inventory: "كەشپىيات",
    discount: "ئېتىبار",
  },

  rating: {
    product_rating_message:
      "بۇ مەھسۇلات 5 يۇلتۇزدىن {rate} نومۇر ئالدى ۋە {rate_count} ئادەم تەرىپىدىن باھالاندى.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "ئىزدىنىش!",
      same_tags_subtitle: "تېخىمۇ كۆرۈنەرلىك مۇناسىۋەتلىك تۈرلەرنى تېپىڭ.",
      same_category_subtitle: "بۇ تۈردىكى تېخىمۇ كۆرۈنەرلىك تۈرلەرنى تېپىڭ.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product} بىلەن بىللە زاكاز قىلىڭ",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "{vendor} دۇكىنىنى كۆرۈش",
  },

  login: {
    welcome: "خۇش كەپسىز",
  },


};
