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
    buy_in_store: "Ceannaigh sa siopa",
    buy_handoff: "Lean ar aghaidh chuig an siopa chun do cheannach a chríochnú.",
    open_image: "Oscail íomhá an táirge",
    select_media: "Roghnaigh meán {number}",
    previous_media: "An meán roimhe seo",
    next_media: "An chéad mheán eile",
    price_unavailable: "Níl an praghas ar fáil",
    price_unavailable_help: "Níl an praghas don rogha seo ar fáil. Oscail an siopa chun an praghas reatha a sheiceáil.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["An-bhocht", "bocht", "Gnáth", "Maith", "Ar fheabhas"],

  /** @see SFooterSection **/
  footer: {
    map: "Léarscáil",
    email: "Ríomhphost",
    phone: "Fón",
    address: "Seoladh",

    copyright:
      "Úsáid ábhair chun críocha neamhthráchtála amháin agus le tagairt don fhoinse (nasc le {shop_title}). Gach ceart ar cosaint do {shop_title}.",
    powered_by: "Cumhachtaithe ag",
    privacy: "Beartas Príobháideachais",
    term_of_use: "Téarmaí Úsáide",
    shop_app_setting: "Socrú siopa & GDPR",

    dialog_setting: {
      title: "Socrú Feidhmchlár Siopa",
      app_list: "Liosta iarratas",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Díolta amach",
    review_unit: "Léirmheas",
    not_original: "Ní bunaidh",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Scagaire",
    native: {
      title: "Logáil Isteach Iarratais",
      message:
        "Teastaíonn rochtain ar fhaisnéis do chuntais siopa ón aip seo. Áirítear leis seo rochtain ar ainm, uimhir theagmhála, seoladh, ríomhphost, stair ordú, ordú agus postáil tuairimí ar an siopa seo.",
      message_bold:
        "Bí cinnte an aip oifigiúil siopa a úsáid chun dul isteach sa siopa seo.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Sórtáil de réir",
    title_small: "Sórtáil de réir..",
    nothing: "Ní dhéanfaidh aon ní",
    most_views: "Radhairc is mó",
    most_likes: "Is cáiliúla",
    most_recent: "is nuaí",
    most_sell: "Is mó díol",
    cheapest: "Saoire",
    most_expensive: "Is costasaí",
    only_available: "Ar fáil",
    view_mode: {
      normal: "Gnáth",
      grid: "greille",
      list: "Liosta",
      insta: "Stíl Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Bréige",
    action: "Ceant",
    compare_limit: "Teorainn 10 míreanna",
    compare_add: "Cuir le Déan comparáid idir",
    compare_be_in_list: "Sa liosta comparáide",

    type: "Cineál",
    brand: "Branda",
    category: "Catagóir",
    discount: "Lascaine",
    track_price: "Praghas rian",
    waiting_for_auction: "Ag fanacht leis an gceant?",
    inform_auction: "Inis dom faoi ceant",
    return_in_days: "{days} Fill ar Bharántas Laethanta",
    support24h7: "Tacaíocht 24 uair an chloig 7 lá",
    support_normal: "Tacaíocht uaireanta oibre",
    original_guarantee: "Ráthaíocht bhunaidh",
    cod_payment: "Airgead ar thacaíocht seachadta",

    pros: "Buntáistí",
    cons: "Míbhuntáistí",

    external_link: "Leigh Nios mo",
    notifications: {
      congratulation: "Comhghairdeachas",
      waiting_list_add_success:
        "Cuirfimid in iúl duit nuair a bheidh an táirge seo ar ceant.",
      waiting_list_delete_success: "D'éirigh tú as liosta feithimh an cheant.",
    },

    offer_message: "Ceannaigh {min_quantity} Faigh {percent}% as do na míreanna seo",
    up_to: "Suas le {per_order}x in aghaidh an ordaithe",
    get_free: "FAIGH SAOR IN AISCE",
    get_off: "FAIGH LASCAINE {percent}%",
    select_a_vendor_message: "Roghnaigh díoltóir le do thoil.",
    product_description_header: "{product} á thabhairt isteach",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Cainníocht billeáilte · {count} {unit}",
    estimated_total: "Iomlán measta",
    enter_area: "Cuir isteach an leithead agus an fad",
    enter_volume: "Cuir isteach an leithead, an fad agus an airde",
    check_dimensions: "Seiceáil na toisí marcáilte",
    minimum_size: "Íosmhéid billeála · {count} {unit}",
    invalid_dimension: "Cuir isteach {range} {unit}",
    min_dimension: "{min} {unit} ar a laghad",
    max_dimension: "{max} {unit} ar a mhéad",
    size_unavailable: "Tá an méid seo lasmuigh den chainníocht atá ar fáil. Seiceáil na toisí.",
    update_size: "Nuashonraigh an méid sa chairt",
    waiting_for_availability: "Ag fanacht le hinfhaighteacht",
    inform_me_when_available: "Ag fanacht le seo?",
    pay_buy: "Íoc & Ceannaigh",
    quantity: "Áireamh",
    quantity_in_basket: "Míreanna sa tralaí",
    count_unit: "x",
    remove: "Bain",
    add_to_basket: "Cuir leis an tralaí",
    buy: "Ceannaigh",
    subscribe_now: "Liostáil Anois",
    unsubscribe: "Díliostáil",
    select_a_subscription_plan: "Roghnaigh plean ar dtús!",
    manage_subscriptions: "Bainistigh síntiúis",
    notifications: {
      inform_add_success: "Cuirfimid in iúl duit nuair a bheidh sé ar fáil.",
      inform_remove_success: "Baineadh den liosta feithimh thú.",
    },
    zip_pin_input: "Cód poist / PIN",
    zip_pin_not_available_msg: "Níl sé ar fáil san áit seo!",
    zip_pin_placeholder: "Roghnaigh cód poist/PIN...",
    sales_location: "Cá as a bhfuil tú ag ceannach?",
    sales_location_country: "Tír",
    sales_location_state: "Stát nó réigiún",
    sales_location_postal: "Cód poist",
    sales_location_use: "Úsáid an suíomh seo",
    sales_location_saved: "Suíomh roghnaithe",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Léirmheas",
    spec: "Sonraíocht",
    comments: "Tuairimí",
    price: "Praghas",
    rate: "Ráta",
    comment: "Trácht",
    warranty: "Bharántas",
    return_policy: "Beartas um Fhilleadh",
    guide: "Treoraí",
    shipping: "Á sheoladh",
    related_products_title: "Táirgí gaolmhara",
    related_categories_title: "Faigh amach i mbailiúcháin",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Stair na nOrduithe",
      profile: "Mo phróifíl",
      favorites: "Míreanna Is Fearr",
      gift_cards: "Cártaí Bronntanais",
      return_requests: "Orduithe Filleadh",
      basket: "Cairt siopadóireachta",
    },
    user_menu: {
      my_shops: "Mo Stórais",
      go_to_admin: "Bainistigh {shop_name}",
      exit_from: "Lógó amach {shop_name}",
      logout_failed: "Níorbh fhéidir logáil amach. Bain triail eile as.",
      chips: "{chips} Sceallóga",
    },
    login_to_shop: "Logáil isteach sa siopa",
    login_to_shop_short: "Logáil isteach",
    item_in_basket_message: "{count} Tá an mhír seo i do thralaí.",
    search_title: "Cuardaigh sa siopa {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Cairt",
    basket_is_empty: "Tá do thralaí folamh.",
    total_price: "Iomlán",
    view_basket: "Do Chairt",
    more: "Tuilleadh ...",
    accept_and_pay: "Seiceáil amach",
    items: "Mír(í)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Diúltaithe",
    table: {
      code: "Cód Ordú",
      reserved: "Dáta",
      delivery_state: "Stádas seachadta",
      price: "Praghas iomlán",
      status: "Stádas Íocaíochta",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Cód Ordú",
      items: "Míreanna",
      reserved: "Dáta",
      delivery_state: "Stádas is déanaí",
      price: "Praghas iomlán",
      status: "Stádas Íocaíochta",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Cárta bronntanas",
      comments: "Tuairimí",
      favorites: "Ceanáin",
      return_requests: "Tuairisceáin",
      addresses: "Seoltaí",
      profile: "próifíl",
      orders: "Orduithe",
      wallets: "Sparáin",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Mo sparáin",
    subtitle: "Má tá tú incháilithe agus má tá clár aisíocaíochta airgid gníomhach, cuirfear cuid de d’ordú chun sochair do do sparán. Is féidir leat na cistí seo a úsáid ar do chéad cheannachán eile."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Iarmhéid mo sparáin',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Ordú",

    hero: {
      placed: "Curtha isteach: {date}",
      items: "Mír: {count} | Míreanna: {count}",
      track: "Rianaigh an pacáiste",
      cancel_countdown: "Am fágtha sula gcuirfear an t-ordú seo ar ceal:",
      pay: { title: "Críochnaigh d’íocaíocht", lead: "Tá d’ordú sábháilte. Íoc anois agus seolfaimid chuig an díoltóir é." },
      review: { title: "Ordú faighte", lead: "Tá an díoltóir ag athbhreithniú d’ordaithe agus deimhneoidh sé go luath é." },
      confirmed: { title: "Ordú deimhnithe", lead: "Dheimhnigh an díoltóir d’ordú agus tosóidh sé á ullmhú." },
      preparing: { title: "Tá d’ordú á ullmhú", lead: "Tá an díoltóir ag ullmhú d’ordaithe." },
      sent: { title: "Ar a bhealach chugat", lead: "Seoladh d’ordú. Lean é leis na sonraí rianaithe thíos." },
      pickup: { title: "Réidh le bailiú", lead: "Tá d’ordú ag fanacht leat ag an bpointe bailithe." },
      pickup_action: "Sonraí bailithe",
      delivered: {
        title: "Seachadta",
        lead: "Tá d’ordú críochnaithe. Go raibh maith agat as do cheannach.",
        lead_dated: "Seachadadh d’ordú ar {date}.",
        lead_return: "Is féidir míreanna incháilithe a thabhairt ar ais go dtí {date}.",
      },
      cancelled: { title: "Ordú curtha ar ceal", lead: "Cuireadh an t-ordú seo ar ceal." },
    },

    credit_notes: {
      title: "Nótaí creidmheasa",
      invoice: "Sonrasc bunaidh",
      issued: "Eisithe ar {date}",
      full: "Aisíocaíocht iomlán",
      partial: "Aisíocaíocht pháirteach",
      preview: "Féach ar an PDF",
      preview_named: "Féach ar PDF an nóta creidmheasa {number}",
      download: "Íoslódáil PDF",
      download_named: "Íoslódáil PDF an nóta creidmheasa {number}",
      unavailable: "Níorbh fhéidir na nótaí creidmheasa a lódáil.",
      denied: "Níl nótaí creidmheasa ar fáil leis an rochtain ordaithe seo.",
      pdf_unavailable: "Níorbh fhéidir an PDF seo a oscailt. Bain triail eile as.",
      retry: "Atriail",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Íocaíocht",
      payment_waiting: "Ag fanacht le híocaíocht",
      payment_completed: "Íoctha",
      table: {
        title: "Teideal",
        amount: "Méid",
        description: "Cur síos",
      },
      total_payment: "Méid a d'íoc",
      discount: "Lascaine",
      discount_code: "Cód Lascaine",
      delivery_fee: "Costas loingseoireachta",
      delivery_fee_after: "Níor íocadh aon seachadadh",

      total_price: "Praghas Iomlán na Míreanna",
      total_items_discount: "Míreanna Lascaine",
      total_price_after_offers: "Iomlán tar éis tairiscintí a chur i bhfeidhm",
      total_order_price_before_tax: "Praghas Iomlán Réamhcháin",

      buyer_payment: "Méid íocaíochta an cheannaitheora",

      payment_is_in_require_capture_message:
        "Tá d’íocaíocht faighte againn, ach níl sí gafa fós.",
      settle_the_earlier_bill_first: "Íoc an bille roimhe seo ar dtús!",
      total: "Iomlán",
      invoice_pdf: "Íoslódáil an sonrasc (PDF)",
      details: "Sonraí íocaíochta",
      subscribed: "Síntiús gníomhach",
      unsubscribed: "Síntiús curtha ar ceal",
      not_paid_yet: "Gan íoc fós",
      cash_review_pending: "Tá an íocaíocht in airgead tirim á seiceáil",
      by_subscription: "Trí shíntiús",
      portal: "Bainistigh an síntiús",
      portal_note: "Stair bhilleála, pleananna reatha agus modhanna íocaíochta sábháilte.",
    },
    billing: {
      title: "Sonraí billeála",
      tax_id: "Uimhir chánach",
    },
    chat: {
      empty: "Ceisteanna faoin ordú seo? Seol teachtaireacht chuig an díoltóir anseo.",
      placeholder: "Scríobh teachtaireacht chuig an díoltóir",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Níor tháinig an custaiméir",
      your_timezone: "Do chrios ama",
      provider_time: "Am an tsoláthraí",
      add_to_calendar: "Cuir leis an bhféilire",
      appointment_reminder: "Seol ríomhphost chugam uair an chloig roimh an gcoinne",
      title: "Dul chun cinn na seirbhíse",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Iarratais ar fhilleadh",
    },
    files: {
      scan_note: "Scan na comhaid íoslódáilte le bogearraí frithvíreas sula n-osclaíonn tú iad.",
      count: "Comhad: {count} | Comhaid: {count}",
      contact: "Déan teagmháil leis an siopa",
      paused: "Tá íoslódálacha ar sos.",
      paused_until: "Tá íoslódálacha ar sos go dtí {date}.",
      paused_note: "Tá do chomhad slán agus fanann d’ordú i do chuntas. Déan teagmháil leis an siopa.",
      paused_until_note: "Tá íoslódálacha an tsiopa ídithe faoi láthair. Tá do chomhad slán agus fanann d’ordú i do chuntas. Déan teagmháil leis an siopa má theastaíonn comhad uait níos luaithe.",
      paused_list_note: "Déan teagmháil leis an siopa má theastaíonn comhad uait níos luaithe.",
      gone: "Níl an comhad seo ar fáil a thuilleadh.",
      gone_note: "Déan teagmháil leis an siopa. Fanann d’ordú agus a admháil i do chuntas.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Tarraingt siar ón ordú",
      withdrawn: "Tarraingíodh siar an t-ordú seo.",
      until: "Is féidir leat an t-ordú seo a tharraingt siar go dtí {date}.",
      expired: "Tá an tréimhse tarraingthe siar don ordú seo caite.",
      expired_on: "Chríochnaigh an tréimhse tarraingthe siar don ordú seo ar {date}.",
      no_auto_refund:
        "Ní thacaítear le haisíocaíocht uathoibríoch don mhodh íocaíochta seo. Déan teagmháil leis an díoltóir.",
      action: "Tarraing siar an t-ordú",
      confirm_title: "Deimhnigh tarraingt siar an ordaithe",
      confirm_message:
        "Iarrann an gníomh seo aisíocaíocht uathoibríoch iomlán ar an méid a íocadh. Mura bhfuil an t-ordú seolta, cuirfear ar ceal go huathoibríoch é.",
      confirm_check:
        "Deimhním gur mian liom an t-ordú seo a tharraingt siar agus aisíocaíocht iomlán a iarraidh.",
      confirm_action: "Deimhnigh an tarraingt siar",
      submitted: "Cuireadh isteach tarraingt siar an ordaithe.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Seachadadh",
      subtitle: "Eolas ceannaitheora",
      confirm_received_action: "Deimhnigh Admháil Táirge",
      confirm_received_info:
        "Cliceáil ar an gcnaipe deimhnithe má fuair tú an t-ordú. Más gá, beidh tú in ann atreorú a chur isteach má fhaigheann tú deimhniú.",
      confirm_title: "An bhfuair tú d’ordú?",
      confirm_pickup_title: "Ar bhailigh tú d’ordú?",
      confirm_auto: "Seachas sin, críochnófar go huathoibríoch é {when}.",
      Recipient: "Faighteoir",
      bill: "Sonrasc",
      name: "Ainm",
      tel: "Fón",
      email: "Ríomhphost",
      country: "Tír",
      state: "Stáit",
      city: "Cathair",
      address: "Seoladh",
      building_no: "Uimhir thógála",
      unit_no: "Uimhir aonaid",
      postal_code: "Cód Poist",
      description: "Cur síos",
      order_delivered: "Tá an t-ordú seachadta.",
      delivery_time: "Am seachadta",
      tracking_code: "Cóid rianaithe",
      tracking_url: "URL Rianaithe",
      copy: "Cóipeáil",
      copied: "Cóipeáilte",
      track_carrier: "Rianaigh ar shuíomh an iompróra",
      delivered_on: "Seachadta ar {date}.",
      picked_up_on: "Bailithe ar {date}.",
      cancelled_before_ship:
        "Cuireadh an t-ordú seo ar ceal sular seoladh é. Ní sheachadfar aon rud.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Nuashonruithe lastais",
        pickup_title: "Nuashonruithe bailithe",
        carrier: "Seolta le",
        service: "Seirbhís loingseoireachta",
        courier: "Cúiréir an tsiopa",
        store: "Seachadadh ón siopa",
        call_courier: "Glaoigh ar an gcúiréir",
        waiting: "Taispeánfar nuashonruithe rianaithe anseo nuair a sheolfar an t-ordú.",
        waiting_pickup:
          "Feicfidh tú anseo nuair a bheidh d’ordú réidh le bailiú.",
        placed: "Ordú curtha isteach",
        scheduled: "Bailiú ag an iompróir sceidealaithe",
        sent_service: "Tugtha do {carrier}",
        sent_courier: "Tugtha don chúiréir",
        sent_store: "Seolta ag {seller}",
        ready: "Réidh le bailiú",
        ready_note: "Tá d’ordú ag fanacht leat ag an bpointe bailithe.",
        transit: "Faoi bhealach",
        transit_service:
          "Tá do phacáiste á iompar ag {carrier}. Taispeánfar scananna nua an iompróra anseo.",
        transit_courier: "Tá {carrier} ar an mbealach le d’ordú.",
        transit_store:
          "Seachadann {seller} an t-ordú seo é féin. Níl rianú beo ag an modh seo.",
        scan: "Nuashonrú ón iompróir",
        cod_paid: "Íocaíocht bailithe ar sheachadadh",
        delivered: "Seachadta",
        delivered_note: "Tugtha don fhaighteoir",
        picked_up: "Bailithe",
        picked_up_note: "Bailithe ag an bpointe bailithe",
        returned: "Curtha ar ais chuig an díoltóir",
        returned_note: "Seoladh an pacáiste ar ais agus níor shroich sé thú.",
        canceled: "Lastas curtha ar ceal",
        canceled_note: "Chuir an díoltóir nó an t-iompróir an lastas seo ar ceal.",
        next_delivery: "Seachadadh",
        next_pickup: "Bailiú",
      },

      notifications: {
        confirm_delivery: "Deimhnítear d’ordú.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Úrnuacht earraí a ráthú",
      return: "Fill ar ais",
      return_item: "Tabhair an mhír ar ais",
      customized: "Saincheaptha",
      waiting_confirm: "Ag fanacht leis an díoltóir an mhír seo a dheimhniú",
      returnable_until: "Is féidir í a thabhairt ar ais go dtí {date}",
      return_requested: "Iarradh filleadh",
      view_request: "Féach ar an iarratas",
      table: {
        product: "Ainm Táirge",
        count: "Áireamh",
        unit_price: "Praghas aonaid",
        total_price: "Praghas iomlán",
        discount: "Lascaine",
        final_price: "Praghas Deiridh",
        returned: "Ar ais",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Fill ar ais",
    count_input: "Líon na míreanna ar ais",
    count_input_message: "Cé mhéad earra a thugann tú ar ais?",
    reason_input: "Cúis le filleadh",
    reason_input_message: "Roghnaigh an chúis atá leis an mír seo a thabhairt ar ais.",
    note_input: "Cur síos",
    note_input_hint: "Íosluchtaigh cur síos ar an gcúis ar ais. .",
    note_input_message:
      "Déan cur síos ar an gcúis leis an mír seo a thabhairt ar ais más gá.",
    media_message:
      "Is féidir leat íomhá, fuaime nó físeán den táirge a uaslódáil anseo chun tacaíocht níos fearr a fháil d’eolas ar stádas an táirge. Seolfar agus deimhneoidh tú an comhad a roghnú go huathoibríoch.",
    video: "Físeán",
    voice: "Guth",
    add_action: "Seol iarratas ar ais",
    notifications: "Cláraíodh d'iarratas ar ais go rathúil.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Ordú",
    info: {
      title: "Ceannaithe Táirge Fíorúil",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Mo Fhaisnéis Phearsanta",
    name: "Ainm",
    email: "Ríomhphost",
    tel: "Teil",
    identity: "Fíordheimhniú",
    success_kyc: "KYC deimhnithe",
    no_kyc: "Gan KYC",
    club: "Leibhéal Úsáideora",
    subscription: "Síntiús nuachta",
    leave_shop: "Fág an siopa seo agus bain leibhéal na gcustaiméirí go léir",
    leave_shop_action: "Fág an siopa",
    edit_personal_info: "Cuir eolas pearsanta in eagar",
    leave_dialog: {
      title: "Fág an siopa",
      message:
        "Má dhíliosálann tú don siopa seo, ní scriosfar d'fhaisnéis ordaithe agus taifid.",
      action: "Fág",
    },
    notifications: {
      leave_success: "Fág an siopa",
    },
    club_table: {
      discount: "Lascaine",
      limit: "Teorainn",
      currency: "Airgeadra",
      free_shipping: "Loingeas SAOR IN AISCE",
    },

    my_profile: {
      title: "Mo phróifíl",
      subtitle: "Seo m’fhaisnéis phróifíle custaiméara don siopa.",
      edit_action: "Cuir próifíl in eagar"
    },
    subscribe_status: {
      subscribed: "Táim liostáilte chun an nuacht agus na harduithe céime is déanaí a fháil trí ríomhphost.",
      unsubscribed: "Níl mé liostáilte chun aon nuacht ná ardú céime a fháil trí ríomhphost."
    },
    my_club: {
      subtitle: "Mo leibhéal club agus a chuid buntáistí."
    },
    kyc: {
      subtitle: "Seo m’fhaisnéis aitheantais dhomhanda."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Éarlais áirithinte",
    deposit_preview: {
      now: "Éarlais anois",
      confirms: "Deimhníonn an díoltóir",
      manual: "Gan táille uathoibríoch",
      later: "Íoc tar éis deimhniú",
      note: "Baintear an éarlais den iomlán. Íoc an fuílleach ar leathanach d’ordaithe.",
      refunds: "Aisíocaíocht na héarlaise",
      rate: "{percent}% de d’éarlais",
      kept: "Coinníonn an díoltóir",
    },
    service_balance: "Iarmhéid tar éis don díoltóir deimhniú",
    service_cancel_refund: "Aisíocaíocht má chuireann tú ar ceal",
    service_no_show_refund: "Aisíocaíocht mura dtagann tú",
    service_other_refund: "Aisíoctar gach íocaíocht eile ina hiomláine.",
    service_deposit_separate: "Déan ordú ar leith le haghaidh seirbhísí a dteastaíonn éarlais uathu.",
    vendor_service_contact_notice: "Is féidir leis na díoltóirí a láimhseálann an t-ordú seo do sheoladh ríomhphoist agus aon ainm nó uimhir ghutháin a chuireann tú isteach a fheiceáil.",
    order_summary: "Achoimre ordaithe",
    bill_unavailable: "Níorbh fhéidir linn d’iomlán a ríomh.",
    retry_bill: "Bain triail eile as",
    title: "Cairt siopadóireachta",
    total_price: "Iomlán",
    shipping: "Costas loingseoireachta",
    free_shipping: "Loingeas SAOR IN AISCE",
    shipping_not_pay: "Nach bhfuil san áireamh",
    total_discount: "Lascaine iomlán",
    customer_club: "Ball Club Cliant",
    customer_club_discount: "Lascaine Ball",
    final_price: "Íocaíocht Deiridh",
    lead_time: "Am ullmhúcháin",
    lead_time_unit: "Uair",
    receive_time: "Am seachadta is fearr leat",
    select_time: "Roghnaigh Am Seachadta",
    no_select_time: "Chomh luath agus is féidir",
    transportation_type: "Cineál loingseoireachta",
    days_input: "Laethanta seachadta",
    days_input_label: "Laethanta",
    days_input_no_data: "Roghnaigh lá amháin ar a laghad",
    time_input: "Am seachadta",
    time_input_label: "Seachadadh ag",
    time_input_label_no_data: "Roghnaigh eatramh ama amháin ar a laghad",
    support_cod: "Íoc ar sheachadadh",
    not_support_cod: "Ní féidir íoc go háitiúil!",
    final_confirm_action: "Deimhniú ordú deiridh",
    pay_and_complete_action: "Íoc anois",
    pre_confirm_service: "Cuir iarratas isteach",
    cross_selling_discount: "Lascaine bailiúchán",

    errors: {
      no_address: "Roghnaigh an seoladh ar mhaith leat d’ordú a sheoladh chuige.",
      no_phone: "Cuir isteach uimhir theagmhála chun fáil na n-earraí a chomhordú.",
      select_billing_country: "Roghnaigh do thír bhilleála",
      select_billing_state: "Roghnaigh do réigiún cánach",
    },
    same_billing_address: "Faisnéis bhilleála mar an gcéanna le faisnéis Faighteoir",
    invoice_recipient: "Faighteoir an tsonraisc",
    same_billing_address_desc:
      "Tá an seoladh billeála mar an gcéanna leis an seoladh loingseoireachta.",
    custom_billing_info: "Faisnéis billeála éagsúla",
    custom_billing_info_desc:
      "Is féidir leat d’uimhir CÁNACH a chur isteach agus seoladh difriúil a shocrú le haghaidh billeála.",
    basket_empty: "Tá an ciseán folamh",
    browse_products: "Lean ort ag siopadóireacht",
    extra_shipping_count: "Gheobhaidh tú {count} pacáiste.",
    select_location_error:
      "Faigh áit a bhfuarthas an loingsiú ar an léarscáil agus cliceáil ar an táscaire i lár an léarscáil chun seoladh cruinn an fhaighteora a chinneadh.",

    billing_business_desc: "Is cuntas gnó é a bhfuil uimhir CÁNACH aige.",
    billing_personal_desc: "Is cuntas pearsanta é.",
    business_vat: {
      enter_details: "Cuir isteach sonraí billeála",
      street_address: "Seoladh sráide",
      number_hint: "Le haghaidh fíorú CBL an AE, cuir réimír na tíre san áireamh.",
      verification_details:
        "Nuair a fhíoraíonn tú, seoltar d’uimhir CBL agus sonraí do ghnó chuig Córas Malartaithe Faisnéise CBL (VIES) an AE.",
      verify: "Fíoraigh an uimhir CBL",
      complete_details: "Cuir isteach ainm cláraithe do ghnó agus an seoladh billeála iomlán le fíorú.",
      verified: "Fíoraíodh an uimhir CBL agus sonraí an ghnó. Beidh feidhm ag na gnáthrialacha cánach maidir leis an ordú seo.",
      reverse_charge: "CBL fíoraithe. Tá feidhm ag an muirear droim ar ais maidir le míreanna incháilithe san ordú seo.",
      invalid: "Níorbh fhéidir an uimhir CBL a bhailíochtú. Seiceáil an uimhir agus an tír. Beidh feidhm ag na gnáthrialacha cánach.",
      unavailable: "Níl fíorú CBL ar fáil faoi láthair. Beidh feidhm ag na gnáthrialacha cánach.",
      identity_unconfirmed: "Níorbh fhéidir le VIES na sonraí gnó seo a dheimhniú. Seiceáil an t-ainm agus an seoladh cláraithe. Beidh feidhm ag na gnáthrialacha cánach.",
      not_eligible: "Níl an t-ordú seo incháilithe le haghaidh fíorú CBL an AE. Beidh feidhm ag na gnáthrialacha cánach.",
      save_failed: "Níorbh fhéidir d’athruithe billeála a shábháil.",
      retry_save: "Bain triail eile as an sábháil",
    },
    removed_items: {
      title: "Nach bhfuil san áireamh san ordú seo",
      hint: "Is féidir leat an chuid eile de do chairt a cheannach fós. Má tá do shuíomh nó do sheoladh mícheart, ceartaigh é agus fillfidh an mhír ar do chairt.",
    },

    no_billing_title: "Gan aon bhilleáil",
    no_billing_desc: "Fág an seoladh billeála folamh.",

    can_pay_cod_message:"Is féidir leat íoc as an ordú seo in airgead tirim ar sheachadadh.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Uair",
    count_input: "Áireamh",
    edit_add_ons: "Cuir na breiseáin in eagar",

    price_changed: "Tá an praghas athraithe. praghas nua:",
    offer: "Faigh {count}x mír faoi {percent}% as",
    offer_free: "Faigh {count}x saor",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Mo Sheoltaí",
    subtitle:"Féach ar do sheoltaí sábháilte anseo, agus cuir ceann nua leis go héasca.",
    new_action: "Seoladh Nua",
    receiver: "Faighteoir",
    address: "Seoladh",
    building_no: "pláta ceadúnais",
    building_unit: "aonad",
    postcode: "Cód Poist",
    tel: "Teil",
    description: "Nóta",

    map: {
      title: "Mo Sheoltaí",
      confirm: "Clárú seoltaí",
      address_type: "Seoladh",
      receptor_type: "Faighteoir",
    },
    add_dialog: {
      title: "Ainm Seoladh Nua",
      message: "Cuir isteach teideal do sheoladh nua.",
      address_name_input: "Seoladh (riachtanach)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Iarratais ar ais",
    subtitle:"Féach ar d’iarratais ar aisíocaíocht anseo. Maidir le hearraí a bhfuil polasaí fillte acu, is féidir leat iarratas fillte a chur isteach ar leathanach an ordaithe.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Liosta Mianta",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Mo Thuairimí",
    first_post: "An chéad phostáil",
    last_edit: "Eagarthóireacht dheireanach",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Mo Chártaí Bronntanais",
    add_action: "Cuir cárta leis",
    add_card_dialog: {
      title: "Cuir Cárta Bronntanas leis",
      message:
        "Cuir isteach uimhir an chárta agus an cód slándála. Cuirfear cárta bronntanais le do chuntas.",
      card_number_input: "Uimhir chárta",
      info: "Nóta: Agus tú ag ceannach ón siopa, taispeánfar duit an rogha íoc le cártaí bronntanais. Tríd an rogha seo a roghnú, bainfear méid d'iarmhéid athluchtaithe as méid an ordaithe.",
      add_action: "Clárú Cárta",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Déan comparáid idir Táirge",
    action_button: "Déan comparáid idir",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Níor cuireadh aon táirgí leis an liosta comparáide.",
      price: "Praghas",
      type: "Cineál",
      brand: "Branda",
      warranty: "Bharántas",
      variants_comparison: "Déan comparáid idir leaganacha táirge",
      spec: "Sonraíochtaí Teicniúla",
      pros: "Buntáistí",
      cons: "Míbhuntáistí",
      user_review: "Tuairimí úsáideoirí",
      rating: "Rátáil",
      rating_count: "Líon na n-athbhreithnithe",
      info: "Is féidir leat an tábla comparáide táirge seo a roinnt le do chairde tríd an nasc seo a leanas a sheoladh, nó rochtain a fháil air níos déanaí tríd an nasc seo a shábháil.",
      copy_action: "Cóipeáil Nasc Comparáide",
      check_list: ["Tá", "Tá"],
      cross_list: ["Níl", "Níl"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Bunchóipeanna amháin",
    only_has_discount: "Ar lascaine amháin",
    price_range: "Raon praghsanna",
    brands: "Branda",
    main_shop_page: "Stóráil príomhleathanach",
    home: "Baile",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "A {user} a chara, Tá an táirge seo ceannaithe agat. Cad a cheapann tú faoin táirge seo?",
    notification: {
      title: "Comhghairdeachas",
      message: "Taifeadadh do nóta tráchta.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blag",
    add_new_blog: "Blag Nua",
    popular: "Coitianta",
    topics: "Ábhair",
    suggestions: "Moltaí",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Fúinn",
    terms: "Téarmaí Úsáide",
    privacy: "Beartas Príobháideachais",
    contact_us: "Glaoigh orainn",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Déan teagmháil linn foirm",
    name: "Ainm",
    email: "Ríomhphost",
    phone: "Fón",
    message: "Teachtaireacht",
    notifications: {
      success: "Tá do theachtaireacht seolta.",
    },
    submitted_title: "Go raibh maith agat as Lámh a Dhéanamh Linn!",
    submitted_message:
      "Táimid buíoch as do chuid ama i dteagmháil linn. Tá do theachtaireacht faighte agus tá ár bhfoireann á athbhreithniú faoi láthair. Tabharfaimid freagra chomh luath agus is féidir, agus gabhaimid buíochas leat as do chuid foighne le linn an ama seo. Tá do spéis agus d’aiseolas tábhachtach dúinn, agus táimid tiomanta an tacaíocht is fearr is féidir a sholáthar duit.",
  },
  store_chat: {
    title: "Comhrá",
    open_chat: "Déan comhrá linn",
    close: "Dún an comhrá",
    write: "Scríobh teachtaireacht",
    photo: "Cuir grianghraf leis",
    photo_sign_in: "Logáil isteach chun grianghraf a chur leis",
    photo_invalid: "Roghnaigh grianghraf PNG, JPEG nó WebP suas le 5 MB.",
    photo_label: "Grianghraf",
    remove_photo: "Bain an grianghraf",
    emoji: "Emoji",
    hello: "Dia duit, {name},",
    hello_guest: "Dia duit,",
    help: "conas is féidir linn cabhrú?",
    open: "Ar oscailt anois",
    open_until: "Ar oscailt anois, go dtí {time}",
    closed: "Dúnta anois",
    closed_until: "Dúnta, ag oscailt: {time}",
    back_at: "Ar ais: {time}",
    day_time: "{day} ag {time}",
    answer_minutes: "Freagraímid laistigh de chúpla nóiméad de ghnáth",
    answer_hours: "Freagraímid laistigh d'uair an chloig de ghnáth | Freagraímid laistigh de {count} uair an chloig de ghnáth",
    answer_days: "Freagraímid laistigh de lá de ghnáth | Freagraímid laistigh de {count} lá de ghnáth",
    answer_morning: "Freagróimid ar maidin",
    answer_open: "Freagróimid nuair a osclóimid arís",
    team: "Freagraíonn {names} anseo | Freagraíonn {names} anseo",
    answered: "D'fhreagair {name} thú",
    typing: "Ag scríobh…",
    from: "{name} ó {shop}",
    about: "Maidir le {name}",
    this_product: "An táirge seo",
    order: "Ordú {code}",
    quick: "Freagraí tapa",
    conversations: "Do chomhráite",
    sign_in: "Logáil isteach",
    sign_in_help: "Féach ar do chomhráite agus d'orduithe",
    fresh: "Comhrá nua",
    start: "Tosaigh comhrá nua",
    end: "Críochnaigh an comhrá",
    ended: "Comhrá críochnaithe: {day}",
    rate: "Conas a d'éirigh linn?",
    rate_help: "Feiceann {name} agus an fhoireann do rátáil.",
    rate_help_team: "Feiceann ár bhfoireann do rátáil.",
    thanks: "Go raibh maith agat!",
    rate_1: "Go dona",
    rate_2: "Lag",
    rate_3: "Ceart go leor",
    rate_4: "Go maith",
    rate_5: "Ar fheabhas",
    where: "Cá háit a bhfreagróimid thú?",
    where_help: "Tiocfaidh ár bhfreagra anseo agus ar ríomhphost.",
    name: "D'ainm",
    send_message: "Seol teachtaireacht",
    sent_title: "Teachtaireacht seolta",
    away: "Táimid dúnta anois. Tiocfaidh ár bhfreagra ar ríomhphost freisin.",
    away_until: "Táimid dúnta anois, ag oscailt: {time}. Tiocfaidh ár bhfreagra ar ríomhphost freisin.",
    sent: "Seolta",
    not_sent: "Níor seoladh",
    retry: "Bain triail eile as",
    copy_code: "Cóipeáil an cód",
    off: "lascaine",
    use_in_cart: "Úsáid sa chairt",
    used: "Curtha i bhfeidhm ar do chairt",
    cart_empty: "Cuir earra i do chairt ar dtús, ansin úsáid an cód seo.",
    from_price: "Ó {price}",
    up_to: "Suas le {price}",
    until: "go dtí {date}",
    gift_card: "Cárta bronntanais",
    gift_added: "Curtha le do chuntas",
    gift_cards: "Féach ar mo chártaí bronntanais",
    in_cart: "I do chairt",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Deimhniú Íocaíochta",
      payment_success: "Íocaíocht críochnaithe.",
      buy_title: "Ceannaigh",
      pay_by_giftcards: "Íocadh d'ordú le cárta bronntanais.",
      free_order: "Tá d'ordú saor in aisce.",
      pay_by_cod: "Cuireadh d'ordú leis mar airgead nuair a seachadadh é.",
      pay_by_dir:
        "D'éirigh le d'ordú a chur leis. Anois is féidir leat íoc trí aistriú airgid díreach agus ansin an admháil íocaíochta a uaslódáil ar an leathanach ordaithe.",
      pay_title: "Íocaíocht",
      qr_code_payment: "Seoladh cód QR íocaíochta cruthaithe.",
      connecting_to_online_gateway: "Ag nascadh leis an ngeata íocaíochta ar líne.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "D'fhan go dtí an tús",
    title_between_start_end: "D'fhan go dtí an deireadh",
    title_after_end: "Críochnaithe",
    title_no_start_end: "Gan tréimhse ama!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Is féidir leat bronntanas amháin a fháil in aghaidh an ordaithe.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Roghnaigh cúpón",
    coupon_code: "Cóid cúpón",
    add_coupon: "Cuir cúpón leis",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Níl an fhoirm avocado cumasaithe!",
    last_update: "Nuashonrú is déanaí:",
    step1:
      "1. Cuir isteach ainm agus sonraí an táirge is mian leat a ordú agus cliceáil ar an Cuir cnaipe.",
    title_plc: "Cuir isteach ainm an táirge.",
    description_plc: "An bhfuil níos mó tuairiscí táirge agat?",
    link_plc: "An bhfuil nasc agat leis an táirge?",
    image: "Íomhá Táirge",
    image_msg: "Is féidir leat íomhá an táirge a sheoladh más gá.",
    add_item: "Cuir mír leis",
    items_list: "Liosta de na táirgí iarrtha",
    currency_msg: "Ní mór duit méid an ordaithe seo a íoc leis an airgeadra seo.",
    step2:
      "2. Tar éis na míreanna go léir atá ag teastáil a chur leis, cliceáil ar an gcnaipe iarratais athbhreithnithe ordú. Ag an gcéim seo, déanfaimid athbhreithniú ar an ordú agus cuirfimid in iúl duit faoin bpraghas. Trí chliceáil ar an nasc seo, beidh tú in ann an nasc praghais agus íocaíochta a fheiceáil.",
    order_action: "Clárú ordú",
    show_all: "Taispeáin gach rud",
    show_accepted: "Taispeáin Míreanna Deimhnithe",
    last_orders: "Liosta de na horduithe a rinne tú le déanaí",
    pending_status: "faoi athbhreithniú",
    check_now: "Seiceáil ordú",
    add_new_order: "Déan Ordú Nua",
    pay_online: "Íoc ar líne",
    pricing_not_completed_message:
      "Tá d'ordú á athbhreithniú. Déanfar d’ordú a athbhreithniú agus a phraghas go luath agus beidh tú in ann an t-ordú a íoc.",

    select_address_message:
      "Cuir isteach do sheoladh, agus ansin is féidir leat an t-ordú a chur isteach.",

    delete_item_dialog: {
      title: "Bain an rud as an tralaí siopadóireachta",
      message: "Ar mhaith leat an mhír seo a scriosadh as an tralaí?",
      action: "Sea, scrios",
    },

    notifications: {
      order_success: "Socraíodh d'ordú go rathúil.",
      delete_success: "Scriosadh an mhír.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Ordú a chruthú",
    message:
      "Cruthaigh liosta na dtáirgí is mian leat a cheannach trí chód an táirge a scanadh.",

    currency_msg: "An t-airgeadra is mian leat a íoc leis.",
    order_action: "Íocaíocht",
    add_new_order: "Ordú nua",
    continue_order: "Leanúint ar aghaidh leis an ordú",

    delete_item_dialog: {
      title: "Bain an rud as an tralaí siopadóireachta",
      message: "Ar mhaith leat an mhír seo a scriosadh as an tralaí?",
      action: "Sea, scrios",
    },
    notifications: {
      order_success: "Socraíodh d'ordú go rathúil.",
      delete_success: "Scriosadh an mhír.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Íosluchtaigh íomhá admháil íocaíochta.",
    upload_payment_receipt_done:
      "✔ Tá an íomhá admhála uaslódáilte agat cheana féin, fan lenár gceadú. Más gá duit a athrú, is féidir leat ceann nua a chur in ionad an íomhá roimhe seo.",
    public_form_title: "Faisnéis chuntas le haghaidh aistriú airgid",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Liosta le déanamh",
      message: "Sonraigh teidil na hoibre is mian leat a dhéanamh agus cuir in iúl don cheannaitheoir cé chomh fada agus a chuaigh sé chun cinn.",
    },
    booking: {
      title: "Áirithint / Áirithint",
      message: "Déanfar an t-ordú seo a phróiseáil ag am sonraithe, roghnaigh an custaiméir an tréimhse atá ag teastáil, más mian leat aon athruithe a dhéanamh sa tréimhse roghnaithe, cuir in iúl don chustaiméir.",

      selected_checkin: "Seiceáil isteach roghnaithe ag an gcustaiméir",
      selected_checkout: "Seiceáil-amach roghnaithe ag custaiméir",
      change_days_question:
        "An gá duit a athrú le linn laethanta roghnaithe an chustaiméara?",
      show_calendar: "Taispeáin Féilire na nOrduithe",
    },
    pricing: {
      title: "Praghsáil",
      message: "Cé mhéad a ghearrann tú as an tseirbhís seo?",
    },
    subscription: {
      title: "Sintiús",
      message:
        "Is féidir leat an tréimhse síntiús a roghnú tríd an tseirbhís seo a cheannach ar bhonn laethúil. Cuir in iúl don cheannaitheoir más mian leat na luachanna réamhshocraithe a d'iontráil tú cheana a athrú.",
      duration: "Tréimhse síntiús",
    },
    charge: {
      title: "Muirear",
      message:
        "Tá táille sonraithe agat don mhír seo. Is féidir leat méid an mhuirir a athrú don earra a cheannaigh an custaiméir.",
      charge: "Muirear",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Ag fanacht le rochtain a sheiceáil...",
    no_access_message:
      "Ar an drochuair, níl rochtain agat ar ár stór.<br/> Déan teagmháil linn le do thoil.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Ordú a roinnt",
    title: "Roinn an t-ordú seo le daoine eile.",
    message:
      "Is nasc slán é, ná roinn ach leis na daoine a bhfuil aithne agat orthu. Is féidir le gach duine a bhfuil an nasc seo aige d’ordú a dhúbailt agus an seoladh roghnaithe a fheiceáil. Beidh faisnéis ann faoi do thralaí reatha.",
    valid_period: "Rachaidh an nasc seo in éag tar éis 48 uair an chloig.",
    import_order_action: "Ordú allmhairiú",
    retrieve_dialog_title: "Faigh ordú seachtrach",
    address_included: "Comhroinn míreanna ciseán + Seoladh",
    address_excluded: "Roinn míreanna ciseán amháin",
    shared_cart_title: "Do chairt chomhroinnte",
    shared_cart_help: "Athbhreithnigh na táirgí seo agus cuir le do chairt iad nuair a bheidh tú réidh.",
    shared_cart_quantity: "Cainníocht: {count}",
    shared_cart_action: "Cuir le mo chairt",
    shared_cart_added: "Cuireadh na míreanna le do chairt",
    shared_cart_add_failed: "Níorbh fhéidir na míreanna a chur leis. Bain triail eile as.",
    shared_cart_unavailable: "Níl an nasc cairte seo ar fáil. Iarr ar an siopa nasc nua a sheoladh chugat.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Praghsanna",
    inventory: "Fardal",
    discount: "Lascaine",
  },

  rating: {
    product_rating_message:
      "Fuair an táirge seo rátáil {rate} as 5 réalta agus rátáil ag daoine {rate_count}.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Déan iniúchadh!",
      same_tags_subtitle: "Faigh míreanna gaolmhara níos suntasaí.",
      same_category_subtitle: "Faigh míreanna níos suntasaí sa chatagóir seo.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Ordaigh {product} le",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Féach siopa {vendor}",
  },

  login: {
    welcome: "Fáilte",
  },


};
