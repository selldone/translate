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
    buy_in_store: "Kaupa í versluninni",
    buy_handoff: "Haltu áfram í verslunina til að ljúka kaupunum.",
    open_image: "Opna vörumynd",
    select_media: "Velja miðil {number}",
    previous_media: "Fyrri miðill",
    next_media: "Næsti miðill",
    price_unavailable: "Verð ekki tiltækt",
    price_unavailable_help: "Verð fyrir þetta val er ekki tiltækt. Opnaðu verslunina til að sjá núverandi verð.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Mjög fátækur", "Aumingja", "Eðlilegt", "Góður", "Æðislegt"],

  /** @see SFooterSection **/
  footer: {
    map: "Kort",
    email: "Tölvupóstur",
    phone: "Sími",
    address: "Heimilisfang",

    copyright:
      "Notkun efnis eingöngu í óviðskiptalegum tilgangi og með vísan til upprunans (tengill með {shop_title}). Allur réttur áskilinn {shop_title}.",
    powered_by: "Knúið af",
    privacy: "Friðhelgisstefna",
    term_of_use: "Notenda Skilmálar",
    shop_app_setting: "Verslunarstilling og GDPR",

    dialog_setting: {
      title: "Stilling verslunarforrita",
      app_list: "Listi yfir umsóknir",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Uppselt",
    review_unit: "Upprifjun",
    not_original: "Ekki frumlegt",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Sía",
    native: {
      title: "Innskráning umsókn",
      message:
        "Þetta app krefst aðgangs að upplýsingum um verslunarreikninginn þinn. Þetta felur í sér aðgang að nafni, tengiliðanúmeri, heimilisfangi, tölvupósti, pöntunarsögu, pöntunum og athugasemdum við þessa verslun.",
      message_bold:
        "Vertu viss um að nota opinbera verslunarappið til að komast inn í þessa verslun.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Raða eftir",
    title_small: "Raða eftir..",
    nothing: "Ekkert",
    most_views: "Flest útsýni",
    most_likes: "Vinsælast",
    most_recent: "Nýjasta",
    most_sell: "Mest selda",
    cheapest: "Ódýrast",
    most_expensive: "Dýrast",
    only_available: "Laus",
    view_mode: {
      normal: "Eðlilegt",
      grid: "Reitir",
      list: "Listi",
      insta: "Insta-stíll",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Fölsuð",
    action: "Uppboð",
    compare_limit: "10 atriði takmörk",
    compare_add: "Bæta við til samanburðar",
    compare_be_in_list: "Í samanburðarlista",

    type: "Gerð",
    brand: "Merki",
    category: "Flokkur",
    discount: "Afsláttur",
    track_price: "Lagaverð",
    waiting_for_auction: "Ertu að bíða eftir uppboðinu?",
    inform_auction: "Segðu mér frá uppboði",
    return_in_days: "{days} daga skilaábyrgð",
    support24h7: "Stuðningur 24 klukkustundir 7 daga",
    support_normal: "Stuðningur við vinnutíma",
    original_guarantee: "Upprunaleg ábyrgð",
    cod_payment: "Stuðningur við afhendingu reiðufé",

    pros: "Kostir",
    cons: "Gallar",

    external_link: "Lestu meira",
    notifications: {
      congratulation: "Til hamingju",
      waiting_list_add_success:
        "Við munum láta þig vita þegar þessi vara er boðin út.",
      waiting_list_delete_success: "Þú fórst af biðlista uppboðs.",
    },

    offer_message: "Kauptu {min_quantity} Fáðu {percent}% afslátt af þessum vörum",
    up_to: "Allt að {per_order}x fyrir hverja pöntun",
    get_free: "FÁÐU ÓKEYPIS",
    get_off: "FÁÐU {percent}% AFSLÁTT",
    select_a_vendor_message: "Vinsamlegast veldu söluaðila.",
    product_description_header: "Við kynnum {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Reiknað magn · {count} {unit}",
    estimated_total: "Áætluð heildarupphæð",
    enter_area: "Sláðu inn breidd og lengd",
    enter_volume: "Sláðu inn breidd, lengd og hæð",
    check_dimensions: "Athugaðu merktu málin",
    minimum_size: "Lágmarksmagn til reiknings · {count} {unit}",
    invalid_dimension: "Sláðu inn {range} {unit}",
    min_dimension: "Að minnsta kosti {min} {unit}",
    max_dimension: "Að hámarki {max} {unit}",
    size_unavailable: "Þessi stærð er utan tiltæks magns. Athugaðu málin.",
    update_size: "Uppfæra stærð í körfu",
    waiting_for_availability: "Beðið eftir framboði",
    inform_me_when_available: "Ertu að bíða eftir þessu?",
    pay_buy: "Borgaðu & Kauptu",
    quantity: "Telja",
    quantity_in_basket: "Hlutir í körfu",
    count_unit: "x",
    remove: "Fjarlægja",
    add_to_basket: "Bæta í körfu",
    buy: "Kaupa",
    subscribe_now: "Gerast áskrifandi núna",
    unsubscribe: "Hætta áskrift",
    select_a_subscription_plan: "Veldu áætlun fyrst!",
    manage_subscriptions: "Stjórna áskriftum",
    notifications: {
      inform_add_success: "Við látum þig vita þegar það er í boði.",
      inform_remove_success: "Þú hefur verið tekinn af biðlista.",
    },
    zip_pin_input: "Póstnúmer / PIN",
    zip_pin_not_available_msg: "Ekki í boði á þessum stað!",
    zip_pin_placeholder: "Veldu póstnúmer/PIN-kóða...",
    sales_location: "Hvaðan ertu að kaupa?",
    sales_location_country: "Land",
    sales_location_state: "Fylki eða svæði",
    sales_location_postal: "Póstnúmer",
    sales_location_use: "Nota þessa staðsetningu",
    sales_location_saved: "Staðsetning valin",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Upprifjun",
    spec: "Sérstakur",
    comments: "Athugasemdir",
    price: "Verð",
    rate: "Gefa",
    comment: "Athugasemd",
    warranty: "Ábyrgð",
    return_policy: "Skilareglur",
    guide: "Leiðsögumaður",
    shipping: "Sending",
    related_products_title: "Skyldar vörur",
    related_categories_title: "Uppgötvaðu í söfnum",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Pantanasaga",
      profile: "Prófílinn minn",
      favorites: "Uppáhalds atriði",
      gift_cards: "Gjafabréf",
      return_requests: "Skilaði pöntunum",
      basket: "Innkaupakerra",
    },
    user_menu: {
      my_shops: "Verslanir mínar",
      go_to_admin: "Stjórna {shop_name}",
      exit_from: "Útskrá {shop_name}",
      logout_failed: "Ekki tókst að skrá út. Reyndu aftur.",
      chips: "{chips} Flögur",
    },
    login_to_shop: "Skráðu þig inn í verslun",
    login_to_shop_short: "skrá inn",
    item_in_basket_message: "{count} Þessi vara er í körfunni þinni.",
    search_title: "Leitaðu í verslun {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Karfa",
    basket_is_empty: "Karfan þín er tóm.",
    total_price: "Samtals",
    view_basket: "Karfan þín",
    more: "Meira...",
    accept_and_pay: "Athuga",
    items: "Hlutir)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Hafnað",
    table: {
      code: "Pöntunarkóði",
      reserved: "Dagsetning",
      delivery_state: "Afhendingarstaða",
      price: "Heildarverð",
      status: "Greiðslustaða",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Pöntunarkóði",
      items: "Hlutir",
      reserved: "Dagsetning",
      delivery_state: "Nýjasta staða",
      price: "Heildarverð",
      status: "Greiðslustaða",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Gjafakort",
      comments: "Athugasemdir",
      favorites: "Uppáhalds",
      return_requests: "Skilar",
      addresses: "Heimilisföng",
      profile: "prófíl",
      orders: "Pantanir",
      wallets: "Veski",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Veskin mín",
    subtitle: "Ef þú uppfyllir skilyrðin og endurgreiðslukerfi er virkt verður hluti af pöntuninni lagður inn í veskið þitt. Þú getur notað þessa fjármuni í næstu kaupum."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Staða veskis míns',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Panta",

    hero: {
      placed: "Pantað {date}",
      items: "{count} vara | {count} vörur",
      track: "Rekja sendingu",
      cancel_countdown: "Tími eftir þar til þessi pöntun verður afturkölluð:",
      pay: { title: "Ljúktu greiðslunni", lead: "Pöntunin þín hefur verið vistuð. Greiddu núna og við sendum hana til seljandans." },
      review: { title: "Pöntun móttekin", lead: "Seljandinn er að fara yfir pöntunina þína og staðfestir hana fljótlega." },
      confirmed: { title: "Pöntun staðfest", lead: "Seljandinn hefur staðfest pöntunina þína og byrjar að undirbúa hana." },
      preparing: { title: "Verið er að undirbúa pöntunina þína", lead: "Seljandinn er að gera pöntunina þína tilbúna." },
      sent: { title: "Á leiðinni til þín", lead: "Pöntunin þín hefur verið send. Fylgstu með henni með rakningarupplýsingunum hér fyrir neðan." },
      pickup: { title: "Tilbúin til að sækja", lead: "Pöntunin þín bíður þín á afhendingarstaðnum." },
      pickup_action: "Upplýsingar um afhendingarstað",
      delivered: {
        title: "Afhent",
        lead: "Pöntuninni þinni er lokið. Takk fyrir kaupin.",
        lead_dated: "Pöntunin þín var afhent {date}.",
        lead_return: "Hægt er að skila gjaldgengum vörum til og með {date}.",
      },
      cancelled: { title: "Pöntun afturkölluð", lead: "Þessi pöntun var afturkölluð." },
    },

    credit_notes: {
      title: "Kreditreikningar",
      invoice: "Upprunalegur reikningur",
      issued: "Gefinn út {date}",
      full: "Full endurgreiðsla",
      partial: "Endurgreiðsla að hluta",
      preview: "Skoða PDF",
      preview_named: "Skoða PDF fyrir kreditreikning {number}",
      download: "Sækja PDF",
      download_named: "Sækja PDF fyrir kreditreikning {number}",
      unavailable: "Ekki tókst að hlaða kreditreikningum.",
      denied: "Kreditreikningar eru ekki tiltækir með þessum aðgangi að pöntuninni.",
      pdf_unavailable: "Ekki tókst að opna þessa PDF-skrá. Reyndu aftur.",
      retry: "Reyna aftur",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Greiðsla",
      payment_waiting: "Beðið eftir greiðslu",
      payment_completed: "Greitt",
      table: {
        title: "Titill",
        amount: "Magn",
        description: "Lýsing",
      },
      total_payment: "Greidd upphæð",
      discount: "Afsláttur",
      discount_code: "Afsláttarkóði",
      delivery_fee: "Flutningskostnaður",
      delivery_fee_after: "Engin sending greidd",

      total_price: "Heildarvöruverð",
      total_items_discount: "Hlutaafsláttur",
      total_price_after_offers: "Samtals eftir að tilboðum hefur verið beitt",
      total_order_price_before_tax: "Heildarverð fyrir skatta",

      buyer_payment: "Greiðsluupphæð kaupanda",

      payment_is_in_require_capture_message:
        "Við höfum móttekið greiðsluna þína, en hún hefur ekki verið innheimt enn.",
      settle_the_earlier_bill_first: "Gerðu fyrst upp eldri reikninginn!",
      total: "Samtals",
      invoice_pdf: "Sækja reikning (PDF)",
      details: "Greiðsluupplýsingar",
      subscribed: "Áskrift virk",
      unsubscribed: "Áskrift felld niður",
      not_paid_yet: "Ekki greitt enn",
      cash_review_pending: "Verið er að yfirfara greiðslu í reiðufé",
      by_subscription: "Með áskrift",
      portal: "Stjórna áskrift",
      portal_note: "Greiðslusaga, núverandi áskriftarleiðir og vistaðir greiðslumátar.",
    },
    billing: {
      title: "Reikningsupplýsingar",
      tax_id: "Kennitala",
    },
    chat: {
      empty: "Spurningar um þessa pöntun? Sendu seljandanum skilaboð hér.",
      placeholder: "Skrifaðu skilaboð til seljandans",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Viðskiptavinur mætti ekki",
      your_timezone: "Tímabeltið þitt",
      provider_time: "Tími þjónustuaðila",
      add_to_calendar: "Bæta við dagatal",
      appointment_reminder: "Sendu mér tölvupóst klukkustund fyrir tímann",
      title: "Framvinda þjónustu",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Skilabeiðnir",
    },
    files: {
      scan_note: "Skannaðu niðurhalaðar skrár með vírusvörn áður en þú opnar þær.",
      count: "{count} skrá | {count} skrár",
      contact: "Hafa samband við verslunina",
      paused: "Niðurhal er í bið.",
      paused_until: "Niðurhal er í bið til {date}.",
      paused_note: "Skráin þín er örugg og pöntunin er áfram á reikningnum þínum. Hafðu samband við verslunina.",
      paused_until_note: "Niðurhal verslunarinnar er uppurið í bili. Skráin þín er örugg og pöntunin er áfram á reikningnum þínum. Hafðu samband við verslunina ef þú þarft skrá fyrr.",
      paused_list_note: "Hafðu samband við verslunina ef þú þarft skrá fyrr.",
      gone: "Þessi skrá er ekki lengur tiltæk.",
      gone_note: "Hafðu samband við verslunina. Pöntunin og kvittunin eru áfram á reikningnum þínum.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Réttur til að falla frá kaupum",
      withdrawn: "Fallið hefur verið frá þessari pöntun.",
      until: "Þú getur fallið frá þessari pöntun til og með {date}.",
      expired: "Frestur til að falla frá þessari pöntun er liðinn.",
      expired_on: "Frestur til að falla frá þessari pöntun rann út {date}.",
      no_auto_refund:
        "Sjálfvirk endurgreiðsla er ekki studd fyrir þennan greiðslumáta. Hafðu samband við seljandann.",
      action: "Falla frá pöntun",
      confirm_title: "Staðfesta að fallið sé frá pöntun",
      confirm_message:
        "Með þessu er óskað eftir fullri sjálfvirkri endurgreiðslu á greiddri upphæð. Ef pöntunin hefur ekki verið send verður hún afturkölluð sjálfkrafa.",
      confirm_check:
        "Ég staðfesti að ég vil falla frá þessari pöntun og óska eftir fullri endurgreiðslu.",
      confirm_action: "Staðfesta og falla frá",
      submitted: "Beiðni um að falla frá pöntun hefur verið send.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Afhending",
      subtitle: "Upplýsingar um kaupanda",
      confirm_received_action: "Staðfestu vörukvittun",
      confirm_received_info:
        "Smelltu á staðfestingarhnappinn ef þú fékkst pöntunina. Ef þörf krefur munt þú geta sent inn tilvísun ef þú færð staðfestingu.",
      confirm_title: "Fékkstu pöntunina?",
      confirm_pickup_title: "Sóttirðu pöntunina?",
      confirm_auto: "Annars lýkur henni sjálfkrafa {when}.",
      Recipient: "Viðtakandi",
      bill: "Reikningur",
      name: "Nafn",
      tel: "Sími",
      email: "Tölvupóstur",
      country: "Land",
      state: "Ríki",
      city: "Borg",
      address: "Heimilisfang",
      building_no: "Byggingarnúmer",
      unit_no: "Eininganúmer",
      postal_code: "Póstnúmer",
      description: "Lýsing",
      order_delivered: "Pöntunin hefur verið afhent.",
      delivery_time: "Sendingartími",
      tracking_code: "Rakningarkóði",
      tracking_url: "Rekja vefslóð",
      copy: "Afrita",
      copied: "Afritað",
      track_carrier: "Rekja á vef flutningsaðila",
      delivered_on: "Afhent {date}.",
      picked_up_on: "Sótt {date}.",
      cancelled_before_ship:
        "Þessi pöntun var afturkölluð áður en hún var send. Ekkert verður afhent.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Uppfærslur á sendingu",
        pickup_title: "Uppfærslur á afhendingarstað",
        carrier: "Sent með",
        service: "Sendingarþjónusta",
        courier: "Sendill verslunar",
        store: "Heimsending verslunar",
        call_courier: "Hringja í sendil",
        waiting: "Rakningaruppfærslur birtast hér þegar pöntunin hefur verið send.",
        waiting_pickup:
          "Hér sérðu þegar pöntunin þín er tilbúin til að sækja.",
        placed: "Pöntun gerð",
        scheduled: "Sókn flutningsaðila skipulögð",
        sent_service: "Afhent flutningsaðilanum {carrier}",
        sent_courier: "Afhent sendlinum",
        sent_store: "Sent af {seller}",
        ready: "Tilbúin til að sækja",
        ready_note: "Pöntunin þín bíður þín á afhendingarstaðnum.",
        transit: "Á leiðinni",
        transit_service:
          "{carrier} flytur sendinguna þína. Nýjar skannanir flutningsaðila birtast hér.",
        transit_courier: "{carrier} er á leiðinni með pöntunina þína.",
        transit_store:
          "Þessi pöntun er afhent beint af {seller}. Þessi aðferð býður ekki upp á rakningu í rauntíma.",
        scan: "Uppfærsla frá flutningsaðila",
        cod_paid: "Greitt við afhendingu",
        delivered: "Afhent",
        delivered_note: "Afhent viðtakanda",
        picked_up: "Sótt",
        picked_up_note: "Sótt á afhendingarstað",
        returned: "Skilað til seljanda",
        returned_note: "Sendingin var send til baka og barst þér ekki.",
        canceled: "Sending afturkölluð",
        canceled_note: "Seljandinn eða flutningsaðilinn afturkallaði þessa sendingu.",
        next_delivery: "Afhending",
        next_pickup: "Sækja",
      },

      notifications: {
        confirm_delivery: "Pöntun þín er staðfest.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Ábyrgð á frumleika vöru",
      return: "Til baka",
      return_item: "Skila vöru",
      customized: "Sérsniðin",
      waiting_confirm: "Bíður eftir að seljandinn staðfesti þessa vöru",
      returnable_until: "Hægt að skila til og með {date}",
      return_requested: "Óskað eftir skilum",
      view_request: "Skoða beiðni",
      table: {
        product: "vöru Nafn",
        count: "Telja",
        unit_price: "Einingaverð",
        total_price: "Heildarverð",
        discount: "Afsláttur",
        final_price: "Lokaverð",
        returned: "Aftur",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Til baka",
    count_input: "Fjöldi skilaðra vara",
    count_input_message: "Hversu mörgum hlutum skilar þú?",
    reason_input: "Ástæða endurkomu",
    reason_input_message: "Veldu ástæðuna fyrir að skila þessari vöru.",
    note_input: "Lýsing",
    note_input_hint: "Lýstu ástæðunni fyrir skilunum..",
    note_input_message:
      "Lýstu ástæðu þess að þú skilir þessari vöru ef þörf krefur.",
    media_message:
      "Þú getur hlaðið upp mynd, hljóði eða myndbandi af vörunni hér til að fá betri stuðning við upplýsingar um vörustöðu. Ef þú velur skrána verður sjálfkrafa send og staðfest.",
    video: "Myndband",
    voice: "Rödd",
    add_action: "Sendu beiðni um skil",
    notifications: "Skilabeiðni þín hefur verið skráð.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Panta",
    info: {
      title: "Keypt sýndarvara",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Persónuupplýsingar mínar",
    name: "Nafn",
    email: "Tölvupóstur",
    tel: "Sími",
    identity: "Auðkenning",
    success_kyc: "Staðfest KYC",
    no_kyc: "Engin KYC-staðfesting",
    club: "Notendastig",
    subscription: "Fréttaáskrift",
    leave_shop: "Farðu úr þessari verslun og fjarlægðu alla viðskiptavinastig",
    leave_shop_action: "Farðu úr búð",
    edit_personal_info: "Breyta persónulegum upplýsingum",
    leave_dialog: {
      title: "Farðu úr búð",
      message:
        "Að hætta áskrift að þessari verslun mun ekki eyða pöntunarupplýsingum þínum og skrám.",
      action: "Farðu",
    },
    notifications: {
      leave_success: "Farðu úr búð",
    },
    club_table: {
      discount: "Afsláttur",
      limit: "Takmarka",
      currency: "Gjaldmiðill",
      free_shipping: "Ókeypis sendingarkostnaður",
    },

    my_profile: {
      title: "Prófíllinn minn",
      subtitle: "Þetta eru upplýsingar viðskiptaprófíls míns fyrir verslunina.",
      edit_action: "Breyta prófíl"
    },
    subscribe_status: {
      subscribed: "Ég er áskrifandi að nýjustu fréttum og kynningum með tölvupósti.",
      unsubscribed: "Ég er ekki áskrifandi að neinum fréttum eða kynningum með tölvupósti."
    },
    my_club: {
      subtitle: "Klúbbstigið mitt og ávinningur þess."
    },
    kyc: {
      subtitle: "Þetta eru alþjóðlegar auðkenningarupplýsingar mínar."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Fyrirframgreiðsla við bókun",
    deposit_preview: {
      now: "Fyrirframgreiðsla núna",
      confirms: "Seljandi staðfestir",
      manual: "Engin sjálfvirk skuldfærsla",
      later: "Greiddu eftir staðfestingu",
      note: "Fyrirframgreiðslan dregst frá heildarupphæðinni. Greiddu eftirstöðvarnar á pöntunarsíðunni.",
      refunds: "Endurgreiðsla fyrirframgreiðslu",
      rate: "{percent}% af fyrirframgreiðslunni",
      kept: "Seljandi heldur eftir",
    },
    service_balance: "Eftirstöðvar eftir staðfestingu seljanda",
    service_cancel_refund: "Endurgreiðsla við afbókun",
    service_no_show_refund: "Endurgreiðsla ef þú mætir ekki",
    service_other_refund: "Allar aðrar greiðslur eru endurgreiddar að fullu.",
    service_deposit_separate: "Pantaðu þjónustu sem krefst fyrirframgreiðslu sérstaklega.",
    vendor_service_contact_notice: "Seljendur sem sjá um þessa pöntun geta séð netfangið þitt og nafn eða símanúmer sem þú slærð inn.",
    order_summary: "Yfirlit pöntunar",
    bill_unavailable: "Ekki tókst að reikna út heildarupphæðina.",
    retry_bill: "Reyna aftur",
    title: "Innkaupakerra",
    total_price: "Heildarupphæð",
    shipping: "Flutningskostnaður",
    free_shipping: "Ókeypis sendingarkostnaður",
    shipping_not_pay: "Ekki innifalið",
    total_discount: "Heildarafsláttur",
    customer_club: "Meðlimur viðskiptavinaklúbbsins",
    customer_club_discount: "Félagsmannaafsláttur",
    final_price: "Lokagreiðsla",
    lead_time: "Undirbúningstími",
    lead_time_unit: "Klukkutími",
    receive_time: "Æskilegur afhendingartími",
    select_time: "Veldu Afhendingartími",
    no_select_time: "Eins fljótt og hægt er",
    transportation_type: "Sendingartegund",
    days_input: "Afhendingardagar",
    days_input_label: "Dagar",
    days_input_no_data: "Veldu að minnsta kosti einn dag",
    time_input: "Sendingartími",
    time_input_label: "Afhending kl",
    time_input_label_no_data: "Veldu að minnsta kosti eitt tímabil",
    support_cod: "Staðgreiðsla við afhendingu",
    not_support_cod: "Ekki hægt að borga á staðnum!",
    final_confirm_action: "Endanleg pöntunarstaðfesting",
    pay_and_complete_action: "Borgaðu núna",
    pre_confirm_service: "Sendu beiðni",
    cross_selling_discount: "Söfnunarafsláttur",

    errors: {
      no_address: "Veldu heimilisfangið sem þú vilt að pöntunin þín verði send til.",
      no_phone: "Sláðu inn tengiliðanúmer til að samræma móttöku vöru.",
      select_billing_country: "Veldu reikningsland þitt",
      select_billing_state: "Veldu skattsvæði þitt",
    },
    same_billing_address: "Innheimtuupplýsingar þær sömu og upplýsingar um viðtakanda",
    invoice_recipient: "Viðtakandi reiknings",
    same_billing_address_desc:
      "Innheimtuheimilisfangið er það sama og sendingarheimilisfangið.",
    custom_billing_info: "Mismunandi innheimtuupplýsingar",
    custom_billing_info_desc:
      "Þú getur slegið inn skattnúmerið þitt og stillt annað heimilisfang fyrir innheimtu.",
    basket_empty: "Karfan er tóm",
    browse_products: "Halda áfram að versla",
    extra_shipping_count: "Þú færð {count} pakka.",
    select_location_error:
      "Finndu móttökustað sendingarinnar á kortinu og smelltu á vísirinn á miðju kortinu til að ákvarða nákvæmlega heimilisfang viðtakandans.",

    billing_business_desc: "Það er viðskiptareikningur með skattnúmeri.",
    billing_personal_desc: "Það er persónulegur reikningur.",
    business_vat: {
      enter_details: "Sláðu inn reikningsupplýsingar",
      street_address: "Götuheiti og húsnúmer",
      number_hint: "Hafðu landsforskeytið með fyrir staðfestingu á VSK-númeri í ESB.",
      verification_details:
        "Við staðfestingu eru VSK-númerið þitt og fyrirtækjaupplýsingar sendar í upplýsingaskiptakerfi ESB um virðisaukaskatt (VIES).",
      verify: "Staðfesta VSK-númer",
      complete_details: "Sláðu inn skráð heiti fyrirtækisins og fullt heimilisfang reiknings til að staðfesta.",
      verified: "VSK-númer og fyrirtækjaupplýsingar staðfest. Almennar skattareglur gilda um þessa pöntun.",
      reverse_charge: "VSK staðfestur. Öfug skattskylda gildir um gjaldgengar vörur í þessari pöntun.",
      invalid: "Ekki tókst að staðfesta VSK-númerið. Athugaðu númerið og landið. Almennar skattareglur gilda.",
      unavailable: "Staðfesting VSK-númera er ekki tiltæk í augnablikinu. Almennar skattareglur gilda.",
      identity_unconfirmed: "VIES gat ekki staðfest þessar fyrirtækjaupplýsingar. Athugaðu skráð heiti og heimilisfang. Almennar skattareglur gilda.",
      not_eligible: "Þessi pöntun uppfyllir ekki skilyrði fyrir staðfestingu á VSK-númeri í ESB. Almennar skattareglur gilda.",
      save_failed: "Ekki tókst að vista breytingar á reikningsupplýsingum.",
      retry_save: "Reyna að vista aftur",
    },
    removed_items: {
      title: "Ekki með í þessari pöntun",
      hint: "Þú getur samt keypt aðrar vörur í körfunni. Ef staðsetningin eða heimilisfangið er rangt skaltu leiðrétta það og varan birtist aftur í körfunni.",
    },

    no_billing_title: "Engin innheimta",
    no_billing_desc: "Skildu heimilisfang innheimtu eftir autt.",

    can_pay_cod_message:"Þú getur greitt þessa pöntun með reiðufé við afhendingu.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Klukkutími",
    count_input: "Telja",
    edit_add_ons: "Breyta viðbótum",

    price_changed: "Verð hefur breyst. nýtt verð:",
    offer: "Fáðu {count}x vöru með {percent}% afslátt",
    offer_free: "Fáðu {count}x ókeypis",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Heimilisföngin mín",
    subtitle:"Skoðaðu vistuð heimilisföng þín hér og bættu auðveldlega við nýju.",
    new_action: "Nýtt heimilisfang",
    receiver: "Viðtakandi",
    address: "Heimilisfang",
    building_no: "númeraplata",
    building_unit: "eining",
    postcode: "Póstnúmer",
    tel: "Sími",
    description: "Athugið",

    map: {
      title: "Heimilisföngin mín",
      confirm: "Skráning heimilisfangs",
      address_type: "Heimilisfang",
      receptor_type: "Viðtakandi",
    },
    add_dialog: {
      title: "Nýtt heimilisfang nafn",
      message: "Sláðu inn titil fyrir nýtt heimilisfang.",
      address_name_input: "Heimilisfang (áskilið)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Skilabeiðnir",
    subtitle:"Skoðaðu skilabeiðnir þínar hér. Fyrir vörur með skilastefnu geturðu sent skilabeiðni á pöntunarsíðunni.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Óskalisti",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Athugasemdir mínar",
    first_post: "Fyrsta færslan",
    last_edit: "Síðasta breyting",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Gjafakortin mín",
    add_action: "Bæta við korti",
    add_card_dialog: {
      title: "Bæta við gjafakorti",
      message:
        "Sláðu inn kortanúmer og öryggiskóða. Gjafakorti verður bætt við reikninginn þinn.",
      card_number_input: "Kortanúmer",
      info: "Athugið: Þegar þú kaupir í versluninni verður þér sýndur kostur á að greiða með gjafakortum. Með því að velja þennan valkost verður upphæð endurhleðslustöðu þinnar dregin frá pöntunarupphæðinni.",
      add_action: "Kortaskráning",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Bera saman vöru",
    action_button: "Bera saman",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Engum vörum var bætt við samanburðarlistann.",
      price: "Verð",
      type: "Gerð",
      brand: "Merki",
      warranty: "Ábyrgð",
      variants_comparison: "Berðu saman vöruafbrigði",
      spec: "Tæknilýsing",
      pros: "Kostir",
      cons: "Gallar",
      user_review: "Athugasemdir notenda",
      rating: "Einkunn",
      rating_count: "Fjöldi umsagna",
      info: "Þú getur deilt þessari vörusamanburðartöflu með vinum þínum með því að senda eftirfarandi hlekk, eða nálgast hana síðar með því að vista þennan hlekk.",
      copy_action: "Afritaðu samanburðartengil",
      check_list: ["Já", "Hefur"],
      cross_list: ["Nei", "Hefur ekki"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Aðeins frumrit",
    only_has_discount: "Aðeins afsláttur",
    price_range: "Verðbil",
    brands: "Merki",
    main_shop_page: "Aðalsíða verslunar",
    home: "Heim",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Kæri {user}, þú hefur keypt þessa vöru. Hvað finnst þér um þessa vöru?",
    notification: {
      title: "Til hamingju",
      message: "Athugasemd þín hefur verið skráð.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blogg",
    add_new_blog: "Nýtt blogg",
    popular: "Vinsælt",
    topics: "Efni",
    suggestions: "Tillögur",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Um okkur",
    terms: "Notenda Skilmálar",
    privacy: "Friðhelgisstefna",
    contact_us: "Hafðu samband við okkur",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Hafðu samband við okkur form",
    name: "Nafn",
    email: "Tölvupóstur",
    phone: "Sími",
    message: "Skilaboð",
    notifications: {
      success: "Skilaboðin þín hafa verið send.",
    },
    submitted_title: "Þakka þér fyrir að hafa samband við okkur!",
    submitted_message:
      "Við þökkum tíma þinn í að hafa samband við okkur. Skilaboðin þín hafa verið móttekin og teymið okkar er að fara yfir það. Við munum svara eins fljótt og auðið er og þökkum þér fyrir þolinmæðina á þessum tíma. Áhugi þinn og endurgjöf eru okkur mikilvæg og við erum staðráðin í að veita þér bestu mögulegu stuðninginn.",
  },
  store_chat: {
    title: "Spjall",
    open_chat: "Spjallaðu við okkur",
    close: "Loka spjalli",
    write: "Skrifaðu skilaboð",
    photo: "Bæta við mynd",
    photo_sign_in: "Skráðu þig inn til að bæta við mynd",
    photo_invalid: "Veldu PNG-, JPEG- eða WebP-mynd, allt að 5 MB.",
    photo_label: "Mynd",
    remove_photo: "Fjarlægja mynd",
    emoji: "Tjákn",
    hello: "Hæ {name},",
    hello_guest: "Hæ,",
    help: "hvernig getum við aðstoðað?",
    open: "Opið núna",
    open_until: "Opið núna, til {time}",
    closed: "Lokað núna",
    closed_until: "Lokað, opnar aftur {time}",
    back_at: "Komum aftur {time}",
    day_time: "{day} kl. {time}",
    answer_minutes: "Svarar yfirleitt innan nokkurra mínútna",
    answer_hours: "Svarar yfirleitt innan klukkustundar | Svarar yfirleitt innan {count} klukkustunda",
    answer_days: "Svarar yfirleitt innan dags | Svarar yfirleitt innan {count} daga",
    answer_morning: "Við svörum að morgni",
    answer_open: "Við svörum þegar við opnum aftur",
    team: "{names} svarar hér | {names} svara hér",
    answered: "{name} hefur svarað þér",
    typing: "Er að skrifa…",
    from: "{name} hjá {shop}",
    about: "Um: {name}",
    this_product: "Þessi vara",
    order: "Pöntun {code}",
    quick: "Flýtisvör",
    conversations: "Samtölin þín",
    sign_in: "Skrá inn",
    sign_in_help: "Sjáðu samtölin þín og pantanir",
    fresh: "Nýtt samtal",
    start: "Hefja nýtt samtal",
    end: "Ljúka samtali",
    ended: "Samtali lauk: {day}",
    rate: "Hvernig stóðum við okkur?",
    rate_help: "{name} og teymið sjá einkunnina þína.",
    rate_help_team: "Teymið okkar sér einkunnina þína.",
    thanks: "Takk fyrir!",
    rate_1: "Slæmt",
    rate_2: "Lélegt",
    rate_3: "Í lagi",
    rate_4: "Gott",
    rate_5: "Frábært",
    where: "Hvert eigum við að svara?",
    where_help: "Svarið okkar kemur hér og í tölvupósti.",
    name: "Nafnið þitt",
    send_message: "Senda skilaboð",
    sent_title: "Skilaboð send",
    away: "Það er lokað núna. Svarið okkar kemur líka í tölvupósti.",
    away_until: "Það er lokað núna og við opnum aftur {time}. Svarið okkar kemur líka í tölvupósti.",
    sent: "Sent",
    not_sent: "Ekki sent",
    retry: "Reyna aftur",
    copy_code: "Afrita kóða",
    off: "afsláttur",
    use_in_cart: "Nota í körfu",
    used: "Notað í körfunni þinni",
    cart_empty: "Settu fyrst vöru í körfuna og notaðu svo þennan kóða.",
    from_price: "Frá {price}",
    up_to: "Allt að {price}",
    until: "til {date}",
    gift_card: "Gjafakort",
    gift_added: "Bætt við aðganginn þinn",
    gift_cards: "Skoða gjafakortin mín",
    in_cart: "Í körfunni þinni",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Staðfesting á greiðslu",
      payment_success: "Greiðsla lokið.",
      buy_title: "Kaupa",
      pay_by_giftcards: "Pöntun þín var greidd með gjafakorti.",
      free_order: "Pöntun þín er ókeypis.",
      pay_by_cod: "Pöntun þinni hefur verið bætt við sem staðgreiðslu.",
      pay_by_dir:
        "Pöntun þinni hefur verið bætt við. Nú geturðu greitt með beinni peningamillifærslu og síðan hlaðið upp greiðslukvittuninni á pöntunarsíðuna.",
      pay_title: "Greiðsla",
      qr_code_payment: "Greiðslu QR kóða heimilisfang búið til.",
      connecting_to_online_gateway: "Tengist greiðslugáttinni á netinu.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Hélst til byrjunar",
    title_between_start_end: "Hélst til enda",
    title_after_end: "Lokið",
    title_no_start_end: "Án tímabils!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Þú getur fengið eina gjöf fyrir hverja pöntun.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Velja afsláttarmiða",
    coupon_code: "Afsláttarkóði",
    add_coupon: "Bæta við afsláttarmiða",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Avókadóformið er ekki virkt!",
    last_update: "Síðasta uppfærsla:",
    step1:
      "1. Sláðu inn nafn og upplýsingar um vöruna sem þú vilt panta og smelltu á Bæta við hnappinn.",
    title_plc: "Sláðu inn heiti vörunnar.",
    description_plc: "Ertu með fleiri vörulýsingar?",
    link_plc: "Ertu með hlekk á vöruna?",
    image: "Vörumynd",
    image_msg: "Þú getur sent vörumyndina ef þörf krefur.",
    add_item: "Bæta við hlut",
    items_list: "Listi yfir umbeðnar vörur",
    currency_msg: "Þú verður að greiða upphæð þessarar pöntunar með þessum gjaldmiðli.",
    step2:
      "2. Eftir að hafa bætt við öllum hlutum sem óskað er eftir skaltu smella á hnappinn fyrir beiðni um pöntunarskoðun. Á þessu stigi munum við fara yfir pöntunina og láta þig vita um verðið. Með því að smella á þennan hlekk muntu geta séð verð og greiðslutengil.",
    order_action: "Pöntunarskráning",
    show_all: "Sýna allt",
    show_accepted: "Sýna staðfest atriði",
    last_orders: "Listi yfir nýlegar pantanir þínar",
    pending_status: "til athugunar",
    check_now: "Athugaðu pöntun",
    add_new_order: "Gerðu nýja pöntun",
    pay_online: "Borgaðu á netinu",
    pricing_not_completed_message:
      "Verið er að fara yfir pöntunina þína. Pöntunin þín verður skoðuð og verðlögð fljótlega og þú munt geta greitt pöntunina.",

    select_address_message:
      "Vinsamlegast sláðu inn heimilisfangið þitt og þá geturðu sent inn pöntunina.",

    delete_item_dialog: {
      title: "Fjarlægðu hlut úr innkaupakörfunni",
      message: "Viltu eyða þessu atriði úr körfunni?",
      action: "Já, eyða",
    },

    notifications: {
      order_success: "Pöntunin þín tókst.",
      delete_success: "Atriði eytt.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Pantanagerð",
    message:
      "Búðu til lista yfir vörur sem þú vilt kaupa með því að skanna vörukóðann.",

    currency_msg: "Gjaldmiðillinn sem þú vilt borga með.",
    order_action: "Greiðsla",
    add_new_order: "Ný pöntun",
    continue_order: "Halda áfram að panta",

    delete_item_dialog: {
      title: "Fjarlægðu hlut úr innkaupakörfunni",
      message: "Viltu eyða þessu atriði úr körfunni?",
      action: "Já, eyða",
    },
    notifications: {
      order_success: "Pöntunin þín tókst.",
      delete_success: "Atriði eytt.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Hladdu upp mynd af greiðslukvittun.",
    upload_payment_receipt_done:
      "✔ Þú hefur þegar hlaðið upp kvittunarmyndinni, bíddu eftir samþykki okkar. Ef þú þarft að breyta geturðu skipt út fyrri mynd fyrir nýja.",
    public_form_title: "Reikningsupplýsingar fyrir peningaflutning",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Minnislisti",
      message: "Tilgreindu titla verksins sem þú vilt vinna og láttu kaupandann vita hversu langt það er komið.",
    },
    booking: {
      title: "Bókun / pöntun",
      message: "Þessi pöntun verður afgreidd á tilteknum tíma, viðskiptavinur hefur valið æskilegt tímabil, ef þú vilt gera einhverjar breytingar á valnu tímabili, láttu viðskiptavininn vita.",

      selected_checkin: "Valin innritun af viðskiptavini",
      selected_checkout: "Valin brottför af viðskiptavini",
      change_days_question:
        "Þarftu að breyta á þeim dögum sem viðskiptavinurinn valdi?",
      show_calendar: "Sýna pöntunardagatal",
    },
    pricing: {
      title: "Verðlag",
      message: "Hvað kostar þú fyrir þessa þjónustu?",
    },
    subscription: {
      title: "Áskrift",
      message:
        "Þú getur valið áskriftartímabil með því að kaupa þessa þjónustu daglega. Láttu kaupandann vita ef þú vilt breyta sjálfgefnum gildum sem þú hefur þegar slegið inn.",
      duration: "Áskriftartímabil",
    },
    charge: {
      title: "Hleðsla",
      message:
        "Þú hefur tilgreint gjald fyrir þessa vöru. Þú getur breytt gjaldupphæðinni fyrir vöruna sem viðskiptavinurinn keypti.",
      charge: "Hleðsla",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Bíður eftir að athuga aðgang...",
    no_access_message:
      "Því miður hefur þú ekki aðgang að verslun okkar.<br/> Vinsamlegast hafðu samband við okkur.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Deildu pöntun",
    title: "Deildu þessari pöntun með öðrum.",
    message:
      "Þetta er öruggur hlekkur, deildu honum aðeins með þeim sem þú þekkir. Allir með þennan hlekk geta afritað pöntunina þína og séð valið heimilisfang. Það mun innihalda upplýsingar um núverandi körfu.",
    valid_period: "Þessi hlekkur rennur út eftir 48 klukkustundir.",
    import_order_action: "Innflutningspöntun",
    retrieve_dialog_title: "Sækja ytri pöntun",
    address_included: "Deildu körfuhlutum + heimilisfangi",
    address_excluded: "Deildu aðeins körfuhlutum",
    shared_cart_title: "Deilda karfan þín",
    shared_cart_help: "Farðu yfir þessar vörur og bættu þeim í körfuna þína þegar þér hentar.",
    shared_cart_quantity: "Magn: {count}",
    shared_cart_action: "Bæta í mína körfu",
    shared_cart_added: "Vörunum var bætt í körfuna þína",
    shared_cart_add_failed: "Ekki tókst að bæta vörunum við. Reyndu aftur.",
    shared_cart_unavailable: "Þessi körfutengill er ekki tiltækur. Biddu verslunina um að senda þér nýjan tengil.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Verð",
    inventory: "Birgðir",
    discount: "Afsláttur",
  },

  rating: {
    product_rating_message:
      "Þessi vara hefur fengið einkunnina {rate} af 5 stjörnum og metið af {rate_count} aðilum.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Kanna!",
      same_tags_subtitle: "Finndu fleiri merkileg tengd atriði.",
      same_category_subtitle: "Finndu fleiri merkileg atriði í þessum flokki.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Pantaðu {product} með",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Skoða verslun {vendor}",
  },

  login: {
    welcome: "Velkomin",
  },


};
