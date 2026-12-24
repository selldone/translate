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
    buy_in_store: "கடையில் வாங்கவும்",
    buy_handoff: "உங்கள் வாங்குதலை முடிக்க கடைக்குச் செல்லவும்.",
    open_image: "தயாரிப்புப் படத்தைத் திறக்கவும்",
    select_media: "மீடியா {number}-ஐத் தேர்ந்தெடுக்கவும்",
    previous_media: "முந்தைய மீடியா",
    next_media: "அடுத்த மீடியா",
    price_unavailable: "விலை கிடைக்கவில்லை",
    price_unavailable_help: "இந்தத் தேர்வுக்கான விலை கிடைக்கவில்லை. தற்போதைய விலையைப் பார்க்க கடையைத் திறக்கவும்.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["மிகவும் ஏழை", "ஏழை", "இயல்பானது", "நல்ல", "சிறப்பானது"],

  /** @see SFooterSection **/
  footer: {
    map: "வரைபடம்",
    email: "மின்னஞ்சல்",
    phone: "தொலைபேசி",
    address: "முகவரி",

    copyright:
      "வணிக நோக்கங்களுக்காக மட்டுமே உள்ளடக்கத்தைப் பயன்படுத்துதல் மற்றும் மூலத்தைக் குறிப்பிடுவது ({shop_title} உடன் இணைப்பு). அனைத்து உரிமைகளும் {shop_title}க்கு ஒதுக்கப்பட்டுள்ளன.",
    powered_by: "மூலம் இயக்கப்படுகிறது",
    privacy: "தனியுரிமைக் கொள்கை",
    term_of_use: "பயன்பாட்டு விதிமுறைகளை",
    shop_app_setting: "கடை அமைப்பு & GDPR",

    dialog_setting: {
      title: "கடை பயன்பாடுகள் அமைப்பு",
      app_list: "விண்ணப்பங்களின் பட்டியல்",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "விற்றுத் தீர்ந்துவிட்டது",
    review_unit: "விமர்சனம்",
    not_original: "அசல் இல்லை",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "வடிகட்டி",
    native: {
      title: "விண்ணப்ப உள்நுழைவு",
      message:
        "இந்த பயன்பாட்டிற்கு உங்கள் ஸ்டோர் கணக்கு தகவலுக்கான அணுகல் தேவை. பெயர், தொடர்பு எண், முகவரி, மின்னஞ்சல், ஆர்டர் வரலாறு, ஆர்டர் செய்தல் மற்றும் இந்தக் கடையில் கருத்துகளை இடுகையிடுதல் ஆகியவை இதில் அடங்கும்.",
      message_bold:
        "இந்த ஸ்டோரில் நுழைய அதிகாரப்பூர்வ ஸ்டோர் ஆப்ஸைப் பயன்படுத்துவதை உறுதிசெய்யவும்.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "வரிசைப்படுத்து",
    title_small: "வரிசைப்படுத்து..",
    nothing: "ஒன்றுமில்லை",
    most_views: "பெரும்பாலான காட்சிகள்",
    most_likes: "மிகவும் பிரபலமான",
    most_recent: "புதியது",
    most_sell: "சிறந்த விற்பனை",
    cheapest: "மலிவானது",
    most_expensive: "மிகவும் விலையுயர்ந்த",
    only_available: "கிடைக்கும்",
    view_mode: {
      normal: "இயல்பானது",
      grid: "கட்டம்",
      list: "பட்டியல்",
      insta: "இன்ஸ்டா",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "போலி",
    action: "ஏலம்",
    compare_limit: "10 உருப்படிகளின் வரம்பு",
    compare_add: "ஒப்பிடுவதற்கு சேர்",
    compare_be_in_list: "ஒப்பீட்டு பட்டியலில்",

    type: "வகை",
    brand: "பிராண்ட்",
    category: "வகை",
    discount: "தள்ளுபடி",
    track_price: "விலையைக் கண்காணிக்கவும்",
    waiting_for_auction: "ஏலத்திற்காக காத்திருக்கிறீர்களா?",
    inform_auction: "ஏலம் பற்றி சொல்லுங்கள்",
    return_in_days: "{days} நாட்கள் உத்தரவாதம் திரும்ப",
    support24h7: "24 மணிநேரமும் 7 நாட்களும் ஆதரவு",
    support_normal: "வேலை நேர ஆதரவு",
    original_guarantee: "அசல் உத்தரவாதம்",
    cod_payment: "டெலிவரி ஆதரவு",

    pros: "நன்மை",
    cons: "பாதகம்",

    external_link: "மேலும் படிக்க",
    notifications: {
      congratulation: "வாழ்த்துகள்",
      waiting_list_add_success:
        "இந்த தயாரிப்பு ஏலம் விடப்படும் போது நாங்கள் உங்களுக்கு அறிவிப்போம்.",
      waiting_list_delete_success: "ஏலக் காத்திருப்புப் பட்டியலில் இருந்து வெளியேறிவிட்டீர்கள்.",
    },

    offer_message: "{min_quantity} வாங்கினால், இந்தப் பொருட்களுக்கு {percent}% தள்ளுபடி கிடைக்கும்",
    up_to: "ஒரு ஆர்டருக்கு {per_order}x வரை",
    get_free: "இலவசமாக பெற்றுகொள்",
    get_off: "{percent}% தள்ளுபடி பெறவும்",
    select_a_vendor_message: "ஒரு விற்பனையாளரைத் தேர்ந்தெடுக்கவும்.",
    product_description_header: "அறிமுகப்படுத்துகிறது {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "கட்டண அளவு · {count} {unit}",
    estimated_total: "மதிப்பிடப்பட்ட மொத்தம்",
    enter_area: "அகலம் மற்றும் நீளத்தை உள்ளிடவும்",
    enter_volume: "அகலம், நீளம் மற்றும் உயரத்தை உள்ளிடவும்",
    check_dimensions: "குறிக்கப்பட்ட பரிமாணங்களைச் சரிபார்க்கவும்",
    minimum_size: "குறைந்தபட்ச கட்டண அளவு · {count} {unit}",
    invalid_dimension: "{range} {unit} உள்ளிடவும்",
    min_dimension: "குறைந்தது {min} {unit}",
    max_dimension: "அதிகபட்சம் {max} {unit}",
    size_unavailable: "இந்த அளவு கிடைக்கக்கூடிய இருப்பை மீறுகிறது. பரிமாணங்களைச் சரிபார்க்கவும்.",
    update_size: "கார்ட்டில் அளவைப் புதுப்பிக்கவும்",
    waiting_for_availability: "கிடைக்கும் வரை காத்திருக்கிறது",
    inform_me_when_available: "இதற்காக காத்திருக்கிறீர்களா?",
    pay_buy: "பணம் செலுத்தி வாங்கவும்",
    quantity: "எண்ணு",
    quantity_in_basket: "வண்டியில் உள்ள பொருட்கள்",
    count_unit: "எக்ஸ்",
    remove: "அகற்று",
    add_to_basket: "பெட்டகத்தில் சேர்",
    buy: "வாங்க",
    subscribe_now: "இப்போது குழுசேரவும்",
    unsubscribe: "குழுவிலகவும்",
    select_a_subscription_plan: "முதலில் ஒரு திட்டத்தை தேர்ந்தெடுங்கள்!",
    manage_subscriptions: "சந்தாக்களை நிர்வகிக்கவும்",
    notifications: {
      inform_add_success: "அது கிடைக்கும்போது உங்களுக்குத் தெரிவிப்போம்.",
      inform_remove_success: "காத்திருப்புப் பட்டியலில் இருந்து நீக்கப்பட்டுள்ளீர்கள்.",
    },
    zip_pin_input: "ZIP / PIN குறியீடு",
    zip_pin_not_available_msg: "இந்த இடத்தில் கிடைக்கவில்லை!",
    zip_pin_placeholder: "ZIP/PIN குறியீட்டைத் தேர்ந்தெடுக்கவும்...",
    sales_location: "நீங்கள் எங்கிருந்து வாங்குகிறீர்கள்?",
    sales_location_country: "நாடு",
    sales_location_state: "மாநிலம் அல்லது பகுதி",
    sales_location_postal: "ZIP அல்லது அஞ்சல் குறியீடு",
    sales_location_use: "இந்த இருப்பிடத்தைப் பயன்படுத்தவும்",
    sales_location_saved: "இருப்பிடம் தேர்ந்தெடுக்கப்பட்டது",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "விமர்சனம்",
    spec: "விவரக்குறிப்பு",
    comments: "கருத்துகள்",
    price: "விலை",
    rate: "மதிப்பிடவும்",
    comment: "கருத்து",
    warranty: "உத்தரவாதம்",
    return_policy: "திரும்பும் கொள்கை",
    guide: "வழிகாட்டி",
    shipping: "கப்பல் போக்குவரத்து",
    related_products_title: "தொடர்புடைய தயாரிப்புகள்",
    related_categories_title: "சேகரிப்புகளில் கண்டறியவும்",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "ஆர்டர்களின் வரலாறு",
      profile: "என் சுயவிவரம்",
      favorites: "பிடித்த பொருட்கள்",
      gift_cards: "பரிசு அட்டைகள்",
      return_requests: "திரும்பிய ஆர்டர்கள்",
      basket: "வணிக கூடை",
    },
    user_menu: {
      my_shops: "எனது கடைகள்",
      go_to_admin: "{shop_name} ஐ நிர்வகி",
      exit_from: "வெளியேறு {shop_name}",
      logout_failed: "வெளியேற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
      chips: "{chips} சிப்ஸ்",
    },
    login_to_shop: "ஸ்டோரில் உள்நுழைக",
    login_to_shop_short: "உள்நுழைய",
    item_in_basket_message: "{count} இந்த உருப்படி உங்கள் கார்ட்டில் உள்ளது.",
    search_title: "கடையில் தேடவும் {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "வண்டி",
    basket_is_empty: "உங்கள் வண்டி காலியாக உள்ளது.",
    total_price: "மொத்தம்",
    view_basket: "உங்கள் வண்டி",
    more: "மேலும்...",
    accept_and_pay: "சரிபார்",
    items: "பொருட்களை)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "நிராகரிக்கப்பட்டது",
    table: {
      code: "ஆர்டர் குறியீடு",
      reserved: "தேதி",
      delivery_state: "விநியோக நிலை",
      price: "மொத்த விலை",
      status: "கட்டண நிலை",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "ஆர்டர் குறியீடு",
      items: "பொருட்களை",
      reserved: "தேதி",
      delivery_state: "சமீபத்திய நிலை",
      price: "மொத்த விலை",
      status: "கட்டண நிலை",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "பரிசு அட்டை",
      comments: "கருத்துகள்",
      favorites: "பிடித்தவை",
      return_requests: "திரும்புகிறது",
      addresses: "முகவரிகள்",
      profile: "சுயவிவரம்",
      orders: "ஆர்டர்கள்",
      wallets: "வாலெட்டுகள்",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "என் வாலெட்டுகள்",
    subtitle: "நீங்கள் தகுதியுடையவராக இருந்து கேஷ்பேக் திட்டம் செயலில் இருந்தால், உங்கள் ஆர்டரின் ஒரு பகுதி உங்கள் வாலெட்டில் வரவு வைக்கப்படும். இந்தத் தொகையை உங்கள் அடுத்த வாங்குதலில் பயன்படுத்தலாம்."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"என் வாலெட் இருப்பு",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "ஆர்டர்",

    hero: {
      placed: "{date} அன்று ஆர்டர் செய்யப்பட்டது",
      items: "{count} பொருள் | {count} பொருட்கள்",
      track: "பார்சலைக் கண்காணிக்கவும்",
      cancel_countdown: "இந்த ஆர்டர் ரத்து செய்யப்படுவதற்கு முன் மீதமுள்ள நேரம்:",
      pay: { title: "உங்கள் கட்டணத்தை முடிக்கவும்", lead: "உங்கள் ஆர்டர் சேமிக்கப்பட்டது. இப்போதே பணம் செலுத்துங்கள், நாங்கள் அதை விற்பனையாளருக்கு அனுப்புவோம்." },
      review: { title: "ஆர்டர் பெறப்பட்டது", lead: "விற்பனையாளர் உங்கள் ஆர்டரைப் பரிசீலித்து வருகிறார், விரைவில் உறுதிப்படுத்துவார்." },
      confirmed: { title: "ஆர்டர் உறுதிப்படுத்தப்பட்டது", lead: "விற்பனையாளர் உங்கள் ஆர்டரை உறுதிப்படுத்தினார், விரைவில் அதைத் தயாரிக்கத் தொடங்குவார்." },
      preparing: { title: "உங்கள் ஆர்டர் தயாராகிறது", lead: "விற்பனையாளர் உங்கள் ஆர்டரைத் தயார் செய்கிறார்." },
      sent: { title: "உங்களை நோக்கி வருகிறது", lead: "உங்கள் ஆர்டர் அனுப்பப்பட்டது. கீழே உள்ள கண்காணிப்பு விவரங்களுடன் அதைப் பின்தொடரவும்." },
      pickup: { title: "பெற்றுக்கொள்ளத் தயார்", lead: "உங்கள் ஆர்டர் பெற்றுக்கொள்ளும் இடத்தில் உங்களுக்காகக் காத்திருக்கிறது." },
      pickup_action: "பெற்றுக்கொள்ளும் விவரங்கள்",
      delivered: {
        title: "டெலிவரி செய்யப்பட்டது",
        lead: "உங்கள் ஆர்டர் நிறைவடைந்தது. வாங்கியதற்கு நன்றி.",
        lead_dated: "உங்கள் ஆர்டர் {date} அன்று டெலிவரி செய்யப்பட்டது.",
        lead_return: "தகுதியான பொருட்களை {date} வரை திருப்பி அனுப்பலாம்.",
      },
      cancelled: { title: "ஆர்டர் ரத்து செய்யப்பட்டது", lead: "இந்த ஆர்டர் ரத்து செய்யப்பட்டது." },
    },

    credit_notes: {
      title: "கிரெடிட் நோட்டுகள்",
      invoice: "அசல் விலைப்பட்டியல்",
      issued: "{date} அன்று வழங்கப்பட்டது",
      full: "முழுப் பணத்திருப்பம்",
      partial: "பகுதிப் பணத்திருப்பம்",
      preview: "PDF-ஐப் பார்க்கவும்",
      preview_named: "கிரெடிட் நோட் {number}-க்கான PDF-ஐப் பார்க்கவும்",
      download: "PDF-ஐப் பதிவிறக்கவும்",
      download_named: "கிரெடிட் நோட் {number}-க்கான PDF-ஐப் பதிவிறக்கவும்",
      unavailable: "கிரெடிட் நோட்டுகளை ஏற்ற முடியவில்லை.",
      denied: "இந்த ஆர்டர் அணுகலுடன் கிரெடிட் நோட்டுகள் கிடைக்காது.",
      pdf_unavailable: "இந்த PDF-ஐத் திறக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
      retry: "மீண்டும் முயற்சி",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "பணம் செலுத்துதல்",
      payment_waiting: "கட்டணத்திற்காக காத்திருக்கிறது",
      payment_completed: "செலுத்தப்பட்டது",
      table: {
        title: "தலைப்பு",
        amount: "தொகை",
        description: "விளக்கம்",
      },
      total_payment: "பணம் செலுத்தப்பட்டது",
      discount: "தள்ளுபடி",
      discount_code: "தள்ளுபடி குறியீடு",
      delivery_fee: "கப்பல் செலவு",
      delivery_fee_after: "டெலிவரி செலுத்தப்படவில்லை",

      total_price: "மொத்த பொருட்களின் விலை",
      total_items_discount: "பொருட்கள் தள்ளுபடி",
      total_price_after_offers: "சலுகைகளைப் பயன்படுத்திய பிறகு மொத்தம்",
      total_order_price_before_tax: "வரிக்கு முந்தைய மொத்த விலை",

      buyer_payment: "வாங்குபவர் செலுத்தும் தொகை",

      payment_is_in_require_capture_message:
        "உங்கள் கட்டணத்தை பெற்றுள்ளோம், ஆனால் அது இன்னும் பிடிக்கப்பட்டിട്ടില്ല.",
      settle_the_earlier_bill_first: "முந்தைய பில்லைக் முதலில் செலுத்தவும்!",
      total: "மொத்தம்",
      invoice_pdf: "விலைப்பட்டியலைப் பதிவிறக்கவும் (PDF)",
      details: "கட்டண விவரங்கள்",
      subscribed: "சந்தா செயலில் உள்ளது",
      unsubscribed: "சந்தா ரத்து செய்யப்பட்டது",
      not_paid_yet: "இன்னும் செலுத்தப்படவில்லை",
      by_subscription: "சந்தா மூலம்",
      portal: "சந்தாவை நிர்வகிக்கவும்",
      portal_note: "பில்லிங் வரலாறு, தற்போதைய திட்டங்கள் மற்றும் சேமித்த கட்டண முறைகள்.",
    },
    billing: {
      title: "பில்லிங் விவரங்கள்",
      tax_id: "வரி அடையாள எண்",
    },
    chat: {
      empty: "இந்த ஆர்டர் பற்றி கேள்விகள் உள்ளதா? இங்கே விற்பனையாளருக்குச் செய்தி அனுப்பவும்.",
      placeholder: "விற்பனையாளருக்கு ஒரு செய்தியை எழுதவும்",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      title: "சேவை முன்னேற்றம்",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "திரும்பக் கோரிக்கைகள்",
    },
    files: {
      scan_note: "பதிவிறக்கிய கோப்புகளைத் திறப்பதற்கு முன் உங்கள் ஆன்டிவைரஸ் மூலம் ஸ்கேன் செய்யவும்.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "ஆர்டரைத் திரும்பப் பெறுதல்",
      withdrawn: "இந்த ஆர்டர் திரும்பப் பெறப்பட்டது.",
      until: "இந்த ஆர்டரை {date} வரை திரும்பப் பெறலாம்.",
      expired: "இந்த ஆர்டருக்கான திரும்பப் பெறும் காலம் முடிந்துவிட்டது.",
      expired_on: "இந்த ஆர்டருக்கான திரும்பப் பெறும் காலம் {date} அன்று முடிந்தது.",
      no_auto_refund:
        "இந்தக் கட்டண முறைக்கு தானியங்கி பணத்திருப்பம் ஆதரிக்கப்படவில்லை. விற்பனையாளரைத் தொடர்பு கொள்ளவும்.",
      action: "ஆர்டரைத் திரும்பப் பெறவும்",
      confirm_title: "ஆர்டரைத் திரும்பப் பெறுதலை உறுதிப்படுத்தவும்",
      confirm_message:
        "இந்தச் செயல் செலுத்திய தொகைக்கு முழு தானியங்கி பணத்திருப்பத்தைக் கோருகிறது. ஆர்டர் இன்னும் அனுப்பப்படவில்லை என்றால், அது தானாகவே ரத்து செய்யப்படும்.",
      confirm_check:
        "இந்த ஆர்டரைத் திரும்பப் பெற்று முழுப் பணத்திருப்பத்தைக் கோர விரும்புகிறேன் என்பதை உறுதிப்படுத்துகிறேன்.",
      confirm_action: "திரும்பப் பெறுதலை உறுதிப்படுத்தவும்",
      submitted: "ஆர்டரைத் திரும்பப் பெறும் கோரிக்கை சமர்ப்பிக்கப்பட்டது.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "டெலிவரி",
      subtitle: "வாங்குபவர் தகவல்",
      confirm_received_action: "தயாரிப்பு ரசீதை உறுதிப்படுத்தவும்",
      confirm_received_info:
        "நீங்கள் ஆர்டரைப் பெற்றிருந்தால் உறுதிப்படுத்தல் பொத்தானைக் கிளிக் செய்யவும். தேவைப்பட்டால், நீங்கள் உறுதிப்படுத்தலைப் பெற்றால், நீங்கள் ஒரு பரிந்துரையைச் சமர்ப்பிக்க முடியும்.",
      confirm_title: "உங்கள் ஆர்டர் கிடைத்ததா?",
      confirm_pickup_title: "உங்கள் ஆர்டரைப் பெற்றுக்கொண்டீர்களா?",
      confirm_auto: "இல்லையெனில் இது {when} தானாகவே நிறைவடையும்.",
      Recipient: "பெறுபவர்",
      bill: "விலைப்பட்டியல்",
      name: "பெயர்",
      tel: "தொலைபேசி",
      email: "மின்னஞ்சல்",
      country: "நாடு",
      state: "நிலை",
      city: "நகரம்",
      address: "முகவரி",
      building_no: "கட்டிட எண்",
      unit_no: "அலகு எண்",
      postal_code: "அஞ்சல் குறியீடு",
      description: "விளக்கம்",
      order_delivered: "ஆர்டர் வழங்கப்பட்டுள்ளது.",
      delivery_time: "டெலிவரி நேரம்",
      tracking_code: "கண்காணிப்பு குறியீடு",
      tracking_url: "கண்காணிப்பு URL",
      copy: "நகலெடு",
      copied: "நகலெடுக்கப்பட்டது",
      track_carrier: "கூரியர் தளத்தில் கண்காணிக்கவும்",
      delivered_on: "{date} அன்று டெலிவரி செய்யப்பட்டது.",
      picked_up_on: "{date} அன்று பெற்றுக்கொள்ளப்பட்டது.",
      cancelled_before_ship:
        "இந்த ஆர்டர் அனுப்பப்படுவதற்கு முன்பே ரத்து செய்யப்பட்டது. எதுவும் டெலிவரி செய்யப்படாது.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "ஷிப்மென்ட் நிலவரம்",
        pickup_title: "பெற்றுக்கொள்ளும் நிலவரம்",
        carrier: "கூரியர் நிறுவனம்",
        service: "ஷிப்பிங் சேவை",
        courier: "கடையின் கூரியர்",
        store: "கடை டெலிவரி",
        call_courier: "கூரியரை அழைக்கவும்",
        waiting: "ஆர்டர் அனுப்பப்பட்டதும் கண்காணிப்பு நிலவரங்கள் இங்கே தோன்றும்.",
        waiting_pickup:
          "உங்கள் ஆர்டர் பெற்றுக்கொள்ளத் தயாரானதும் இங்கே காண்பீர்கள்.",
        placed: "ஆர்டர் செய்யப்பட்டது",
        scheduled: "கூரியர் சேகரிப்பு திட்டமிடப்பட்டது",
        sent_service: "{carrier}-இடம் ஒப்படைக்கப்பட்டது",
        sent_courier: "கூரியரிடம் ஒப்படைக்கப்பட்டது",
        sent_store: "{seller} அனுப்பியது",
        ready: "பெற்றுக்கொள்ளத் தயார்",
        ready_note: "உங்கள் ஆர்டர் பெற்றுக்கொள்ளும் இடத்தில் உங்களுக்காகக் காத்திருக்கிறது.",
        transit: "போக்குவரத்தில்",
        transit_service:
          "{carrier} உங்கள் பார்சலைக் கொண்டு வருகிறது. புதிய கூரியர் ஸ்கேன்கள் இங்கே தோன்றும்.",
        transit_courier: "{carrier} உங்கள் ஆர்டருடன் வந்துகொண்டிருக்கிறார்.",
        transit_store:
          "{seller} இந்த ஆர்டரைத் தானே டெலிவரி செய்கிறது. இந்த முறையில் நேரடி கண்காணிப்பு இல்லை.",
        scan: "கூரியர் நிலவரம்",
        cod_paid: "டெலிவரியின்போது பணம் வசூலிக்கப்பட்டது",
        delivered: "டெலிவரி செய்யப்பட்டது",
        delivered_note: "பெறுநரிடம் ஒப்படைக்கப்பட்டது",
        picked_up: "பெற்றுக்கொள்ளப்பட்டது",
        picked_up_note: "பெற்றுக்கொள்ளும் இடத்தில் சேகரிக்கப்பட்டது",
        returned: "விற்பனையாளருக்குத் திருப்பி அனுப்பப்பட்டது",
        returned_note: "பார்சல் திருப்பி அனுப்பப்பட்டது, உங்களை வந்தடையவில்லை.",
        canceled: "ஷிப்மென்ட் ரத்து செய்யப்பட்டது",
        canceled_note: "விற்பனையாளர் அல்லது கூரியர் இந்த ஷிப்மென்டை ரத்து செய்தார்.",
        next_delivery: "டெலிவரி",
        next_pickup: "பெற்றுக்கொள்ளுதல்",
      },

      notifications: {
        confirm_delivery: "உங்கள் ஆர்டர் உறுதிப்படுத்தப்பட்டது.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "பொருட்களின் அசல் தன்மைக்கான உத்தரவாதம்",
      return: "திரும்பு",
      return_item: "பொருளைத் திருப்பி அனுப்பவும்",
      customized: "தனிப்பயனாக்கப்பட்டது",
      waiting_confirm: "இந்தப் பொருளை விற்பனையாளர் உறுதிப்படுத்தக் காத்திருக்கிறது",
      returnable_until: "{date} வரை திருப்பி அனுப்பலாம்",
      return_requested: "திரும்பக் கோரப்பட்டது",
      view_request: "கோரிக்கையைப் பார்க்கவும்",
      table: {
        product: "பொருளின் பெயர்",
        count: "எண்ணு",
        unit_price: "அலகு விலை",
        total_price: "மொத்த விலை",
        discount: "தள்ளுபடி",
        final_price: "இறுதி விலை",
        returned: "திரும்பினார்",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "திரும்பு",
    count_input: "திரும்பிய பொருட்களின் எண்ணிக்கை",
    count_input_message: "நீங்கள் எத்தனை பொருட்களைத் திருப்பித் தருகிறீர்கள்?",
    reason_input: "திரும்புவதற்கான காரணம்",
    reason_input_message: "இந்த உருப்படியைத் திரும்பப் பெறுவதற்கான காரணத்தைத் தேர்ந்தெடுக்கவும்.",
    note_input: "விளக்கம்",
    note_input_hint: "திரும்புவதற்கான காரணத்தை விவரிக்கவும்..",
    note_input_message:
      "தேவைப்பட்டால், இந்த உருப்படியைத் திருப்பித் தருவதற்கான காரணத்தை விவரிக்கவும்.",
    media_message:
      "தயாரிப்பு நிலை தகவலுக்கு சிறந்த ஆதரவைப் பெற, தயாரிப்பின் படம், ஆடியோ அல்லது வீடியோவை இங்கே பதிவேற்றலாம். கோப்பைத் தேர்ந்தெடுப்பது தானாகவே அனுப்பப்பட்டு உறுதிப்படுத்தப்படும்.",
    video: "வீடியோ",
    voice: "குரல்",
    add_action: "திரும்பக் கோரிக்கையை அனுப்பவும்",
    notifications: "உங்கள் திரும்பக் கோரிக்கை வெற்றிகரமாகப் பதிவுசெய்யப்பட்டது.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "ஆர்டர்",
    info: {
      title: "மெய்நிகர் தயாரிப்பு வாங்கப்பட்டது",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "எனது தனிப்பட்ட தகவல்",
    name: "பெயர்",
    email: "மின்னஞ்சல்",
    tel: "டெல்",
    identity: "அங்கீகார",
    success_kyc: "சரிபார்க்கப்பட்ட KYC",
    no_kyc: "KYC இல்லை",
    club: "பயனர் நிலை",
    subscription: "செய்தி சந்தா",
    leave_shop: "இந்த ஸ்டோரிலிருந்து வெளியேறி அனைத்து வாடிக்கையாளர்களின் நிலையையும் அகற்றவும்",
    leave_shop_action: "கடையை விடுங்கள்",
    edit_personal_info: "தனிப்பட்ட தகவலை திருத்தவும்",
    leave_dialog: {
      title: "கடையை விடுங்கள்",
      message:
        "இந்த ஸ்டோரில் குழுவிலகுவதால் உங்கள் ஆர்டர் தகவல் மற்றும் பதிவுகள் நீக்கப்படாது.",
      action: "கிளம்பு",
    },
    notifications: {
      leave_success: "கடையை விடுங்கள்",
    },
    club_table: {
      discount: "தள்ளுபடி",
      limit: "அளவு",
      currency: "நாணய",
      free_shipping: "இலவச ஷிப்பிங்",
    },

    my_profile: {
      title: "என் சுயவிவரம்",
      subtitle: "இது இந்தக் கடைக்கான என் வாடிக்கையாளர் சுயவிவரத் தகவல்.",
      edit_action: "சுயவிவரத்தைத் திருத்து"
    },
    subscribe_status: {
      subscribed: "சமீபத்திய செய்திகள் மற்றும் சலுகைகளை மின்னஞ்சல் மூலம் பெற நான் சந்தா செய்துள்ளேன்.",
      unsubscribed: "மின்னஞ்சல் மூலம் செய்திகள் அல்லது சலுகைகளை பெற நான் சந்தா செய்யவில்லை."
    },
    my_club: {
      subtitle: "என் கிளப் நிலையும் அதன் நன்மைகளும்."
    },
    kyc: {
      subtitle: "இது என் உலகளாவிய அடையாளத் தகவல்."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    order_summary: "ஆர்டர் சுருக்கம்",
    bill_unavailable: "உங்கள் மொத்தத் தொகையைக் கணக்கிட முடியவில்லை.",
    retry_bill: "மீண்டும் முயற்சிக்கவும்",
    title: "வணிக கூடை",
    total_price: "மொத்த தொகை",
    shipping: "கப்பல் செலவு",
    free_shipping: "இலவச ஷிப்பிங்",
    shipping_not_pay: "சேர்க்கப்படவில்லை",
    total_discount: "மொத்த தள்ளுபடி",
    customer_club: "கிளையண்ட் கிளப் உறுப்பினர்",
    customer_club_discount: "உறுப்பினர் தள்ளுபடி",
    final_price: "இறுதி கட்டணம்",
    lead_time: "தயாரிப்பு நேரம்",
    lead_time_unit: "மணி",
    receive_time: "விருப்பமான விநியோக நேரம்",
    select_time: "டெலிவரி நேரத்தைத் தேர்ந்தெடுக்கவும்",
    no_select_time: "கூடிய விரைவில்",
    transportation_type: "கப்பல் வகை",
    days_input: "விநியோக நாட்கள்",
    days_input_label: "நாட்கள்",
    days_input_no_data: "குறைந்தது ஒரு நாளையாவது தேர்ந்தெடுக்கவும்",
    time_input: "டெலிவரி நேரம்",
    time_input_label: "டெலிவரி மணிக்கு",
    time_input_label_no_data: "குறைந்தபட்சம் ஒரு நேர இடைவெளியைத் தேர்ந்தெடுக்கவும்",
    support_cod: "டெலிவரி போது பணம்",
    not_support_cod: "உள்ளூரில் பணம் செலுத்த முடியவில்லை!",
    final_confirm_action: "இறுதி ஆர்டர் உறுதிப்படுத்தல்",
    pay_and_complete_action: "இப்போது செலுத்த",
    pre_confirm_service: "கோரிக்கையை சமர்ப்பிக்கவும்",
    cross_selling_discount: "சேகரிப்பு தள்ளுபடி",

    errors: {
      no_address: "உங்கள் ஆர்டரை அனுப்ப விரும்பும் முகவரியைத் தேர்ந்தெடுக்கவும்.",
      no_phone: "பொருட்களின் ரசீதை ஒருங்கிணைக்க தொடர்பு எண்ணை உள்ளிடவும்.",
      select_billing_country: "உங்கள் பில்லிங் நாட்டைத் தேர்ந்தெடுக்கவும்",
      select_billing_state: "உங்கள் வரிப் பகுதியைத் தேர்ந்தெடுக்கவும்",
    },
    same_billing_address: "பெறுநரின் தகவல் போலவே பில்லிங் தகவல்",
    invoice_recipient: "விலைப்பட்டியல் பெறுநர்",
    same_billing_address_desc:
      "பில்லிங் முகவரியும் ஷிப்பிங் முகவரியும் ஒன்றுதான்.",
    custom_billing_info: "வெவ்வேறு பில்லிங் தகவல்",
    custom_billing_info_desc:
      "உங்கள் TAX எண்ணை உள்ளிட்டு பில்லிங்கிற்கு வேறு முகவரியை அமைக்கலாம்.",
    basket_empty: "கூடை காலியாக உள்ளது",
    browse_products: "தொடர்ந்து ஷாப்பிங் செய்யவும்",
    extra_shipping_count: "நீங்கள் {count} தொகுப்புகளைப் பெறுவீர்கள்.",
    select_location_error:
      "வரைபடத்தில் கப்பலின் ரசீது இடத்தைக் கண்டுபிடித்து, பெறுநரின் சரியான முகவரியைத் தீர்மானிக்க வரைபடத்தின் நடுவில் உள்ள குறிகாட்டியைக் கிளிக் செய்யவும்.",

    billing_business_desc: "இது TAX எண்ணைக் கொண்ட வணிகக் கணக்கு.",
    billing_personal_desc: "இது ஒரு தனிப்பட்ட கணக்கு.",
    business_vat: {
      enter_details: "பில்லிங் விவரங்களை உள்ளிடவும்",
      street_address: "தெரு முகவரி",
      number_hint: "ஐரோப்பிய ஒன்றிய VAT சரிபார்ப்புக்கு, நாட்டு முன்னொட்டைச் சேர்க்கவும்.",
      verification_details:
        "சரிபார்க்கும்போது உங்கள் VAT எண்ணும் வணிக விவரங்களும் ஐரோப்பிய ஒன்றிய VAT தகவல் பரிமாற்ற அமைப்புக்கு (VIES) அனுப்பப்படும்.",
      verify: "VAT எண்ணைச் சரிபார்க்கவும்",
      complete_details: "சரிபார்க்க, உங்கள் பதிவுசெய்த வணிகப் பெயரையும் முழு பில்லிங் முகவரியையும் உள்ளிடவும்.",
      verified: "VAT எண்ணும் வணிக விவரங்களும் சரிபார்க்கப்பட்டன. இந்த ஆர்டருக்கு நிலையான வரி விதிகள் பொருந்தும்.",
      reverse_charge: "VAT சரிபார்க்கப்பட்டது. இந்த ஆர்டரில் தகுதியான பொருட்களுக்குத் தலைகீழ் கட்டண முறை பொருந்தும்.",
      invalid: "VAT எண்ணைச் சரிபார்க்க முடியவில்லை. எண்ணையும் நாட்டையும் சரிபார்க்கவும். நிலையான வரி விதிகள் பொருந்தும்.",
      unavailable: "VAT சரிபார்ப்பு தற்காலிகமாகக் கிடைக்கவில்லை. நிலையான வரி விதிகள் பொருந்தும்.",
      identity_unconfirmed: "VIES இந்த வணிக விவரங்களை உறுதிப்படுத்த முடியவில்லை. உங்கள் பதிவுசெய்த பெயரையும் முகவரியையும் சரிபார்க்கவும். நிலையான வரி விதிகள் பொருந்தும்.",
      not_eligible: "இந்த ஆர்டர் ஐரோப்பிய ஒன்றிய VAT சரிபார்ப்புக்குத் தகுதியற்றது. நிலையான வரி விதிகள் பொருந்தும்.",
      save_failed: "உங்கள் பில்லிங் மாற்றங்களைச் சேமிக்க முடியவில்லை.",
      retry_save: "மீண்டும் சேமிக்கவும்",
    },
    removed_items: {
      title: "இந்த ஆர்டரில் சேர்க்கப்படவில்லை",
      hint: "உங்கள் கார்ட்டில் உள்ள மற்ற பொருட்களை நீங்கள் இன்னும் வாங்கலாம். உங்கள் இருப்பிடம் அல்லது முகவரி தவறாக இருந்தால் அதைத் திருத்தவும், அந்தப் பொருள் மீண்டும் கார்ட்டில் சேரும்.",
    },

    no_billing_title: "பில்லிங் இல்லை",
    no_billing_desc: "பில்லிங் முகவரியை காலியாக விடவும்.",

    can_pay_cod_message:"இந்த ஆர்டருக்கான கட்டணத்தை டெலிவரி நேரத்தில் ரொக்கமாக செலுத்தலாம்.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "எக்ஸ்",
    lead_unit: "மணி",
    count_input: "எண்ணு",
    edit_add_ons: "கூடுதல் விருப்பங்களைத் திருத்தவும்",

    price_changed: "விலை மாறிவிட்டது. புதிய விலை:",
    offer: "{count}x உருப்படிக்கு {percent}% தள்ளுபடி கிடைக்கும்",
    offer_free: "{count}xஐ இலவசமாகப் பெறுங்கள்",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "எனது முகவரிகள்",
    subtitle:"உங்கள் சேமித்த முகவரிகளை இங்கே பார்க்கவும்; புதிய ஒன்றை எளிதாகச் சேர்க்கவும்.",
    new_action: "புதிய முகவரி",
    receiver: "பெறுநர்",
    address: "முகவரி",
    building_no: "உரிமத் தட்டு",
    building_unit: "அலகு",
    postcode: "அஞ்சல் குறியீடு",
    tel: "டெல்",
    description: "குறிப்பு",

    map: {
      title: "எனது முகவரிகள்",
      confirm: "முகவரி பதிவு",
      address_type: "முகவரி",
      receptor_type: "பெறுபவர்",
    },
    add_dialog: {
      title: "புதிய முகவரி பெயர்",
      message: "புதிய முகவரிக்கான தலைப்பை உள்ளிடவும்.",
      address_name_input: "முகவரி (தேவை)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "திரும்பக் கோரிக்கைகள்",
    subtitle:"உங்கள் திரும்பப்பெறல் கோரிக்கைகளை இங்கே பார்க்கவும். திரும்பப்பெறல் கொள்கையுள்ள பொருட்களுக்கு, ஆர்டர் பக்கத்தில் திரும்பப்பெறல் கோரிக்கையை சமர்ப்பிக்கலாம்.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "விருப்பப்பட்டியல்",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "எனது கருத்துகள்",
    first_post: "முதல் பதிவு",
    last_edit: "கடைசியாக திருத்தம்",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "எனது பரிசு அட்டைகள்",
    add_action: "அட்டையைச் சேர்க்கவும்",
    add_card_dialog: {
      title: "பரிசு அட்டையைச் சேர்க்கவும்",
      message:
        "அட்டை எண் மற்றும் பாதுகாப்புக் குறியீட்டை உள்ளிடவும். உங்கள் கணக்கில் பரிசு அட்டை சேர்க்கப்படும்.",
      card_number_input: "அட்டை எண்",
      info: "குறிப்பு: கடையில் வாங்கும் போது, பரிசு அட்டைகள் மூலம் பணம் செலுத்தும் விருப்பம் காட்டப்படும். இந்த விருப்பத்தைத் தேர்ந்தெடுப்பதன் மூலம், உங்கள் ரீசார்ஜ் இருப்புத் தொகை ஆர்டர் தொகையிலிருந்து கழிக்கப்படும்.",
      add_action: "அட்டை பதிவு",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "தயாரிப்பு ஒப்பிடு",
    action_button: "ஒப்பிடு",

    /** {@see SComparisonList} **/
    list: {
      no_data: "ஒப்பீட்டு பட்டியலில் எந்த தயாரிப்புகளும் சேர்க்கப்படவில்லை.",
      price: "விலை",
      type: "வகை",
      brand: "பிராண்ட்",
      warranty: "உத்தரவாதம்",
      variants_comparison: "தயாரிப்பு வகைகளை ஒப்பிடுக",
      spec: "தொழில்நுட்ப குறிப்புகள்",
      pros: "நன்மை",
      cons: "பாதகம்",
      user_review: "பயனர் கருத்துகள்",
      rating: "மதிப்பீடு",
      rating_count: "மதிப்புரைகளின் எண்ணிக்கை",
      info: "பின்வரும் இணைப்பை அனுப்புவதன் மூலம் இந்த தயாரிப்பு ஒப்பீட்டு அட்டவணையை உங்கள் நண்பர்களுடன் பகிர்ந்து கொள்ளலாம் அல்லது இந்த இணைப்பைச் சேமிப்பதன் மூலம் அதை அணுகலாம்.",
      copy_action: "ஒப்பீட்டு இணைப்பை நகலெடுக்கவும்",
      check_list: ["ஆம்", "உள்ளது"],
      cross_list: ["இல்லை", "இல்லை"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "அசல் மட்டுமே",
    only_has_discount: "தள்ளுபடி மட்டுமே",
    price_range: "விலை வரம்பு",
    brands: "பிராண்ட்",
    main_shop_page: "ஸ்டோர் பிரதான பக்கம்",
    home: "வீடு",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "அன்புள்ள {user}, நீங்கள் இந்த தயாரிப்பை வாங்கியுள்ளீர்கள். இந்த தயாரிப்பு பற்றி நீங்கள் என்ன நினைக்கிறீர்கள்?",
    notification: {
      title: "வாழ்த்துக்கள்",
      message: "உங்கள் கருத்து பதிவு செய்யப்பட்டுள்ளது.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "வலைப்பதிவு",
    add_new_blog: "புதிய வலைப்பதிவு",
    popular: "பிரபலமானது",
    topics: "தலைப்புகள்",
    suggestions: "பரிந்துரைகள்",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "எங்களை பற்றி",
    terms: "பயன்பாட்டு விதிமுறைகளை",
    privacy: "தனியுரிமைக் கொள்கை",
    contact_us: "எங்களை தொடர்பு கொள்ள",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "எங்களை தொடர்பு படிவத்தில்",
    name: "பெயர்",
    email: "மின்னஞ்சல்",
    phone: "தொலைபேசி",
    message: "செய்தி",
    notifications: {
      success: "உங்கள் செய்தி அனுப்பப்பட்டது.",
    },
    submitted_title: "எங்களை அணுகியதற்கு நன்றி!",
    submitted_message:
      "எங்களைத் தொடர்புகொள்வதில் உங்கள் நேரத்தை நாங்கள் பாராட்டுகிறோம். உங்கள் செய்தி பெறப்பட்டது, எங்கள் குழு தற்போது அதை மதிப்பாய்வு செய்து வருகிறது. நாங்கள் கூடிய விரைவில் பதிலளிப்போம், இந்த நேரத்தில் நீங்கள் பொறுமையாக இருப்பதற்கு நன்றி. உங்கள் ஆர்வமும் கருத்தும் எங்களுக்கு முக்கியம், மேலும் உங்களுக்கு சிறந்த ஆதரவை வழங்க நாங்கள் கடமைப்பட்டுள்ளோம்.",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "கட்டணம் உறுதிப்படுத்தல்",
      payment_success: "கட்டணம் செலுத்தப்பட்டது.",
      buy_title: "வாங்க",
      pay_by_giftcards: "உங்கள் ஆர்டர் பரிசு அட்டை மூலம் செலுத்தப்பட்டது.",
      free_order: "உங்கள் ஆர்டர் இலவசம்.",
      pay_by_cod: "உங்கள் ஆர்டர் கேஷ் ஆன் டெலிவரியாக சேர்க்கப்பட்டது.",
      pay_by_dir:
        "உங்கள் ஆர்டர் வெற்றிகரமாக சேர்க்கப்பட்டது. இப்போது நீங்கள் நேரடி பணப் பரிமாற்றம் மூலம் பணம் செலுத்தலாம் மற்றும் ஆர்டர் பக்கத்தில் கட்டண ரசீதை பதிவேற்றலாம்.",
      pay_title: "பணம் செலுத்துதல்",
      qr_code_payment: "கட்டண QR குறியீடு முகவரி உருவாக்கப்பட்டது.",
      connecting_to_online_gateway: "ஆன்லைன் கட்டண நுழைவாயிலுடன் இணைக்கிறது.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "ஆரம்பம் வரை இருந்தது",
    title_between_start_end: "இறுதிவரை இருந்தது",
    title_after_end: "முடிந்தது",
    title_no_start_end: "கால அவகாசம் இல்லாமல்!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "நீங்கள் ஒரு ஆர்டருக்கு ஒரு பரிசைப் பெறலாம்.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "கூப்பனைத் தேர்ந்தெடுக்கவும்",
    coupon_code: "கூப்பன் குறியீடு",
    add_coupon: "கூப்பனைச் சேர்க்கவும்",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "வெண்ணெய் வடிவம் இயக்கப்படவில்லை!",
    last_update: "கடைசியாக புதுப்பிக்கப்பட்டது:",
    step1:
      "1. நீங்கள் ஆர்டர் செய்ய விரும்பும் பொருளின் பெயர் மற்றும் விவரங்களை உள்ளிட்டு சேர் பொத்தானைக் கிளிக் செய்யவும்.",
    title_plc: "தயாரிப்பின் பெயரை உள்ளிடவும்.",
    description_plc: "உங்களிடம் அதிகமான தயாரிப்பு விளக்கங்கள் உள்ளதா?",
    link_plc: "தயாரிப்புக்கான இணைப்பு உங்களிடம் உள்ளதா?",
    image: "தயாரிப்பு படம்",
    image_msg: "தேவைப்பட்டால் தயாரிப்பு படத்தை அனுப்பலாம்.",
    add_item: "பொருளைச் சேர்க்கவும்",
    items_list: "கோரப்பட்ட தயாரிப்புகளின் பட்டியல்",
    currency_msg: "இந்த ஆர்டரின் தொகையை இந்த நாணயத்துடன் செலுத்த வேண்டும்.",
    step2:
      "2. தேவையான அனைத்து பொருட்களையும் சேர்த்த பிறகு, ஆர்டர் மதிப்பாய்வு கோரிக்கை பொத்தானைக் கிளிக் செய்யவும். இந்த கட்டத்தில், நாங்கள் ஆர்டரை மதிப்பாய்வு செய்து விலையைப் பற்றி உங்களுக்குத் தெரிவிப்போம். இந்த இணைப்பைக் கிளிக் செய்வதன் மூலம், விலை மற்றும் கட்டண இணைப்பைப் பார்க்க முடியும்.",
    order_action: "ஆர்டர் பதிவு",
    show_all: "அனைத்தையும் காட்டு",
    show_accepted: "உறுதிப்படுத்தப்பட்ட பொருட்களைக் காட்டு",
    last_orders: "உங்கள் சமீபத்திய ஆர்டர்களின் பட்டியல்",
    pending_status: "பரிசீலனையில் உள்ளது",
    check_now: "ஆர்டரைச் சரிபார்க்கவும்",
    add_new_order: "புதிய ஆர்டர் செய்யுங்கள்",
    pay_online: "ஆன்லைனில் பணம் செலுத்துங்கள்",
    pricing_not_completed_message:
      "உங்கள் ஆர்டர் மதிப்பாய்வு செய்யப்படுகிறது. உங்கள் ஆர்டர் விரைவில் மதிப்பாய்வு செய்யப்பட்டு விலை நிர்ணயிக்கப்படும், மேலும் நீங்கள் ஆர்டரைச் செலுத்த முடியும்.",

    select_address_message:
      "தயவுசெய்து உங்கள் முகவரியை உள்ளிடவும், பின்னர் நீங்கள் ஆர்டரைச் சமர்ப்பிக்கலாம்.",

    delete_item_dialog: {
      title: "ஷாப்பிங் கார்ட்டில் இருந்து உருப்படியை அகற்றவும்",
      message: "கார்ட்டில் இருந்து இந்த உருப்படியை நீக்க வேண்டுமா?",
      action: "ஆம், நீக்கு",
    },

    notifications: {
      order_success: "உங்கள் ஆர்டர் வெற்றிகரமாக வைக்கப்பட்டது.",
      delete_success: "உருப்படி நீக்கப்பட்டது.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "ஆர்டர் உருவாக்கம்",
    message:
      "தயாரிப்பு குறியீட்டை ஸ்கேன் செய்வதன் மூலம் நீங்கள் வாங்க விரும்பும் தயாரிப்புகளின் பட்டியலை உருவாக்கவும்.",

    currency_msg: "நீங்கள் செலுத்த விரும்பும் நாணயம்.",
    order_action: "பணம் செலுத்துதல்",
    add_new_order: "புதிய ஆர்டர்",
    continue_order: "தொடரவும்",

    delete_item_dialog: {
      title: "ஷாப்பிங் கார்ட்டில் இருந்து உருப்படியை அகற்றவும்",
      message: "கார்ட்டில் இருந்து இந்த உருப்படியை நீக்க வேண்டுமா?",
      action: "ஆம், நீக்கு",
    },
    notifications: {
      order_success: "உங்கள் ஆர்டர் வெற்றிகரமாக வைக்கப்பட்டது.",
      delete_success: "உருப்படி நீக்கப்பட்டது.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "கட்டண ரசீது படத்தை பதிவேற்றவும்.",
    upload_payment_receipt_done:
      "✔ நீங்கள் ஏற்கனவே ரசீது படத்தை பதிவேற்றியுள்ளீர்கள், எங்கள் ஒப்புதலுக்காக காத்திருக்கவும். நீங்கள் மாற்ற வேண்டும் என்றால், முந்தைய படத்தை புதியதாக மாற்றலாம்.",
    public_form_title: "பணப் பரிமாற்றத்திற்கான கணக்குத் தகவல்",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "செய்ய வேண்டிய பட்டியல்",
      message: "நீங்கள் செய்ய விரும்பும் வேலையின் தலைப்புகளைக் குறிப்பிடவும், அது எவ்வளவு தூரம் முன்னேறியுள்ளது என்பதை வாங்குபவருக்குத் தெரியப்படுத்தவும்.",
    },
    booking: {
      title: "முன்பதிவு / முன்பதிவு",
      message: "இந்த ஆர்டர் ஒரு குறிப்பிட்ட நேரத்தில் செயல்படுத்தப்படும், வாடிக்கையாளர் விரும்பிய காலத்தைத் தேர்ந்தெடுத்துள்ளார், தேர்ந்தெடுக்கப்பட்ட காலத்தில் ஏதேனும் மாற்றங்களைச் செய்ய விரும்பினால், வாடிக்கையாளருக்குத் தெரியப்படுத்தவும்.",

      selected_checkin: "வாடிக்கையாளரால் தேர்ந்தெடுக்கப்பட்ட செக்-இன்",
      selected_checkout: "வாடிக்கையாளரால் தேர்ந்தெடுக்கப்பட்ட செக்-அவுட்",
      change_days_question:
        "வாடிக்கையாளர் தேர்ந்தெடுத்த நாட்களில் நீங்கள் மாற்ற வேண்டுமா?",
      show_calendar: "ஆர்டர்களின் காலெண்டரைக் காட்டு",
    },
    pricing: {
      title: "விலை நிர்ணயம்",
      message: "இந்த சேவைக்கு எவ்வளவு கட்டணம் வசூலிக்கிறீர்கள்?",
    },
    subscription: {
      title: "சந்தா",
      message:
        "தினசரி அடிப்படையில் இந்த சேவையை வாங்குவதன் மூலம் சந்தா காலத்தை நீங்கள் தேர்வு செய்யலாம். நீங்கள் ஏற்கனவே உள்ளிட்ட இயல்புநிலை மதிப்புகளை மாற்ற விரும்பினால் வாங்குபவருக்கு தெரியப்படுத்தவும்.",
      duration: "சந்தா காலம்",
    },
    charge: {
      title: "கட்டணம்",
      message:
        "இந்த உருப்படிக்கான கட்டணத்தைக் குறிப்பிட்டுள்ளீர்கள். வாடிக்கையாளர் வாங்கிய பொருளுக்கான கட்டணத் தொகையை மாற்றலாம்.",
      charge: "கட்டணம்",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "அணுகலைச் சரிபார்க்கக் காத்திருக்கிறது...",
    no_access_message:
      "துரதிர்ஷ்டவசமாக, எங்கள் கடைக்கு நீங்கள் அணுகவில்லை.<br/> தயவு செய்து எங்களை தொடர்பு கொள்ளவும்.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "பகிர்வு ஆர்டர்",
    title: "இந்த ஆர்டரை மற்றவர்களுடன் பகிர்ந்து கொள்ளுங்கள்.",
    message:
      "இது பாதுகாப்பான இணைப்பு, உங்களுக்குத் தெரிந்தவர்களுடன் மட்டும் பகிரவும். இந்த இணைப்பைக் கொண்டுள்ள அனைவரும் உங்கள் ஆர்டரை நகலெடுத்து, தேர்ந்தெடுத்த முகவரியைப் பார்க்கலாம். அதில் உங்கள் தற்போதைய கார்ட் பற்றிய தகவல்கள் இருக்கும்.",
    valid_period: "இந்த இணைப்பு 48 மணிநேரத்திற்குப் பிறகு காலாவதியாகிவிடும்.",
    import_order_action: "இறக்குமதி ஆர்டர்",
    retrieve_dialog_title: "வெளிப்புற வரிசையை மீட்டெடுக்கவும்",
    address_included: "கூடை பொருட்களைப் பகிரவும் + முகவரி",
    address_excluded: "கூடை பொருட்களை மட்டும் பகிரவும்",
    shared_cart_title: "உங்களுடன் பகிரப்பட்ட கார்ட்",
    shared_cart_help: "இந்தத் தயாரிப்புகளைப் பார்த்து, தயாரானதும் உங்கள் கார்ட்டில் சேர்க்கவும்.",
    shared_cart_quantity: "அளவு: {count}",
    shared_cart_action: "என் கார்ட்டில் சேர்",
    shared_cart_added: "பொருட்கள் உங்கள் கார்ட்டில் சேர்க்கப்பட்டன",
    shared_cart_add_failed: "பொருட்களைச் சேர்க்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    shared_cart_unavailable: "இந்த கார்ட் இணைப்பு கிடைக்கவில்லை. புதிய இணைப்பை அனுப்புமாறு கடையிடம் கேளுங்கள்.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "விலைகள்",
    inventory: "சரக்கு",
    discount: "தள்ளுபடி",
  },

  rating: {
    product_rating_message:
      "இந்தத் தயாரிப்பு 5 நட்சத்திரங்களில் {rate} மதிப்பீட்டைப் பெற்றுள்ளது மற்றும் {rate_count} நபர்களால் மதிப்பிடப்பட்டுள்ளது.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "ஆராயுங்கள்!",
      same_tags_subtitle: "மேலும் குறிப்பிடத்தக்க தொடர்புடைய பொருட்களைக் கண்டறியவும்.",
      same_category_subtitle: "இந்த வகையில் மேலும் குறிப்பிடத்தக்க பொருட்களைக் கண்டறியவும்.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product} உடன் ஆர்டர் செய்யவும்",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "{vendor} கடையைப் பார்க்கவும்",
  },

  login: {
    welcome: "வரவேற்கிறோம்",
  },


};
