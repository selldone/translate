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
    buy_in_store: "Saya a shago",
    buy_handoff: "Ci gaba zuwa shagon don kammala sayayyarku.",
    open_image: "Buɗe hoton kaya",
    select_media: "Zaɓi hoto/bidiyo {number}",
    previous_media: "Hoto/bidiyo na baya",
    next_media: "Hoto/bidiyo na gaba",
    price_unavailable: "Babu farashi",
    price_unavailable_help: "Babu farashin wannan zaɓin. Buɗe shagon don ganin farashin yanzu.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Talakawa", "Talakawa", "Na al'ada", "Yayi kyau", "Madalla"],

  /** @see SFooterSection **/
  footer: {
    map: "Taswira",
    email: "Imel",
    phone: "Waya",
    address: "Adireshi",

    copyright:
      "Amfani da abun ciki kawai don dalilan da ba na kasuwanci ba kuma tare da la'akari da tushen (haɗi tare da {shop_title}). An tanada duk haƙƙoƙin zuwa {shop_title}.",
    powered_by: "Karfafawa ta",
    privacy: "Takardar kebantawa",
    term_of_use: "Sharuɗɗan amfani",
    shop_app_setting: "Saitin kantin & GDPR",

    dialog_setting: {
      title: "Siyayya Saitin Aikace-aikace",
      app_list: "Jerin aikace-aikace",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "An sayar duka",
    review_unit: "Bita",
    not_original: "Ba asali ba",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Tace",
    native: {
      title: "Shiga Application",
      message:
        "Wannan app ɗin yana buƙatar samun dama ga bayanin asusun ajiyar ku. Wannan ya haɗa da samun damar suna, lambar lamba, adireshi, imel, tarihin oda, oda da aika sharhi akan wannan kantin.",
      message_bold:
        "Tabbatar amfani da aikace-aikacen kantin sayar da kayan aiki don shigar da wannan kantin.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Kasa",
    title_small: "Kasa..",
    nothing: "Babu komai",
    most_views: "Yawancin ra'ayoyi",
    most_likes: "Mafi shahara",
    most_recent: "Sabuwa",
    most_sell: "Mafi kyawun siyarwa",
    cheapest: "Mafi arha",
    most_expensive: "Mafi tsada",
    only_available: "Akwai",
    view_mode: {
      normal: "Na al'ada",
      grid: "Tsarin raga",
      list: "Jerin",
      insta: "Salon Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Karya",
    action: "gwanjo",
    compare_limit: "Iyakar abubuwa 10",
    compare_add: "Ƙara don Kwatanta",
    compare_be_in_list: "A cikin lissafin lissafin",

    type: "Nau'in",
    brand: "Alamar",
    category: "Rukuni",
    discount: "Rangwame",
    track_price: "Farashin biyan kuɗi",
    waiting_for_auction: "Ana jiran gwanjo?",
    inform_auction: "Faɗa mini game da gwanjo",
    return_in_days: "Komawar Garanti na Kwanaki {days}",
    support24h7: "Tallafi 24 hours 7 kwanaki",
    support_normal: "Goyan bayan lokutan aiki",
    original_guarantee: "Garanti na asali",
    cod_payment: "Kuɗi akan tallafin bayarwa",

    pros: "Ribobi",
    cons: "Fursunoni",

    external_link: "Kara karantawa",
    notifications: {
      congratulation: "Ina taya ku murna",
      waiting_list_add_success:
        "Za mu sanar da ku lokacin da aka yi gwanjon wannan samfurin.",
      waiting_list_delete_success: "Kun fita daga jerin jiran gwanjo.",
    },

    offer_message: "Sayi {min_quantity}, samu rangwamen {percent}% kan waɗannan abubuwan",
    up_to: "Har zuwa {per_order}x kowane oda",
    get_free: "SAMU KYAUTA",
    get_off: "SAMU {percent}% KASHE",
    select_a_vendor_message: "Da fatan za a zaɓi mai siyarwa.",
    product_description_header: "Gabatar da {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Adadin da za a caja · {count} {unit}",
    estimated_total: "Jimillar ƙiyasi",
    enter_area: "Shigar da faɗi da tsawo",
    enter_volume: "Shigar da faɗi, tsawo da tsayi",
    check_dimensions: "Duba ma'aunan da aka yi wa alama",
    minimum_size: "Mafi ƙarancin caji · {count} {unit}",
    invalid_dimension: "Shigar da {range} {unit}",
    min_dimension: "Aƙalla {min} {unit}",
    max_dimension: "Har zuwa {max} {unit}",
    size_unavailable: "Wannan girman ya wuce adadin da ake da shi. Duba ma'aunan.",
    update_size: "Sabunta girma a keken siyayya",
    waiting_for_availability: "Jiran samuwa",
    inform_me_when_available: "Ana jiran wannan?",
    pay_buy: "Biya & Siya",
    quantity: "Ƙidaya",
    quantity_in_basket: "Abubuwa a cikin keken keke",
    count_unit: "x",
    remove: "Cire",
    add_to_basket: "Ƙara zuwa keken siyayya",
    buy: "Saya",
    subscribe_now: "Yi rijista Yanzu",
    unsubscribe: "Cire rajista",
    select_a_subscription_plan: "Zaɓi tsari tukuna!",
    manage_subscriptions: "Sarrafa biyan kuɗi",
    notifications: {
      inform_add_success: "Za mu sanar da ku idan akwai shi.",
      inform_remove_success: "An cire ku daga lissafin jira.",
    },
    zip_pin_input: "Lambar ZIP / PIN",
    zip_pin_not_available_msg: "Ba a samu a wannan wurin ba!",
    zip_pin_placeholder: "Zaɓi lambar ZIP/PIN...",
    sales_location: "Daga ina kuke saye?",
    sales_location_country: "Ƙasa",
    sales_location_state: "Jiha ko yanki",
    sales_location_postal: "Lambar ZIP ko ta gidan waya",
    sales_location_use: "Yi amfani da wannan wurin",
    sales_location_saved: "An zaɓi wuri",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Bita",
    spec: "Bayanan fasaha",
    comments: "Sharhi",
    price: "Farashin",
    rate: "Ƙima",
    comment: "Sharhi",
    warranty: "Garanti",
    return_policy: "Manufar Komawa",
    guide: "Jagora",
    shipping: "Jirgin ruwa",
    related_products_title: "Samfura masu alaƙa",
    related_categories_title: "Gano a cikin tarin",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Tarihin oda",
      profile: "Bayanan Bayani na",
      favorites: "Abubuwan da aka fi so",
      gift_cards: "Katunan Kyauta",
      return_requests: "An dawo da oda",
      basket: "Katin Siyayya",
    },
    user_menu: {
      my_shops: "Katunana",
      go_to_admin: "Sarrafa {shop_name}",
      exit_from: "Fita {shop_name}",
      logout_failed: "Ba a iya fita ba. Da fatan za a sake gwadawa.",
      chips: "{chips} alamomi",
    },
    login_to_shop: "Shiga shago",
    login_to_shop_short: "shiga",
    item_in_basket_message: "{count} Wannan abu yana cikin keken ku.",
    search_title: "Bincika a cikin kantin sayar da {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Katin",
    basket_is_empty: "Kayan ku babu kowa.",
    total_price: "Jimlar",
    view_basket: "Katin ku",
    more: "Kara ...",
    accept_and_pay: "Dubawa",
    items: "Abu (s)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "An ƙi",
    table: {
      code: "Lambar oda",
      reserved: "Kwanan wata",
      delivery_state: "Matsayin bayarwa",
      price: "Jimlar Farashin",
      status: "Matsayin Biyan Kuɗi",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Lambar oda",
      items: "Abubuwa",
      reserved: "Kwanan wata",
      delivery_state: "Sabon hali",
      price: "Jimlar Farashin",
      status: "Matsayin Biyan Kuɗi",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Katin Kyauta",
      comments: "Sharhi",
      favorites: "Abubuwan da aka fi so",
      return_requests: "Yana dawowa",
      addresses: "Adireshi",
      profile: "bayanin martaba",
      orders: "Umarni",
      wallets: "Jakunkunan kuɗi",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Jakunkunan kuɗina",
    subtitle: "Idan kun cancanta kuma shirin mayar da kuɗi yana aiki, za a saka wani ɓangare na odarku a jakar kuɗinku. Kuna iya amfani da waɗannan kuɗaɗe a sayayya ta gaba."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Ma\'aunin jakar kuɗina',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Oda",

    hero: {
      placed: "An yi oda {date}",
      items: "abu {count} | abubuwa {count}",
      track: "Bi diddigin fakiti",
      cancel_countdown: "Lokacin da ya rage kafin a soke wannan odar:",
      pay: { title: "Kammala biyan kuɗinku", lead: "An adana odarku. Ku biya yanzu mu tura ta ga mai sayarwa." },
      review: { title: "An karɓi oda", lead: "Mai sayarwa yana duba odarku kuma zai tabbatar da ita nan ba da jimawa ba." },
      confirmed: { title: "An tabbatar da oda", lead: "Mai sayarwa ya tabbatar da odarku kuma zai fara shirya ta." },
      preparing: { title: "Ana shirya odarku", lead: "Mai sayarwa yana shirya muku odarku." },
      sent: { title: "Tana kan hanyar zuwa gare ku", lead: "An tura odarku. Ku bi ta da bayanan bin diddigi da ke ƙasa." },
      pickup: { title: "A shirye take don ɗauka", lead: "Odarku tana jiran ku a wurin ɗauka." },
      pickup_action: "Bayanan ɗauka",
      delivered: {
        title: "An isar",
        lead: "Odarku ta kammala. Mun gode da sayayyarku.",
        lead_dated: "An isar da odarku a ranar {date}.",
        lead_return: "Za a iya mayar da abubuwan da suka cancanta har zuwa {date}.",
      },
      cancelled: { title: "An soke oda", lead: "An soke wannan odar." },
    },

    credit_notes: {
      title: "Takardun maido kuɗi",
      invoice: "Daftari na asali",
      issued: "An bayar {date}",
      full: "Cikakken maido kuɗi",
      partial: "Maido kuɗi na wani ɓangare",
      preview: "Duba PDF",
      preview_named: "Duba PDF na takardar maido kuɗi {number}",
      download: "Sauke PDF",
      download_named: "Sauke PDF na takardar maido kuɗi {number}",
      unavailable: "Ba a iya loda takardun maido kuɗi ba.",
      denied: "Ba a samun takardun maido kuɗi da wannan damar shiga odar.",
      pdf_unavailable: "Ba a iya buɗe wannan PDF ba. Sake gwadawa.",
      retry: "Sake gwadawa",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Biya",
      payment_waiting: "Jiran biya",
      payment_completed: "An biya",
      table: {
        title: "Take",
        amount: "Adadin",
        description: "Bayani",
      },
      total_payment: "Adadin da aka biya",
      discount: "Rangwame",
      discount_code: "Lambar rangwame",
      delivery_fee: "Kudin jigilar kaya",
      delivery_fee_after: "Babu bayarwa da aka biya",

      total_price: "Jimlar Farashin Kaya",
      total_items_discount: "Rangwamen kayayyaki",
      total_price_after_offers: "Jimlar bayan amfani da tayi",
      total_order_price_before_tax: "Jimlar Farashi kafin haraji",

      buyer_payment: "Adadin biyan kuɗi na mai siye",

      payment_is_in_require_capture_message:
        "Mun karɓi biyan kuɗinku, amma ba a tabbatar da karɓarsa gaba ɗaya ba tukuna.",
      settle_the_earlier_bill_first: "Da farko ku daidaita lissafin da ya gabata!",
      total: "Jimilla",
      invoice_pdf: "Sauke daftari (PDF)",
      details: "Bayanan biya",
      subscribed: "Rajista tana aiki",
      unsubscribed: "An soke rajista",
      not_paid_yet: "Ba a biya ba tukuna",
      cash_review_pending: "Ana duba biyan kuɗi da tsabar kuɗi",
      by_subscription: "Ta hanyar rajista",
      portal: "Sarrafa rajista",
      portal_note: "Tarihin biya, tsare-tsaren yanzu, da hanyoyin biya da aka adana.",
    },
    billing: {
      title: "Bayanan lissafin kuɗi",
      tax_id: "Lambar haraji",
    },
    chat: {
      empty: "Kuna da tambaya game da wannan odar? Aika saƙo ga mai sayarwa a nan.",
      placeholder: "Rubuta saƙo ga mai sayarwa",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Abokin ciniki bai halarta ba",
      your_timezone: "Yankin lokacinka",
      provider_time: "Lokacin mai ba da sabis",
      add_to_calendar: "Ƙara zuwa kalanda",
      appointment_reminder: "Aiko min da imel awa ɗaya kafin lokacin alƙawari",
      title: "Ci gaban sabis",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Buƙatun mayarwa",
    },
    files: {
      scan_note: "Ku duba fayilolin da kuka sauke da manhajar riga-kafi kafin ku buɗe su.",
      count: "fayil {count} | fayiloli {count}",
      contact: "Tuntuɓi shagon",
      paused: "An dakatar da saukewa na ɗan lokaci.",
      paused_until: "An dakatar da saukewa har zuwa {date}.",
      paused_note: "Fayil ɗinku yana nan lafiya kuma odarku tana cikin asusunku. Ku tuntuɓi shagon.",
      paused_until_note: "Adadin saukewar shagon ya ƙare a yanzu. Fayil ɗinku yana nan lafiya kuma odarku tana cikin asusunku. Ku tuntuɓi shagon idan kuna buƙatar fayil da wuri.",
      paused_list_note: "Ku tuntuɓi shagon idan kuna buƙatar fayil da wuri.",
      gone: "Wannan fayil ba ya samuwa yanzu.",
      gone_note: "Ku tuntuɓi shagon. Odarku da rasitinta suna nan cikin asusunku.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Janye oda",
      withdrawn: "An janye wannan odar.",
      until: "Kuna iya janye wannan odar har zuwa {date}.",
      expired: "Lokacin janye wannan odar ya ƙare.",
      expired_on: "Lokacin janye wannan odar ya ƙare a ranar {date}.",
      no_auto_refund:
        "Wannan hanyar biya ba ta goyon bayan maido kuɗi ta atomatik. Da fatan za a tuntuɓi mai sayarwa.",
      action: "Janye oda",
      confirm_title: "Tabbatar da janye oda",
      confirm_message:
        "Wannan matakin yana neman a maido muku duk kuɗin da kuka biya ta atomatik. Idan ba a tura odar ba tukuna, za a soke ta ta atomatik.",
      confirm_check:
        "Na tabbatar cewa ina son janye wannan odar kuma in nemi cikakken maido kuɗi.",
      confirm_action: "Tabbatar da janyewa",
      submitted: "An aika da buƙatar janye oda.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Bayarwa",
      subtitle: "Bayanin mai siye",
      confirm_received_action: "Tabbatar da Samfurin Samfur",
      confirm_received_info:
        "Danna maɓallin tabbatarwa idan kun karɓi odar. Idan an buƙata, za ku iya ƙaddamar da batun idan kun sami tabbaci.",
      confirm_title: "Kun karɓi odarku?",
      confirm_pickup_title: "Kun ɗauki odarku?",
      confirm_auto: "In ba haka ba, za ta kammala da kanta {when}.",
      Recipient: "Mai karɓa",
      bill: "Daftari",
      name: "Suna",
      tel: "Waya",
      email: "Imel",
      country: "Ƙasa",
      state: "Jiha",
      city: "Garin",
      address: "Adireshi",
      building_no: "Lambar gini",
      unit_no: "Lambar raka'a",
      postal_code: "Lambar gidan waya",
      description: "Bayani",
      order_delivered: "An isar da odar.",
      delivery_time: "Lokacin bayarwa",
      tracking_code: "Lambar bin diddigi",
      tracking_url: "Bibiya URL",
      copy: "Kwafa",
      copied: "An kwafa",
      track_carrier: "Bi diddigi a shafin kamfanin jigilar kaya",
      delivered_on: "An isar {date}.",
      picked_up_on: "An ɗauka {date}.",
      cancelled_before_ship:
        "An soke wannan odar kafin a tura ta. Ba za a isar da komai ba.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Sabbin bayanan jigilar kaya",
        pickup_title: "Sabbin bayanan ɗauka",
        carrier: "An tura ta hanyar",
        service: "Sabis na jigilar kaya",
        courier: "Mai kawo kaya na shago",
        store: "Isarwa daga shago",
        call_courier: "Kira mai kawo kaya",
        waiting: "Bayanan bin diddigi za su bayyana a nan da zarar an tura odar.",
        waiting_pickup:
          "Za ku ga a nan lokacin da odarku ta shirya don ɗauka.",
        placed: "An yi oda",
        scheduled: "An tsara lokacin da kamfanin jigilar kaya zai zo ɗauka",
        sent_service: "An miƙa ga {carrier}",
        sent_courier: "An miƙa ga mai kawo kaya",
        sent_store: "{seller} ya tura",
        ready: "A shirye don ɗauka",
        ready_note: "Odarku tana jiran ku a wurin ɗauka.",
        transit: "Tana kan hanya",
        transit_service:
          "{carrier} yana ɗauke da fakitinku. Sabbin bayanai daga kamfanin jigilar kaya za su bayyana a nan.",
        transit_courier: "{carrier} yana kan hanya da odarku.",
        transit_store:
          "{seller} yana isar da wannan odar da kansa. Wannan hanyar ba ta da bin diddigi kai tsaye.",
        scan: "Sabon bayani daga kamfanin jigilar kaya",
        cod_paid: "An karɓi kuɗi lokacin isarwa",
        delivered: "An isar",
        delivered_note: "An miƙa ga mai karɓa",
        picked_up: "An ɗauka",
        picked_up_note: "An karɓa a wurin ɗauka",
        returned: "An mayar wa mai sayarwa",
        returned_note: "An mayar da fakitin kuma bai iso gare ku ba.",
        canceled: "An soke jigilar kaya",
        canceled_note: "Mai sayarwa ko kamfanin jigilar kaya ya soke wannan jigilar.",
        next_delivery: "Isarwa",
        next_pickup: "Ɗauka",
      },

      notifications: {
        confirm_delivery: "An tabbatar da odar ku.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garanti na asali na kaya",
      return: "Komawa",
      return_item: "Mayar da kaya",
      customized: "An keɓance",
      waiting_confirm: "Ana jiran mai sayarwa ya tabbatar da wannan kaya",
      returnable_until: "Ana iya mayarwa har zuwa {date}",
      return_requested: "An nemi mayarwa",
      view_request: "Duba buƙata",
      table: {
        product: "Sunan samfur",
        count: "Ƙidaya",
        unit_price: "Farashin raka'a",
        total_price: "Jimlar Farashin",
        discount: "Rangwame",
        final_price: "Farashin Karshe",
        returned: "An dawo",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Komawa",
    count_input: "Adadin abubuwan da aka dawo dasu",
    count_input_message: "Kaya nawa kuke dawowa?",
    reason_input: "Dalilin komawa",
    reason_input_message: "Zaɓi dalilin mayar da wannan abun.",
    note_input: "Bayani",
    note_input_hint: "Bayyana dalilin dawowar..",
    note_input_message:
      "Bayyana dalilin mayar da wannan abu idan an buƙata.",
    media_message:
      "Kuna iya loda hoto, sauti ko bidiyo na samfurin anan don samun ingantacciyar goyan baya ga bayanin matsayin samfur. Zaɓin fayil ɗin zai aika ta atomatik kuma ya tabbatar.",
    video: "Bidiyo",
    voice: "Murya",
    add_action: "Aika buƙatun dawowa",
    notifications: "An yi nasarar yin rijistar buƙatar dawowar ku.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Oda",
    info: {
      title: "Sayi Kayan Aikin Kaya",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Bayani na Keɓaɓɓen",
    name: "Suna",
    email: "Imel",
    tel: "Waya",
    identity: "Tabbatarwa",
    success_kyc: "Tabbatar da KYC",
    no_kyc: "Babu KYC",
    club: "Matsayin mai amfani",
    subscription: "Biyan labarai",
    leave_shop: "Bar wannan kantin sayar da kuma cire duk matakin abokan ciniki",
    leave_shop_action: "Bar shago",
    edit_personal_info: "Gyara bayanan sirri",
    leave_dialog: {
      title: "Bar shago",
      message:
        "Cire kuɗin shiga wannan kantin ba zai share bayanan odar ku da bayananku ba.",
      action: "Bar",
    },
    notifications: {
      leave_success: "Bar shago",
    },
    club_table: {
      discount: "Rangwame",
      limit: "Iyaka",
      currency: "Kuɗi",
      free_shipping: "Sufuri kyauta",
    },

    my_profile: {
      title: "Bayanan martabana",
      subtitle: "Wannan bayanin martabar abokin cinikina ne na wannan shago.",
      edit_action: "Gyara bayanan martaba"
    },
    subscribe_status: {
      subscribed: "Na yi rajista don karɓar sabbin labarai da tallace-tallace ta imel.",
      unsubscribed: "Ban yi rajista don karɓar labarai ko tallace-tallace ta imel ba."
    },
    my_club: {
      subtitle: "Matsayin kulob dina da fa'idodinsa."
    },
    kyc: {
      subtitle: "Wannan bayanin shaidar ganewata ta duniya ne."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Kuɗin kama wuri",
    deposit_preview: {
      now: "Kuɗin kama wuri yanzu",
      confirms: "Mai sayarwa ya tabbatar",
      manual: "Ba za a cire kuɗi da kansu ba",
      later: "Biya bayan tabbatarwa",
      note: "Ana cire kuɗin kama wuri daga jimillar kuɗin. Biya sauran a shafin odarka.",
      refunds: "Mayar da kuɗin kama wuri",
      rate: "{percent}% na kuɗin kama wurinka",
      kept: "Mai sayarwa zai riƙe",
    },
    service_balance: "Ragowar kuɗi bayan mai sayarwa ya tabbatar",
    service_cancel_refund: "Kuɗin da za a mayar idan ka soke",
    service_no_show_refund: "Kuɗin da za a mayar idan ba ka zo ba",
    service_other_refund: "Za a mayar da sauran kuɗin da aka biya gaba ɗaya.",
    service_deposit_separate: "Yi odar ayyukan da ke buƙatar biyan kuɗi a gaba dabam.",
    vendor_service_contact_notice: "Masu sayar da ke kula da wannan oda za su iya ganin adireshin imel ɗinka da duk suna ko lambar waya da ka shigar.",
    order_summary: "Taƙaitaccen oda",
    bill_unavailable: "Ba mu iya lissafa jimillarku ba.",
    retry_bill: "Sake gwadawa",
    title: "Katin Siyayya",
    total_price: "Jimla",
    shipping: "Kudin jigilar kaya",
    free_shipping: "Sufuri kyauta",
    shipping_not_pay: "Ba a haɗa ba",
    total_discount: "Jimlar rangwame",
    customer_club: "Member Club Abokin ciniki",
    customer_club_discount: "Rangwamen Membobi",
    final_price: "Biyan Karshe",
    lead_time: "Lokacin shiri",
    lead_time_unit: "Sa'a",
    receive_time: "Lokacin bayarwa da aka fi so",
    select_time: "Zaɓi Lokacin Bayarwa",
    no_select_time: "Da wuri-wuri",
    transportation_type: "Nau'in jigilar kaya",
    days_input: "Kwanakin bayarwa",
    days_input_label: "Kwanaki",
    days_input_no_data: "Zaɓi aƙalla rana ɗaya",
    time_input: "Lokacin bayarwa",
    time_input_label: "Bayarwa a",
    time_input_label_no_data: "Zaɓi aƙalla tazarar lokaci ɗaya",
    support_cod: "Kuɗi akan Bayarwa",
    not_support_cod: "Ba a iya biya a gida!",
    final_confirm_action: "Tabbatar da oda na ƙarshe",
    pay_and_complete_action: "Biya Yanzu",
    pre_confirm_service: "Ƙaddamar da buƙata",
    cross_selling_discount: "Rangwamen tarin yawa",

    errors: {
      no_address: "Zaɓi adireshin da kuke son aika odar ku zuwa gare shi.",
      no_phone: "Shigar da lambar lamba don daidaita karɓar kaya.",
      select_billing_country: "Zaɓi ƙasar lissafin ku",
      select_billing_state: "Zaɓi yankin harajin ku",
    },
    same_billing_address: "Bayanin lissafin kuɗi daidai da bayanin mai karɓa",
    invoice_recipient: "Mai karɓar daftari",
    same_billing_address_desc:
      "Adireshin lissafin daidai yake da adireshin jigilar kaya.",
    custom_billing_info: "Bayanin lissafin kuɗi daban-daban",
    custom_billing_info_desc:
      "Kuna iya shigar da lambar TAX ɗin ku kuma saita wani adireshin daban don yin lissafin kuɗi.",
    basket_empty: "Kwando babu kowa",
    browse_products: "Ci gaba da siyayya",
    extra_shipping_count: "Za ku karɓi fakitin {count}.",
    select_location_error:
      "Nemo wurin karɓar jigilar kaya akan taswira kuma danna kan mai nuna alama a tsakiyar taswirar don tantance ainihin adireshin mai karɓa.",

    billing_business_desc: "Asusun kasuwanci ne mai lambar TAX.",
    billing_personal_desc: "Asusun sirri ne.",
    business_vat: {
      enter_details: "Shigar da bayanan lissafin kuɗi",
      street_address: "Adireshin titi",
      number_hint: "Don tantance VAT na Tarayyar Turai, fara lambar da haruffan ƙasar.",
      verification_details:
        "Tantancewa tana aika lambar VAT da bayanan kasuwancinku zuwa Tsarin Musayar Bayanan VAT na Tarayyar Turai (VIES).",
      verify: "Tantance lambar VAT",
      complete_details: "Shigar da sunan kasuwancinku da aka yi wa rajista da cikakken adireshin lissafin kuɗi don tantancewa.",
      verified: "An tantance lambar VAT da bayanan kasuwanci. Ƙa'idojin haraji na yau da kullum suna aiki a wannan odar.",
      reverse_charge: "An tantance VAT. Ga abubuwan da suka cancanta a wannan odar, mai saye ne zai biya VAT da kansa (reverse charge).",
      invalid: "Ba a iya tabbatar da lambar VAT ba. Duba lambar da ƙasar. Ƙa'idojin haraji na yau da kullum za su yi aiki.",
      unavailable: "Ba a iya tantance VAT a yanzu. Ƙa'idojin haraji na yau da kullum za su yi aiki.",
      identity_unconfirmed: "VIES ba ta iya tabbatar da waɗannan bayanan kasuwanci ba. Duba sunan da adireshin da kuka yi wa rajista. Ƙa'idojin haraji na yau da kullum za su yi aiki.",
      not_eligible: "Wannan odar ba ta cancanci tantance VAT na Tarayyar Turai ba. Ƙa'idojin haraji na yau da kullum za su yi aiki.",
      save_failed: "Ba a iya adana canje-canjen lissafin kuɗinku ba.",
      retry_save: "Sake gwada adanawa",
    },
    removed_items: {
      title: "Ba a haɗa a wannan odar ba",
      hint: "Har yanzu kuna iya sayen sauran kayan da ke cikin keken siyayyarku. Idan wurinku ko adireshinku ba daidai ba ne, ku gyara shi, kayan zai dawo cikin keken.",
    },

    no_billing_title: "Babu lissafin kuɗi",
    no_billing_desc: "Bar adireshin lissafin fanko.",

    can_pay_cod_message:"Kuna iya biyan wannan oda da kuɗi a lokacin isarwa.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Sa'a",
    count_input: "Ƙidaya",
    edit_add_ons: "Gyara ƙarin zaɓuɓɓuka",

    price_changed: "Farashin ya canza. sabon farashi:",
    offer: "Samu {count}x abu da kashi {percent}% a kashe",
    offer_free: "Sami {count}x kyauta",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Adireshi na",
    subtitle:"Duba adiresoshin da kuka adana a nan, kuma ku ƙara sabo cikin sauƙi.",
    new_action: "Sabon Adireshi",
    receiver: "Mai karɓa",
    address: "Adireshi",
    building_no: "farantin lasisi",
    building_unit: "naúrar",
    postcode: "Lambar gidan waya",
    tel: "Waya",
    description: "Bayanan kula",

    map: {
      title: "Adireshi na",
      confirm: "Adireshin rajista",
      address_type: "Adireshi",
      receptor_type: "Mai karɓa",
    },
    add_dialog: {
      title: "Sabon Sunan Adireshi",
      message: "Shigar da take don sabon adireshin.",
      address_name_input: "Adireshi (da ake bukata)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Dawo da buƙatun",
    subtitle:"Duba buƙatun mayarwa a nan. Ga abubuwan da ke da manufofin mayarwa, za ku iya aika buƙatar mayarwa a shafin oda.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Jerin buri",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Sharhi na",
    first_post: "Rubutu na farko",
    last_edit: "Gyaran ƙarshe",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Katunan Kyauta Na",
    add_action: "Ƙara kati",
    add_card_dialog: {
      title: "Ƙara Katin Kyauta",
      message:
        "Shigar da lambar katin da lambar tsaro. Za a ƙara katin kyauta a asusun ku.",
      card_number_input: "Lambar kati",
      info: "Lura: Lokacin siyayya daga shagon, za a nuna maka zaɓi na biyan kuɗi tare da katunan kyauta. Ta zaɓar wannan zaɓi, za a cire adadin ma'aunin cajin ku daga adadin oda.",
      add_action: "Rijistar Kati",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Kwatanta samfur",
    action_button: "Kwatanta",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Babu samfura da aka ƙara zuwa lissafin kwatance.",
      price: "Farashin",
      type: "Nau'in",
      brand: "Alamar",
      warranty: "Garanti",
      variants_comparison: "Kwatanta bambance-bambancen samfur",
      spec: "Ƙididdiga na Fasaha",
      pros: "Ribobi",
      cons: "Fursunoni",
      user_review: "Bayanin mai amfani",
      rating: "Ƙima",
      rating_count: "Yawan sake dubawa",
      info: "Kuna iya raba wannan teburin kwatancen samfur tare da abokanka ta hanyar aika hanyar haɗin yanar gizo mai zuwa, ko samun dama gare shi daga baya ta adana wannan hanyar haɗin.",
      copy_action: "Kwafi mahaɗin Kwatancen",
      check_list: ["Ee", "Ya"],
      cross_list: ["A'a", "Ba"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Na asali kawai",
    only_has_discount: "Rangwame kawai",
    price_range: "Farashin farashi",
    brands: "Alamar",
    main_shop_page: "Adana babban shafi",
    home: "Gida",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Ya masoyi {user}, kun sayi wannan samfurin. Me kuke tunani game da wannan samfurin?",
    notification: {
      title: "Taya murna",
      message: "An yi rikodin sharhinku.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Bulogi",
    add_new_blog: "Sabon bulogi",
    popular: "Shahararren",
    topics: "Batutuwa",
    suggestions: "Shawarwari",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Game da mu",
    terms: "Sharuɗɗan amfani",
    privacy: "Takardar kebantawa",
    contact_us: "Tuntube mu",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Tuntube mu form",
    name: "Suna",
    email: "Imel",
    phone: "Waya",
    message: "Sako",
    notifications: {
      success: "An aika sakon ku.",
    },
    submitted_title: "Na gode da Ka isar da mu!",
    submitted_message:
      "Muna godiya da lokacinku don tuntuɓar mu. An karɓi saƙon ku kuma ƙungiyarmu tana duba shi a halin yanzu. Za mu amsa da wuri-wuri, kuma muna godiya da hakurin da kuka yi a wannan lokacin. Sha'awar ku da ra'ayoyin ku suna da mahimmanci a gare mu, kuma mun himmatu wajen samar muku da mafi kyawun tallafi.",
  },
  store_chat: {
    title: "Hira",
    open_chat: "Yi hira da mu",
    close: "Rufe hira",
    write: "Rubuta saƙo",
    photo: "Ƙara hoto",
    photo_sign_in: "Shiga don ƙara hoto",
    photo_invalid: "Zaɓi hoton PNG, JPEG ko WebP wanda bai wuce 5 MB ba.",
    photo_label: "Hoto",
    remove_photo: "Cire hoto",
    emoji: "Emoji",
    hello: "Sannu {name},",
    hello_guest: "Sannu,",
    help: "ta yaya za mu taimaka?",
    open: "A buɗe yake yanzu",
    open_until: "A buɗe yake yanzu, har {time}",
    closed: "A rufe yake yanzu",
    closed_until: "A rufe, za a buɗe {time}",
    back_at: "Za mu dawo {time}",
    day_time: "{day} da {time}",
    answer_minutes: "Yawanci ana amsawa cikin 'yan mintuna",
    answer_hours: "Yawanci ana amsawa cikin awa ɗaya | Yawanci ana amsawa cikin awanni {count}",
    answer_days: "Yawanci ana amsawa cikin kwana ɗaya | Yawanci ana amsawa cikin kwanaki {count}",
    answer_morning: "Za mu amsa da safe",
    answer_open: "Za mu amsa idan mun sake buɗewa",
    team: "{names} na amsawa a nan | {names} na amsawa a nan",
    answered: "Amsa daga {name}",
    typing: "Ana rubutu…",
    from: "{name} daga {shop}",
    about: "Game da {name}",
    this_product: "Wannan kayan",
    order: "Oda {code}",
    quick: "Amsoshi masu sauri",
    conversations: "Hirarrakinku",
    sign_in: "Shiga",
    sign_in_help: "Duba hirarrakinku da odarku",
    fresh: "Sabuwar hira",
    start: "Fara sabuwar hira",
    end: "Ƙare hira",
    ended: "An ƙare hirar {day}",
    rate: "Yaya kuka ga aikinmu?",
    rate_help: "{name} da tawagar za su ga kimarku.",
    rate_help_team: "Tawagarmu za ta ga kimarku.",
    thanks: "Mun gode!",
    rate_1: "Muni",
    rate_2: "Rashin kyau",
    rate_3: "Ba laifi",
    rate_4: "Da kyau",
    rate_5: "Madalla",
    where: "Ina za mu aiko da amsa?",
    where_help: "Amsarmu za ta zo nan da kuma ta imel.",
    name: "Sunanku",
    send_message: "Aika saƙo",
    sent_title: "An aika saƙo",
    away: "Mun rufe yanzu. Amsarmu za ta zo ta imel ma.",
    away_until: "Mun rufe yanzu, za mu buɗe {time}. Amsarmu za ta zo ta imel ma.",
    sent: "An aika",
    not_sent: "Ba a aika ba",
    retry: "Sake gwadawa",
    copy_code: "Kwafi lambar",
    off: "rangwame",
    use_in_cart: "Yi amfani a keke",
    used: "Ana amfani da ita a kekenku",
    cart_empty: "Ku fara ƙara kaya a keken siyayyarku, sannan ku yi amfani da wannan lambar.",
    from_price: "Daga {price}",
    up_to: "Har zuwa {price}",
    until: "har {date}",
    gift_card: "Katin Kyauta",
    gift_added: "An ƙara a asusunku",
    gift_cards: "Duba katunan kyautata",
    in_cart: "A kekenku",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Tabbatar da Biyan Kuɗi",
      payment_success: "An kammala biyan kuɗi.",
      buy_title: "Saya",
      pay_by_giftcards: "An biya odar ku tare da katin kyauta.",
      free_order: "Odar ku kyauta ne.",
      pay_by_cod: "An ƙara odar ku azaman tsabar kuɗi lokacin bayarwa.",
      pay_by_dir:
        "An ƙara odar ku cikin nasara. Yanzu zaku iya biya ta hanyar canja wurin kuɗi kai tsaye sannan ku loda rasidin biyan kuɗi akan shafin oda.",
      pay_title: "Biya",
      qr_code_payment: "An ƙirƙira adireshin lambar QR na biyan kuɗi.",
      connecting_to_online_gateway: "Haɗa zuwa ƙofar biyan kuɗi ta kan layi.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Ya rage zuwa farkon",
    title_between_start_end: "Ya kasance har zuwa ƙarshe",
    title_after_end: "An gama",
    title_no_start_end: "Ba tare da lokaci ba!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Kuna iya karɓar kyauta ɗaya kowane oda.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Zaɓi takardar rangwame",
    coupon_code: "Lambar kuɗi",
    add_coupon: "Ƙara takardar kuɗi",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Ba a kunna fom ɗin avocado ba!",
    last_update: "Sabuntawa ta ƙarshe:",
    step1:
      "1. Shigar da suna da cikakkun bayanai na samfurin da kake son yin oda kuma danna maɓallin Ƙara.",
    title_plc: "Shigar da sunan samfurin.",
    description_plc: "Kuna da ƙarin bayanin samfur?",
    link_plc: "Kuna da hanyar haɗi zuwa samfurin?",
    image: "Hoton samfur",
    image_msg: "Kuna iya aika hoton samfurin idan an buƙata.",
    add_item: "Ƙara abu",
    items_list: "Jerin samfuran da aka nema",
    currency_msg: "Dole ne ku biya adadin wannan odar da wannan kuɗin.",
    step2:
      "2. Bayan ƙara duk abubuwan da ake so, danna maɓallin buƙatar sake dubawa. A wannan mataki, za mu sake nazarin tsari kuma mu sanar da ku game da farashin. Ta danna wannan hanyar haɗin yanar gizon, za ku iya ganin farashin farashi da hanyar biyan kuɗi.",
    order_action: "Yi odar rajista",
    show_all: "Nuna Duka",
    show_accepted: "Nuna Tabbatattun Abubuwan",
    last_orders: "Jerin umarni na kwanan nan",
    pending_status: "karkashin nazari",
    check_now: "Duba oda",
    add_new_order: "Yi Sabon oda",
    pay_online: "Biya akan layi",
    pricing_not_completed_message:
      "Ana duba odar ku. Za a sake duba odar ku da farashi nan ba da jimawa ba kuma za ku iya biyan odar.",

    select_address_message:
      "Da fatan za a shigar da adireshin ku, sannan zaku iya ƙaddamar da odar.",

    delete_item_dialog: {
      title: "Cire abu daga motar siyayya",
      message: "Kuna so ku share wannan abu daga cikin keken?",
      action: "Ee, share",
    },

    notifications: {
      order_success: "An yi nasarar yin odar ku.",
      delete_success: "An goge abu",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Halittar oda",
    message:
      "Ƙirƙiri jerin samfuran da kuke son siya ta hanyar bincika lambar samfur.",

    currency_msg: "Kudin da kuke son biya da.",
    order_action: "Biya",
    add_new_order: "Sabon oda",
    continue_order: "Ci gaba da oda",

    delete_item_dialog: {
      title: "Cire abu daga motar siyayya",
      message: "Kuna so ku share wannan abu daga cikin keken?",
      action: "Ee, share",
    },
    notifications: {
      order_success: "An yi nasarar yin odar ku.",
      delete_success: "An goge abu",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Loda hoton rasidin biyan kuɗi.",
    upload_payment_receipt_done:
      "✔ Kun riga kun loda hoton rasit, jira yardar mu. Idan kuna buƙatar canzawa, zaku iya maye gurbin hoton da ya gabata da sabon.",
    public_form_title: "Bayanin asusu don canja wurin kuɗi",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Jerin abubuwan yi",
      message: "Ƙayyade taken aikin da kuke son yi kuma ku sanar da mai siye ya san nisan ci gabansa.",
    },
    booking: {
      title: "Yin ajiya/Ajiye",
      message: "Za a aiwatar da wannan odar a ƙayyadadden lokaci, abokin ciniki ya zaɓi lokacin da ake so, idan kuna son yin kowane canje-canje a cikin lokacin da aka zaɓa, bari abokin ciniki ya sani.",

      selected_checkin: "Abokin ciniki ya zaɓa rajistan shiga",
      selected_checkout: "Wanda abokin ciniki ya zaɓa",
      change_days_question:
        "Kuna buƙatar canzawa yayin zaɓaɓɓen kwanakin abokin ciniki?",
      show_calendar: "Nuna Kalanda na oda",
    },
    pricing: {
      title: "Farashi",
      message: "Nawa kuke cajin wannan sabis ɗin?",
    },
    subscription: {
      title: "Biyan kuɗi",
      message:
        "Kuna iya zaɓar lokacin biyan kuɗi ta hanyar siyan wannan sabis ɗin kullun. Bari mai siye ya san idan kuna son canza tsoffin ƙimomi waɗanda kuka riga kuka shigar.",
      duration: "Lokacin biyan kuɗi",
    },
    charge: {
      title: "Caji",
      message:
        "Kun ƙayyade cajin wannan abu. Kuna iya canza adadin kuɗin abin da abokin ciniki ya saya.",
      charge: "Caji",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Ana jira don duba shiga...",
    no_access_message:
      "Abin takaici, ba ku da damar shiga kantin sayar da mu.<br/> Da fatan za a tuntube mu.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Raba oda",
    title: "Raba wannan odar ga wasu.",
    message:
      "Yana da amintaccen hanyar haɗi, kawai raba shi tare da waɗanda kuka sani. Duk mai wannan hanyar haɗin yanar gizon yana iya kwafin odar ku kuma ya ga adireshin da aka zaɓa. Zai ƙunshi bayani game da keken ku na yanzu.",
    valid_period: "Wannan hanyar haɗin za ta ƙare bayan awanni 48.",
    import_order_action: "oda shigo da",
    retrieve_dialog_title: "Maido oda na waje",
    address_included: "Raba abubuwan kwando + Adireshi",
    address_excluded: "Raba kayan kwando kawai",
    shared_cart_title: "Keken siyayyar da aka raba muku",
    shared_cart_help: "Duba waɗannan kayayyakin ku ƙara su a keken siyayyarku idan kun shirya.",
    shared_cart_quantity: "Adadi: {count}",
    shared_cart_action: "Ƙara a keken siyayyata",
    shared_cart_added: "An ƙara kayayyakin a keken siyayyarku",
    shared_cart_add_failed: "Ba a iya ƙara kayayyakin ba. Da fatan za a sake gwadawa.",
    shared_cart_unavailable: "Wannan hanyar haɗin keken siyayya ba ta samuwa. Ku nemi shagon ya aiko muku da sabuwar hanyar haɗi.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Farashin",
    inventory: "Kaya",
    discount: "Rangwame",
  },

  rating: {
    product_rating_message:
      "Wannan samfurin ya sami ƙima na {rate} cikin tauraro 5 kuma mutane {rate_count} sun ƙididdige shi.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Bincika!",
      same_tags_subtitle: "Nemo ƙarin abubuwan ban mamaki masu alaƙa.",
      same_category_subtitle: "Nemo ƙarin abubuwa masu ban mamaki a cikin wannan rukunin.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Yi odar {product} tare da",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Duba shagon {vendor}",
  },

  login: {
    welcome: "Maraba",
  },


};
