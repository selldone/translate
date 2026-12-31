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
    buy_in_store: "স্টোরে কিনুন",
    buy_handoff: "কেনাকাটা সম্পূর্ণ করতে স্টোরে যান।",
    open_image: "পণ্যের ছবি খুলুন",
    select_media: "মিডিয়া {number} নির্বাচন করুন",
    previous_media: "আগের মিডিয়া",
    next_media: "পরের মিডিয়া",
    price_unavailable: "দাম পাওয়া যাচ্ছে না",
    price_unavailable_help: "এই নির্বাচনের দাম পাওয়া যাচ্ছে না। বর্তমান দাম দেখতে স্টোর খুলুন।",
  },
  /** @see SShopProductRatingView **/
  surveys: ["খুব দরিদ্র", "দরিদ্র", "স্বাভাবিক", "ভাল", "চমৎকার"],

  /** @see SFooterSection **/
  footer: {
    map: "মানচিত্র",
    email: "ইমেইল",
    phone: "ফোন",
    address: "ঠিকানা",

    copyright:
      "শুধুমাত্র অ-বাণিজ্যিক উদ্দেশ্যে এবং উৎসের রেফারেন্সের জন্য সামগ্রীর ব্যবহার ({shop_title} এর সাথে লিঙ্ক)। সমস্ত অধিকার {shop_title}-এর কাছে সংরক্ষিত৷",
    powered_by: "দ্বারা চালিত",
    privacy: "গোপনীয়তা নীতি",
    term_of_use: "ব্যবহারের শর্তাবলী",
    shop_app_setting: "দোকান সেটিং এবং জিডিপিআর",

    dialog_setting: {
      title: "দোকান অ্যাপ্লিকেশন সেটিং",
      app_list: "অ্যাপ্লিকেশনের তালিকা",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "বিক্রি শেষ",
    review_unit: "পুনঃমূল্যায়ন",
    not_original: "আসল না",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "ছাঁকনি",
    native: {
      title: "অ্যাপ্লিকেশন লগইন",
      message:
        "এই অ্যাপটির জন্য আপনার স্টোর অ্যাকাউন্টের তথ্য অ্যাক্সেস করতে হবে। এর মধ্যে নাম, যোগাযোগ নম্বর, ঠিকানা, ইমেল, অর্ডার ইতিহাস, অর্ডার করা এবং এই দোকানে মন্তব্য পোস্ট করার অ্যাক্সেস অন্তর্ভুক্ত রয়েছে।",
      message_bold:
        "এই দোকানে প্রবেশ করতে অফিসিয়াল স্টোর অ্যাপ ব্যবহার করতে ভুলবেন না।",
    },
  },

  /** @see SortView **/
  sort: {
    title: "ক্রমানুসার",
    title_small: "ক্রমানুসার..",
    nothing: "কিছুই না",
    most_views: "সর্বাধিক দর্শন",
    most_likes: "সবচেয়ে জনপ্রিয়",
    most_recent: "নতুনতম",
    most_sell: "সেরা বিক্রয়",
    cheapest: "সবচেয়ে সস্তা",
    most_expensive: "সবচেয়ে ব্যয়বহুল",
    only_available: "পাওয়া যায়",
    view_mode: {
      normal: "স্বাভাবিক",
      grid: "গ্রিড",
      list: "তালিকা",
      insta: "ইন্সটা",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "নকল",
    action: "নিলাম",
    compare_limit: "10 আইটেম সীমা",
    compare_add: "তুলনা যোগ করুন",
    compare_be_in_list: "তুলনা তালিকা",

    type: "টাইপ",
    brand: "ব্র্যান্ড",
    category: "শ্রেণী",
    discount: "ছাড়",
    track_price: "ট্র্যাক মূল্য",
    waiting_for_auction: "নিলামের জন্য অপেক্ষা করছেন?",
    inform_auction: "নিলাম সম্পর্কে বলুন",
    return_in_days: "{days} দিনের ওয়ারেন্টি রিটার্ন",
    support24h7: "24 ঘন্টা 7 দিন সমর্থন",
    support_normal: "কাজের সময় সমর্থন",
    original_guarantee: "মূল গ্যারান্টি",
    cod_payment: "ক্যাশ অন ডেলিভারি সাপোর্ট",

    pros: "পেশাদার",
    cons: "কনস",

    external_link: "আরও পড়ুন",
    notifications: {
      congratulation: "অভিনন্দন",
      waiting_list_add_success:
        "এই পণ্যটি নিলাম হলে আমরা আপনাকে অবহিত করব।",
      waiting_list_delete_success: "আপনি নিলামের অপেক্ষমাণ তালিকা থেকে প্রস্থান করেছেন।",
    },

    offer_message: "এই আইটেমগুলির জন্য {min_quantity} কিনুন {percent}% ছাড়",
    up_to: "অর্ডার প্রতি {per_order}x পর্যন্ত",
    get_free: "স্বাধীন",
    get_off: "{percent}% ছাড় পান",
    select_a_vendor_message: "একটি বিক্রেতা নির্বাচন করুন.",
    product_description_header: "{product} পরিচয় করিয়ে দেওয়া হচ্ছে",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "বিলযোগ্য পরিমাণ · {count} {unit}",
    estimated_total: "আনুমানিক মোট",
    enter_area: "প্রস্থ ও দৈর্ঘ্য লিখুন",
    enter_volume: "প্রস্থ, দৈর্ঘ্য ও উচ্চতা লিখুন",
    check_dimensions: "চিহ্নিত মাপগুলো যাচাই করুন",
    minimum_size: "ন্যূনতম বিলিং · {count} {unit}",
    invalid_dimension: "{range} {unit} লিখুন",
    min_dimension: "কমপক্ষে {min} {unit}",
    max_dimension: "সর্বোচ্চ {max} {unit}",
    size_unavailable: "এই মাপটি উপলভ্য পরিমাণের বাইরে। মাপগুলো যাচাই করুন।",
    update_size: "কার্টে মাপ আপডেট করুন",
    waiting_for_availability: "প্রাপ্যতা জন্য অপেক্ষা",
    inform_me_when_available: "এই জন্য অপেক্ষা?",
    pay_buy: "পে এবং কিনুন",
    quantity: "গণনা",
    quantity_in_basket: "কার্টে আইটেম",
    count_unit: "এক্স",
    remove: "অপসারণ",
    add_to_basket: "কার্টে যোগ করুন",
    buy: "কেনা",
    subscribe_now: "এখন সাবস্ক্রাইব করুন",
    unsubscribe: "সদস্যতা ত্যাগ করুন",
    select_a_subscription_plan: "প্রথমে একটি পরিকল্পনা নির্বাচন করুন!",
    manage_subscriptions: "সাবস্ক্রিপশন পরিচালনা",
    notifications: {
      inform_add_success: "এটি উপলব্ধ হলে আমরা আপনাকে জানাব৷",
      inform_remove_success: "আপনাকে অপেক্ষমাণ তালিকা থেকে বাদ দেওয়া হয়েছে।",
    },
    zip_pin_input: "পোস্টাল কোড / PIN",
    zip_pin_not_available_msg: "এই অবস্থানে উপলভ্য নয়!",
    zip_pin_placeholder: "পোস্টাল/PIN কোড নির্বাচন করুন...",
    sales_location: "আপনি কোথা থেকে কিনছেন?",
    sales_location_country: "দেশ",
    sales_location_state: "রাজ্য বা অঞ্চল",
    sales_location_postal: "জিপ বা পোস্টাল কোড",
    sales_location_use: "এই অবস্থান ব্যবহার করুন",
    sales_location_saved: "অবস্থান নির্বাচিত",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "বিবরণ",
    spec: "স্পেসিফিকেশন",
    comments: "রিভিউ",
    price: "দাম",
    rate: "রেটিং",
    comment: "মন্তব্য",
    warranty: "ওয়ারেন্টি",
    return_policy: "প্রত্যাবর্তন নীতিমালা",
    guide: "গাইড",
    shipping: "শিপিং",
    related_products_title: "আপনার এগুলিও ভালো লাগতে পারে",
    related_categories_title: "সংগ্রহে আবিষ্কার করুন",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "অর্ডার ইতিহাস",
      profile: "আমার প্রোফাইল",
      favorites: "প্রিয় আইটেম",
      gift_cards: "উপহার কার্ড",
      return_requests: "ফেরত আদেশ",
      basket: "বাজারের ব্যাগ",
    },
    user_menu: {
      my_shops: "আমার দোকান",
      go_to_admin: "{shop_name} পরিচালনা করুন",
      exit_from: "লগ আউট {shop_name}",
      logout_failed: "লগ আউট করা যায়নি। আবার চেষ্টা করুন।",
      chips: "{chips} চিপস",
    },
    login_to_shop: "স্টোরে লগইন করুন",
    login_to_shop_short: "প্রবেশ করুন",
    item_in_basket_message: "{count} এই আইটেমটি আপনার কার্টে আছে।",
    search_title: "দোকানে খুঁজুন {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "কার্ট",
    basket_is_empty: "তোমার থলে তো খালি.",
    total_price: "মোট",
    view_basket: "আপনার কার্ট",
    more: "আরো...",
    accept_and_pay: "চেকআউট",
    items: "আইটেম(গুলি)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "প্রত্যাখ্যাত",
    table: {
      code: "অর্ডার কোড",
      reserved: "তারিখ",
      delivery_state: "ডেলিভারির অবস্থা",
      price: "মোট দাম",
      status: "লেনদেনের অবস্থা",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "অর্ডার কোড",
      items: "আইটেম",
      reserved: "তারিখ",
      delivery_state: "সর্বশেষ অবস্থা",
      price: "মোট দাম",
      status: "লেনদেনের অবস্থা",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "উপহার কার্ড",
      comments: "মন্তব্য",
      favorites: "প্রিয়",
      return_requests: "রিটার্নস",
      addresses: "ঠিকানা",
      profile: "প্রোফাইল",
      orders: "আদেশ",
      wallets: "ওয়ালেট",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "আমার ওয়ালেটসমূহ",
    subtitle: "আপনি যোগ্য হলে এবং কোনো ক্যাশব্যাক প্রোগ্রাম সক্রিয় থাকলে, আপনার অর্ডারের একটি অংশ আপনার ওয়ালেটে জমা হবে। আপনি এই অর্থ পরবর্তী কেনাকাটায় ব্যবহার করতে পারবেন।"
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"আমার ওয়ালেট ব্যালেন্স",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "অর্ডার",

    hero: {
      placed: "{date} তারিখে অর্ডার করা হয়েছে",
      items: "{count}টি আইটেম | {count}টি আইটেম",
      track: "প্যাকেজ ট্র্যাক করুন",
      cancel_countdown: "এই অর্ডার বাতিল হতে বাকি সময়:",
      pay: { title: "আপনার পেমেন্ট সম্পূর্ণ করুন", lead: "আপনার অর্ডার সংরক্ষিত হয়েছে। এখনই পেমেন্ট করুন, আমরা এটি বিক্রেতার কাছে পাঠিয়ে দেব।" },
      review: { title: "অর্ডার পাওয়া গেছে", lead: "বিক্রেতা আপনার অর্ডার পর্যালোচনা করছেন এবং শীঘ্রই নিশ্চিত করবেন।" },
      confirmed: { title: "অর্ডার নিশ্চিত হয়েছে", lead: "বিক্রেতা আপনার অর্ডার নিশ্চিত করেছেন এবং এটি প্রস্তুত করা শুরু করবেন।" },
      preparing: { title: "আপনার অর্ডার প্রস্তুত করা হচ্ছে", lead: "বিক্রেতা আপনার অর্ডার প্রস্তুত করছেন।" },
      sent: { title: "আপনার কাছে আসছে", lead: "আপনার অর্ডার পাঠানো হয়েছে। নিচের ট্র্যাকিং তথ্য দিয়ে এটি অনুসরণ করুন।" },
      pickup: { title: "পিকআপের জন্য প্রস্তুত", lead: "আপনার অর্ডার পিকআপ পয়েন্টে আপনার জন্য অপেক্ষা করছে।" },
      pickup_action: "পিকআপের বিবরণ",
      delivered: {
        title: "ডেলিভারি হয়েছে",
        lead: "আপনার অর্ডার সম্পূর্ণ হয়েছে। কেনাকাটার জন্য ধন্যবাদ।",
        lead_dated: "আপনার অর্ডার {date} তারিখে ডেলিভারি হয়েছে।",
        lead_return: "যোগ্য আইটেমগুলো {date} পর্যন্ত ফেরত দেওয়া যাবে।",
      },
      cancelled: { title: "অর্ডার বাতিল হয়েছে", lead: "এই অর্ডারটি বাতিল করা হয়েছে।" },
    },

    credit_notes: {
      title: "ক্রেডিট নোট",
      invoice: "মূল ইনভয়েস",
      issued: "{date} তারিখে ইস্যু করা",
      full: "সম্পূর্ণ রিফান্ড",
      partial: "আংশিক রিফান্ড",
      preview: "PDF দেখুন",
      preview_named: "ক্রেডিট নোট {number}-এর PDF দেখুন",
      download: "PDF ডাউনলোড করুন",
      download_named: "ক্রেডিট নোট {number}-এর PDF ডাউনলোড করুন",
      unavailable: "ক্রেডিট নোট লোড করা যায়নি।",
      denied: "এই অর্ডার অ্যাক্সেসে ক্রেডিট নোট দেখা যাবে না।",
      pdf_unavailable: "এই PDF খোলা যায়নি। আবার চেষ্টা করুন।",
      retry: "আবার চেষ্টা করুন",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "অর্থপ্রদান",
      payment_waiting: "টাকা প্রদানের জন্য অপেক্ষা করছি",
      payment_completed: "পেড",
      table: {
        title: "শিরোনাম",
        amount: "পরিমাণ",
        description: "বর্ণনা",
      },
      total_payment: "পরিমাণ অর্থ প্রদান করা",
      discount: "ছাড়",
      discount_code: "মূল্যহ্রাসের কোড",
      delivery_fee: "প্রদান খরচ",
      delivery_fee_after: "কোনো ডেলিভারি দেওয়া হয়নি",

      total_price: "মোট আইটেম মূল্য",
      total_items_discount: "আইটেম ডিসকাউন্ট",
      total_price_after_offers: "অফার আবেদন করার পর মোট",
      total_order_price_before_tax: "প্রি-ট্যাক্স মোট মূল্য",

      buyer_payment: "ক্রেতা প্রদানের পরিমাণ",

      payment_is_in_require_capture_message:
        "আমরা আপনার পেমেন্ট পেয়েছি, কিন্তু এটি এখনও ক্যাপচার করা হয়নি।",
      settle_the_earlier_bill_first: "আগের বিলটি আগে পরিশোধ করুন!",
      total: "মোট",
      invoice_pdf: "ইনভয়েস ডাউনলোড করুন (PDF)",
      details: "পেমেন্টের বিবরণ",
      subscribed: "সাবস্ক্রিপশন সক্রিয়",
      unsubscribed: "সাবস্ক্রিপশন বাতিল",
      not_paid_yet: "এখনও পেমেন্ট হয়নি",
      cash_review_pending: "নগদ অর্থপ্রদান যাচাই করা হচ্ছে",
      by_subscription: "সাবস্ক্রিপশনের মাধ্যমে",
      portal: "সাবস্ক্রিপশন পরিচালনা করুন",
      portal_note: "বিলিং ইতিহাস, বর্তমান প্ল্যান এবং সংরক্ষিত পেমেন্ট পদ্ধতি।",
    },
    billing: {
      title: "বিলিংয়ের বিবরণ",
      tax_id: "ট্যাক্স আইডি",
    },
    chat: {
      empty: "এই অর্ডার নিয়ে প্রশ্ন আছে? এখানে বিক্রেতাকে মেসেজ করুন।",
      placeholder: "বিক্রেতাকে একটি মেসেজ লিখুন",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "গ্রাহক উপস্থিত হননি",
      your_timezone: "আপনার সময় অঞ্চল",
      provider_time: "সেবাদাতার স্থানীয় সময়",
      add_to_calendar: "ক্যালেন্ডারে যোগ করুন",
      appointment_reminder: "অ্যাপয়েন্টমেন্টের এক ঘণ্টা আগে আমাকে ইমেল করুন",
      title: "সেবার অগ্রগতি",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "ফেরতের অনুরোধ",
    },
    files: {
      scan_note: "ডাউনলোড করা ফাইল খোলার আগে আপনার অ্যান্টিভাইরাস দিয়ে স্ক্যান করুন।",
      count: "{count}টি ফাইল | {count}টি ফাইল",
      contact: "দোকানে যোগাযোগ করুন",
      paused: "ডাউনলোড সাময়িকভাবে বন্ধ আছে।",
      paused_until: "{date} পর্যন্ত ডাউনলোড বন্ধ আছে।",
      paused_note: "আপনার ফাইল নিরাপদ আছে এবং অর্ডারটি আপনার অ্যাকাউন্টে থাকবে। দোকানে যোগাযোগ করুন।",
      paused_until_note: "দোকানের ডাউনলোডের সীমা আপাতত শেষ হয়ে গেছে। আপনার ফাইল নিরাপদ আছে এবং অর্ডারটি আপনার অ্যাকাউন্টে থাকবে। ফাইলটি আগে দরকার হলে দোকানে যোগাযোগ করুন।",
      paused_list_note: "ফাইলটি আগে দরকার হলে দোকানে যোগাযোগ করুন।",
      gone: "এই ফাইলটি আর পাওয়া যাচ্ছে না।",
      gone_note: "দোকানে যোগাযোগ করুন। আপনার অর্ডার ও এর রসিদ আপনার অ্যাকাউন্টে থাকবে।",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "অর্ডার প্রত্যাহার",
      withdrawn: "এই অর্ডারটি প্রত্যাহার করা হয়েছে।",
      until: "আপনি {date} পর্যন্ত এই অর্ডার প্রত্যাহার করতে পারবেন।",
      expired: "এই অর্ডার প্রত্যাহারের সময়সীমা শেষ হয়ে গেছে।",
      expired_on: "এই অর্ডার প্রত্যাহারের সময়সীমা {date} তারিখে শেষ হয়েছে।",
      no_auto_refund:
        "এই পেমেন্ট পদ্ধতিতে স্বয়ংক্রিয় রিফান্ড সমর্থিত নয়। অনুগ্রহ করে বিক্রেতার সাথে যোগাযোগ করুন।",
      action: "অর্ডার প্রত্যাহার করুন",
      confirm_title: "অর্ডার প্রত্যাহার নিশ্চিত করুন",
      confirm_message:
        "এর মাধ্যমে পরিশোধিত অর্থের সম্পূর্ণ স্বয়ংক্রিয় রিফান্ডের অনুরোধ করা হবে। অর্ডারটি পাঠানো না হয়ে থাকলে এটি স্বয়ংক্রিয়ভাবে বাতিল হয়ে যাবে।",
      confirm_check:
        "আমি নিশ্চিত করছি যে আমি এই অর্ডার প্রত্যাহার করে সম্পূর্ণ রিফান্ডের অনুরোধ করতে চাই।",
      confirm_action: "প্রত্যাহার নিশ্চিত করুন",
      submitted: "অর্ডার প্রত্যাহারের অনুরোধ জমা দেওয়া হয়েছে।",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "ডেলিভারি",
      subtitle: "ক্রেতার তথ্য",
      confirm_received_action: "পণ্য রসিদ নিশ্চিত করুন",
      confirm_received_info:
        "আপনি অর্ডার পেয়ে থাকলে নিশ্চিতকরণ বোতামে ক্লিক করুন। যদি প্রয়োজন হয়, আপনি নিশ্চিতকরণ পেলে আপনি একটি রেফারেল জমা দিতে সক্ষম হবেন।",
      confirm_title: "অর্ডার পেয়েছেন?",
      confirm_pickup_title: "অর্ডার সংগ্রহ করেছেন?",
      confirm_auto: "না হলে এটি {when} স্বয়ংক্রিয়ভাবে সম্পন্ন হবে।",
      Recipient: "প্রাপক",
      bill: "চালান",
      name: "নাম",
      tel: "ফোন",
      email: "ইমেইল",
      country: "দেশ",
      state: "রাষ্ট্র",
      city: "শহর",
      address: "ঠিকানা",
      building_no: "ভবন সংখ্যা",
      unit_no: "একক সংখ্যা",
      postal_code: "পোস্টকোড",
      description: "বর্ণনা",
      order_delivered: "অর্ডার ডেলিভারি করা হয়েছে।",
      delivery_time: "ডেলিভারি সময়",
      tracking_code: "ট্র্যাকিং কোড",
      tracking_url: "ট্র্যাকিং ইউআরএল",
      copy: "কপি করুন",
      copied: "কপি হয়েছে",
      track_carrier: "ক্যারিয়ারের সাইটে ট্র্যাক করুন",
      delivered_on: "{date} তারিখে ডেলিভারি হয়েছে।",
      picked_up_on: "{date} তারিখে সংগ্রহ করা হয়েছে।",
      cancelled_before_ship:
        "এই অর্ডারটি পাঠানোর আগেই বাতিল করা হয়েছে। কিছুই ডেলিভারি করা হবে না।",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "শিপমেন্টের আপডেট",
        pickup_title: "পিকআপের আপডেট",
        carrier: "শিপিং ক্যারিয়ার",
        service: "শিপিং সেবা",
        courier: "স্টোরের কুরিয়ার",
        store: "স্টোরের ডেলিভারি",
        call_courier: "কুরিয়ারকে কল করুন",
        waiting: "অর্ডার পাঠানো হলে ট্র্যাকিং আপডেট এখানে দেখা যাবে।",
        waiting_pickup:
          "আপনার অর্ডার পিকআপের জন্য প্রস্তুত হলে এখানে দেখতে পাবেন।",
        placed: "অর্ডার করা হয়েছে",
        scheduled: "ক্যারিয়ারের পিকআপ নির্ধারিত",
        sent_service: "{carrier}-এর কাছে হস্তান্তর করা হয়েছে",
        sent_courier: "কুরিয়ারের কাছে হস্তান্তর করা হয়েছে",
        sent_store: "{seller} পাঠিয়েছে",
        ready: "পিকআপের জন্য প্রস্তুত",
        ready_note: "আপনার অর্ডার পিকআপ পয়েন্টে আপনার জন্য অপেক্ষা করছে।",
        transit: "পথে আছে",
        transit_service:
          "{carrier} আপনার প্যাকেজ নিয়ে আসছে। ক্যারিয়ারের নতুন স্ক্যান এখানে দেখা যাবে।",
        transit_courier: "{carrier} আপনার অর্ডার নিয়ে পথে আছে।",
        transit_store:
          "{seller} নিজেই এই অর্ডার ডেলিভারি করে। এই পদ্ধতিতে লাইভ ট্র্যাকিং নেই।",
        scan: "ক্যারিয়ারের আপডেট",
        cod_paid: "ডেলিভারির সময় পেমেন্ট নেওয়া হয়েছে",
        delivered: "ডেলিভারি হয়েছে",
        delivered_note: "প্রাপকের কাছে হস্তান্তর করা হয়েছে",
        picked_up: "সংগ্রহ করা হয়েছে",
        picked_up_note: "পিকআপ পয়েন্ট থেকে সংগ্রহ করা হয়েছে",
        returned: "বিক্রেতার কাছে ফেরত পাঠানো হয়েছে",
        returned_note: "প্যাকেজটি ফেরত পাঠানো হয়েছে এবং আপনার কাছে পৌঁছায়নি।",
        canceled: "শিপমেন্ট বাতিল",
        canceled_note: "বিক্রেতা বা ক্যারিয়ার এই শিপমেন্ট বাতিল করেছে।",
        next_delivery: "ডেলিভারি",
        next_pickup: "পিকআপ",
      },

      notifications: {
        confirm_delivery: "আপনার অর্ডার নিশ্চিত করা হয়েছে.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "পণ্যের মৌলিকতার গ্যারান্টি",
      return: "প্রত্যাবর্তন",
      return_item: "আইটেম ফেরত দিন",
      customized: "কাস্টমাইজ করা",
      waiting_confirm: "বিক্রেতার কাছ থেকে এই আইটেমের নিশ্চিতকরণের অপেক্ষায়",
      returnable_until: "{date} পর্যন্ত ফেরতযোগ্য",
      return_requested: "ফেরতের অনুরোধ করা হয়েছে",
      view_request: "অনুরোধ দেখুন",
      table: {
        product: "পণ্যের নাম",
        count: "গণনা",
        unit_price: "একক দাম",
        total_price: "মোট দাম",
        discount: "ছাড়",
        final_price: "নির্দিষ্ট দাম",
        returned: "ফিরে এসেছে",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "প্রত্যাবর্তন",
    count_input: "ফেরত আইটেম সংখ্যা",
    count_input_message: "আপনি কত আইটেম ফেরত?",
    reason_input: "ফিরে আসার কারন",
    reason_input_message: "এই আইটেমটি ফেরত দেওয়ার কারণ নির্বাচন করুন।",
    note_input: "বর্ণনা",
    note_input_hint: "ফেরার কারণ বর্ণনা কর..",
    note_input_message:
      "প্রয়োজনে এই আইটেমটি ফেরত দেওয়ার কারণ বর্ণনা করুন।",
    media_message:
      "পণ্যের স্থিতির তথ্যের জন্য আরও ভাল সমর্থন পেতে আপনি এখানে পণ্যটির ছবি, অডিও বা ভিডিও আপলোড করতে পারেন। ফাইলটি নির্বাচন করা স্বয়ংক্রিয়ভাবে প্রেরণ এবং নিশ্চিত হবে।",
    video: "ভিডিও",
    voice: "ভয়েস",
    add_action: "ফেরত অনুরোধ পাঠান",
    notifications: "আপনার ফেরত অনুরোধ সফলভাবে নিবন্ধিত হয়েছে.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "অর্ডার",
    info: {
      title: "ভার্চুয়াল পণ্য কেনা",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "আমার ব্যক্তিগত তথ্য",
    name: "নাম",
    email: "ইমেইল",
    tel: "টেলিফোন",
    identity: "প্রমাণীকরণ",
    success_kyc: "KYC যাচাই করা হয়েছে",
    no_kyc: "KYC নেই",
    club: "ব্যবহারকারীর স্তর",
    subscription: "সংবাদ সাবস্ক্রিপশন",
    leave_shop: "এই দোকান ত্যাগ করুন এবং সমস্ত গ্রাহক স্তর সরান",
    leave_shop_action: "দোকান ছেড়ে দিন",
    edit_personal_info: "ব্যক্তিগত তথ্য সম্পাদনা করুন",
    leave_dialog: {
      title: "দোকান ছেড়ে দিন",
      message:
        "এই দোকানে সদস্যতা ত্যাগ করা আপনার অর্ডার তথ্য এবং রেকর্ড মুছে যাবে না.",
      action: "ছেড়ে দিন",
    },
    notifications: {
      leave_success: "দোকান ছেড়ে দিন",
    },
    club_table: {
      discount: "ছাড়",
      limit: "সীমা",
      currency: "মুদ্রা",
      free_shipping: "বিনামূল্যে পরিবহন",
    },

    my_profile: {
      title: "আমার প্রোফাইল",
      subtitle: "এটি দোকানের জন্য আমার গ্রাহক প্রোফাইলের তথ্য।",
      edit_action: "প্রোফাইল সম্পাদনা করুন"
    },
    subscribe_status: {
      subscribed: "আমি ইমেইলের মাধ্যমে সর্বশেষ খবর ও প্রচারমূলক অফার পেতে সাবস্ক্রাইব করেছি।",
      unsubscribed: "আমি ইমেইলের মাধ্যমে কোনো খবর বা প্রচারমূলক অফার পেতে সাবস্ক্রাইব করিনি।"
    },
    my_club: {
      subtitle: "আমার ক্লাব স্তর এবং এর সুবিধা।"
    },
    kyc: {
      subtitle: "এটি আমার বৈশ্বিক পরিচয় তথ্য।"
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "বুকিংয়ের অগ্রিম",
    deposit_preview: {
      now: "এখন অগ্রিম দিন",
      confirms: "বিক্রেতা নিশ্চিত করবেন",
      manual: "স্বয়ংক্রিয়ভাবে টাকা কাটা হবে না",
      later: "নিশ্চিত হলে পরিশোধ করুন",
      note: "মোট টাকা থেকে অগ্রিম বাদ যাবে। আপনার অর্ডার পেজ থেকে বাকি টাকা পরিশোধ করুন।",
      refunds: "অগ্রিম ফেরত",
      rate: "আপনার অগ্রিমের {percent}%",
      kept: "বিক্রেতা রাখবেন",
    },
    service_balance: "বিক্রেতার নিশ্চিতকরণের পর বাকি টাকা",
    service_cancel_refund: "বাতিল করলে ফেরত",
    service_no_show_refund: "উপস্থিত না হলে ফেরত",
    service_other_refund: "অন্য সব পেমেন্টের পুরো টাকা ফেরত দেওয়া হয়।",
    service_deposit_separate: "অগ্রিম দিতে হয় এমন পরিষেবা আলাদাভাবে অর্ডার করুন।",
    vendor_service_contact_notice: "যেসব বিক্রেতা এই অর্ডারটি পূরণ করবেন তাঁরা আপনার ইমেল ঠিকানা এবং আপনার দেওয়া নাম বা ফোন নম্বর দেখতে পাবেন।",
    order_summary: "অর্ডারের সারাংশ",
    bill_unavailable: "আমরা আপনার মোট হিসাব করতে পারিনি।",
    retry_bill: "আবার চেষ্টা করুন",
    title: "বাজারের ব্যাগ",
    total_price: "সর্বমোট পরিমাণ",
    shipping: "প্রদান খরচ",
    free_shipping: "বিনামূল্যে পরিবহন",
    shipping_not_pay: "অন্তর্ভুক্ত না",
    total_discount: "মোট ছাড়",
    customer_club: "ক্লায়েন্ট ক্লাব সদস্য",
    customer_club_discount: "সদস্য ডিসকাউন্ট",
    final_price: "মূল পরিশোধ",
    lead_time: "প্রস্তুতির সময়",
    lead_time_unit: "ঘন্টা",
    receive_time: "পছন্দের ডেলিভারি সময়",
    select_time: "ডেলিভারি সময় নির্বাচন করুন",
    no_select_time: "যত দ্রুত সম্ভব",
    transportation_type: "শিপিং টাইপ",
    days_input: "ডেলিভারি দিন",
    days_input_label: "দিন",
    days_input_no_data: "অন্তত একটি দিন নির্বাচন করুন",
    time_input: "ডেলিভারি সময়",
    time_input_label: "এ ডেলিভারি",
    time_input_label_no_data: "কমপক্ষে এক সময়ের ব্যবধান নির্বাচন করুন",
    support_cod: "প্রদানোত্তর পরিশোধ",
    not_support_cod: "স্থানীয়ভাবে টাকা দিতে অক্ষম!",
    final_confirm_action: "চূড়ান্ত আদেশ নিশ্চিতকরণ",
    pay_and_complete_action: "এখন পরিশোধ করুন",
    pre_confirm_service: "অনুরোধ জমা দিন",
    cross_selling_discount: "সংগ্রহ ডিসকাউন্ট",

    errors: {
      no_address: "আপনি যে ঠিকানায় আপনার অর্ডার পাঠাতে চান সেটি নির্বাচন করুন।",
      no_phone: "পণ্যের প্রাপ্তি সমন্বয় করতে একটি যোগাযোগ নম্বর লিখুন।",
      select_billing_country: "আপনার বিলিং দেশ নির্বাচন করুন",
      select_billing_state: "আপনার ট্যাক্স অঞ্চল নির্বাচন করুন",
    },
    same_billing_address: "বিলিং তথ্য প্রাপকের তথ্যের মতোই",
    invoice_recipient: "ইনভয়েস প্রাপক",
    same_billing_address_desc:
      "বিলিং ঠিকানা শিপিং ঠিকানা হিসাবে একই.",
    custom_billing_info: "বিভিন্ন বিলিং তথ্য",
    custom_billing_info_desc:
      "আপনি আপনার TAX নম্বর লিখতে পারেন এবং বিলিং এর জন্য একটি ভিন্ন ঠিকানা সেট করতে পারেন৷",
    basket_empty: "ঝুড়ি খালি",
    browse_products: "কেনাকাটা চালিয়ে যান",
    extra_shipping_count: "আপনি {count}টি প্যাকেজ পাবেন।",
    select_location_error:
      "মানচিত্রে চালানের প্রাপ্তির স্থানটি খুঁজুন এবং প্রাপকের সঠিক ঠিকানা নির্ধারণ করতে মানচিত্রের মাঝখানে নির্দেশকটিতে ক্লিক করুন।",

    billing_business_desc: "এটি একটি TAX নম্বর সহ একটি ব্যবসায়িক অ্যাকাউন্ট৷",
    billing_personal_desc: "এটি একটি ব্যক্তিগত অ্যাকাউন্ট।",
    business_vat: {
      enter_details: "বিলিংয়ের বিবরণ লিখুন",
      street_address: "রাস্তার ঠিকানা",
      number_hint: "EU ভ্যাট যাচাইয়ের জন্য দেশের প্রিফিক্স যোগ করুন।",
      verification_details:
        "যাচাই করলে আপনার ভ্যাট নম্বর ও ব্যবসার বিবরণ EU ভ্যাট তথ্য বিনিময় ব্যবস্থায় (VIES) পাঠানো হয়।",
      verify: "ভ্যাট নম্বর যাচাই করুন",
      complete_details: "যাচাই করতে আপনার ব্যবসার নিবন্ধিত নাম ও সম্পূর্ণ বিলিং ঠিকানা লিখুন।",
      verified: "ভ্যাট নম্বর ও ব্যবসার বিবরণ যাচাই হয়েছে। এই অর্ডারে সাধারণ কর নিয়ম প্রযোজ্য।",
      reverse_charge: "ভ্যাট যাচাই হয়েছে। এই অর্ডারের যোগ্য আইটেমগুলোতে রিভার্স চার্জ প্রযোজ্য।",
      invalid: "ভ্যাট নম্বরটি যাচাই করা যায়নি। নম্বর ও দেশ পরীক্ষা করুন। সাধারণ কর নিয়ম প্রযোজ্য।",
      unavailable: "ভ্যাট যাচাই সাময়িকভাবে উপলভ্য নয়। সাধারণ কর নিয়ম প্রযোজ্য।",
      identity_unconfirmed: "VIES এই ব্যবসার বিবরণ নিশ্চিত করতে পারেনি। আপনার নিবন্ধিত নাম ও ঠিকানা পরীক্ষা করুন। সাধারণ কর নিয়ম প্রযোজ্য।",
      not_eligible: "এই অর্ডারটি EU ভ্যাট যাচাইয়ের যোগ্য নয়। সাধারণ কর নিয়ম প্রযোজ্য।",
      save_failed: "আপনার বিলিংয়ের পরিবর্তন সংরক্ষণ করা যায়নি।",
      retry_save: "আবার সংরক্ষণ করুন",
    },
    removed_items: {
      title: "এই অর্ডারে অন্তর্ভুক্ত নয়",
      hint: "আপনার কার্টের বাকি পণ্যগুলো এখনও কিনতে পারবেন। আপনার অবস্থান বা ঠিকানা ভুল থাকলে তা ঠিক করুন, তাহলে পণ্যটি কার্টে ফিরে আসবে।",
    },

    no_billing_title: "কোনো বিলিং নেই",
    no_billing_desc: "বিলিং ঠিকানা খালি রাখুন।",

    can_pay_cod_message:"আপনি ডেলিভারির সময় এই অর্ডারের মূল্য নগদে পরিশোধ করতে পারবেন।",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "এক্স",
    lead_unit: "ঘন্টা",
    count_input: "গণনা",
    edit_add_ons: "অ্যাড-অন সম্পাদনা করুন",

    price_changed: "দাম পরিবর্তন হয়েছে। নতুন মূল্য:",
    offer: "{count}x আইটেমে {percent}% ছাড় পান",
    offer_free: "বিনামূল্যে {count}x পান",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "আমার ঠিকানা",
    subtitle:"এখানে আপনার সংরক্ষিত ঠিকানাগুলো দেখুন এবং সহজেই নতুন একটি যোগ করুন।",
    new_action: "নতুন ঠিকানা",
    receiver: "প্রাপক",
    address: "ঠিকানা",
    building_no: "বাড়ি/ভবন নম্বর",
    building_unit: "ইউনিট",
    postcode: "পোস্টকোড",
    tel: "টেলিফোন",
    description: "বিঃদ্রঃ",

    map: {
      title: "আমার ঠিকানা",
      confirm: "ঠিকানা নিবন্ধন",
      address_type: "ঠিকানা",
      receptor_type: "প্রাপক",
    },
    add_dialog: {
      title: "নতুন ঠিকানার নাম",
      message: "একটি নতুন ঠিকানার জন্য একটি শিরোনাম লিখুন.",
      address_name_input: "ঠিকানা (প্রয়োজনীয়)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "রিটার্ন অনুরোধ",
    subtitle:"এখানে আপনার রিটার্ন অনুরোধগুলো দেখুন। রিটার্ন নীতি থাকা আইটেমগুলোর জন্য, অর্ডার পেজে রিটার্ন অনুরোধ জমা দিতে পারেন।",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "ইচ্ছেতালিকা",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "আমার মন্তব্য",
    first_post: "প্রথম পোস্ট",
    last_edit: "শেষ সম্পাদনা",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "আমার উপহার কার্ড",
    add_action: "কার্ড যোগ করুন",
    add_card_dialog: {
      title: "উপহার কার্ড যোগ করুন",
      message:
        "কার্ড নম্বর এবং নিরাপত্তা কোড লিখুন। আপনার অ্যাকাউন্টে একটি উপহার কার্ড যোগ করা হবে।",
      card_number_input: "কার্ড নম্বর",
      info: "দ্রষ্টব্য: দোকান থেকে কেনার সময়, আপনাকে উপহার কার্ড দিয়ে অর্থ প্রদানের বিকল্প দেখানো হবে। এই বিকল্পটি নির্বাচন করে, আপনার রিচার্জ ব্যালেন্সের পরিমাণ অর্ডারের পরিমাণ থেকে কেটে নেওয়া হবে।",
      add_action: "কার্ড রেজিস্ট্রেশন",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "পণ্য তুলনা করুন",
    action_button: "তুলনা করা",

    /** {@see SComparisonList} **/
    list: {
      no_data: "তুলনা তালিকায় কোনো পণ্য যোগ করা হয়নি।",
      price: "দাম",
      type: "টাইপ",
      brand: "ব্র্যান্ড",
      warranty: "ওয়ারেন্টি",
      variants_comparison: "পণ্য বৈকল্পিক তুলনা",
      spec: "প্রযুক্তিগত বিবরণ",
      pros: "পেশাদার",
      cons: "কনস",
      user_review: "ব্যবহারকারী মন্তব্য",
      rating: "রেটিং",
      rating_count: "রিভিউ সংখ্যা",
      info: "আপনি নিম্নলিখিত লিঙ্কটি পাঠিয়ে আপনার বন্ধুদের সাথে এই পণ্যের তুলনা টেবিলটি ভাগ করতে পারেন, বা এই লিঙ্কটি সংরক্ষণ করে পরে এটি অ্যাক্সেস করতে পারেন।",
      copy_action: "তুলনা লিঙ্ক অনুলিপি",
      check_list: ["হ্যাঁ", "আছে"],
      cross_list: ["না", "হয়নি"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "শুধুমাত্র মূল",
    only_has_discount: "শুধুমাত্র ছাড়",
    price_range: "মূল্য পরিসীমা",
    brands: "ব্র্যান্ড",
    main_shop_page: "মূল পৃষ্ঠা সংরক্ষণ করুন",
    home: "বাড়ি",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "প্রিয় {user}, আপনি এই পণ্যটি কিনেছেন। এই পণ্যটি সম্পর্কে আপনার মতামত কী?",
    notification: {
      title: "অভিনন্দন",
      message: "আপনার মন্তব্য রেকর্ড করা হয়েছে.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "ব্লগ",
    add_new_blog: "নতুন ব্লগ",
    popular: "জনপ্রিয়",
    topics: "বিষয়",
    suggestions: "পরামর্শ",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "আমাদের সম্পর্কে",
    terms: "ব্যবহারের শর্তাবলী",
    privacy: "গোপনীয়তা নীতি",
    contact_us: "যোগাযোগ করুন",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "আমাদের সাথে যোগাযোগ করুন ফর্ম",
    name: "নাম",
    email: "ইমেইল",
    phone: "ফোন",
    message: "বার্তা",
    notifications: {
      success: "আপনার মেসেজ পৌঁছে গেছে.",
    },
    submitted_title: "আমাদের কাছে পৌঁছানোর জন্য আপনাকে ধন্যবাদ!",
    submitted_message:
      "আমরা আমাদের সাথে যোগাযোগ আপনার সময় প্রশংসা করি. আপনার বার্তা গৃহীত হয়েছে এবং আমাদের দল বর্তমানে এটি পর্যালোচনা করছে। আমরা যত তাড়াতাড়ি সম্ভব প্রতিক্রিয়া জানাব, এবং এই সময়ে আপনার ধৈর্যের জন্য আমরা আপনাকে ধন্যবাদ জানাই। আপনার আগ্রহ এবং প্রতিক্রিয়া আমাদের জন্য গুরুত্বপূর্ণ, এবং আমরা আপনাকে সর্বোত্তম সম্ভাব্য সহায়তা প্রদান করতে প্রতিশ্রুতিবদ্ধ।",
  },
  store_chat: {
    title: "চ্যাট",
    open_chat: "আমাদের সাথে চ্যাট করুন",
    close: "চ্যাট বন্ধ করুন",
    write: "মেসেজ লিখুন",
    photo: "ছবি যোগ করুন",
    photo_sign_in: "ছবি যোগ করতে সাইন ইন করুন",
    photo_invalid: "৫ MB পর্যন্ত একটি PNG, JPEG বা WebP ছবি বেছে নিন।",
    photo_label: "ছবি",
    remove_photo: "ছবি সরান",
    emoji: "ইমোজি",
    hello: "হ্যালো {name},",
    hello_guest: "হ্যালো,",
    help: "কীভাবে সাহায্য করতে পারি?",
    open: "এখন খোলা",
    open_until: "এখন খোলা, {time} পর্যন্ত",
    closed: "এখন বন্ধ",
    closed_until: "বন্ধ, খুলবে: {time}",
    back_at: "আমরা ফিরব: {time}",
    day_time: "{day}, {time}",
    answer_minutes: "সাধারণত কয়েক মিনিটের মধ্যে উত্তর দিই",
    answer_hours: "সাধারণত এক ঘণ্টার মধ্যে উত্তর দিই | সাধারণত {count} ঘণ্টার মধ্যে উত্তর দিই",
    answer_days: "সাধারণত এক দিনের মধ্যে উত্তর দিই | সাধারণত {count} দিনের মধ্যে উত্তর দিই",
    answer_morning: "আমরা সকালে উত্তর দেব",
    answer_open: "আবার খুললে আমরা উত্তর দেব",
    team: "{names} এখানে উত্তর দেন | {names} এখানে উত্তর দেন",
    answered: "{name} আপনাকে উত্তর দিয়েছেন",
    typing: "লিখছেন…",
    from: "{shop} থেকে {name}",
    about: "বিষয়: {name}",
    this_product: "এই পণ্যটি",
    order: "অর্ডার {code}",
    quick: "চটজলদি উত্তর",
    conversations: "আপনার কথোপকথন",
    sign_in: "সাইন ইন",
    sign_in_help: "আপনার কথোপকথন ও অর্ডার দেখুন",
    fresh: "নতুন কথোপকথন",
    start: "নতুন কথোপকথন শুরু করুন",
    end: "কথোপকথন শেষ করুন",
    ended: "কথোপকথন শেষ হয়েছে: {day}",
    rate: "আমাদের সেবা কেমন লাগল?",
    rate_help: "{name} ও আমাদের টিম আপনার রেটিং দেখতে পাবেন।",
    rate_help_team: "আমাদের টিম আপনার রেটিং দেখতে পায়।",
    thanks: "ধন্যবাদ!",
    rate_1: "বাজে",
    rate_2: "ভালো নয়",
    rate_3: "মোটামুটি",
    rate_4: "ভালো",
    rate_5: "দারুণ",
    where: "আমরা কোথায় উত্তর দেব?",
    where_help: "আমাদের উত্তর এখানে ও ইমেলে যাবে।",
    name: "আপনার নাম",
    send_message: "মেসেজ পাঠান",
    sent_title: "মেসেজ পাঠানো হয়েছে",
    away: "আমরা এখন বন্ধ আছি। আমাদের উত্তর ইমেলেও যাবে।",
    away_until: "আমরা এখন বন্ধ আছি, খুলব: {time}। আমাদের উত্তর ইমেলেও যাবে।",
    sent: "পাঠানো হয়েছে",
    not_sent: "পাঠানো যায়নি",
    retry: "আবার চেষ্টা করুন",
    copy_code: "কোড কপি করুন",
    off: "ছাড়",
    use_in_cart: "কার্টে ব্যবহার করুন",
    used: "আপনার কার্টে ব্যবহার করা হয়েছে",
    cart_empty: "আগে কার্টে একটি পণ্য যোগ করুন, তারপর এই কোড ব্যবহার করুন।",
    from_price: "{price} থেকে",
    up_to: "সর্বোচ্চ {price}",
    until: "{date} পর্যন্ত",
    gift_card: "উপহার কার্ড",
    gift_added: "আপনার অ্যাকাউন্টে যোগ হয়েছে",
    gift_cards: "আমার উপহার কার্ড দেখুন",
    in_cart: "আপনার কার্টে আছে",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "বিল প্রদানের সত্ততা",
      payment_success: "পেমেন্ট সম্পন্ন হয়েছে।",
      buy_title: "কেনা",
      pay_by_giftcards: "আপনার অর্ডার একটি উপহার কার্ড দিয়ে দেওয়া হয়েছে.",
      free_order: "আপনার অর্ডার বিনামূল্যে.",
      pay_by_cod: "আপনার অর্ডার ক্যাশ অন ডেলিভারি হিসাবে যোগ করা হয়েছে।",
      pay_by_dir:
        "আপনার অর্ডার সফলভাবে যোগ করা হয়েছে. এখন আপনি সরাসরি অর্থ স্থানান্তরের মাধ্যমে অর্থ প্রদান করতে পারেন এবং তারপরে অর্ডার পৃষ্ঠায় অর্থপ্রদানের রসিদ আপলোড করতে পারেন।",
      pay_title: "অর্থপ্রদান",
      qr_code_payment: "পেমেন্ট QR কোড ঠিকানা তৈরি করা হয়েছে।",
      connecting_to_online_gateway: "অনলাইন পেমেন্ট গেটওয়েতে সংযোগ করা হচ্ছে।",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "শুরু থেকে রয়ে গেল",
    title_between_start_end: "থেকে গেল শেষ পর্যন্ত",
    title_after_end: "সমাপ্ত",
    title_no_start_end: "সময়সীমা ছাড়া!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "আপনি অর্ডার প্রতি একটি উপহার পেতে পারেন.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "কুপন বেছে নিন",
    coupon_code: "কুপন কোড",
    add_coupon: "কুপন যোগ করুন",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "আভাকাডো ফর্ম সক্রিয় করা হয় না!",
    last_update: "সর্বশেষ আপডেট:",
    step1:
      "1. আপনি যে পণ্যটি অর্ডার করতে চান তার নাম এবং বিবরণ লিখুন এবং যোগ বোতামে ক্লিক করুন।",
    title_plc: "পণ্যের নাম লিখুন।",
    description_plc: "আপনি আরো পণ্য বিবরণ আছে?",
    link_plc: "আপনি পণ্য একটি লিঙ্ক আছে?",
    image: "পণ্যের ছবি",
    image_msg: "প্রয়োজনে পণ্যের ছবি পাঠাতে পারেন।",
    add_item: "আইটেম যোগ করুন",
    items_list: "অনুরোধ করা পণ্যের তালিকা",
    currency_msg: "আপনাকে এই মুদ্রার সাথে এই অর্ডারের পরিমাণ দিতে হবে।",
    step2:
      "2. সমস্ত পছন্দসই আইটেম যোগ করার পরে, অর্ডার পর্যালোচনা অনুরোধ বোতামে ক্লিক করুন। এই পর্যায়ে, আমরা অর্ডার পর্যালোচনা করব এবং মূল্য সম্পর্কে আপনাকে জানাব। এই লিঙ্কে ক্লিক করে, আপনি মূল্য এবং পেমেন্ট লিঙ্ক দেখতে সক্ষম হবেন।",
    order_action: "অর্ডার নিবন্ধন",
    show_all: "সব দেখাও",
    show_accepted: "নিশ্চিত আইটেম দেখান",
    last_orders: "আপনার সাম্প্রতিক আদেশের তালিকা",
    pending_status: "পর্যালোচনার অধীনে",
    check_now: "অর্ডার চেক করুন",
    add_new_order: "নতুন অর্ডার করুন",
    pay_online: "অনলাইনে অর্থ প্রদান করুন",
    pricing_not_completed_message:
      "আপনার অর্ডার পর্যালোচনা করা হচ্ছে. আপনার অর্ডার পর্যালোচনা করা হবে এবং শীঘ্রই মূল্য নির্ধারণ করা হবে এবং আপনি অর্ডারটি পরিশোধ করতে সক্ষম হবেন।",

    select_address_message:
      "আপনার ঠিকানা লিখুন, এবং তারপর আপনি অর্ডার জমা দিতে পারেন.",

    delete_item_dialog: {
      title: "শপিং কার্ট থেকে আইটেম সরান",
      message: "আপনি কি কার্ট থেকে এই আইটেমটি মুছতে চান?",
      action: "হ্যাঁ, মুছে দিন",
    },

    notifications: {
      order_success: "আপনার অর্ডার সফলভাবে স্থাপন করা হয়েছে.",
      delete_success: "আইটেম মুছে ফেলা হয়েছে.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "অর্ডার সৃষ্টি",
    message:
      "পণ্য কোড স্ক্যান করে আপনি যে পণ্য কিনতে চান তার তালিকা তৈরি করুন।",

    currency_msg: "আপনি যে মুদ্রা দিয়ে অর্থ প্রদান করতে চান।",
    order_action: "অর্থপ্রদান",
    add_new_order: "নতুন আদেশ",
    continue_order: "অর্ডার চালিয়ে যান",

    delete_item_dialog: {
      title: "শপিং কার্ট থেকে আইটেম সরান",
      message: "আপনি কি কার্ট থেকে এই আইটেমটি মুছতে চান?",
      action: "হ্যাঁ, মুছে দিন",
    },
    notifications: {
      order_success: "আপনার অর্ডার সফলভাবে স্থাপন করা হয়েছে.",
      delete_success: "আইটেম মুছে ফেলা হয়েছে.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "পেমেন্টের রসিদের ছবি আপলোড করুন।",
    upload_payment_receipt_done:
      "✔ আপনি ইতিমধ্যেই রসিদের ছবি আপলোড করেছেন, আমাদের অনুমোদনের জন্য অপেক্ষা করুন। আপনি যদি পরিবর্তন করতে চান, আপনি একটি নতুন ছবি দিয়ে আগের ছবি প্রতিস্থাপন করতে পারেন।",
    public_form_title: "অর্থ স্থানান্তরের জন্য অ্যাকাউন্ট তথ্য",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "তালিকা তৈরি",
      message: "আপনি যে কাজটি করতে চান তার শিরোনাম উল্লেখ করুন এবং ক্রেতাকে জানান যে এটি কতদূর এগিয়েছে।",
    },
    booking: {
      title: "বুকিং/সংরক্ষণ",
      message: "এই অর্ডারটি একটি নির্দিষ্ট সময়ে প্রক্রিয়া করা হবে, গ্রাহক পছন্দসই সময়কাল নির্বাচন করেছেন, আপনি যদি নির্বাচিত সময়ের মধ্যে কোন পরিবর্তন করতে চান তবে গ্রাহককে জানান।",

      selected_checkin: "গ্রাহক দ্বারা নির্বাচিত চেক ইন",
      selected_checkout: "গ্রাহক দ্বারা নির্বাচিত চেক-আউট",
      change_days_question:
        "আপনার কি গ্রাহকের নির্বাচিত দিনগুলিতে পরিবর্তন করতে হবে?",
      show_calendar: "অর্ডার ক্যালেন্ডার দেখান",
    },
    pricing: {
      title: "মূল্য নির্ধারণ",
      message: "আপনি এই পরিষেবার জন্য কত চার্জ করেন?",
    },
    subscription: {
      title: "সাবস্ক্রিপশন",
      message:
        "আপনি দৈনিক ভিত্তিতে এই পরিষেবা ক্রয় করে সদস্যতা সময়কাল চয়ন করতে পারেন. আপনি ইতিমধ্যে প্রবেশ করা ডিফল্ট মান পরিবর্তন করতে চান তাহলে ক্রেতাকে জানান।",
      duration: "সাবস্ক্রিপশন সময়কাল",
    },
    charge: {
      title: "চার্জ",
      message:
        "আপনি এই আইটেমটির জন্য একটি চার্জ নির্দিষ্ট করেছেন৷ আপনি গ্রাহকের দ্বারা কেনা আইটেমের জন্য চার্জের পরিমাণ পরিবর্তন করতে পারেন।",
      charge: "চার্জ",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "অ্যাক্সেস চেক করার জন্য অপেক্ষা করা হচ্ছে...",
    no_access_message:
      "দুর্ভাগ্যবশত, আমাদের দোকানে আপনার অ্যাক্সেস নেই।<br/> আমাদের সাথে যোগাযোগ করুন.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "অর্ডার শেয়ার করুন",
    title: "অন্যদের সাথে এই আদেশ শেয়ার করুন.",
    message:
      "এটি একটি সুরক্ষিত লিঙ্ক, শুধুমাত্র আপনার পরিচিতদের সাথেই শেয়ার করুন৷ এই লিঙ্কের সাথে প্রত্যেকে আপনার অর্ডার নকল করতে পারে এবং নির্বাচিত ঠিকানা দেখতে পারে। এতে আপনার বর্তমান কার্ট সম্পর্কে তথ্য থাকবে।",
    valid_period: "এই লিঙ্ক 48 ঘন্টা পরে মেয়াদ শেষ হবে.",
    import_order_action: "আমদানি আদেশ",
    retrieve_dialog_title: "বাহ্যিক আদেশ পুনরুদ্ধার করুন",
    address_included: "শেয়ার ঝুড়ি আইটেম + ঠিকানা",
    address_excluded: "শুধুমাত্র ঝুড়ি আইটেম শেয়ার করুন",
    shared_cart_title: "আপনার শেয়ার করা কার্ট",
    shared_cart_help: "এই পণ্যগুলো দেখে নিন এবং প্রস্তুত হলে আপনার কার্টে যোগ করুন।",
    shared_cart_quantity: "পরিমাণ: {count}",
    shared_cart_action: "আমার কার্টে যোগ করুন",
    shared_cart_added: "আইটেমগুলো আপনার কার্টে যোগ হয়েছে",
    shared_cart_add_failed: "আইটেমগুলো যোগ করা যায়নি। আবার চেষ্টা করুন।",
    shared_cart_unavailable: "এই কার্ট লিঙ্কটি উপলভ্য নয়। স্টোরকে একটি নতুন লিঙ্ক পাঠাতে বলুন।",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "দাম",
    inventory: "ইনভেন্টরি",
    discount: "ছাড়",
  },

  rating: {
    product_rating_message:
      "এই পণ্যটি 5 স্টারের মধ্যে {rate} রেটিং পেয়েছে এবং {rate_count} জন লোক রেটিং দিয়েছে৷",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "অন্বেষণ!",
      same_tags_subtitle: "আরো উল্লেখযোগ্য সম্পর্কিত আইটেম খুঁজুন.",
      same_category_subtitle: "এই বিভাগে আরো উল্লেখযোগ্য আইটেম খুঁজুন.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product} এর সঙ্গে অর্ডার করুন",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "{vendor} এর দোকান দেখুন",
  },

  login: {
    welcome: "স্বাগতম",
  },


};
