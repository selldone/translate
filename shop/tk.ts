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
    buy_in_store: "Dükanda satyn alyň",
    buy_handoff: "Satyn alyşy tamamlamak üçin dükana geçiň.",
    open_image: "Haryt suratyny açmak",
    select_media: "Media saýlamak: {number}",
    previous_media: "Öňki media",
    next_media: "Indiki media",
    price_unavailable: "Bahasy elýeterli däl",
    price_unavailable_help: "Bu saýlaw üçin baha elýeterli däl. Häzirki bahany bilmek üçin dükany açyň.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Örän garyp", "Garyp", "Adaty", "Gowy", "Gowy"],

  /** @see SFooterSection **/
  footer: {
    map: "Karta",
    email: "E-poçta iberiň",
    phone: "Telefon",
    address: "Salgysy",

    copyright:
      "Mazmuny diňe täjirçilik däl maksatlar üçin we çeşmä salgylanmak bilen ulanmak bolýar ({shop_title} bilen baglanyşyk). Ähli hukuklar {shop_title} üçin saklanýar.",
    powered_by: "Işleýän",
    privacy: "Gizlinlik syýasaty",
    term_of_use: "Ulanyş şertleri",
    shop_app_setting: "Dükan sazlamasy we GDPR",

    dialog_setting: {
      title: "Programmalary düzmek",
      app_list: "Arzalaryň sanawy",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Satyldy",
    review_unit: "Syn",
    not_original: "Asyl däl",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Süzgüç",
    native: {
      title: "Programma giriş",
      message:
        "Bu programma, dükan hasaby maglumatlaryna girmegi talap edýär. Munuň özi adyna, aragatnaşyk belgisine, salgysyna, e-poçta salgysyna, sargyt taryhyna, sargyt we bu dükana teswir ýazmagy öz içine alýar.",
      message_bold:
        "Bu dükana girmek üçin resmi dükan programmasyny ulanyň.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Tertipleşdir",
    title_small: "Şular boýunça tertiple..",
    nothing: "Hiç zat",
    most_views: "Köp görüş",
    most_likes: "Iň meşhur",
    most_recent: "Iň täze",
    most_sell: "Iň gowy satuw",
    cheapest: "Iň arzan",
    most_expensive: "Iñ gymmat",
    only_available: "Elýeterli",
    view_mode: {
      normal: "Adaty",
      grid: "Tor",
      list: "Sanaw",
      insta: "Insta görnüşi",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Galp",
    action: "Auksion",
    compare_limit: "10 element çäklendirilýär",
    compare_add: "Deňeşdirmek üçin goş",
    compare_be_in_list: "Deňeşdirme sanawynda",

    type: "Görnüşi",
    brand: "Marka",
    category: "Kategoriýa",
    discount: "Arzanladyş",
    track_price: "Yzyň bahasy",
    waiting_for_auction: "Auksiona garaşýarsyňyzmy?",
    inform_auction: "Auksion hakda aýdyň",
    return_in_days: "{days} Günleriň kepilligi",
    support24h7: "24 sagat 7 gün goldaw beriň",
    support_normal: "Iş wagtynyň goldawy",
    original_guarantee: "Asyl kepillik",
    cod_payment: "Eltip bermek üçin nagt pul",

    pros: "Taraz",
    cons: "Consaramaz taraplary",

    external_link: "Koprak oka",
    notifications: {
      congratulation: "Gutlaýarys",
      waiting_list_add_success:
        "Bu önüm auksionda size habar bereris.",
      waiting_list_delete_success: "Auksiona garaşýan sanawdan çykdyňyz.",
    },

    offer_message: "Bu zatlar üçin {min_quantity} {percent}% satyn alyň",
    up_to: "Sargyt üçin {per_order} x çenli",
    get_free: "Mugt alyň",
    get_off: "{percent}% Öçürmek",
    select_a_vendor_message: "Satyjy saýlaň.",
    product_description_header: "{product} bilen tanyşdyrmak",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Hasaplanýan mukdar · {count} {unit}",
    estimated_total: "Çaklanýan jemi",
    enter_area: "Inini we uzynlygyny giriziň",
    enter_volume: "Inini, uzynlygyny we beýikligini giriziň",
    check_dimensions: "Bellenen ölçegleri barlaň",
    minimum_size: "Iň az hasaplanýan mukdar · {count} {unit}",
    invalid_dimension: "{range} {unit} giriziň",
    min_dimension: "Iň az {min} {unit}",
    max_dimension: "Iň köp {max} {unit}",
    size_unavailable: "Bu ölçeg elýeterli mukdardan daşarda. Ölçegleri barlaň.",
    update_size: "Sebetdäki ölçegi täzelemek",
    waiting_for_availability: "Elýeterlilige garaşmak",
    inform_me_when_available: "Muňa garaşýarsyňyzmy?",
    pay_buy: "Töleg we satyn almak",
    quantity: "Hasapla",
    quantity_in_basket: "Arabadaky zatlar",
    count_unit: "x",
    remove: "Aýyr",
    add_to_basket: "Araba goşuň",
    buy: "Satyn alyň",
    subscribe_now: "Indi ýazylyň",
    unsubscribe: "Abunalygy aýyrmak",
    select_a_subscription_plan: "Ilki bilen meýilnama saýlaň!",
    manage_subscriptions: "Abunalary dolandyryň",
    notifications: {
      inform_add_success: "Elýeterli bolanda size habar bereris.",
      inform_remove_success: "Garaşmak sanawyndan aýryldyňyz.",
    },
    zip_pin_input: "ZIP / PIN kody",
    zip_pin_not_available_msg: "Bu ýerde elýeterli däl!",
    zip_pin_placeholder: "ZIP/PIN koduny saýlaň...",
    sales_location: "Nireden satyn alýarsyňyz?",
    sales_location_country: "Ýurt",
    sales_location_state: "Welaýat ýa-da sebit",
    sales_location_postal: "Poçta indeksi",
    sales_location_use: "Bu ýerleşişi ulanmak",
    sales_location_saved: "Ýerleşiş saýlandy",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Syn",
    spec: "Görnüş",
    comments: "Teswirler",
    price: "Bahasy",
    rate: "Baha",
    comment: "Düşündiriş",
    warranty: "Kepillik",
    return_policy: "Yzyna gaýdyp gelmek syýasaty",
    guide: "Gollanma",
    shipping: "Eltip bermek",
    related_products_title: "Degişli önümler",
    related_categories_title: "Kolleksiýalarda tapyň",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Sargytlaryň taryhy",
      profile: "Meniň profilim",
      favorites: "Halaýan zatlar",
      gift_cards: "Sowgat kartlary",
      return_requests: "Yza gaýtarylan sargytlar",
      basket: "Söwda sebedi",
    },
    user_menu: {
      my_shops: "Dükanlarym",
      go_to_admin: "{shop_name} dolandyryň",
      exit_from: "Çykyş {shop_name}",
      logout_failed: "Çykyp bolmady. Gaýtadan synanyşyň.",
      chips: "{chips} Çipler",
    },
    login_to_shop: "Dükana giriň",
    login_to_shop_short: "giriş",
    item_in_basket_message: "{count} Bu zat sebediňizde.",
    search_title: "Dükanda gözläň {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Araba",
    basket_is_empty: "Sebetiňiz boş",
    total_price: "Jemi",
    view_basket: "Sebetiňiz",
    more: "Dowamy ...",
    accept_and_pay: "Çykyş",
    items: "Harytlar",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Ret edildi",
    table: {
      code: "Sargyt kody",
      reserved: "Sene",
      delivery_state: "Eltip bermek ýagdaýy",
      price: "Jemi bahasy",
      status: "Töleg ýagdaýy",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Sargyt kody",
      items: "Harytlar",
      reserved: "Sene",
      delivery_state: "Iň soňky ýagdaý",
      price: "Jemi bahasy",
      status: "Töleg ýagdaýy",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Sowgat karty",
      comments: "Teswirler",
      favorites: "Halanýanlar",
      return_requests: "Yzyna",
      addresses: "Salgylar",
      profile: "profil",
      orders: "Sargytlar",
      wallets: "Gapjyklar",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Gapjyklarym",
    subtitle: "Eger laýyk bolsaňyz we cashback programmasy işjeň bolsa, sargydyňyzyň bir bölegi gapjygyňyza geçiriler. Bu serişdeleri indiki satyn alyşyňyzda ulanyp bilersiňiz."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Gapjygymyň galyndysy",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Sargyt",

    hero: {
      placed: "Berlen senesi: {date}",
      items: "{count} haryt | {count} haryt",
      track: "Bukjany yzarlamak",
      cancel_countdown: "Bu sargyt ýatyrylýança galan wagt:",
      pay: { title: "Tölegi tamamlaň", lead: "Sargydyňyz saklandy. Häzir töläň, biz ony satyja ibereris." },
      review: { title: "Sargyt kabul edildi", lead: "Satyjy sargydyňyzy gözden geçirýär we ýakyn wagtda tassyklar." },
      confirmed: { title: "Sargyt tassyklandy", lead: "Satyjy sargydyňyzy tassyklady we ony taýýarlap başlar." },
      preparing: { title: "Sargydyňyz taýýarlanýar", lead: "Satyjy sargydyňyzy taýýarlaýar." },
      sent: { title: "Size tarap ýolda", lead: "Sargydyňyz iberildi. Ony aşakdaky yzarlama maglumatlary arkaly yzarlaň." },
      pickup: { title: "Alyp gitmäge taýýar", lead: "Sargydyňyz alyş nokadynda size garaşýar." },
      pickup_action: "Alyş maglumatlary",
      delivered: {
        title: "Gowşuryldy",
        lead: "Sargydyňyz tamamlandy. Satyn alanyňyz üçin sag boluň.",
        lead_dated: "Sargydyňyzyň gowşurylan senesi: {date}.",
        lead_return: "Talaplara laýyk harytlary gaýtarmagyň soňky senesi: {date}.",
      },
      cancelled: { title: "Sargyt ýatyryldy", lead: "Bu sargyt ýatyryldy." },
    },

    credit_notes: {
      title: "Kredit-notalar",
      invoice: "Asyl hasap-faktura",
      issued: "Berlen senesi: {date}",
      full: "Doly pul gaýtarma",
      partial: "Bölekleýin pul gaýtarma",
      preview: "PDF-i görmek",
      preview_named: "{number} belgili kredit-notanyň PDF faýlyny görmek",
      download: "PDF-i ýüklemek",
      download_named: "{number} belgili kredit-notanyň PDF faýlyny ýüklemek",
      unavailable: "Kredit-notalary ýükläp bolmady.",
      denied: "Sargyda bu giriş hukugy bilen kredit-notalar elýeterli däl.",
      pdf_unavailable: "Bu PDF faýly açyp bolmady. Gaýtadan synanyşyň.",
      retry: "Gaýtadan synanyşmak",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Töleg",
      payment_waiting: "Tölege garaşýarys",
      payment_completed: "Tölegli",
      table: {
        title: "Ady",
        amount: "Mukdary",
        description: "Düşündiriş",
      },
      total_payment: "Tölenen mukdar",
      discount: "Arzanladyş",
      discount_code: "Arzanladyş kody",
      delivery_fee: "Ibermegiň bahasy",
      delivery_fee_after: "Getirilmedi",

      total_price: "Jemi önümleriň bahasy",
      total_items_discount: "Harytlar arzanladyş",
      total_price_after_offers: "Tekliplerden soň jemi",
      total_order_price_before_tax: "Salgytdan öňki jemi bahasy",

      buyer_payment: "Alyjynyň töleg mukdary",

      payment_is_in_require_capture_message:
        "Tölegiňizi aldyk, ýöne ol entek tassyklanmady.",
      settle_the_earlier_bill_first: "Ilki öňki hasaby töläň!",
      total: "Jemi",
      invoice_pdf: "Hasap-fakturany ýüklemek (PDF)",
      details: "Töleg maglumatlary",
      subscribed: "Abuna işjeň",
      unsubscribed: "Abuna ýatyryldy",
      not_paid_yet: "Entek tölenmedi",
      cash_review_pending: "Nagt töleg barlanýar",
      by_subscription: "Abuna arkaly",
      portal: "Abunany dolandyrmak",
      portal_note: "Töleg taryhy, häzirki meýilnamalar we saklanan töleg usullary.",
    },
    billing: {
      title: "Hasaplaşyk maglumatlary",
      tax_id: "Salgyt belgisi",
    },
    chat: {
      empty: "Bu sargyt barada soragyňyz barmy? Satyja şu ýerde ýazyň.",
      placeholder: "Satyja hat ýazyň",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Müşderi gelmedi",
      your_timezone: "Siziň wagt guşagyňyz",
      provider_time: "Hyzmat üpjün edijiniň wagty",
      add_to_calendar: "Senenama goş",
      appointment_reminder: "Duşuşykdan bir sagat öň maňa e-poçta iberiň",
      title: "Hyzmatyň ýagdaýy",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Gaýtarma haýyşlary",
    },
    files: {
      scan_note: "Ýüklenen faýllary açmazdan öň antiwirus bilen barlaň.",
      count: "{count} faýl | {count} faýl",
      contact: "Dükan bilen habarlaşmak",
      paused: "Ýükläp almak wagtlaýyn duruzyldy.",
      paused_until: "Ýükläp almak {date} senesine çenli duruzyldy.",
      paused_note: "Faýlyňyz howpsuz we sargydyňyz hasabyňyzda galýar. Dükan bilen habarlaşyň.",
      paused_until_note: "Dükanyň ýükläp almak çägi häzirlikçe gutardy. Faýlyňyz howpsuz we sargydyňyz hasabyňyzda galýar. Faýl size has ir gerek bolsa, dükan bilen habarlaşyň.",
      paused_list_note: "Faýl size has ir gerek bolsa, dükan bilen habarlaşyň.",
      gone: "Bu faýl indi elýeterli däl.",
      gone_note: "Dükan bilen habarlaşyň. Sargydyňyz we onuň kwitansiýasy hasabyňyzda galýar.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Sargytdan ýüz öwürmek",
      withdrawn: "Bu sargytdan ýüz öwrüldi.",
      until: "Bu sargytdan ýüz öwürmegiň soňky senesi: {date}.",
      expired: "Bu sargytdan ýüz öwürmegiň möhleti geçdi.",
      expired_on: "Bu sargytdan ýüz öwürmegiň möhleti gutardy: {date}.",
      no_auto_refund:
        "Bu töleg usuly üçin puly awtomatik gaýtarmak goldanylmaýar. Satyjy bilen habarlaşyň.",
      action: "Sargytdan ýüz öwürmek",
      confirm_title: "Sargytdan ýüz öwürmegi tassyklamak",
      confirm_message:
        "Bu hereket tölenen möçberiň doly we awtomatik gaýtarylmagyny soraýar. Eger sargyt entek iberilmedik bolsa, ol awtomatik ýatyrylar.",
      confirm_check:
        "Bu sargytdan ýüz öwürip, puluň doly gaýtarylmagyny soraýandygymy tassyklaýaryn.",
      confirm_action: "Ýüz öwürmegi tassyklamak",
      submitted: "Sargytdan ýüz öwürmek haýyşy iberildi.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Eltip bermek",
      subtitle: "Alyjy barada maglumat",
      confirm_received_action: "Önümiň kwitansiýasyny tassyklaň",
      confirm_received_info:
        "Sargyt alan bolsaňyz tassyklamak düwmesine basyň. Zerur bolsa, tassyklama alsaňyz, ugrukdyrma iberip bilersiňiz.",
      confirm_title: "Sargydyňyzy aldyňyzmy?",
      confirm_pickup_title: "Sargydyňyzy alyp gitdiňizmi?",
      confirm_auto: "Bolmasa ol {when} awtomatik tamamlanar.",
      Recipient: "Alyjy",
      bill: "Hasap-faktura",
      name: "Ady",
      tel: "Telefon",
      email: "E-poçta iberiň",
      country: "Countryurt",
      state: "Döwlet",
      city: "Şäher",
      address: "Salgysy",
      building_no: "Gurluşyk belgisi",
      unit_no: "Bölüm belgisi",
      postal_code: "Poçta kody",
      description: "Düşündiriş",
      order_delivered: "Sargyt gowşuryldy",
      delivery_time: "Eltip bermegiň wagty",
      tracking_code: "Gözleg kody",
      tracking_url: "URL yzarlamak",
      copy: "Göçürmek",
      copied: "Göçürildi",
      track_carrier: "Daşaýjynyň saýtynda yzarlamak",
      delivered_on: "Gowşuryldy: {date}.",
      picked_up_on: "Alyp gidildi: {date}.",
      cancelled_before_ship:
        "Bu sargyt iberilmezden öň ýatyryldy. Hiç zat gowşurylmaz.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Ugradyşyň ýagdaýy",
        pickup_title: "Alyşyň ýagdaýy",
        carrier: "Daşaýjy",
        service: "Eltip beriş hyzmaty",
        courier: "Dükanyň kurýeri",
        store: "Dükanyň öz eltip bermegi",
        call_courier: "Kurýere jaň etmek",
        waiting: "Sargyt iberilenden soň yzarlama maglumatlary şu ýerde görüner.",
        waiting_pickup:
          "Sargydyňyz alyp gitmäge taýýar bolanda, muny şu ýerde görersiňiz.",
        placed: "Sargyt berildi",
        scheduled: "Daşaýjynyň alyp gitmegi meýilleşdirildi",
        sent_service: "{carrier} hyzmatyna tabşyryldy",
        sent_courier: "Kurýere tabşyryldy",
        sent_store: "Iberen: {seller}",
        ready: "Alyp gitmäge taýýar",
        ready_note: "Sargydyňyz alyş nokadynda size garaşýar.",
        transit: "Ýolda",
        transit_service:
          "{carrier} bukjaňyzy getirýär. Daşaýjynyň täze bellikleri şu ýerde görüner.",
        transit_courier: "{carrier} sargydyňyz bilen ýolda.",
        transit_store:
          "{seller} bu sargydy özi eltip berýär. Bu usulda göni yzarlama ýok.",
        scan: "Daşaýjydan täzelik",
        cod_paid: "Töleg gowşurylanda alyndy",
        delivered: "Gowşuryldy",
        delivered_note: "Alyja tabşyryldy",
        picked_up: "Alyp gidildi",
        picked_up_note: "Alyş nokadyndan alyndy",
        returned: "Satyja gaýtaryldy",
        returned_note: "Bukja yzyna iberildi we size gelip ýetmedi.",
        canceled: "Ugradyş ýatyryldy",
        canceled_note: "Satyjy ýa-da daşaýjy bu ugradyşy ýatyrdy.",
        next_delivery: "Eltip bermek",
        next_pickup: "Alyp gitmek",
      },

      notifications: {
        confirm_delivery: "Sargydyňyz tassyklandy",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Harytlaryň özboluşlylygynyň kepilligi",
      return: "Yzyna dolan",
      return_item: "Harydy gaýtarmak",
      customized: "Şahsylaşdyrylan",
      waiting_confirm: "Satyjynyň bu harydy tassyklamagyna garaşylýar",
      returnable_until: "Gaýtarmagyň soňky senesi: {date}",
      return_requested: "Gaýtarma soraldy",
      view_request: "Haýyşy görmek",
      table: {
        product: "Önümiň ady",
        count: "Hasapla",
        unit_price: "Bölümiň bahasy",
        total_price: "Jemi bahasy",
        discount: "Arzanladyş",
        final_price: "Jemleýji baha",
        returned: "Yzyna dolandy",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Yzyna dolan",
    count_input: "Gaýtarylan zatlaryň sany",
    count_input_message: "Näçe zady yzyna gaýtaryp berýärsiňiz?",
    reason_input: "Yza gaýdyp gelmegiň sebäbi",
    reason_input_message: "Bu elementi yzyna gaýtarmagyň sebäbini saýlaň.",
    note_input: "Düşündiriş",
    note_input_hint: "Yzyna gaýdyp gelmegiň sebäbini aýdyp beriň ..",
    note_input_message:
      "Gerek bolsa bu elementi yzyna gaýtarmagyň sebäbini aýdyp beriň.",
    media_message:
      "Önümiň ýagdaýy barada has gowy goldaw almak üçin önümiň suratyny, sesini ýa-da wideosyny şu ýere ýükläp bilersiňiz. Faýly saýlamak awtomatiki usulda iberer we tassyklar.",
    video: "Wideo",
    voice: "Ses",
    add_action: "Yzyna haýyş iber",
    notifications: "Yza gaýtarmak haýyşyňyz üstünlikli hasaba alyndy.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Sargyt",
    info: {
      title: "Satyn alnan wirtual önüm",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Şahsy maglumatlarym",
    name: "Ady",
    email: "E-poçta iberiň",
    tel: "Telefon",
    identity: "Hakyky tanamak",
    success_kyc: "Barlanylan KYC",
    no_kyc: "KYC ýok",
    club: "Ulanyjy derejesi",
    subscription: "Habarlara ýazylmak",
    leave_shop: "Bu dükandan çykyň we ähli müşderileriň derejesini aýyryň",
    leave_shop_action: "Dükany terk et",
    edit_personal_info: "Şahsy maglumatlary redaktirläň",
    leave_dialog: {
      title: "Dükany terk et",
      message:
        "Bu dükana ýazylmak, sargyt maglumatlaryňyzy we ýazgylaryňyzy pozmaz.",
      action: "Taşla",
    },
    notifications: {
      leave_success: "Dükany terk et",
    },
    club_table: {
      discount: "Arzanladyş",
      limit: "Çäk",
      currency: "Walýuta",
      free_shipping: "Mugt eltip bermek",
    },

    my_profile: {
      title: "Profilim",
      subtitle: "Bu dükandaky müşderi profil maglumatlarymdyr.",
      edit_action: "Profili üýtget"
    },
    subscribe_status: {
      subscribed: "Soňky täzelikleri we mahabatlary e-poçta arkaly almak üçin ýazylan.",
      unsubscribed: "E-poçta arkaly hiç hili täzelik ýa mahabat almak üçin ýazylmandyryn."
    },
    my_club: {
      subtitle: "Klub derejäm we onuň artykmaçlyklary."
    },
    kyc: {
      subtitle: "Bu meniň bütindünýä şahsyýet maglumatlarymdyr."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Sargyt üçin öňünden töleg",
    deposit_preview: {
      now: "Häzir öňünden töleg",
      confirms: "Satyjy tassyklaýar",
      manual: "Pul awtomatik alynmaýar",
      later: "Tassyklanandan soň töläň",
      note: "Öňünden töleg umumy bahadan aýrylýar. Galan puluny sargyt sahypaňyzda töläň.",
      refunds: "Öňünden tölegiň gaýtarylmagy",
      rate: "Öňünden tölegiňiziň {percent}%-i",
      kept: "Satyjyda galýar",
    },
    service_balance: "Satyjy tassyklandan soň galan töleg",
    service_cancel_refund: "Ýatyrsaňyz gaýtarylýan pul",
    service_no_show_refund: "Gelmedik ýagdaýyňyzda gaýtarylýan pul",
    service_other_refund: "Beýleki tölegleriň hemmesi dolulygyna gaýtarylýar.",
    service_deposit_separate: "Öňünden töleg talap edýän hyzmatlary aýratyn sargyt ediň.",
    vendor_service_contact_notice: "Bu sargydy ýerine ýetirýän satyjylar e-poçta salgyňyzy we girizen adyňyzy ýa-da telefon belgiňizi görüp bilerler.",
    order_summary: "Sargydyň jemi",
    bill_unavailable: "Jemi möçberi hasaplap bilmedik.",
    retry_bill: "Gaýtadan synanyşmak",
    title: "Söwda sebedi",
    total_price: "Jemi mukdar",
    shipping: "Ibermegiň bahasy",
    free_shipping: "Mugt eltip bermek",
    shipping_not_pay: "Goşulmaýar",
    total_discount: "Jemi arzanladyş",
    customer_club: "Müşderi klubynyň agzasy",
    customer_club_discount: "Agza arzanladyş",
    final_price: "Jemleýji töleg",
    lead_time: "Taýýarlyk wagty",
    lead_time_unit: "Sagat",
    receive_time: "Iň gowy görülýän wagt",
    select_time: "Eltip beriş wagtyny saýlaň",
    no_select_time: "Mümkin boldugyça gysga wagtda",
    transportation_type: "Ibermegiň görnüşi",
    days_input: "Eltip beriş günleri",
    days_input_label: "Günler",
    days_input_no_data: "Iň azyndan bir gün saýlaň",
    time_input: "Eltip bermegiň wagty",
    time_input_label: "Eltip bermek",
    time_input_label_no_data: "Iň azyndan bir gezek aralyk saýlaň",
    support_cod: "Eltip bermek üçin pul",
    not_support_cod: "Locallyerli töläp bolmaýar!",
    final_confirm_action: "Jemleýji sargyt tassyklamasy",
    pay_and_complete_action: "Şu wagt töle",
    pre_confirm_service: "Haýyş iberiň",
    cross_selling_discount: "Kolleksiýa arzanladyşy",

    errors: {
      no_address: "Sargydyňyzyň iberilmegini isleýän salgyňyzy saýlaň.",
      no_phone: "Harytlaryň alynmagyny utgaşdyrmak üçin aragatnaşyk belgisini giriziň.",
      select_billing_country: "Hasaplaşyk ýurduňyzy saýlaň",
      select_billing_state: "Salgyt sebitiňizi saýlaň",
    },
    same_billing_address: "Hasaplaşyk maglumatlary alyjynyň maglumatlary bilen deňdir",
    invoice_recipient: "Hasap-fakturany alyjy",
    same_billing_address_desc:
      "Hasaplaşyk salgysy, iberiş salgysy bilen deňdir.",
    custom_billing_info: "Dürli hasaplaşyk maglumatlary",
    custom_billing_info_desc:
      "Salgyt belgiňizi girizip, hasaplaşyk üçin başga adresi düzüp bilersiňiz.",
    basket_empty: "Sebet boş",
    browse_products: "Söwdany dowam etmek",
    extra_shipping_count: "{count} paketlerini alarsyňyz.",
    select_location_error:
      "Iberilen ýeriň kartasyny tapyň we alyjynyň takyk salgysyny kesgitlemek üçin kartanyň ortasyndaky görkezijä basyň.",

    billing_business_desc: "Bu salgyt belgili iş hasaby.",
    billing_personal_desc: "Bu şahsy hasap.",
    business_vat: {
      enter_details: "Hasaplaşyk maglumatlaryny giriziň",
      street_address: "Köçe salgysy",
      number_hint: "ÝB GBS barlagy üçin ýurduň prefiksini goşuň.",
      verification_details:
        "Barlag wagtynda GBS belgiňiz we kompaniýanyň maglumatlary ÝB-niň GBS maglumat alyş-çalyş ulgamyna (VIES) iberilýär.",
      verify: "GBS belgisini barlamak",
      complete_details: "Barlamak üçin kompaniýanyň hasaba alnan adyny we doly hasaplaşyk salgysyny giriziň.",
      verified: "GBS belgisi we kompaniýanyň maglumatlary tassyklandy. Bu sargyda adaty salgyt düzgünleri ulanylýar.",
      reverse_charge: "GBS tassyklandy. Bu sargytdaky laýyk harytlara GBS-niň ters hasaplanyşy ulanylýar.",
      invalid: "GBS belgisini tassyklap bolmady. Belgini we ýurdy barlaň. Adaty salgyt düzgünleri ulanylýar.",
      unavailable: "GBS barlagy wagtlaýyn elýeterli däl. Adaty salgyt düzgünleri ulanylýar.",
      identity_unconfirmed: "VIES bu kompaniýanyň maglumatlaryny tassyklap bilmedi. Hasaba alnan adyňyzy we salgyňyzy barlaň. Adaty salgyt düzgünleri ulanylýar.",
      not_eligible: "Bu sargyt ÝB GBS barlagyna laýyk gelmeýär. Adaty salgyt düzgünleri ulanylýar.",
      save_failed: "Hasaplaşyk maglumatlaryndaky üýtgeşmeleri saklap bolmady.",
      retry_save: "Gaýtadan saklamak",
    },
    removed_items: {
      title: "Bu sargyda girmeýär",
      hint: "Sebediňizdäki galan harytlary henizem satyn alyp bilersiňiz. Ýerleşişiňiz ýa-da salgyňyz nädogry bolsa, ony düzediň, şonda haryt sebede gaýdyp geler.",
    },

    no_billing_title: "Hasaplaşyk ýok",
    no_billing_desc: "Hasaplaşyk salgysyny boş goýuň.",

    can_pay_cod_message:"Bu sargydy gowşurylanda nagt töläp bilersiňiz.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Sagat",
    count_input: "Hasapla",
    edit_add_ons: "Goşmaçalary üýtgetmek",

    price_changed: "Bahalar üýtgedi. täze baha:",
    offer: "{count} elementini {percent}% arzanladyň",
    offer_free: "{count} x mugt alyň",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Salgylarym",
    subtitle:"Saklanan salgylaryňyzy şu ýerde görüň we täzesini aňsatlyk bilen goşuň.",
    new_action: "Täze salgy",
    receiver: "Alyjy",
    address: "Salgysy",
    building_no: "ulag belgisi",
    building_unit: "birlik",
    postcode: "Poçta kody",
    tel: "Telefon",
    description: "Bellik",

    map: {
      title: "Salgylarym",
      confirm: "Salgy bellige alynmagy",
      address_type: "Salgysy",
      receptor_type: "Alyjy",
    },
    add_dialog: {
      title: "Täze salgy ady",
      message: "Täze salgy üçin at giriziň.",
      address_name_input: "Salgysy (zerur)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Islegleri yzyna gaýtarmak",
    subtitle:"Gaýtaryş haýyşlaryňyzy şu ýerde görüň. Gaýtaryş syýasaty bolan harytlar üçin sargyt sahypasynda gaýtaryş haýyşyny iberip bilersiňiz.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Arzuw sanawy",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Meniň teswirlerim",
    first_post: "Ilkinji ýazgy",
    last_edit: "Soňky redaktirleme",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Sowgat kartlarym",
    add_action: "Kart goşuň",
    add_card_dialog: {
      title: "Sowgat kartyny goşuň",
      message:
        "Kart belgisini we howpsuzlyk koduny giriziň. Hasabyňyza sowgat karty goşular.",
      card_number_input: "Kart nomeri",
      info: "Bellik: Dükandan satyn alanyňyzda size sowgat kartlary bilen tölemek mümkinçiligi görkeziler. Bu opsiýany saýlamak bilen, zarýad balansyňyzyň mukdary sargyt mukdaryndan aýrylar.",
      add_action: "Kartlary hasaba almak",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Önümi deňeşdiriň",
    action_button: "Deňeşdiriň",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Deňeşdiriş sanawyna hiç hili önüm goşulmady.",
      price: "Bahasy",
      type: "Görnüşi",
      brand: "Marka",
      warranty: "Kepillik",
      variants_comparison: "Önümiň wariantlaryny deňeşdiriň",
      spec: "Tehniki aýratynlyklar",
      pros: "Taraz",
      cons: "Consaramaz taraplary",
      user_review: "Ulanyjy teswirleri",
      rating: "Reýting",
      rating_count: "Synlaryň sany",
      info: "Aşakdaky baglanyşygy iberip, önümi deňeşdirmek tablisasyny dostlaryňyz bilen paýlaşyp bilersiňiz ýa-da bu baglanyşygy ýatda saklap bilersiňiz.",
      copy_action: "Deňeşdiriş baglanyşygyny göçüriň",
      check_list: ["Hawa", "Bar"],
      cross_list: [".Ok", "Notok"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Diňe asyl nusgalary",
    only_has_discount: "Diňe arzanladylan",
    price_range: "Bahalaryň aralygy",
    brands: "Marka",
    main_shop_page: "Esasy sahypany saklaň",
    home: "Öý",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Gadyrly {user}, Bu önümi satyn aldyňyz. Bu önüm hakda näme pikir edýärsiňiz?",
    notification: {
      title: "Gutlaýarys",
      message: "Siziň teswiriňiz ýazga alyndy.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Makalalar",
    add_new_blog: "Täze makala",
    popular: "Meşhur",
    topics: "Mowzuklar",
    suggestions: "Teklipler",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Biz hakda",
    terms: "Ulanyş şertleri",
    privacy: "Gizlinlik syýasaty",
    contact_us: "Biz bilen habarlaşyň",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Bize ýüz tutuň",
    name: "Ady",
    email: "E-poçta iberiň",
    phone: "Telefon",
    message: "Habar",
    notifications: {
      success: "Hatyňyz ugradyldy.",
    },
    submitted_title: "Bize ýüz tutanyňyz üçin sag boluň!",
    submitted_message:
      "Biziň bilen habarlaşmak üçin wagtyňyz üçin minnetdar. Habaryňyz geldi we toparymyz häzirki wagtda gözden geçirýär. Mümkin boldugyça gysga wagtda jogap bereris we bu döwürde sabyr edeniňiz üçin sag bolsun aýdýarys. Siziň gyzyklanmagyňyz we pikirleriňiz biziň üçin möhümdir we size iň oňat goldaw bermäge borçlanýarys.",
  },
  store_chat: {
    title: "Çat",
    open_chat: "Bize ýazyň",
    close: "Çaty ýapmak",
    write: "Hat ýazyň",
    photo: "Surat goşmak",
    photo_sign_in: "Surat goşmak üçin içeri giriň",
    photo_invalid: "5 MB çenli PNG, JPEG ýa-da WebP suraty saýlaň.",
    photo_label: "Surat",
    remove_photo: "Suraty aýyrmak",
    emoji: "Emoji",
    hello: "Salam, {name},",
    hello_guest: "Salam,",
    help: "nädip kömek edip bileris?",
    open: "Häzir açyk",
    open_until: "Häzir açyk, ýapylýan wagty: {time}",
    closed: "Häzir ýapyk",
    closed_until: "Ýapyk, açylýan wagty: {time}",
    back_at: "Dolanyp geleris: {time}",
    day_time: "{day}, sagat {time}",
    answer_minutes: "Adatça birnäçe minutda jogap berýäris",
    answer_hours: "Adatça bir sagadyň dowamynda jogap berýäris | Adatça {count} sagadyň dowamynda jogap berýäris",
    answer_days: "Adatça bir günüň dowamynda jogap berýäris | Adatça {count} günüň dowamynda jogap berýäris",
    answer_morning: "Ertir irden jogap bereris",
    answer_open: "Täzeden açylanymyzda jogap bereris",
    team: "Bu ýerde jogap berýär: {names} | Bu ýerde jogap berýärler: {names}",
    answered: "{name} size jogap berdi",
    typing: "Ýazýar…",
    from: "{name}, {shop}",
    about: "Mowzuk: {name}",
    this_product: "Şu haryt",
    order: "Sargyt {code}",
    quick: "Çalt jogaplar",
    conversations: "Söhbetdeşlikleriňiz",
    sign_in: "Içeri gir",
    sign_in_help: "Söhbetdeşlik we sargytlaryňyzy görüň",
    fresh: "Täze söhbetdeşlik",
    start: "Täze söhbetdeşlige başlamak",
    end: "Söhbetdeşligi tamamlamak",
    ended: "Söhbetdeşlik tamamlandy: {day}",
    rate: "Hyzmatymyz nähili boldy?",
    rate_help: "Bahaňyzy {name} we topar görýär.",
    rate_help_team: "Bahaňyzy toparymyz görýär.",
    thanks: "Sag boluň!",
    rate_1: "Erbet",
    rate_2: "Gowşak",
    rate_3: "Ortaça",
    rate_4: "Gowy",
    rate_5: "Örän gowy",
    where: "Jogaby nirä ibereli?",
    where_help: "Jogabymyz şu ýere we e-poçta geler.",
    name: "Adyňyz",
    send_message: "Hat ibermek",
    sent_title: "Hat iberildi",
    away: "Häzir ýapyk. Jogabymyz e-poçta hem geler.",
    away_until: "Häzir ýapyk, açylýan wagty: {time}. Jogabymyz e-poçta hem geler.",
    sent: "Iberildi",
    not_sent: "Iberilmedi",
    retry: "Gaýtadan synanyşmak",
    copy_code: "Kody göçürmek",
    off: "arzanladyş",
    use_in_cart: "Sebetde ulanmak",
    used: "Sebediňizde ulanyldy",
    cart_empty: "Ilki sebede haryt goşuň, soň bu kody ulanyň.",
    from_price: "Azyndan {price}",
    up_to: "Iň köp {price}",
    until: "soňky möhleti: {date}",
    gift_card: "Sowgat karty",
    gift_added: "Hasabyňyza goşuldy",
    gift_cards: "Sowgat kartlarymy görmek",
    in_cart: "Sebediňizde",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Töleg tassyklamasy",
      payment_success: "Töleg tamamlandy",
      buy_title: "Satyn alyň",
      pay_by_giftcards: "Sargydyňyz sowgat karty bilen tölendi.",
      free_order: "Sargydyňyz mugt",
      pay_by_cod: "Sargydyňyzy eltip bermek üçin nagt hökmünde goşuldy.",
      pay_by_dir:
        "Sargydyňyz üstünlikli goşuldy. Indi göni pul geçirmek arkaly töläp, töleg kwitansiýasyny sargyt sahypasyna ýükläp bilersiňiz.",
      pay_title: "Töleg",
      qr_code_payment: "Töleg QR kody salgysy döredildi.",
      connecting_to_online_gateway: "Onlaýn töleg derwezesine birikmek.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Başda galdy",
    title_between_start_end: "Ahyryna çenli galdy",
    title_after_end: "Tamamlandy",
    title_no_start_end: "Wagt möhleti bolmazdan!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Sargyt üçin bir sowgat alyp bilersiňiz.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Kupon saýlamak",
    coupon_code: "Talon kody",
    add_coupon: "Talon goşuň",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Awokado görnüşi açyk däl!",
    last_update: "Iň soňky täzelenme:",
    step1:
      "1. Sargyt etmek isleýän önümiňiziň adyny we jikme-jikliklerini giriziň we Goşmak düwmesine basyň.",
    title_plc: "Önümiň adyny giriziň.",
    description_plc: "Has köp önümiň beýany barmy?",
    link_plc: "Önüme baglanyşyk barmy?",
    image: "Haryt şekili",
    image_msg: "Gerek bolsa önümiň suratyny iberip bilersiňiz.",
    add_item: "Haryt goşuň",
    items_list: "Talap edilýän önümleriň sanawy",
    currency_msg: "Bu sargytyň mukdaryny şu walýuta bilen tölemeli.",
    step2:
      "2. Ähli islenýän zatlary goşanyňyzdan soň, sargydy gözden geçirmek haýyşy düwmesine basyň. Bu tapgyrda sargydy gözden geçireris we bahasy barada size habar bereris. Bu baglanyşyga bassaňyz, bahany we töleg baglanyşygyny görüp bilersiňiz.",
    order_action: "Hasaba alynmagy buýruň",
    show_all: "Hemmesini görkez",
    show_accepted: "Tassyklanan zatlary görkez",
    last_orders: "Soňky sargytlaryňyzyň sanawy",
    pending_status: "gözden geçirilýär",
    check_now: "Sargydy barlaň",
    add_new_order: "Täze sargyt ediň",
    pay_online: "Onlaýn töläň",
    pricing_not_completed_message:
      "Sargydyňyz gözden geçirilýär Sargydyňyz ýakyn wagtda gözden geçiriler we baha berler we sargydy töläp bilersiňiz.",

    select_address_message:
      "Salgyňyzy ýazmagyňyzy haýyş edýäris, soňra sargyt iberip bilersiňiz.",

    delete_item_dialog: {
      title: "Söwda sebedinden elementi aýyryň",
      message: "Bu elementi arabadan pozmak isleýärsiňizmi?",
      action: "Hawa, pozuň",
    },

    notifications: {
      order_success: "Sargydyňyz üstünlikli ýerleşdirildi",
      delete_success: "Haryt öçürildi",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Sargyt döretmek",
    message:
      "Önüm koduny skanirlemek arkaly satyn almak isleýän önümleriň sanawyny dörediň.",

    currency_msg: "Bilen tölemek isleýän puluňyz.",
    order_action: "Töleg",
    add_new_order: "Täze tertip",
    continue_order: "Sargytlary dowam etdiriň",

    delete_item_dialog: {
      title: "Söwda sebedinden elementi aýyryň",
      message: "Bu elementi arabadan pozmak isleýärsiňizmi?",
      action: "Hawa, pozuň",
    },
    notifications: {
      order_success: "Sargydyňyz üstünlikli ýerleşdirildi",
      delete_success: "Haryt öçürildi",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Töleg kwitansiýasynyň suratyny ýükläň.",
    upload_payment_receipt_done:
      "✔ Kwitansiýa suratyny eýýäm ýüklediňiz, tassyklamamyza garaşyň. Üýtgetmeli bolsaňyz, öňki suraty täzesi bilen çalşyp bilersiňiz.",
    public_form_title: "Pul geçirmek üçin hasap maglumatlary",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Edilmeli işleriň sanawy",
      message: "Etjek bolýan işiňiziň atlaryny görkeziň we alyja näderejede öňe gidendigini habar beriň.",
    },
    booking: {
      title: "Zakaz bermek / öňünden bellemek",
      message: "Bu sargyt belli bir wagtda işlener, müşderi islenýän döwri saýlady, saýlanan döwürde haýsydyr bir üýtgeşme girizmek isleseňiz, müşderä habar beriň.",

      selected_checkin: "Müşderi tarapyndan saýlanan giriş",
      selected_checkout: "Müşderi tarapyndan saýlanan barlag",
      change_days_question:
        "Müşderiniň saýlanan günlerinde üýtgetmelimi?",
      show_calendar: "Sargytlaryň senenamasyny görkeziň",
    },
    pricing: {
      title: "Bahalar",
      message: "Bu hyzmat üçin näçe töleg alýarsyňyz?",
    },
    subscription: {
      title: "Abuna ýazylmak",
      message:
        "Her gün bu hyzmaty satyn alyp, abuna ýazylyş möhletini saýlap bilersiňiz. Öň girizen deslapky bahalaryňyzy üýtgetmek isleseňiz, alyja habar beriň.",
      duration: "Abuna ýazylyş möhleti",
    },
    charge: {
      title: "Zarýad",
      message:
        "Bu element üçin töleg bellediňiz. Müşderi tarapyndan satyn alnan zat üçin töleg mukdaryny üýtgedip bilersiňiz.",
      charge: "Zarýad",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Giriş barlagyna garaşýan ...",
    no_access_message:
      "Gynansagam, dükanymyza girip bilmersiňiz.<br/> Biziň bilen habarlaşmagyňyzy haýyş edýäris.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Sargyt paýlaşyň",
    title: "Bu buýrugy beýlekiler bilen paýlaşyň.",
    message:
      "Ygtybarly baglanyşyk, diňe tanaýanlaryňyz bilen paýlaşyň. Bu baglanyşygy bolan her bir adam sargydyňyzy köpeldip we saýlanan adresi görüp biler. Onda häzirki arabaňyz barada maglumatlar bolar.",
    valid_period: "Bu baglanyşyk 48 sagatdan soň gutarar.",
    import_order_action: "Sargydy getir",
    retrieve_dialog_title: "Daşarky tertibi alyň",
    address_included: "Sebet elementlerini + Salgyny paýlaşyň",
    address_excluded: "Diňe sebet zatlaryny paýlaşyň",
    shared_cart_title: "Siziň bilen paýlaşylan sebet",
    shared_cart_help: "Bu harytlary gözden geçiriň we taýýar bolanyňyzda sebediňize goşuň.",
    shared_cart_quantity: "Mukdary: {count}",
    shared_cart_action: "Sebedime goşmak",
    shared_cart_added: "Harytlar sebediňize goşuldy",
    shared_cart_add_failed: "Harytlary goşup bolmady. Gaýtadan synanyşyň.",
    shared_cart_unavailable: "Bu sebet salgylanmasy elýeterli däl. Dükandan size täze salgylanma ibermegini haýyş ediň.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Bahalar",
    inventory: "Öwsele",
    discount: "Arzanladyş",
  },

  rating: {
    product_rating_message:
      "Bu önüm 5 ýyldyzdan {rate} baha aldy we {rate_count} adam tarapyndan bahalandy.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Gözläň!",
      same_tags_subtitle: "Has ajaýyp baglanyşykly zatlary tapyň.",
      same_category_subtitle: "Bu kategoriýada has ajaýyp zatlary tapyň.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product} bilen bilelikde sargyt ediň",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "{vendor} dükanyny gör",
  },

  login: {
    welcome: "Hoş geldiňiz",
  },


};
