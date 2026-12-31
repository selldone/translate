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
    buy_in_store: "Vidio ao amin'ny fivarotana",
    buy_handoff: "Tohizo any amin'ny fivarotana mba hamitana ny fividiananao.",
    open_image: "Sokafy ny sarin'ny vokatra",
    select_media: "Fidio ny media {number}",
    previous_media: "Media teo aloha",
    next_media: "Media manaraka",
    price_unavailable: "Tsy misy ny vidiny",
    price_unavailable_help: "Tsy misy ny vidin'ity safidy ity. Sokafy ny fivarotana mba hijerena ny vidiny ankehitriny.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Tena mahantra", "MAHANTRA", "ara-dalàna", "Tsara", "tsara"],

  /** @see SFooterSection **/
  footer: {
    map: "Sarintany",
    email: "mailaka",
    phone: "Telefaonina",
    address: "Adiresy",

    copyright:
      "Ny fampiasana votoaty ho an'ny tanjona tsy ara-barotra fotsiny ary mifandraika amin'ny loharano (rohy miaraka amin'ny {shop_title}). Ny zo rehetra dia natokana ho an'ny {shop_title}.",
    powered_by: "Ampandehanin'i",
    privacy: "Politika fiarovana fiainan'olona",
    term_of_use: "Fepetra fampiasana",
    shop_app_setting: "Toeram-pivarotana & GDPR",

    dialog_setting: {
      title: "Toeram-pivarotana fampiharana",
      app_list: "Lisitry ny fampiharana",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Lafo daholo",
    review_unit: "FAMERENANA",
    not_original: "Tsy tany am-boalohany",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Sivana",
    native: {
      title: "Fidirana amin’ny fampiharana",
      message:
        "Mitaky fidirana amin'ny mombamomba ny kaonty fivarotanao ity app ity. Anisan'izany ny fidirana amin'ny anarana, ny laharan'ny fifandraisana, ny adiresy, ny mailaka, ny tantaran'ny baiko, ny famandrihana ary ny fandefasana fanehoan-kevitra amin'ity fivarotana ity.",
      message_bold:
        "Aza hadino ny mampiasa ny fampiharana fivarotana ofisialy hidirana amin'ity fivarotana ity.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Sivanina araka",
    title_small: "Sivanina araka..",
    nothing: "na inona na inona",
    most_views: "Ny ankamaroan'ny fijery",
    most_likes: "Malaza indrindra",
    most_recent: "Vaovao indrindra",
    most_sell: "Be mpividy indrindra",
    cheapest: "levitra",
    most_expensive: "Lafo indrindra",
    only_available: "Misy",
    view_mode: {
      normal: "ara-dalàna",
      grid: "Fefy",
      list: "Lisitra",
      insta: "Fomba Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "SANDOKA",
    action: "lavanty",
    compare_limit: "10 zavatra voafetra",
    compare_add: "Ampio hampitaha",
    compare_be_in_list: "Ao amin'ny lisitra fampitahana",

    type: "Karazana",
    brand: "Marika",
    category: "Sokajy",
    discount: "Fihenam-bidy",
    track_price: "Vidin'ny track",
    waiting_for_auction: "Miandry lavanty?",
    inform_auction: "Lazao ahy ny momba ny lavanty",
    return_in_days: "{days} Andro Famerenana Garantie",
    support24h7: "Manohana 24 ora 7 andro",
    support_normal: "Fanohanana ny ora fiasana",
    original_guarantee: "antoka tany am-boalohany",
    cod_payment: "Fanohanana vola amin'ny fanaterana",

    pros: "matihanina",
    cons: "maharatsy ny mifampiresaka",

    external_link: "Hamaky bebe kokoa",
    notifications: {
      congratulation: "Arahabaina",
      waiting_list_add_success:
        "Hampahafantatra anao izahay rehefa vita lavanty ity vokatra ity.",
      waiting_list_delete_success: "Niala tamin'ny lisitry ny fiandrasana lavanty ianao.",
    },

    offer_message: "Vidio {min_quantity} Mahazoa fihenam-bidy {percent}% amin'ireo entana ireo",
    up_to: "Hatramin'ny {per_order}x isaky ny baiko",
    get_free: "MAhazoa maimaim-poana",
    get_off: "MAhazoa fihenam-bidy {percent}%.",
    select_a_vendor_message: "Mifidiana mpivarotra iray azafady.",
    product_description_header: "Fampidirana {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Habetsahana faktiorina · {count} {unit}",
    estimated_total: "Fitambarany tombanana",
    enter_area: "Ampidiro ny sakany sy ny halavany",
    enter_volume: "Ampidiro ny sakany, ny halavany ary ny haavony",
    check_dimensions: "Hamarino ireo refy voamarika",
    minimum_size: "Kely indrindra faktiorina · {count} {unit}",
    invalid_dimension: "Ampidiro {range} {unit}",
    min_dimension: "Farafahakeliny {min} {unit}",
    max_dimension: "Farafahabetsany {max} {unit}",
    size_unavailable: "Mihoatra ny habetsahana misy ity habe ity. Hamarino ireo refy.",
    update_size: "Havaozy ny habe ao amin'ny harona",
    waiting_for_availability: "Miandry ny fisiany",
    inform_me_when_available: "Miandry an'ity?",
    pay_buy: "Mandoa & Vidio",
    quantity: "manisa",
    quantity_in_basket: "Zavatra ao anaty sarety",
    count_unit: "x",
    remove: "esory",
    add_to_basket: "Atao anaty harona",
    buy: "Hividy",
    subscribe_now: "Misoratra anarana izao",
    unsubscribe: "Tsy misoratra anarana",
    select_a_subscription_plan: "Mifidiana drafitra aloha!",
    manage_subscriptions: "Tantano ny famandrihana",
    notifications: {
      inform_add_success: "Hampahafantatra anao izahay rehefa misy izany.",
      inform_remove_success: "Nesorina tao amin'ny lisitra miandry ianao.",
    },
    zip_pin_input: "Kaody paositra / PIN",
    zip_pin_not_available_msg: "Tsy misy amin’ity toerana ity!",
    zip_pin_placeholder: "Safidio ny kaody paositra/PIN...",
    sales_location: "Avy aiza ianao no mividy?",
    sales_location_country: "Firenena",
    sales_location_state: "Faritany na faritra",
    sales_location_postal: "Kaody paositra na ZIP",
    sales_location_use: "Ampiasao ity toerana ity",
    sales_location_saved: "Voafidy ny toerana",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "FAMERENANA",
    spec: "Famaritana ara-teknika",
    comments: "Hevitra",
    price: "Vidiny",
    rate: "taha",
    comment: "fanehoan-kevitra",
    warranty: "Antoka",
    return_policy: "Politika famerenana",
    guide: "Torolalana",
    shipping: "Fandefasana",
    related_products_title: "Vokatra mifandraika",
    related_categories_title: "Hiverina any amin'ny collections",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Tantaran’ny kaomandy",
      profile: "Ny mombamomba ahy",
      favorites: "Zavatra tiana",
      gift_cards: "Karatra fanomezana",
      return_requests: "Naverina ny baiko",
      basket: "Harona fiantsenana",
    },
    user_menu: {
      my_shops: "Ny fivarotako",
      go_to_admin: "Tantano {shop_name}",
      exit_from: "Hivoaka {shop_name}",
      logout_failed: "Tsy afaka nivoaka. Andramo indray azafady.",
      chips: "{chips} jetona",
    },
    login_to_shop: "Midira ao amin’ny fivarotana",
    login_to_shop_short: "Hiditra",
    item_in_basket_message: "{count} Ao anaty saretynao ity entana ity.",
    search_title: "Karohy ao amin'ny fivarotana {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "ny hovidiana",
    basket_is_empty: "Foana ny saretynao.",
    total_price: "sokajy",
    view_basket: "Saretyo",
    more: "Bebe kokoa ...",
    accept_and_pay: "Zahao hoe",
    items: "Zavatra",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "TSY",
    table: {
      code: "Kaody baiko",
      reserved: "Daty",
      delivery_state: "Sata fanaterana",
      price: "Vidiny manontolo",
      status: "Sata fandoavana",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Kaody baiko",
      items: "zavatra",
      reserved: "Daty",
      delivery_state: "Sata farany",
      price: "Vidiny manontolo",
      status: "Sata fandoavana",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Karatra fanomezana",
      comments: "Hevitra",
      favorites: "favoris",
      return_requests: "Miverina",
      addresses: "adiresy",
      profile: "TANTARANY",
      orders: "Filaharana",
      wallets: "Kitapom-bola",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Ny kitapom-bolako",
    subtitle: "Raha mahafeno fepetra ianao ary mandeha ny programa cashback, ampahany amin’ny kaomandinao dia hampidirina ao amin’ny kitapom-bolanao. Azonao ampiasaina amin’ny fividianana manaraka ireo vola ireo."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Saldon’ny kitapom-bolako',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "mba",

    hero: {
      placed: "Kaomandy natao {date}",
      items: "{count} entana | {count} entana",
      track: "Araho ny fonosana",
      cancel_countdown: "Fotoana sisa alohan'ny hanafoanana ity kaomandy ity:",
      pay: { title: "Vitao ny fandoavanao", lead: "Voatahiry ny kaomandinao. Mandoava izao dia halefanay any amin'ny mpivarotra izany." },
      review: { title: "Voaray ny kaomandy", lead: "Mandinika ny kaomandinao ny mpivarotra ary hanamarina izany tsy ho ela." },
      confirmed: { title: "Voamarina ny kaomandy", lead: "Nanamarina ny kaomandinao ny mpivarotra ary hanomboka hanomana izany." },
      preparing: { title: "Eo am-panomanana ny kaomandinao", lead: "Manomana ny kaomandinao ny mpivarotra." },
      sent: { title: "Eny an-dalana ho aminao", lead: "Efa nalefa ny kaomandinao. Araho amin'ireo antsipiriany fanarahana etsy ambany izany." },
      pickup: { title: "Vonona halaina", lead: "Miandry anao eo amin'ny toerana fakana ny kaomandinao." },
      pickup_action: "Antsipirian'ny fakana",
      delivered: {
        title: "Tonga",
        lead: "Vita ny kaomandinao. Misaotra anao nividy.",
        lead_dated: "Natolotra tamin'ny {date} ny kaomandinao.",
        lead_return: "Azo averina hatramin'ny {date} ireo entana mahafeno fepetra.",
      },
      cancelled: { title: "Nofoanana ny kaomandy", lead: "Nofoanana ity kaomandy ity." },
    },

    credit_notes: {
      title: "Faktiora fanonerana",
      invoice: "Faktiora voalohany",
      issued: "Navoaka {date}",
      full: "Famerenana vola feno",
      partial: "Famerenana vola ampahany",
      preview: "Jereo ny PDF",
      preview_named: "Jereo ny PDF an'ny faktiora fanonerana {number}",
      download: "Alaivo ny PDF",
      download_named: "Alaivo ny PDF an'ny faktiora fanonerana {number}",
      unavailable: "Tsy azo nalaina ireo faktiora fanonerana.",
      denied: "Tsy misy faktiora fanonerana amin'ity fidirana amin'ny kaomandy ity.",
      pdf_unavailable: "Tsy nety nosokafana ity PDF ity. Andramo indray.",
      retry: "Andramo indray",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "FANOMEZANA",
      payment_waiting: "Miandry fandoavana",
      payment_completed: "karama",
      table: {
        title: "lohateny",
        amount: "vola",
        description: "Famaritana",
      },
      total_payment: "Vola naloa",
      discount: "Fihenam-bidy",
      discount_code: "Kaody fihenam-bidy",
      delivery_fee: "Vidin'ny fandefasana",
      delivery_fee_after: "Tsy voaloa ny livraison",

      total_price: "Vidin'ny entana total",
      total_items_discount: "Fihenam-bidin’ny entana",
      total_price_after_offers: "Tontaliny aorian’ny fampiharana ny tolotra",
      total_order_price_before_tax: "Vidiny manontolo alohan’ny hetra",

      buyer_payment: "Vola aloa amin'ny mpividy",

      payment_is_in_require_capture_message:
        "Efa noraisinay ny fandoavanao, saingy mbola tsy nalaina farany izany.",
      settle_the_earlier_bill_first: "Aloavy aloha ny faktiora teo aloha!",
      total: "Fitambarany",
      invoice_pdf: "Alaivo ny faktiora (PDF)",
      details: "Antsipirian'ny fandoavana",
      subscribed: "Mavitrika ny fisoratana anarana",
      unsubscribed: "Nofoanana ny fisoratana anarana",
      not_paid_yet: "Mbola tsy voaloa",
      cash_review_pending: "Eo am-panamarinana ny fandoavana vola mivantana",
      by_subscription: "Amin'ny alalan'ny fisoratana anarana",
      portal: "Tantano ny fisoratana anarana",
      portal_note: "Tantaran'ny faktiora, drafitra ankehitriny ary fomba fandoavana voatahiry.",
    },
    billing: {
      title: "Antsipirian'ny faktiora",
      tax_id: "Laharana hetra",
    },
    chat: {
      empty: "Manontany momba ity kaomandy ity? Alefaso hafatra eto ny mpivarotra.",
      placeholder: "Manorata hafatra ho an'ny mpivarotra",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Tsy tonga ny mpanjifa",
      your_timezone: "Faritra oranao",
      provider_time: "Oran’ny mpanome tolotra",
      add_to_calendar: "Ampio amin’ny kalandrie",
      appointment_reminder: "Alefaso mailaka aho adiny iray alohan’ny fotoana",
      title: "Fandrosoan'ny serivisy",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Fangatahana famerenana",
    },
    files: {
      scan_note: "Zahao amin'ny antivirus-nao ireo rakitra nalainao alohan'ny hanokafanao azy.",
      count: "rakitra {count} | rakitra {count}",
      contact: "Mifandraisa amin’ny fivarotana",
      paused: "Naato ny fisintonana.",
      paused_until: "Naato hatramin’ny {date} ny fisintonana.",
      paused_note: "Voatahiry tsara ny rakitrao ary mijanona ao amin’ny kaontinao ny kaomandinao. Mifandraisa amin’ny fivarotana.",
      paused_until_note: "Lany aloha ny fisintonana azon’ny fivarotana ampiasaina. Voatahiry tsara ny rakitrao ary mijanona ao amin’ny kaontinao ny kaomandinao. Mifandraisa amin’ny fivarotana raha mila rakitra haingana kokoa ianao.",
      paused_list_note: "Mifandraisa amin’ny fivarotana raha mila rakitra haingana kokoa ianao.",
      gone: "Tsy misy intsony ity rakitra ity.",
      gone_note: "Mifandraisa amin’ny fivarotana. Mijanona ao amin’ny kaontinao ny kaomandinao sy ny rosiany.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Fisintonana ny kaomandy",
      withdrawn: "Nosintonina ity kaomandy ity.",
      until: "Afaka misintona ity kaomandy ity ianao hatramin'ny {date}.",
      expired: "Lany ny fe-potoana fisintonana ho an'ity kaomandy ity.",
      expired_on: "Nifarana tamin'ny {date} ny fe-potoana fisintonana ho an'ity kaomandy ity.",
      no_auto_refund:
        "Tsy azo atao ny famerenana vola mandeha ho azy amin'ity fomba fandoavana ity. Mifandraisa amin'ny mpivarotra azafady.",
      action: "Sintony ny kaomandy",
      confirm_title: "Hamarino ny fisintonana ny kaomandy",
      confirm_message:
        "Mangataka famerenana mandeha ho azy ny vola naloa rehetra ity hetsika ity. Raha mbola tsy nalefa ny kaomandy dia hofoanana ho azy izany.",
      confirm_check:
        "Manamarina aho fa te hisintona ity kaomandy ity sy hangataka famerenana vola feno.",
      confirm_action: "Hamarino ny fisintonana",
      submitted: "Voaroso ny fisintonana ny kaomandy.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Fanaterana",
      subtitle: "Fampahafantarana ny mpividy",
      confirm_received_action: "Hamarino ny fandraisana ny vokatra",
      confirm_received_info:
        "Tsindrio ny bokotra fanamafisana raha nahazo ny baiko ianao. Raha ilaina dia afaka mandefa referral ianao raha mahazo fanamafisana.",
      confirm_title: "Voarainao ve ny kaomandinao?",
      confirm_pickup_title: "Nalainao ve ny kaomandinao?",
      confirm_auto: "Raha tsy izany dia ho vita ho azy izy {when}.",
      Recipient: "Mpandray",
      bill: "faktiora",
      name: "Anarana",
      tel: "Telefaonina",
      email: "mailaka",
      country: "Firenena",
      state: "FANJAKANA",
      city: "Tanàna",
      address: "Adiresy",
      building_no: "Laharana trano",
      unit_no: "Laharan'ny tarika",
      postal_code: "Kaody paositra",
      description: "Famaritana",
      order_delivered: "Efa tonga ny commande.",
      delivery_time: "Ora nanomezana",
      tracking_code: "Kaody fanaraha-maso",
      tracking_url: "URL fanaraha-maso",
      copy: "Adikao",
      copied: "Voadika",
      track_carrier: "Araho ao amin'ny tranonkalan'ny mpitatitra",
      delivered_on: "Natolotra {date}.",
      picked_up_on: "Nalaina {date}.",
      cancelled_before_ship:
        "Nofoanana talohan'ny nandefasana ity kaomandy ity. Tsy hisy na inona na inona hatolotra.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Vaovao momba ny fandefasana",
        pickup_title: "Vaovao momba ny fakana",
        carrier: "Nalefa tamin'ny",
        service: "Serivisy fandefasana",
        courier: "Mpitondra entan'ny fivarotana",
        store: "Fanaterana ataon'ny fivarotana",
        call_courier: "Antsoy ny mpitondra entana",
        waiting: "Hiseho eto ny vaovao momba ny fanarahana rehefa nalefa ny kaomandy.",
        waiting_pickup:
          "Ho hitanao eto rehefa vonona halaina ny kaomandinao.",
        placed: "Natao ny kaomandy",
        scheduled: "Voalahatra ny fakana ataon'ny mpitatitra",
        sent_service: "Natolotra tamin'ny {carrier}",
        sent_courier: "Natolotra tamin'ny mpitondra entana",
        sent_store: "Nalefa avy amin'ny {seller}",
        ready: "Vonona halaina",
        ready_note: "Miandry anao eo amin'ny toerana fakana ny kaomandinao.",
        transit: "Eny an-dalana",
        transit_service:
          "Mitondra ny fonosanao ny {carrier}. Hiseho eto ny fanavaozana vaovao avy amin'ny mpitatitra.",
        transit_courier: "Eny an-dalana miaraka amin'ny kaomandinao ny {carrier}.",
        transit_store:
          "Ny {seller} ihany no manatitra ity kaomandy ity. Tsy misy fanarahana mivantana ity fomba ity.",
        scan: "Vaovao avy amin'ny mpitatitra",
        cod_paid: "Voaloa tamin'ny fanaterana",
        delivered: "Natolotra",
        delivered_note: "Natolotra tamin'ny mpandray",
        picked_up: "Nalaina",
        picked_up_note: "Nalaina teo amin'ny toerana fakana",
        returned: "Naverina tany amin'ny mpivarotra",
        returned_note: "Naverina ny fonosana ary tsy tonga tany aminao.",
        canceled: "Nofoanana ny fandefasana",
        canceled_note: "Nofoanan'ny mpivarotra na ny mpitatitra ity fandefasana ity.",
        next_delivery: "Fanaterana",
        next_pickup: "Fakana",
      },

      notifications: {
        confirm_delivery: "Voamarina ny kaomanao.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garantie ny originality ny entana",
      return: "Miverena",
      return_item: "Avereno ny entana",
      customized: "Namboarina manokana",
      waiting_confirm: "Miandry ny fanamarinan'ny mpivarotra an'ity entana ity",
      returnable_until: "Azo averina hatramin'ny {date}",
      return_requested: "Nangatahina ny famerenana",
      view_request: "Jereo ny fangatahana",
      table: {
        product: "Anaran'ny vokatra",
        count: "manisa",
        unit_price: "Vidin'ny singa",
        total_price: "Vidiny manontolo",
        discount: "Fihenam-bidy",
        final_price: "Vidiny farany",
        returned: "Niverina",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Miverena",
    count_input: "Isan'ny entana naverina",
    count_input_message: "Firy ny entana averinao?",
    reason_input: "Antony fiverenana",
    reason_input_message: "Safidio ny antony namerina ity entana ity.",
    note_input: "Famaritana",
    note_input_hint: "Lazao ny anton'ny fiverenana..",
    note_input_message:
      "Lazao ny anton'ny famerenana ity entana ity raha ilaina.",
    media_message:
      "Azonao atao ny mampakatra sary, feo na horonan-tsary momba ny vokatra eto mba hahazoana fanohanana tsara kokoa momba ny mombamomba ny vokatra. Ny fisafidianana ny rakitra dia handefa sy hanamafy ho azy.",
    video: "Lahatsary",
    voice: "feon'ny",
    add_action: "Alefaso ny fangatahana fiverenana",
    notifications: "Voasoratra soa aman-tsara ny fangatahana fiverenanao.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "mba",
    info: {
      title: "Nividy vokatra virtoaly",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Ny mombamomba ahy manokana",
    name: "Anarana",
    email: "mailaka",
    tel: "Finday",
    identity: "fanamarinana",
    success_kyc: "KYC voamarina",
    no_kyc: "Tsy misy KYC",
    club: "Haavon’ny mpampiasa",
    subscription: "Famandrihana vaovao",
    leave_shop: "Mialà amin'ity fivarotana ity ary esory ny haavon'ny mpanjifa rehetra",
    leave_shop_action: "Mialà amin'ny fivarotana",
    edit_personal_info: "Ahitsio ny mombamomba manokana",
    leave_dialog: {
      title: "Mialà amin'ny fivarotana",
      message:
        "Ny tsy famandrihana amin'ity magazay ity dia tsy hamafa ny mombamomba ny kaomandy sy ny firaketanao.",
      action: "fialan-tsasatra",
    },
    notifications: {
      leave_success: "Mialà amin'ny fivarotana",
    },
    club_table: {
      discount: "Fihenam-bidy",
      limit: "fetra",
      currency: "Sandam-bola",
      free_shipping: "Maimaim-poana ny fandefasana",
    },

    my_profile: {
      title: "Ny mombamomba ahy",
      subtitle: "Ity no fampahalalana momba ny mombamomba ny mpanjifa ho an’ity fivarotana ity.",
      edit_action: "Ovay ny mombamomba"
    },
    subscribe_status: {
      subscribed: "Nisoratra anarana aho handray vaovao farany sy fampiroboroboana amin’ny mailaka.",
      unsubscribed: "Tsy nisoratra anarana handray vaovao na fampiroboroboana amin’ny mailaka aho."
    },
    my_club: {
      subtitle: "Ny haavon’ny kliobako sy ny tombontsoany."
    },
    kyc: {
      subtitle: "Ity no fampahalalana famantarana maneran-tany momba ahy."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Vola aloa mialoha amin’ny famandrihana",
    deposit_preview: {
      now: "Vola aloa mialoha izao",
      confirms: "Manamafy ny mpivarotra",
      manual: "Tsy misy fanalana vola mandeha ho azy",
      later: "Aloavy aorian’ny fanamafisana",
      note: "Esorina amin’ny fitambaran’ny vidiny ny vola aloa mialoha. Aloavy eo amin’ny pejin’ny kaomandinao ny ambiny.",
      refunds: "Famerenana ny vola aloa mialoha",
      rate: "{percent}% amin’ny vola naloanao mialoha",
      kept: "Tazonin’ny mpivarotra",
    },
    service_balance: "Ambiny aorian’ny fanamafisan’ny mpivarotra",
    service_cancel_refund: "Vola averina raha manafoana ianao",
    service_no_show_refund: "Vola averina raha tsy tonga ianao",
    service_other_refund: "Averina manontolo ny vola hafa rehetra naloa.",
    service_deposit_separate: "Ataovy misaraka ny famandrihana tolotra mitaky vola aloa mialoha.",
    vendor_service_contact_notice: "Ireo mpivarotra mikarakara ity kaomandy ity dia afaka mahita ny adiresy mailakao sy ny anarana na laharan-telefaonina ampidirinao.",
    order_summary: "Famintinana ny kaomandy",
    bill_unavailable: "Tsy voakajinay ny fitambaranao.",
    retry_bill: "Andramo indray",
    title: "Harona fiantsenana",
    total_price: "Fitambarany",
    shipping: "Vidin'ny fandefasana",
    free_shipping: "Maimaim-poana ny fandefasana",
    shipping_not_pay: "Tsy tafiditra",
    total_discount: "fihenam-bidy tanteraka",
    customer_club: "Mpikambana Klioba mpanjifa",
    customer_club_discount: "Fihenam-bidin’ny mpikambana",
    final_price: "Fandoavana farany",
    lead_time: "Fotoana fanomanana",
    lead_time_unit: "Ora",
    receive_time: "Fotoana fanaterana tiana",
    select_time: "Safidio ny fotoana fanaterana",
    no_select_time: "Faran'izay haingana",
    transportation_type: "Karazana fandefasana",
    days_input: "Andro fanaterana",
    days_input_label: "Andro",
    days_input_no_data: "Misafidiana andro iray farafahakeliny",
    time_input: "Ora nanomezana",
    time_input_label: "Livraison à",
    time_input_label_no_data: "Mifidiana elanelam-potoana iray farafahakeliny",
    support_cod: "Vola amin'ny livraison",
    not_support_cod: "Tsy afaka mandoa eo an-toerana!",
    final_confirm_action: "Fanamafisana ny kaomandy farany",
    pay_and_complete_action: "Aloavy izao",
    pre_confirm_service: "Alefaso ny fangatahana",
    cross_selling_discount: "fihenam-bidy fanangonana",

    errors: {
      no_address: "Safidio ny adiresy tianao handefasana ny kaomandinao.",
      no_phone: "Ampidiro ny laharan-tariby mba handrindrana ny fandraisana entana.",
      select_billing_country: "Fidio ny firenenao faktiora",
      select_billing_state: "Fidio ny faritra hetrao",
    },
    same_billing_address: "Ny fampahalalana momba ny faktiora dia mitovy amin'ny fampahalalana momba ny mpandray",
    invoice_recipient: "Mpandray ny faktiora",
    same_billing_address_desc:
      "Ny adiresy faktiora dia mitovy amin'ny adiresy fandefasana.",
    custom_billing_info: "Fampahafantarana faktiora samihafa",
    custom_billing_info_desc:
      "Azonao atao ny mampiditra ny laharan'ny TAX anao ary mametraka adiresy hafa ho an'ny faktiora.",
    basket_empty: "Foana ny harona",
    browse_products: "Tohizo ny fiantsenana",
    extra_shipping_count: "Hahazo fonosana {count} ianao.",
    select_location_error:
      "Tadiavo ny toerana fandraisana ny entana eo amin'ny sarintany ary tsindrio eo amin'ny famantarana eo afovoan'ny sarintany mba hamaritana ny tena adiresin'ny mpandray.",

    billing_business_desc: "Kaonty fandraharahana misy laharan'ny TAX izany.",
    billing_personal_desc: "Kaonty manokana io.",
    business_vat: {
      enter_details: "Ampidiro ny antsipirian'ny faktiora",
      street_address: "Adiresy amin'ny arabe",
      number_hint: "Ho an'ny fanamarinana TVA UE, ampidiro ny tovona famantarana ny firenena.",
      verification_details:
        "Ny fanamarinana dia mandefa ny laharana TVA-nao sy ny antsipirian'ny orinasanao any amin'ny Rafitra Fifanakalozana Vaovao momba ny TVA an'ny UE (VIES).",
      verify: "Hamarino ny laharana TVA",
      complete_details: "Ampidiro ny anarana voasoratra an'ny orinasanao sy ny adiresy faktiora feno mba hanamarinana.",
      verified: "Voamarina ny laharana TVA sy ny antsipirian'ny orinasa. Mihatra amin'ity kaomandy ity ny fitsipika hetra mahazatra.",
      reverse_charge: "Voamarina ny TVA. Mihatra amin'ireo entana mahafeno fepetra ao amin'ity kaomandy ity ny fandoavana mivadika (autoliquidation).",
      invalid: "Tsy voamarina ny laharana TVA. Hamarino ny laharana sy ny firenena. Mihatra ny fitsipika hetra mahazatra.",
      unavailable: "Tsy azo atao vetivety ny fanamarinana TVA. Mihatra ny fitsipika hetra mahazatra.",
      identity_unconfirmed: "Tsy nahamarina ireo antsipirian'ny orinasa ireo ny VIES. Hamarino ny anarana sy ny adiresy voasoratra. Mihatra ny fitsipika hetra mahazatra.",
      not_eligible: "Tsy mahafeno fepetra hanaovana fanamarinana TVA UE ity kaomandy ity. Mihatra ny fitsipika hetra mahazatra.",
      save_failed: "Tsy voatahiry ny fanovana nataonao tamin'ny faktiora.",
      retry_save: "Andramo indray ny fitahirizana",
    },
    removed_items: {
      title: "Tsy tafiditra ao anatin'ity kaomandy ity",
      hint: "Mbola azonao vidina ny entana hafa ao amin'ny haronao. Raha diso ny toerana misy anao na ny adiresinao, dia ahitsio izany ary hiverina ao amin'ny harona ilay entana.",
    },

    no_billing_title: "Tsy misy faktiora",
    no_billing_desc: "Avelao ho foana ny adiresy faktiora.",

    can_pay_cod_message:"Afaka mandoa ity kaomandy ity amin’ny vola rehefa aterina ianao.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Ora",
    count_input: "manisa",
    edit_add_ons: "Ovay ny fanampiny",

    price_changed: "Niova ny vidiny. vidiny vaovao:",
    offer: "Mahazoa {count}x singa amin'ny {percent}% fihenam-bidy",
    offer_free: "Mahazoa {count}x maimaim-poana",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Ny adiresiko",
    subtitle:"Jereo eto ny adiresinao voatahiry, ary ampio mora foana adiresy vaovao.",
    new_action: "Adiresy vaovao",
    receiver: "Mpandray",
    address: "Adiresy",
    building_no: "takelaka fahazoan-dàlana",
    building_unit: "vondrona",
    postcode: "Kaody paositra",
    tel: "Finday",
    description: "Fanamarihana",

    map: {
      title: "Ny adiresiko",
      confirm: "fisoratana anarana adiresy",
      address_type: "Adiresy",
      receptor_type: "Mpandray",
    },
    add_dialog: {
      title: "Anarana Adiresy Vaovao",
      message: "Ampidiro lohateny ho an'ny adiresy vaovao.",
      address_name_input: "Adiresy (takina)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Famerenana ny fangatahana",
    subtitle:"Jereo eto ny fangatahana famerenanao. Ho an’ny entana manana politika famerenana, afaka mandefa fangatahana famerenana eo amin’ny pejin’ny kaomandy ianao.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Lisitra iriana",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Ny hevitrao",
    first_post: "Lahatsoratra voalohany",
    last_edit: "Fanovana farany",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Karatrako fanomezana",
    add_action: "Ampio karatra",
    add_card_dialog: {
      title: "Ampio karatra fanomezana",
      message:
        "Ampidiro ny laharan'ny karatra sy ny kaody fiarovana. Hampiana karatra fanomezana ny kaontinao.",
      card_number_input: "Nomeraon-karatra",
      info: "Fanamarihana: Rehefa mividy amin'ny fivarotana ianao dia haseho anao ny safidy handoa amin'ny karatra fanomezana. Amin'ny fisafidianana ity safidy ity, ny sandan'ny sandan'ny famerenam-bola dia hesorina amin'ny sandan'ny kaomandy.",
      add_action: "Fisoratana karatra",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Ampitahao ny vokatra",
    action_button: "Mampitaha",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Tsy nisy vokatra nampiana tamin'ny lisitry ny fampitahana.",
      price: "Vidiny",
      type: "Karazana",
      brand: "Marika",
      warranty: "Antoka",
      variants_comparison: "Ampitahao ny karazana vokatra",
      spec: "Famaritana ara-teknika",
      pros: "matihanina",
      cons: "maharatsy ny mifampiresaka",
      user_review: "Hevitra mpampiasa",
      rating: "naoty",
      rating_count: "Isan'ny tsikera",
      info: "Azonao atao ny mizara ity latabatra fampitahana vokatra ity amin'ny namanao amin'ny alàlan'ny fandefasana ity rohy manaraka ity, na miditra izany any aoriana amin'ny alàlan'ny fitehirizana ity rohy ity.",
      copy_action: "Adikao ny rohy fampitahana",
      check_list: ["ENY", "manana"],
      cross_list: ["tsy misy", "tsy"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Originals ihany",
    only_has_discount: "Ahena ihany",
    price_range: "Vidiny isan-karazany",
    brands: "Marika",
    main_shop_page: "Pejy fototry ny fivarotana",
    home: "an-trano",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Ry {user} malala, nividy ity vokatra ity ianao. Ahoana ny hevitrao momba ity vokatra ity?",
    notification: {
      title: "Arahabaina",
      message: "Voarakitra an-tsoratra ny hevitrao.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Bilaogy",
    add_new_blog: "Lahatsoratra vaovao",
    popular: "malaza",
    topics: "Lohahevitra",
    suggestions: "HEVITRA",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Momba anay",
    terms: "Fepetra fampiasana",
    privacy: "Politika fiarovana fiainan'olona",
    contact_us: "Mifandraisa aminay",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Mifandraisa aminay endrika",
    name: "Anarana",
    email: "mailaka",
    phone: "Telefaonina",
    message: "hAFATRA",
    notifications: {
      success: "Ny hafatrao dia efa lasa.",
    },
    submitted_title: "Misaotra anao nanatona anay!",
    submitted_message:
      "Mankasitraka ny fotoananao hifandraisanao aminay izahay. Voaray ny hafatrao ary eo am-pandinihana izany ny ekipanay. Hamaly haingana araka izay azo atao izahay, ary misaotra anao noho ny faharetanao nandritra izany fotoana izany. Zava-dehibe aminay ny fahaliananao sy ny valin-teninao, ary manolo-tena izahay hanome anao ny fanohanana tsara indrindra.",
  },
  store_chat: {
    title: "Resaka",
    open_chat: "Miresaha aminay",
    close: "Akatony ny resaka",
    write: "Soraty ny hafatra",
    photo: "Hanampy sary",
    photo_sign_in: "Midira raha hanampy sary",
    photo_invalid: "Misafidiana sary PNG, JPEG na WebP tsy mihoatra ny 5 MB.",
    photo_label: "Sary",
    remove_photo: "Esory ny sary",
    emoji: "Emoji",
    hello: "Salama {name},",
    hello_guest: "Salama,",
    help: "inona no azonay anampiana anao?",
    open: "Misokatra izao",
    open_until: "Misokatra izao, hatramin'ny {time}",
    closed: "Mikatona izao",
    closed_until: "Mikatona, hisokatra {time}",
    back_at: "Hiverina izahay {time}",
    day_time: "{day} amin'ny {time}",
    answer_minutes: "Matetika mamaly ao anatin'ny minitra vitsy",
    answer_hours: "Matetika mamaly ao anatin'ny adiny iray | Matetika mamaly ao anatin'ny adiny {count}",
    answer_days: "Matetika mamaly ao anatin'ny iray andro | Matetika mamaly ao anatin'ny {count} andro",
    answer_morning: "Hamaly izahay rahefa maraina",
    answer_open: "Hamaly izahay rahefa misokatra indray",
    team: "{names} no mamaly eto | {names} no mamaly eto",
    answered: "Namaly anao i {name}",
    typing: "Eo am-panoratana…",
    from: "{name} avy ao amin'ny {shop}",
    about: "Momba ny {name}",
    this_product: "Ity vokatra ity",
    order: "Kaomandy {code}",
    quick: "Valiny haingana",
    conversations: "Ny resakao",
    sign_in: "Hiditra",
    sign_in_help: "Jereo ny resakao sy ny kaomandinao",
    fresh: "Resaka vaovao",
    start: "Manomboka resaka vaovao",
    end: "Faranana ny resaka",
    ended: "Tapitra ny resaka {day}",
    rate: "Ahoana ny asanay?",
    rate_help: "Ho hitan'i {name} sy ny ekipa ny naoty omenao.",
    rate_help_team: "Ho hitan'ny ekipanay ny naoty omenao.",
    thanks: "Misaotra!",
    rate_1: "Ratsy",
    rate_2: "Tsy dia tsara",
    rate_3: "Antonony",
    rate_4: "Tsara",
    rate_5: "Tena tsara",
    where: "Aiza no hamaliana anao?",
    where_help: "Ho tonga eto sy amin'ny mailaka ny valinteninay.",
    name: "Anaranao",
    send_message: "Alefaso ny hafatra",
    sent_title: "Lasa ny hafatra",
    away: "Mikatona izahay izao. Ho tonga amin'ny mailaka koa ny valinteninay.",
    away_until: "Mikatona izahay izao, hisokatra {time}. Ho tonga amin'ny mailaka koa ny valinteninay.",
    sent: "Lasa",
    not_sent: "Tsy lasa",
    retry: "Andramo indray",
    copy_code: "Adikao ny kaody",
    off: "fihenam-bidy",
    use_in_cart: "Ampiasao ao amin'ny harona",
    used: "Efa ampiasaina ao amin'ny haronao",
    cart_empty: "Ampidiro entana aloha ny haronao, avy eo ampiasao ity kaody ity.",
    from_price: "Manomboka amin'ny {price}",
    up_to: "Hatramin'ny {price}",
    until: "hatramin'ny {date}",
    gift_card: "Karatra fanomezana",
    gift_added: "Tafiditra ao amin'ny kaontinao",
    gift_cards: "Jereo ny karatra fanomezako",
    in_cart: "Ao amin'ny haronao",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Fanamafisana ny fandoavana",
      payment_success: "Vita ny fandoavana.",
      buy_title: "Hividy",
      pay_by_giftcards: "Naloa tamin'ny karatra fanomezana ny kaomandinao.",
      free_order: "Maimaimpoana ny baikonao.",
      pay_by_cod: "Nampiana vola amin'ny fanaterana ny kaomandinao.",
      pay_by_dir:
        "Nampidirina soa aman-tsara ny kaomandinao. Azonao atao izao ny mandoa vola amin'ny alàlan'ny fandefasana vola mivantana ary ampidiro ao amin'ny pejin'ny kaomandy ny tapakila fandoavam-bola.",
      pay_title: "FANOMEZANA",
      qr_code_payment: "Adiresy kaody QR fandoavam-bola noforonina.",
      connecting_to_online_gateway: "Mifandray amin'ny vavahadin'ny fandoavam-bola an-tserasera.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Nijanona hatramin'ny voalohany",
    title_between_start_end: "Nijanona hatramin'ny farany",
    title_after_end: "vita",
    title_no_start_end: "Tsy misy fe-potoana!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Afaka mahazo fanomezana iray isaky ny kaomandy ianao.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Fidio ny tapakila fihenam-bidy",
    coupon_code: "Kaody tapakila",
    add_coupon: "Ampio tapakila",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Ny endrika avocado dia tsy azo atao!",
    last_update: "Fanavaozana farany:",
    step1:
      "1. Ampidiro ny anarana sy ny antsipirian’ny vokatra tianao hanafarana ary tsindrio ny bokotra Ampio.",
    title_plc: "Ampidiro ny anaran'ny vokatra.",
    description_plc: "Manana famaritana vokatra bebe kokoa ve ianao?",
    link_plc: "Manana rohy mankany amin'ny vokatra ve ianao?",
    image: "Sary vokatra",
    image_msg: "Azonao atao ny mandefa ny sarin'ny vokatra raha ilaina.",
    add_item: "Ampio singa",
    items_list: "Lisitry ny vokatra nangatahana",
    currency_msg: "Tsy maintsy mandoa ny sandan'ity baiko ity amin'ity vola ity ianao.",
    step2:
      "2. Rehefa avy nampidirina ireo entana irina rehetra, tsindrio ny bokotra fangatahana famerenana baiko. Amin'ity dingana ity, handinika ny baiko izahay ary hampahafantatra anao ny vidiny. Amin'ny fipihana ity rohy ity dia ho hitanao ny vidiny sy ny rohy fandoavam-bola.",
    order_action: "fisoratana anarana baiko",
    show_all: "Asehoy Rehetra",
    show_accepted: "Asehoy ireo singa voamarina",
    last_orders: "Lisitry ny kaomandy farany nataonao",
    pending_status: "eo am-pandinihana",
    check_now: "Jereo ny baiko",
    add_new_order: "Manaova baiko vaovao",
    pay_online: "Mandoa an-tserasera",
    pricing_not_completed_message:
      "Eo am-pandinihana ny kaomandinao. Hojerena sy hovidina tsy ho ela ny kaomandinao ary ho afaka handoa ny kaomandy ianao.",

    select_address_message:
      "Ampidiro azafady ny adiresinao, ary azonao atao ny mandefa ny baiko.",

    delete_item_dialog: {
      title: "Esory ny entana ao amin'ny sarety fiantsenana",
      message: "Te-hamafa ity singa ity amin'ny sarety ve ianao?",
      action: "Eny, vonoy",
    },

    notifications: {
      order_success: "Vita soa aman-tsara ny kaomandinao.",
      delete_success: "singa voafafa.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Famoronana baiko",
    message:
      "Mamorona lisitr'ireo vokatra tianao hovidina amin'ny alàlan'ny fisavana ny kaody vokatra.",

    currency_msg: "Ny vola tianao handoavana.",
    order_action: "FANOMEZANA",
    add_new_order: "Filaharana vaovao",
    continue_order: "Tohizo ny baiko",

    delete_item_dialog: {
      title: "Esory ny entana ao amin'ny sarety fiantsenana",
      message: "Te-hamafa ity singa ity amin'ny sarety ve ianao?",
      action: "Eny, vonoy",
    },
    notifications: {
      order_success: "Vita soa aman-tsara ny kaomandinao.",
      delete_success: "singa voafafa.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Ampidiro ny sarin'ny tapakila fandoavam-bola.",
    upload_payment_receipt_done:
      "✔ Efa nampidirinao ny sarin'ny tapakila, miandry ny fankatoavantsika. Raha mila manova ianao dia azonao soloina sary vaovao ny sary teo aloha.",
    public_form_title: "Fampahafantarana kaonty momba ny famindrana vola",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Lisitra hatao",
      message: "Lazao ny lohatenin'ny asa tianao hatao ary ampahafantaro ny mpividy hoe hatraiza ny fandrosoany.",
    },
    booking: {
      title: "Famandrihana / Famandrihana",
      message: "Ity baiko ity dia hokarakaraina amin'ny fotoana voatondro, ny mpanjifa dia nisafidy ny vanim-potoana irina, raha te hanao fanovana amin'ny vanim-potoana voafantina ianao dia ampahafantaro ny mpanjifa.",

      selected_checkin: "Fidirana voafantina nataon'ny mpanjifa",
      selected_checkout: "Fivoahana voafidin'ny mpanjifa",
      change_days_question:
        "Mila miova ve ianao mandritra ny andro voafantina mpanjifa?",
      show_calendar: "Asehoy ny kalandrian'ny kaomandy",
    },
    pricing: {
      title: "Vidiny",
      message: "Ohatrinona ny sarany amin'ity serivisy ity?",
    },
    subscription: {
      title: "Famandrihana",
      message:
        "Azonao atao ny misafidy ny vanim-potoana famandrihana amin'ny fividianana ity serivisy ity isan'andro. Ampahafantaro ny mpividy raha te hanova ny soatoavina mahazatra efa nampidirinao ianao.",
      duration: "Vanim-potoana famandrihana",
    },
    charge: {
      title: "anjara-raharaha",
      message:
        "Nametraka sara ho an'ity entana ity ianao. Azonao atao ny manova ny sandan'ny entana novidin'ny mpanjifa.",
      charge: "anjara-raharaha",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Miandry hanamarina ny fidirana...",
    no_access_message:
      "Indrisy fa tsy afaka miditra amin'ny fivarotanay ianao.<br/> Mifandraisa aminay azafady.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Mizara baiko",
    title: "Zarao amin'ny hafa ity baiko ity.",
    message:
      "Rohy azo antoka io, zarao amin'izay fantatrao ihany. Ny olona rehetra manana an'io rohy io dia afaka manao kopia ny kaomandinao ary mahita ny adiresy voafantina. Hisy fampahafantarana momba ny sarety misy anao ankehitriny.",
    valid_period: "Ity rohy ity dia ho tapitra aorian'ny 48 ora.",
    import_order_action: "Manafatra baiko",
    retrieve_dialog_title: "Alao ny baiko ivelany",
    address_included: "Mizara entana harona + Adiresy",
    address_excluded: "Zarao ihany ny entana harona",
    shared_cart_title: "Harona nozaraina taminao",
    shared_cart_help: "Jereo ireo vokatra ireo ary ampidiro ao amin'ny haronao rehefa vonona ianao.",
    shared_cart_quantity: "Habetsahana: {count}",
    shared_cart_action: "Ampidiro ao amin'ny haroko",
    shared_cart_added: "Tafiditra ao amin'ny haronao ireo entana",
    shared_cart_add_failed: "Tsy tafiditra ireo entana. Andramo indray azafady.",
    shared_cart_unavailable: "Tsy misy intsony ity rohy harona ity. Angataho amin'ny fivarotana mba handefa rohy vaovao ho anao.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "vidin'ny",
    inventory: "lisitra",
    discount: "Fihenam-bidy",
  },

  rating: {
    product_rating_message:
      "Ity vokatra ity dia nahazo naoty {rate} amin'ny kintana 5 ary naoty {rate_count} olona.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Mikaroka!",
      same_tags_subtitle: "Mitadiava zavatra mifandray miavaka kokoa.",
      same_category_subtitle: "Mitadiava zavatra miavaka kokoa amin'ity sokajy ity.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Kaomandy {product} miaraka amin’ny",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Jereo ny fivarotan’i {vendor}",
  },

  login: {
    welcome: "Tongasoa",
  },


};
