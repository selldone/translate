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
    buy_in_store: "स्टोर में खरीदें",
    buy_handoff: "अपनी खरीदारी पूरी करने के लिए स्टोर पर जाएँ।",
    open_image: "उत्पाद की इमेज खोलें",
    select_media: "मीडिया {number} चुनें",
    previous_media: "पिछला मीडिया",
    next_media: "अगला मीडिया",
    price_unavailable: "कीमत उपलब्ध नहीं",
    price_unavailable_help: "इस चयन की कीमत उपलब्ध नहीं है। मौजूदा कीमत देखने के लिए स्टोर खोलें।",
  },
  /** @see SShopProductRatingView **/
  surveys: ["बहुत गरीब", "गरीब", "सामान्य", "अच्छा", "उत्कृष्ट"],

  /** @see SFooterSection **/
  footer: {
    map: "नक्शा",
    email: "ईमेल",
    phone: "फ़ोन",
    address: "पता",

    copyright:
      "सामग्री का उपयोग केवल गैर-व्यावसायिक उद्देश्यों के लिए और स्रोत के संदर्भ में ({shop_title} के साथ लिंक)। सभी अधिकार {shop_title} के लिए सुरक्षित हैं।",
    powered_by: "द्वारा संचालित",
    privacy: "गोपनीयता नीति",
    term_of_use: "उपयोग की शर्तें",
    shop_app_setting: "दुकान सेटिंग और GDPR",

    dialog_setting: {
      title: "दुकान अनुप्रयोग सेटिंग",
      app_list: "आवेदनों की सूची",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "बिक गया",
    review_unit: "समीक्षा",
    not_original: "असली नहीं",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "फ़िल्टर",
    native: {
      title: "आवेदन लॉगिन",
      message:
        "इस ऐप को आपके स्टोर खाते की जानकारी तक पहुंच की आवश्यकता है। इसमें इस स्टोर पर नाम, संपर्क नंबर, पता, ईमेल, ऑर्डर इतिहास, ऑर्डर देना और टिप्पणियां पोस्ट करना शामिल है।",
      message_bold:
        "इस स्टोर में प्रवेश करने के लिए आधिकारिक स्टोर ऐप का उपयोग करना सुनिश्चित करें।",
    },
  },

  /** @see SortView **/
  sort: {
    title: "इसके अनुसार क्रमबद्ध करें",
    title_small: "इसके अनुसार क्रमबद्ध करें..",
    nothing: "कुछ नहीं",
    most_views: "सबसे ज़्यादा देखे जाने की संख्या",
    most_likes: "सबसे लोकप्रिय",
    most_recent: "नवीनतम",
    most_sell: "सर्वश्रेष्ठ बिक्री",
    cheapest: "सबसे सस्ता",
    most_expensive: "सबसे महंगी",
    only_available: "उपलब्ध",
    view_mode: {
      normal: "सामान्य",
      grid: "जाल",
      list: "सूची",
      insta: "इंस्टा",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "नकली",
    action: "नीलामी",
    compare_limit: "10 आइटम की सीमा",
    compare_add: "तुलना करने के लिए जोड़ें",
    compare_be_in_list: "तुलना सूची में",

    type: "प्रकार",
    brand: "ब्रैंड",
    category: "श्रेणी",
    discount: "छूट",
    track_price: "ट्रैक कीमत",
    waiting_for_auction: "नीलामी का इंतजार?",
    inform_auction: "नीलामी के बारे में बताएं",
    return_in_days: "{days} दिन की वारंटी वापसी",
    support24h7: "समर्थन 24 घंटे 7 दिन",
    support_normal: "काम के घंटे समर्थन",
    original_guarantee: "मूल गारंटी",
    cod_payment: "कैश ऑन डिलीवरी सपोर्ट",

    pros: "पेशेवरों",
    cons: "दोष",

    external_link: "अधिक पढ़ें",
    notifications: {
      congratulation: "बधाई हो",
      waiting_list_add_success:
        "इस उत्पाद की नीलामी होने पर हम आपको सूचित करेंगे।",
      waiting_list_delete_success: "आप नीलामी प्रतीक्षा सूची से बाहर हो गए हैं।",
    },

    offer_message: "{min_quantity} खरीदें, इन आइटम पर {percent}% की छूट पाएं",
    up_to: "अधिकतम {per_order}x प्रति आदेश",
    get_free: "नि: शुल्क पाएं",
    get_off: "{percent}% की छूट पाएं",
    select_a_vendor_message: "कृपया एक विक्रेता का चयन करें।",
    product_description_header: "पेश है {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "बिल की जाने वाली मात्रा · {count} {unit}",
    estimated_total: "अनुमानित कुल",
    enter_area: "चौड़ाई और लंबाई दर्ज करें",
    enter_volume: "चौड़ाई, लंबाई और ऊँचाई दर्ज करें",
    check_dimensions: "चिह्नित माप जाँचें",
    minimum_size: "न्यूनतम बिलिंग · {count} {unit}",
    invalid_dimension: "{range} {unit} दर्ज करें",
    min_dimension: "कम से कम {min} {unit}",
    max_dimension: "अधिकतम {max} {unit}",
    size_unavailable: "यह आकार उपलब्ध मात्रा से बाहर है। माप जाँचें।",
    update_size: "कार्ट में आकार अपडेट करें",
    waiting_for_availability: "उपलब्धता की प्रतीक्षा में",
    inform_me_when_available: "इसके लिए प्रतीक्षा कर रहे हैं?",
    pay_buy: "भुगतान करें और खरीदें",
    quantity: "गिनती करना",
    quantity_in_basket: "कार्ट में आइटम",
    count_unit: "एक्स",
    remove: "हटाना",
    add_to_basket: "कार्ट में जोड़ें",
    buy: "खरीदना",
    subscribe_now: "अब सदस्यता लें",
    unsubscribe: "सदस्यता रद्द",
    select_a_subscription_plan: "पहले एक योजना चुनें!",
    manage_subscriptions: "सदस्यता प्रबंधित करें",
    notifications: {
      inform_add_success: "इसके उपलब्ध होने पर हम आपको बताएंगे.",
      inform_remove_success: "आपको प्रतीक्षा सूची से हटा दिया गया है।",
    },
    zip_pin_input: "ज़िप / पिन",
    zip_pin_not_available_msg: "इस स्थान पर उपलब्ध नहीं है!",
    zip_pin_placeholder: "ज़िप/पिन कोड चुनें...",
    sales_location: "आप कहाँ से खरीद रहे हैं?",
    sales_location_country: "देश",
    sales_location_state: "राज्य या क्षेत्र",
    sales_location_postal: "पिन या पोस्टल कोड",
    sales_location_use: "यह स्थान इस्तेमाल करें",
    sales_location_saved: "स्थान चुना गया",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "समीक्षा",
    spec: "कल्पना",
    comments: "टिप्पणियाँ",
    price: "कीमत",
    rate: "दर",
    comment: "टिप्पणी",
    warranty: "गारंटी",
    return_policy: "वापसी नीति",
    guide: "मार्गदर्शक",
    shipping: "शिपिंग",
    related_products_title: "संबंधित उत्पाद",
    related_categories_title: "संग्रह में खोजें",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "आदेश इतिहास",
      profile: "मेरी प्रोफाइल",
      favorites: "पसंदीदा आइटम",
      gift_cards: "गिफ्ट कार्ड",
      return_requests: "लौटाए गए आदेश",
      basket: "शॉपिंग कार्ट",
    },
    user_menu: {
      my_shops: "मेरे स्टोर",
      go_to_admin: "{shop_name} प्रबंधित करें",
      exit_from: "लॉग आउट {shop_name}",
      logout_failed: "लॉग आउट नहीं हो सका। कृपया फिर से कोशिश करें।",
      chips: "{chips} टोकन",
    },
    login_to_shop: "स्टोर में लॉग इन करें",
    login_to_shop_short: "लॉग इन करें",
    item_in_basket_message: "{count} यह आइटम आपके कार्ट में है।",
    search_title: "स्टोर में खोजें {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "कार्ट",
    basket_is_empty: "आपकी गाड़ी खाली है।",
    total_price: "कुल",
    view_basket: "आपकी गाड़ी",
    more: "अधिक ...",
    accept_and_pay: "चेक आउट",
    items: "सामान)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "अस्वीकार कर दिया",
    table: {
      code: "आदेश कोड",
      reserved: "दिनांक",
      delivery_state: "वितरण की स्थिति",
      price: "कुल कीमत",
      status: "भुगतान की स्थिति",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "आदेश कोड",
      items: "सामान",
      reserved: "दिनांक",
      delivery_state: "नवीनतम स्थिति",
      price: "कुल कीमत",
      status: "भुगतान की स्थिति",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "उपहार पत्र",
      comments: "टिप्पणियाँ",
      favorites: "पसंदीदा",
      return_requests: "रिटर्न",
      addresses: "पतों",
      profile: "प्रोफ़ाइल",
      orders: "आदेश",
      wallets: "वॉलेट",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "मेरे वॉलेट",
    subtitle: "यदि आप पात्र हैं और कैशबैक कार्यक्रम सक्रिय है, तो आपके ऑर्डर का एक हिस्सा आपके वॉलेट में जमा किया जाएगा। आप इस राशि का उपयोग अपनी अगली खरीदारी में कर सकते हैं।"
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'मेरे वॉलेट का बैलेंस',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "आदेश",

    hero: {
      placed: "{date} को ऑर्डर किया गया",
      items: "{count} आइटम | {count} आइटम",
      track: "पैकेज ट्रैक करें",
      cancel_countdown: "इस ऑर्डर के रद्द होने में बचा समय:",
      pay: { title: "अपना भुगतान पूरा करें", lead: "आपका ऑर्डर सहेज लिया गया है। अभी भुगतान करें, हम इसे विक्रेता को भेज देंगे।" },
      review: { title: "ऑर्डर प्राप्त हुआ", lead: "विक्रेता आपके ऑर्डर की समीक्षा कर रहा है और जल्द ही इसकी पुष्टि करेगा।" },
      confirmed: { title: "ऑर्डर की पुष्टि हो गई", lead: "विक्रेता ने आपके ऑर्डर की पुष्टि कर दी है और इसे तैयार करना शुरू करेगा।" },
      preparing: { title: "आपका ऑर्डर तैयार किया जा रहा है", lead: "विक्रेता आपका ऑर्डर तैयार कर रहा है।" },
      sent: { title: "आपकी ओर रवाना", lead: "आपका ऑर्डर भेज दिया गया है। नीचे दिए ट्रैकिंग विवरण से इसे ट्रैक करें।" },
      pickup: { title: "पिकअप के लिए तैयार", lead: "आपका ऑर्डर पिकअप पॉइंट पर आपका इंतज़ार कर रहा है।" },
      pickup_action: "पिकअप विवरण",
      delivered: {
        title: "डिलीवर हो गया",
        lead: "आपका ऑर्डर पूरा हो गया है। खरीदारी के लिए धन्यवाद।",
        lead_dated: "आपका ऑर्डर {date} को डिलीवर हुआ।",
        lead_return: "योग्य आइटम {date} तक वापस किए जा सकते हैं।",
      },
      cancelled: { title: "ऑर्डर रद्द हुआ", lead: "यह ऑर्डर रद्द कर दिया गया था।" },
    },

    credit_notes: {
      title: "क्रेडिट नोट",
      invoice: "मूल इनवॉइस",
      issued: "{date} को जारी",
      full: "पूरा रिफंड",
      partial: "आंशिक रिफंड",
      preview: "PDF देखें",
      preview_named: "क्रेडिट नोट {number} का PDF देखें",
      download: "PDF डाउनलोड करें",
      download_named: "क्रेडिट नोट {number} का PDF डाउनलोड करें",
      unavailable: "क्रेडिट नोट लोड नहीं हो सके।",
      denied: "इस ऑर्डर एक्सेस के साथ क्रेडिट नोट उपलब्ध नहीं हैं।",
      pdf_unavailable: "यह PDF नहीं खुल सका। फिर से कोशिश करें।",
      retry: "फिर से कोशिश करें",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "भुगतान",
      payment_waiting: "भुगतान की प्रतीक्षा करना",
      payment_completed: "चुकाया गया",
      table: {
        title: "शीर्षक",
        amount: "राशि",
        description: "विवरण",
      },
      total_payment: "भुगतान की गई राशि",
      discount: "छूट",
      discount_code: "डिस्काउंट कोड",
      delivery_fee: "शिपिंग लागत",
      delivery_fee_after: "कोई डिलीवरी भुगतान नहीं",

      total_price: "कुल आइटम मूल्य",
      total_items_discount: "आइटम छूट",
      total_price_after_offers: "ऑफ़र लागू करने के बाद कुल",
      total_order_price_before_tax: "प्री-टैक्स कुल मूल्य",

      buyer_payment: "खरीदार भुगतान राशि",

      payment_is_in_require_capture_message:
        "हमें आपका भुगतान प्राप्त हो गया है, परंतु अभी तक उसे कैप्चर नहीं किया गया है।",
      settle_the_earlier_bill_first: "पहले पिछला बिल चुकाओ!",
      total: "कुल",
      invoice_pdf: "इनवॉइस डाउनलोड करें (PDF)",
      details: "भुगतान विवरण",
      subscribed: "सदस्यता सक्रिय",
      unsubscribed: "सदस्यता रद्द",
      not_paid_yet: "अभी भुगतान नहीं हुआ",
      cash_review_pending: "नकद भुगतान की जाँच हो रही है",
      by_subscription: "सदस्यता द्वारा",
      portal: "सदस्यता प्रबंधित करें",
      portal_note: "बिलिंग इतिहास, मौजूदा प्लान और सहेजे गए भुगतान तरीके।",
    },
    billing: {
      title: "बिलिंग विवरण",
      tax_id: "टैक्स आईडी",
    },
    chat: {
      empty: "इस ऑर्डर के बारे में कोई सवाल? यहाँ विक्रेता को संदेश भेजें।",
      placeholder: "विक्रेता को संदेश लिखें",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "ग्राहक उपस्थित नहीं हुए",
      your_timezone: "आपका समय क्षेत्र",
      provider_time: "सेवा प्रदाता का समय",
      add_to_calendar: "कैलेंडर में जोड़ें",
      appointment_reminder: "अपॉइंटमेंट से एक घंटा पहले मुझे ईमेल भेजें",
      title: "सेवा की प्रगति",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "वापसी अनुरोध",
    },
    files: {
      scan_note: "डाउनलोड की गई फ़ाइलें खोलने से पहले उन्हें अपने एंटीवायरस से स्कैन करें।",
      count: "{count} फ़ाइल | {count} फ़ाइलें",
      contact: "स्टोर से संपर्क करें",
      paused: "डाउनलोड अभी रुके हुए हैं।",
      paused_until: "डाउनलोड {date} तक रुके हुए हैं।",
      paused_note: "आपकी फ़ाइल सुरक्षित है और आपका ऑर्डर आपके खाते में रहेगा। स्टोर से संपर्क करें।",
      paused_until_note: "स्टोर की डाउनलोड सीमा फ़िलहाल पूरी हो गई है। आपकी फ़ाइल सुरक्षित है और आपका ऑर्डर आपके खाते में रहेगा। अगर आपको फ़ाइल जल्दी चाहिए, तो स्टोर से संपर्क करें।",
      paused_list_note: "अगर आपको फ़ाइल जल्दी चाहिए, तो स्टोर से संपर्क करें।",
      gone: "यह फ़ाइल अब उपलब्ध नहीं है।",
      gone_note: "स्टोर से संपर्क करें। आपका ऑर्डर और उसकी रसीद आपके खाते में रहेंगे।",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "ऑर्डर वापस लेना",
      withdrawn: "यह ऑर्डर वापस ले लिया गया है।",
      until: "आप यह ऑर्डर {date} तक वापस ले सकते हैं।",
      expired: "इस ऑर्डर को वापस लेने की अवधि समाप्त हो गई है।",
      expired_on: "इस ऑर्डर को वापस लेने की अवधि {date} को समाप्त हो गई।",
      no_auto_refund:
        "इस भुगतान तरीके के लिए स्वचालित रिफंड उपलब्ध नहीं है। कृपया विक्रेता से संपर्क करें।",
      action: "ऑर्डर वापस लें",
      confirm_title: "ऑर्डर वापस लेने की पुष्टि करें",
      confirm_message:
        "इससे भुगतान की गई राशि के पूरे स्वचालित रिफंड का अनुरोध किया जाएगा। अगर ऑर्डर अभी भेजा नहीं गया है, तो यह अपने-आप रद्द हो जाएगा।",
      confirm_check:
        "हाँ, मुझे यह ऑर्डर वापस लेना है और पूरे रिफंड का अनुरोध करना है।",
      confirm_action: "वापस लेने की पुष्टि करें",
      submitted: "ऑर्डर वापस लेने का अनुरोध भेज दिया गया है।",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "वितरण",
      subtitle: "खरीदार की जानकारी",
      confirm_received_action: "उत्पाद रसीद की पुष्टि करें",
      confirm_received_info:
        "अगर आपको ऑर्डर मिला है तो कन्फर्मेशन बटन पर क्लिक करें। यदि आवश्यक हो, तो पुष्टिकरण प्राप्त होने पर आप एक रेफरल सबमिट कर सकेंगे।",
      confirm_title: "आपका ऑर्डर मिल गया?",
      confirm_pickup_title: "अपना ऑर्डर ले लिया?",
      confirm_auto: "वरना यह {when} अपने-आप पूरा हो जाएगा।",
      Recipient: "प्राप्तकर्ता",
      bill: "इनवॉइस",
      name: "नाम",
      tel: "फ़ोन",
      email: "ईमेल",
      country: "देश",
      state: "राज्य",
      city: "शहर",
      address: "पता",
      building_no: "भवन का नंबर",
      unit_no: "खड संख्या",
      postal_code: "पोस्टकोड",
      description: "विवरण",
      order_delivered: "आदेश दिया जा चुका है।",
      delivery_time: "डिलीवरी का समय",
      tracking_code: "ट्रैकिंग कोड",
      tracking_url: "ट्रैकिंग URL",
      copy: "कॉपी करें",
      copied: "कॉपी हो गया",
      track_carrier: "कैरियर की साइट पर ट्रैक करें",
      delivered_on: "{date} को डिलीवर हुआ।",
      picked_up_on: "{date} को लिया गया।",
      cancelled_before_ship:
        "यह ऑर्डर भेजे जाने से पहले रद्द कर दिया गया था। कुछ भी डिलीवर नहीं किया जाएगा।",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "शिपमेंट अपडेट",
        pickup_title: "पिकअप अपडेट",
        carrier: "शिपिंग कैरियर",
        service: "शिपिंग सेवा",
        courier: "स्टोर कूरियर",
        store: "स्टोर डिलीवरी",
        call_courier: "कूरियर को कॉल करें",
        waiting: "ऑर्डर भेजे जाने के बाद ट्रैकिंग अपडेट यहाँ दिखेंगे।",
        waiting_pickup:
          "आपका ऑर्डर पिकअप के लिए तैयार होने पर आप यहाँ देख पाएँगे।",
        placed: "ऑर्डर किया गया",
        scheduled: "कैरियर पिकअप निर्धारित",
        sent_service: "{carrier} को सौंपा गया",
        sent_courier: "कूरियर को सौंपा गया",
        sent_store: "{seller} द्वारा भेजा गया",
        ready: "पिकअप के लिए तैयार",
        ready_note: "आपका ऑर्डर पिकअप पॉइंट पर आपका इंतज़ार कर रहा है।",
        transit: "रास्ते में",
        transit_service:
          "{carrier} आपका पैकेज ला रहा है। कैरियर के नए स्कैन यहाँ दिखेंगे।",
        transit_courier: "{carrier} आपका ऑर्डर लेकर आ रहा है।",
        transit_store:
          "{seller} यह ऑर्डर ख़ुद डिलीवर करता है। इस तरीके में लाइव ट्रैकिंग नहीं है।",
        scan: "कैरियर अपडेट",
        cod_paid: "डिलीवरी पर भुगतान लिया गया",
        delivered: "डिलीवर हो गया",
        delivered_note: "प्राप्तकर्ता को सौंपा गया",
        picked_up: "ले लिया गया",
        picked_up_note: "पिकअप पॉइंट से लिया गया",
        returned: "विक्रेता को लौटाया गया",
        returned_note: "पैकेज वापस भेज दिया गया और आप तक नहीं पहुँचा।",
        canceled: "शिपमेंट रद्द",
        canceled_note: "विक्रेता या कैरियर ने यह शिपमेंट रद्द कर दिया।",
        next_delivery: "डिलीवरी",
        next_pickup: "पिकअप",
      },

      notifications: {
        confirm_delivery: "आपके आदेश की पुष्टि हो गई है।",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "माल की मौलिकता की गारंटी",
      return: "वापस करना",
      return_item: "आइटम वापस करें",
      customized: "कस्टमाइज़ किया गया",
      waiting_confirm: "विक्रेता द्वारा इस आइटम की पुष्टि का इंतज़ार",
      returnable_until: "{date} तक वापसी योग्य",
      return_requested: "वापसी का अनुरोध किया गया",
      view_request: "अनुरोध देखें",
      table: {
        product: "प्रोडक्ट का नाम",
        count: "गिनती करना",
        unit_price: "यूनिट मूल्य",
        total_price: "कुल कीमत",
        discount: "छूट",
        final_price: "अंतिम कीमत",
        returned: "लौटाया हुआ",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "वापस करना",
    count_input: "लौटाई गई वस्तुओं की संख्या",
    count_input_message: "आप कितने आइटम वापस करते हैं?",
    reason_input: "वापसी की वजह",
    reason_input_message: "इस आइटम को वापस करने का कारण चुनें।",
    note_input: "विवरण",
    note_input_hint: "वापसी का कारण बताएं..",
    note_input_message:
      "यदि आवश्यक हो तो इस वस्तु को वापस करने का कारण बताएं।",
    media_message:
      "उत्पाद की स्थिति की जानकारी के लिए बेहतर समर्थन प्राप्त करने के लिए आप उत्पाद की छवि, ऑडियो या वीडियो यहां अपलोड कर सकते हैं। फ़ाइल का चयन स्वचालित रूप से भेज देगा और पुष्टि करेगा।",
    video: "वीडियो",
    voice: "आवाज़",
    add_action: "वापसी अनुरोध भेजें",
    notifications: "आपका वापसी अनुरोध सफलतापूर्वक पंजीकृत किया गया है।",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "आदेश",
    info: {
      title: "खरीदा आभासी उत्पाद",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "मेरी व्यक्तिगत जानकारी",
    name: "नाम",
    email: "ईमेल",
    tel: "टेलीफोन",
    identity: "प्रमाणीकरण",
    success_kyc: "सत्यापित केवाईसी",
    no_kyc: "कोई केवाईसी नहीं",
    club: "उपयोगकर्ता स्तर",
    subscription: "समाचार सदस्यता",
    leave_shop: "इस स्टोर को छोड़ दें और सभी ग्राहकों के स्तर को हटा दें",
    leave_shop_action: "दुकान छोड़ो",
    edit_personal_info: "व्यक्तिगत जानकारी संपादित करें",
    leave_dialog: {
      title: "दुकान छोड़ो",
      message:
        "इस स्टोर की सदस्यता समाप्त करने से आपके आदेश की जानकारी और रिकॉर्ड नहीं हटेंगे।",
      action: "छोड़",
    },
    notifications: {
      leave_success: "दुकान छोड़ो",
    },
    club_table: {
      discount: "छूट",
      limit: "सीमा",
      currency: "मुद्रा",
      free_shipping: "मुफ़्त शिपिंग",
    },

    my_profile: {
      title: "मेरा प्रोफ़ाइल",
      subtitle: "यह स्टोर के लिए मेरी ग्राहक प्रोफ़ाइल की जानकारी है।",
      edit_action: "प्रोफ़ाइल संपादित करें"
    },
    subscribe_status: {
      subscribed: "मैं ईमेल के माध्यम से नवीनतम समाचार और प्रमोशन प्राप्त करने के लिए सब्सक्राइब हूँ।",
      unsubscribed: "मैं ईमेल के माध्यम से कोई समाचार या प्रमोशन प्राप्त करने के लिए सब्सक्राइब नहीं हूँ।"
    },
    my_club: {
      subtitle: "मेरा क्लब स्तर और उसके लाभ।"
    },
    kyc: {
      subtitle: "यह मेरी वैश्विक पहचान जानकारी है।"
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "बुकिंग के लिए अग्रिम भुगतान",
    deposit_preview: {
      now: "अभी अग्रिम भुगतान",
      confirms: "विक्रेता पुष्टि करेगा",
      manual: "अपने आप पैसे नहीं कटेंगे",
      later: "पुष्टि के बाद भुगतान करें",
      note: "कुल रकम में से अग्रिम राशि घटा दी जाएगी। बाकी रकम अपने ऑर्डर पेज से चुकाएँ।",
      refunds: "अग्रिम राशि की वापसी",
      rate: "आपकी अग्रिम राशि का {percent}%",
      kept: "विक्रेता रखेगा",
    },
    service_balance: "विक्रेता की पुष्टि के बाद शेष राशि",
    service_cancel_refund: "रद्द करने पर रिफ़ंड",
    service_no_show_refund: "न आने पर रिफ़ंड",
    service_other_refund: "अन्य सभी भुगतानों की पूरी राशि वापस की जाती है।",
    service_deposit_separate: "जिन सेवाओं के लिए अग्रिम भुगतान ज़रूरी है, उनके लिए अलग ऑर्डर दें।",
    vendor_service_contact_notice: "इस ऑर्डर को पूरा करने वाले विक्रेता आपका ईमेल पता और आपके दर्ज किए गए नाम या फ़ोन नंबर को देख सकते हैं।",
    order_summary: "ऑर्डर सारांश",
    bill_unavailable: "हम आपकी कुल राशि की गणना नहीं कर सके।",
    retry_bill: "फिर से कोशिश करें",
    title: "शॉपिंग कार्ट",
    total_price: "कुल रकम",
    shipping: "शिपिंग लागत",
    free_shipping: "मुफ़्त शिपिंग",
    shipping_not_pay: "शामिल नहीं",
    total_discount: "कुल छूट",
    customer_club: "क्लाइंट क्लब सदस्य",
    customer_club_discount: "सदस्य छूट",
    final_price: "अंतिम भुगतान",
    lead_time: "तैयारी का समय",
    lead_time_unit: "घंटा",
    receive_time: "पसंदीदा डिलीवरी का समय",
    select_time: "डिलीवरी का समय चुनें",
    no_select_time: "जितनी जल्दी हो सके",
    transportation_type: "शिपिंग प्रकार",
    days_input: "डिलीवरी के दिन",
    days_input_label: "दिन",
    days_input_no_data: "कम से कम एक दिन चुनें",
    time_input: "डिलीवरी का समय",
    time_input_label: "डिलीवरी",
    time_input_label_no_data: "कम से कम एक समय अंतराल चुनें",
    support_cod: "डिलवरी पर नकदी",
    not_support_cod: "स्थानीय रूप से भुगतान करने में असमर्थ!",
    final_confirm_action: "अंतिम आदेश की पुष्टि",
    pay_and_complete_action: "अब भुगतान करें",
    pre_confirm_service: "अनुरोध सबमिट करें",
    cross_selling_discount: "संग्रह छूट",

    errors: {
      no_address: "वह पता चुनें जिस पर आप अपना ऑर्डर भेजना चाहते हैं।",
      no_phone: "माल की प्राप्ति के समन्वय के लिए एक संपर्क नंबर दर्ज करें।",
      select_billing_country: "अपना बिलिंग देश चुनें",
      select_billing_state: "अपना कर क्षेत्र चुनें",
    },
    same_billing_address: "बिलिंग जानकारी प्राप्तकर्ता की जानकारी के समान है",
    invoice_recipient: "इनवॉइस प्राप्तकर्ता",
    same_billing_address_desc:
      "बिलिंग पता शिपिंग पते के समान है।",
    custom_billing_info: "अलग बिलिंग जानकारी",
    custom_billing_info_desc:
      "आप अपना टैक्स नंबर दर्ज कर सकते हैं और बिलिंग के लिए एक अलग पता सेट कर सकते हैं।",
    basket_empty: "टोकरी खाली है",
    browse_products: "खरीदारी जारी रखें",
    extra_shipping_count: "आपको {count} पैकेज मिलेंगे।",
    select_location_error:
      "मानचित्र पर शिपमेंट की प्राप्ति का स्थान ढूंढें और प्राप्तकर्ता का सटीक पता निर्धारित करने के लिए मानचित्र के मध्य में संकेतक पर क्लिक करें।",

    billing_business_desc: "यह एक TAX नंबर वाला व्यवसाय खाता है।",
    billing_personal_desc: "यह एक व्यक्तिगत खाता है।",
    business_vat: {
      enter_details: "बिलिंग विवरण दर्ज करें",
      street_address: "सड़क का पता",
      number_hint: "EU वैट सत्यापन के लिए देश का प्रीफ़िक्स शामिल करें।",
      verification_details:
        "सत्यापन करने पर आपका वैट नंबर और व्यवसाय विवरण EU वैट सूचना विनिमय प्रणाली (VIES) को भेजे जाते हैं।",
      verify: "वैट नंबर सत्यापित करें",
      complete_details: "सत्यापन के लिए अपने व्यवसाय का पंजीकृत नाम और पूरा बिलिंग पता दर्ज करें।",
      verified: "वैट नंबर और व्यवसाय विवरण सत्यापित हो गए। इस ऑर्डर पर सामान्य कर नियम लागू होंगे।",
      reverse_charge: "वैट सत्यापित। इस ऑर्डर के योग्य आइटम पर रिवर्स चार्ज लागू होता है।",
      invalid: "वैट नंबर मान्य नहीं किया जा सका। नंबर और देश जाँचें। सामान्य कर नियम लागू होंगे।",
      unavailable: "वैट सत्यापन अस्थायी रूप से उपलब्ध नहीं है। सामान्य कर नियम लागू होंगे।",
      identity_unconfirmed: "VIES इन व्यवसाय विवरणों की पुष्टि नहीं कर सका। अपना पंजीकृत नाम और पता जाँचें। सामान्य कर नियम लागू होंगे।",
      not_eligible: "यह ऑर्डर EU वैट सत्यापन के योग्य नहीं है। सामान्य कर नियम लागू होंगे।",
      save_failed: "आपके बिलिंग बदलाव सहेजे नहीं जा सके।",
      retry_save: "फिर से सहेजें",
    },
    removed_items: {
      title: "इस ऑर्डर में शामिल नहीं",
      hint: "आप अपने कार्ट के बाकी आइटम अब भी खरीद सकते हैं। अगर आपका स्थान या पता गलत है, तो उसे ठीक करें और आइटम कार्ट में वापस आ जाएगा।",
    },

    no_billing_title: "कोई बिलिंग नहीं",
    no_billing_desc: "बिलिंग पता खाली छोड़ दें।",

    can_pay_cod_message:"आप इस ऑर्डर का भुगतान डिलीवरी के समय नकद कर सकते हैं।",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "एक्स",
    lead_unit: "घंटा",
    count_input: "गिनती करना",
    edit_add_ons: "ऐड-ऑन बदलें",

    price_changed: "कीमत बदल गई है। नया मूल्य:",
    offer: "{count}x आइटम पर {percent}% छूट पाएँ",
    offer_free: "{count}x मुफ़्त पाएँ",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "मेरे पते",
    subtitle:"अपने सहेजे गए पते यहाँ देखें और आसानी से नया पता जोड़ें।",
    new_action: "नया पता",
    receiver: "प्राप्तकर्ता",
    address: "पता",
    building_no: "लाइसेंस प्लेट",
    building_unit: "इकाई",
    postcode: "पोस्टकोड",
    tel: "टेलीफोन",
    description: "टिप्पणी",

    map: {
      title: "मेरे पते",
      confirm: "पता पंजीकरण",
      address_type: "पता",
      receptor_type: "प्राप्तकर्ता",
    },
    add_dialog: {
      title: "नया पता नाम",
      message: "एक नए पते के लिए एक शीर्षक दर्ज करें।",
      address_name_input: "पता (आवश्यक)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "वापसी अनुरोध",
    subtitle:"अपने रिटर्न अनुरोध यहाँ देखें। जिन आइटमों पर रिटर्न नीति लागू है, उनके लिए आप ऑर्डर पेज पर रिटर्न अनुरोध सबमिट कर सकते हैं।",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "इच्छा-सूची",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "मेरी टिप्पणियां",
    first_post: "पहिला पद",
    last_edit: "अंतिम संपादन",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "मेरे उपहार कार्ड",
    add_action: "कार्ड जोड़ें",
    add_card_dialog: {
      title: "उपहार कार्ड जोड़ें",
      message:
        "कार्ड नंबर और सुरक्षा कोड दर्ज करें। आपके खाते में एक उपहार कार्ड जोड़ा जाएगा।",
      card_number_input: "कार्ड संख्या",
      info: "नोट: स्टोर से खरीदते समय आपको गिफ्ट कार्ड से भुगतान करने का विकल्प दिखाया जाएगा। इस विकल्प को चुनने पर, आपके रिचार्ज बैलेंस की राशि ऑर्डर राशि से काट ली जाएगी।",
      add_action: "कार्ड पंजीकरण",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "उत्पाद की तुलना करें",
    action_button: "तुलना करना",

    /** {@see SComparisonList} **/
    list: {
      no_data: "तुलना सूची में कोई उत्पाद नहीं जोड़ा गया।",
      price: "कीमत",
      type: "प्रकार",
      brand: "ब्रैंड",
      warranty: "गारंटी",
      variants_comparison: "उत्पाद प्रकारों की तुलना करें",
      spec: "तकनीकी निर्देश",
      pros: "पेशेवरों",
      cons: "दोष",
      user_review: "उपयोगकर्ता टिप्पणियाँ",
      rating: "रेटिंग",
      rating_count: "समीक्षाओं की संख्या",
      info: "आप निम्न लिंक भेजकर इस उत्पाद तुलना तालिका को अपने दोस्तों के साथ साझा कर सकते हैं, या बाद में इस लिंक को सहेज कर इसे एक्सेस कर सकते हैं।",
      copy_action: "कॉपी तुलना लिंक",
      check_list: ["हां", "है"],
      cross_list: ["नहीं", "नहीं है"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "केवल मूल",
    only_has_discount: "केवल छूट",
    price_range: "मूल्य सीमा",
    brands: "ब्रैंड",
    main_shop_page: "मुख्य पृष्ठ स्टोर करें",
    home: "घर",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "प्रिय {user}, आपने यह उत्पाद खरीदा है। इस उत्पाद के बारे में आपकी क्या राय है?",
    notification: {
      title: "बधाई",
      message: "आपकी टिप्पणी रिकॉर्ड कर ली गई है।",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "ब्लॉग",
    add_new_blog: "नया ब्लॉग",
    popular: "लोकप्रिय",
    topics: "विषय",
    suggestions: "सुझाव",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "हमारे बारे में",
    terms: "उपयोग की शर्तें",
    privacy: "गोपनीयता नीति",
    contact_us: "संपर्क करें",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "हमसे संपर्क करें फ़ॉर्म",
    name: "नाम",
    email: "ईमेल",
    phone: "फ़ोन",
    message: "संदेश",
    notifications: {
      success: "आपका संदेश भेज दिया गया है।",
    },
    submitted_title: "हमसे संपर्क की पहल के लिए आपका धन्यवाद!",
    submitted_message:
      "हम हमसे संपर्क करने में आपके समय की सराहना करते हैं। आपका संदेश प्राप्त हो गया है और हमारी टीम फिलहाल इसकी समीक्षा कर रही है। हम यथाशीघ्र जवाब देंगे और इस दौरान आपके धैर्य के लिए हम आपको धन्यवाद देते हैं। आपकी रुचि और प्रतिक्रिया हमारे लिए महत्वपूर्ण है, और हम आपको सर्वोत्तम संभव सहायता प्रदान करने के लिए प्रतिबद्ध हैं।",
  },
  store_chat: {
    title: "चैट",
    open_chat: "हमसे चैट करें",
    close: "चैट बंद करें",
    write: "मैसेज लिखें",
    photo: "फ़ोटो जोड़ें",
    photo_sign_in: "फ़ोटो जोड़ने के लिए साइन इन करें",
    photo_invalid: "5 MB तक की PNG, JPEG या WebP फ़ोटो चुनें।",
    photo_label: "फ़ोटो",
    remove_photo: "फ़ोटो हटाएँ",
    emoji: "इमोजी",
    hello: "नमस्ते {name},",
    hello_guest: "नमस्ते,",
    help: "हम कैसे मदद करें?",
    open: "अभी खुला है",
    open_until: "अभी खुला है, {time} तक",
    closed: "अभी बंद है",
    closed_until: "बंद है, खुलने का समय: {time}",
    back_at: "हम लौटेंगे: {time}",
    day_time: "{day}, {time}",
    answer_minutes: "आमतौर पर कुछ ही मिनटों में जवाब देते हैं",
    answer_hours: "आमतौर पर एक घंटे में जवाब देते हैं | आमतौर पर {count} घंटों में जवाब देते हैं",
    answer_days: "आमतौर पर एक दिन में जवाब देते हैं | आमतौर पर {count} दिनों में जवाब देते हैं",
    answer_morning: "हम सुबह जवाब देंगे",
    answer_open: "दोबारा खुलने पर हम जवाब देंगे",
    team: "{names} यहाँ जवाब देते हैं | {names} यहाँ जवाब देते हैं",
    answered: "{name} की ओर से आपको जवाब आया है",
    typing: "लिख रहे हैं…",
    from: "{shop} से {name}",
    about: "विषय: {name}",
    this_product: "यह प्रोडक्ट",
    order: "ऑर्डर {code}",
    quick: "तुरंत जवाब",
    conversations: "आपकी बातचीत",
    sign_in: "साइन इन करें",
    sign_in_help: "अपनी बातचीत और ऑर्डर देखें",
    fresh: "नई बातचीत",
    start: "नई बातचीत शुरू करें",
    end: "बातचीत खत्म करें",
    ended: "बातचीत खत्म हुई: {day}",
    rate: "हमारी मदद कैसी रही?",
    rate_help: "{name} और टीम आपकी रेटिंग देखते हैं।",
    rate_help_team: "हमारी टीम आपकी रेटिंग देखती है।",
    thanks: "धन्यवाद!",
    rate_1: "खराब",
    rate_2: "कमज़ोर",
    rate_3: "ठीक-ठाक",
    rate_4: "अच्छा",
    rate_5: "बहुत बढ़िया",
    where: "हम जवाब कहाँ भेजें?",
    where_help: "हमारा जवाब यहाँ और ईमेल से आएगा।",
    name: "आपका नाम",
    send_message: "मैसेज भेजें",
    sent_title: "मैसेज भेज दिया गया",
    away: "हम अभी बंद हैं। हमारा जवाब ईमेल से भी आएगा।",
    away_until: "हम अभी बंद हैं, खुलने का समय: {time}। हमारा जवाब ईमेल से भी आएगा।",
    sent: "भेजा गया",
    not_sent: "नहीं भेजा गया",
    retry: "फिर कोशिश करें",
    copy_code: "कोड कॉपी करें",
    off: "छूट",
    use_in_cart: "कार्ट में लगाएँ",
    used: "आपके कार्ट में लगा है",
    cart_empty: "पहले कार्ट में कोई आइटम जोड़ें, फिर यह कोड इस्तेमाल करें।",
    from_price: "{price} से",
    up_to: "{price} तक",
    until: "{date} तक",
    gift_card: "गिफ्ट कार्ड",
    gift_added: "आपके खाते में जोड़ दिया गया",
    gift_cards: "मेरे गिफ्ट कार्ड देखें",
    in_cart: "आपके कार्ट में है",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "भुगतान की पुष्टि",
      payment_success: "भुगतान पूरा हुआ।",
      buy_title: "खरीदना",
      pay_by_giftcards: "आपके आदेश का भुगतान उपहार कार्ड से किया गया था।",
      free_order: "आपका ऑर्डर फ्री है।",
      pay_by_cod: "आपका ऑर्डर कैश ऑन डिलीवरी के रूप में जोड़ दिया गया है।",
      pay_by_dir:
        "आपका आदेश सफलतापूर्वक जोड़ दिया गया है। अब आप डायरेक्ट मनी ट्रांसफर द्वारा भुगतान कर सकते हैं और फिर भुगतान रसीद को ऑर्डर पेज पर अपलोड कर सकते हैं।",
      pay_title: "भुगतान",
      qr_code_payment: "भुगतान क्यूआर कोड पता बनाया गया।",
      connecting_to_online_gateway: "ऑनलाइन भुगतान गेटवे से जुड़ना।",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "शुरुआत के लिए बने रहे",
    title_between_start_end: "अंत तक बने रहे",
    title_after_end: "खत्म",
    title_no_start_end: "समय अवधि के बिना!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "आप प्रति आदेश एक उपहार प्राप्त कर सकते हैं।",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "कूपन चुनें",
    coupon_code: "कूपन कोड",
    add_coupon: "कूपन जोड़ें",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "एवोकैडो फॉर्म सक्षम नहीं है!",
    last_update: "आखिरी अपडेट:",
    step1:
      "1. उस उत्पाद का नाम और विवरण दर्ज करें जिसे आप ऑर्डर करना चाहते हैं और जोड़ें बटन पर क्लिक करें।",
    title_plc: "उत्पाद का नाम दर्ज करें।",
    description_plc: "क्या आपके पास अधिक उत्पाद विवरण हैं?",
    link_plc: "क्या आपके पास उत्पाद का लिंक है?",
    image: "उत्पाद का चित्र",
    image_msg: "यदि आवश्यक हो तो आप उत्पाद छवि भेज सकते हैं।",
    add_item: "वस्तु जोड़ें",
    items_list: "अनुरोधित उत्पादों की सूची",
    currency_msg: "आपको इस आदेश की राशि का भुगतान इस मुद्रा से करना होगा।",
    step2:
      "2. सभी वांछित वस्तुओं को जोड़ने के बाद, आदेश समीक्षा अनुरोध बटन पर क्लिक करें। इस स्तर पर, हम ऑर्डर की समीक्षा करेंगे और आपको कीमत के बारे में बताएंगे। इस लिंक पर क्लिक करके आप कीमत और भुगतान लिंक देख पाएंगे।",
    order_action: "आदेश पंजीकरण",
    show_all: "सब दिखाएं",
    show_accepted: "पुष्टि किए गए आइटम दिखाएं",
    last_orders: "आपके हाल के आदेशों की सूची",
    pending_status: "समीक्षाधीन",
    check_now: "आदेश की जाँच करें",
    add_new_order: "नया ऑर्डर करें",
    pay_online: "ऑनलाइन भुगतान करें",
    pricing_not_completed_message:
      "आपके आदेश की समीक्षा की जा रही है. आपके आदेश की समीक्षा की जाएगी और शीघ्र ही इसकी कीमत तय की जाएगी और आप आदेश का भुगतान करने में सक्षम होंगे।",

    select_address_message:
      "कृपया अपना पता दर्ज करें, और फिर आप आदेश जमा कर सकते हैं।",

    delete_item_dialog: {
      title: "शॉपिंग कार्ट से आइटम निकालें",
      message: "क्या आप इस आइटम को कार्ट से हटाना चाहते हैं?",
      action: "हां, हटाएं",
    },

    notifications: {
      order_success: "आपका आदेश सफलतापूर्वक दिया गया था।",
      delete_success: "आइटम हटाया गया.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "आदेश निर्माण",
    message:
      "उत्पाद कोड को स्कैन करके उन उत्पादों की सूची बनाएं जिन्हें आप खरीदना चाहते हैं।",

    currency_msg: "जिस मुद्रा से आप भुगतान करना चाहते हैं।",
    order_action: "भुगतान",
    add_new_order: "नए आदेश",
    continue_order: "आदेश जारी रखें",

    delete_item_dialog: {
      title: "शॉपिंग कार्ट से आइटम निकालें",
      message: "क्या आप इस आइटम को कार्ट से हटाना चाहते हैं?",
      action: "हां, हटाएं",
    },
    notifications: {
      order_success: "आपका आदेश सफलतापूर्वक दिया गया था।",
      delete_success: "आइटम हटाया गया.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "भुगतान रसीद की छवि अपलोड करें।",
    upload_payment_receipt_done:
      "✔ आपने रसीद की छवि पहले ही अपलोड कर दी है, हमारे अनुमोदन की प्रतीक्षा करें। यदि आपको बदलने की आवश्यकता है, तो आप पिछली छवि को एक नए से बदल सकते हैं।",
    public_form_title: "मनी ट्रांसफर के लिए अकाउंट की जानकारी",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "करने के लिए सूची",
      message: "उस कार्य के शीर्षक निर्दिष्ट करें जो आप करना चाहते हैं और खरीदार को बताएं कि यह कितनी आगे बढ़ चुका है।",
    },
    booking: {
      title: "आरक्षण निश्चित कर रहे हैं",
      message: "यह आदेश एक निर्दिष्ट समय पर संसाधित किया जाएगा, ग्राहक ने वांछित अवधि का चयन किया है, यदि आप चयनित अवधि में कोई परिवर्तन करना चाहते हैं, तो ग्राहक को बताएं।",

      selected_checkin: "ग्राहक द्वारा चयनित चेक-इन",
      selected_checkout: "ग्राहक द्वारा चयनित चेक-आउट",
      change_days_question:
        "क्या आपको ग्राहक चयनित दिनों के दौरान बदलने की आवश्यकता है?",
      show_calendar: "ऑर्डर का कैलेंडर दिखाएं",
    },
    pricing: {
      title: "मूल्य निर्धारण",
      message: "आप इस सेवा के लिए कितना शुल्क लेते हैं?",
    },
    subscription: {
      title: "अंशदान",
      message:
        "आप इस सेवा को दैनिक आधार पर खरीदकर सदस्यता अवधि चुन सकते हैं। खरीदार को बताएं कि क्या आप पहले से दर्ज किए गए डिफ़ॉल्ट मानों को बदलना चाहते हैं।",
      duration: "सदस्यता अवधि",
    },
    charge: {
      title: "शुल्क",
      message:
        "आपने इस मद के लिए एक शुल्क निर्दिष्ट किया है। आप ग्राहक द्वारा खरीदी गई वस्तु के लिए शुल्क राशि बदल सकते हैं।",
      charge: "शुल्क",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "ऐक्सेस की जांच की प्रतीक्षा की जा रही है...",
    no_access_message:
      "दुर्भाग्य से, आपके पास हमारे स्टोर तक पहुंच नहीं है।<br/> कृपया हमसे सम्पर्क करें।",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "शेयर ऑर्डर",
    title: "इस आदेश को दूसरों के साथ साझा करें।",
    message:
      "यह एक सुरक्षित लिंक है, इसे केवल उन लोगों के साथ साझा करें जिन्हें आप जानते हैं। इस लिंक वाला प्रत्येक व्यक्ति आपके आदेश की नकल कर सकता है और चयनित पता देख सकता है। इसमें आपके वर्तमान कार्ट के बारे में जानकारी होगी।",
    valid_period: "यह लिंक 48 घंटों के बाद समाप्त हो जाएगा।",
    import_order_action: "आयात आदेश",
    retrieve_dialog_title: "बाहरी आदेश पुनर्प्राप्त करें",
    address_included: "बास्केट आइटम साझा करें + पता",
    address_excluded: "केवल टोकरी आइटम साझा करें",
    shared_cart_title: "आपका साझा कार्ट",
    shared_cart_help: "इन उत्पादों को देखें और तैयार होने पर इन्हें अपने कार्ट में जोड़ें।",
    shared_cart_quantity: "मात्रा: {count}",
    shared_cart_action: "मेरे कार्ट में जोड़ें",
    shared_cart_added: "आइटम आपके कार्ट में जोड़ दिए गए",
    shared_cart_add_failed: "आइटम जोड़े नहीं जा सके। कृपया फिर से कोशिश करें।",
    shared_cart_unavailable: "यह कार्ट लिंक उपलब्ध नहीं है। स्टोर से नया लिंक भेजने को कहें।",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "कीमतों",
    inventory: "भंडार",
    discount: "छूट",
  },

  rating: {
    product_rating_message:
      "इस उत्पाद को 5 में से {rate} की रेटिंग मिली है और इसे {rate_count} लोगों ने रेट किया है।",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "अन्वेषण करना!",
      same_tags_subtitle: "अधिक उल्लेखनीय संबंधित आइटम खोजें।",
      same_category_subtitle: "इस श्रेणी में और उल्लेखनीय आइटम खोजें।",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product} के साथ ऑर्डर करें",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "{vendor} का स्टोर देखें",
  },

  login: {
    welcome: "स्वागत",
  },


};
