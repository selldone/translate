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
    buy_in_store: "Am Geschäft kafen",
    buy_handoff: "Gitt weider an de Geschäft, fir Ären Akaf ofzeschléissen.",
    open_image: "Produitsbild opmaachen",
    select_media: "Medium {number} auswielen",
    previous_media: "Viregt Medium",
    next_media: "Nächst Medium",
    price_unavailable: "Präis net verfügbar",
    price_unavailable_help: "De Präis fir dës Auswiel ass net verfügbar. Maacht de Geschäft op, fir den aktuelle Präis ze kontrolléieren.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Ganz aarm", "Aarmséileg", "Duerchschnëttlech", "Gutt", "exzellent"],

  /** @see SFooterSection **/
  footer: {
    map: "Kaart",
    email: "E-Mail",
    phone: "Telefon",
    address: "Adress",

    copyright:
      "D'Benotzung vum Inhalt nëmme fir net-kommerziell Zwecker a mat Referenz op d'Quell (Link mam {shop_title}). All Rechter reservéiert fir {shop_title}.",
    powered_by: "Bereetgestallt vun",
    privacy: "Privatsphär Politik",
    term_of_use: "Benotzungsconditiounen",
    shop_app_setting: "Buttek-Astellung & GDPR",

    dialog_setting: {
      title: "Astellung vun de Buttek-Applikatiounen",
      app_list: "Lëscht vun Uwendungen",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Ausverkaaft",
    review_unit: "Iwwerpréiwung",
    not_original: "Net original",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filteren",
    native: {
      title: "Umellung an der Applikatioun",
      message:
        "Dës App erfuerdert Zougang zu Äre Buttekkontoinformatioun. Dëst beinhalt Zougang zum Numm, Kontaktnummer, Adress, E-Mail, Bestellungsgeschicht, Bestellung a Post Kommentaren op dësem Geschäft.",
      message_bold:
        "Benotzt onbedéngt déi offiziell Buttek-App, fir an dëse Buttek eranzekommen.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Uerdnen no",
    title_small: "Uerdnen no..",
    nothing: "Näischt",
    most_views: "Meescht Meenung",
    most_likes: "Déi meescht populär",
    most_recent: "Neisten",
    most_sell: "Bestseller",
    cheapest: "Bëllegst",
    most_expensive: "Deiersten",
    only_available: "Verfügbar",
    view_mode: {
      normal: "Standard",
      grid: "Gitter",
      list: "Lëscht",
      insta: "Insta-Stil",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Fälschung",
    action: "Auktioun",
    compare_limit: "10 Elementer Limite",
    compare_add: "Füügt fir ze vergläichen",
    compare_be_in_list: "Am Verglach Lëscht",

    type: "Typ",
    brand: "Mark",
    category: "Kategorie",
    discount: "Remise",
    track_price: "Streck Präis",
    waiting_for_auction: "Waart op d'Auktioun?",
    inform_auction: "Sot mir iwwer Auktioun",
    return_in_days: "{days} Deeg Garantie Retour",
    support24h7: "Ënnerstëtzung 24 Stonnen 7 Deeg",
    support_normal: "Aarbechtszäit Ënnerstëtzung",
    original_guarantee: "Original Garantie",
    cod_payment: "Ënnerstëtzung fir Bezuelung bei Liwwerung",

    pros: "Virdeeler",
    cons: "Nodeeler",

    external_link: "Weiderliesen Méi",
    notifications: {
      congratulation: "Gratulatioun",
      waiting_list_add_success:
        "Mir informéieren Iech wann dëst Produkt op Auktioun ass.",
      waiting_list_delete_success: "Dir sidd aus der Auktiounswaardelëscht erausgaang.",
    },

    offer_message: "Kaaft {min_quantity} Kritt {percent}% Remise fir dës Artikelen",
    up_to: "Bis zu {per_order}x pro Bestellung",
    get_free: "GRATIS",
    get_off: "Kritt {percent}% Remise",
    select_a_vendor_message: "Wielt w.e.g. e Verkeefer.",
    product_description_header: "Aféierung {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Verrechent Quantitéit · {count} {unit}",
    estimated_total: "Geschate Gesamtbetrag",
    enter_area: "Breet a Längt aginn",
    enter_volume: "Breet, Längt an Héicht aginn",
    check_dimensions: "Kontrolléiert déi markéiert Moossen",
    minimum_size: "Mindestverrechnung · {count} {unit}",
    invalid_dimension: "Gitt {range} {unit} an",
    min_dimension: "Mindestens {min} {unit}",
    max_dimension: "Héchstens {max} {unit}",
    size_unavailable: "Dës Gréisst läit ausserhalb vun der verfügbarer Quantitéit. Kontrolléiert d'Moossen.",
    update_size: "Gréisst am Kuerf aktualiséieren",
    waiting_for_availability: "Waarden op Disponibilitéit",
    inform_me_when_available: "Waart op dëst?",
    pay_buy: "Bezuelen & Kafen",
    quantity: "Grof",
    quantity_in_basket: "Artikelen am Weenchen",
    count_unit: "x",
    remove: "Ewechzehuelen",
    add_to_basket: "An de Weenche leeën",
    buy: "Kafen",
    subscribe_now: "Abonnéiert Iech elo",
    unsubscribe: "Abonnéieren",
    select_a_subscription_plan: "Wielt als éischt e Plang!",
    manage_subscriptions: "Managen Abonnementer",
    notifications: {
      inform_add_success: "Mir soen Iech wann et verfügbar ass.",
      inform_remove_success: "Dir sidd aus der Waardelëscht geläscht.",
    },
    zip_pin_input: "Postleitzuel / PIN",
    zip_pin_not_available_msg: "Op dëser Plaz net verfügbar!",
    zip_pin_placeholder: "Postleitzuel/PIN-Code auswielen...",
    sales_location: "Vu wou aus kaaft Dir?",
    sales_location_country: "Land",
    sales_location_state: "Staat oder Regioun",
    sales_location_postal: "Postleitzuel",
    sales_location_use: "Dës Plaz benotzen",
    sales_location_saved: "Plaz ausgewielt",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Iwwerpréiwung",
    spec: "Spez",
    comments: "Kommentaren",
    price: "Präis",
    rate: "Taux",
    comment: "Kommentéieren",
    warranty: "Garantie",
    return_policy: "Reckgaberecht",
    guide: "Uleedung",
    shipping: "Liwwerung",
    related_products_title: "Zesummenhang Produiten",
    related_categories_title: "Entdeckt an Kollektiounen",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Bestellung Geschicht",
      profile: "Mäi Profil",
      favorites: "Léifsten Artikelen",
      gift_cards: "Cadeau Kaarte",
      return_requests: "Retour Commanden",
      basket: "Akaafsweenschen",
    },
    user_menu: {
      my_shops: "Meng Geschäfter",
      go_to_admin: "Verwalten {shop_name}",
      exit_from: "Ausloggen {shop_name}",
      logout_failed: "Ofmellen huet net geklappt. Probéiert w.e.g. nach eng Kéier.",
      chips: "{chips} Jetonen",
    },
    login_to_shop: "Am Buttek umellen",
    login_to_shop_short: "aloggen",
    item_in_basket_message: "{count} Dësen Artikel ass an Ärem Weenchen.",
    search_title: "Sichen am Buttek {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Weenchen",
    basket_is_empty: "Äre Weenchen ass eidel.",
    total_price: "Ganzen",
    view_basket: "Äre Weenchen",
    more: "Méi ...",
    accept_and_pay: "Ofmellen",
    items: "Artikel(en)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Refuséiert",
    table: {
      code: "Bestellung Code",
      reserved: "Datum",
      delivery_state: "Liwwerung Status",
      price: "Gesamtpräis",
      status: "Bezuelen Status",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Bestellung Code",
      items: "Artikelen",
      reserved: "Datum",
      delivery_state: "Neisten Status",
      price: "Gesamtpräis",
      status: "Bezuelen Status",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Geschenkkaart",
      comments: "Kommentaren",
      favorites: "Favoritten",
      return_requests: "Récksendungen",
      addresses: "Adressen",
      profile: "Profil",
      orders: "Bestellungen",
      wallets: "Portemonnaien",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Meng Portemonnaien",
    subtitle: "Wann Dir berechtegt sidd an e Cashback-Programm aktiv ass, gëtt en Deel vun Ärer Bestellung op Äre Portemonnaie gutgeschriwwen. Dir kënnt dës Mëttel beim nächste Kaf benotzen."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Saldo vu mengem Portemonnaie',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Uerdnung",

    hero: {
      placed: "Bestallt den {date}",
      items: "{count} Artikel | {count} Artikelen",
      track: "Pak verfollegen",
      cancel_countdown: "Zäit, déi bleift, ier dës Bestellung annuléiert gëtt:",
      pay: { title: "Bezuelung ofschléissen", lead: "Är Bestellung ass gespäichert. Bezuelt elo a mir schécken se un de Verkeefer." },
      review: { title: "Bestellung kritt", lead: "De Verkeefer kuckt Är Bestellung no a bestätegt se geschwënn." },
      confirmed: { title: "Bestellung bestätegt", lead: "De Verkeefer huet Är Bestellung bestätegt a fänkt elo mat der Virbereedung un." },
      preparing: { title: "Är Bestellung gëtt virbereet", lead: "De Verkeefer mécht Är Bestellung prett." },
      sent: { title: "Ënnerwee bei Iech", lead: "Är Bestellung gouf verschéckt. Verfollegt se mat den Trackingdetailer hei ënnen." },
      pickup: { title: "Prett fir ofzehuelen", lead: "Är Bestellung waart um Ofhuelpunkt op Iech." },
      pickup_action: "Detailer zum Ofhuelen",
      delivered: {
        title: "Geliwwert",
        lead: "Är Bestellung ass ofgeschloss. Merci fir Ären Akaf.",
        lead_dated: "Är Bestellung gouf den {date} geliwwert.",
        lead_return: "Berechtegt Artikele kënne bis den {date} retournéiert ginn.",
      },
      cancelled: { title: "Bestellung annuléiert", lead: "Dës Bestellung gouf annuléiert." },
    },

    credit_notes: {
      title: "Gutschrëften",
      invoice: "Original-Rechnung",
      issued: "Ausgestallt den {date}",
      full: "Komplett Réckerstattung",
      partial: "Deelweis Réckerstattung",
      preview: "PDF ukucken",
      preview_named: "PDF vun der Gutschrëft {number} ukucken",
      download: "PDF eroflueden",
      download_named: "PDF vun der Gutschrëft {number} eroflueden",
      unavailable: "D'Gutschrëfte konnten net geluede ginn.",
      denied: "Gutschrëfte si mat dësem Bestellungszougang net verfügbar.",
      pdf_unavailable: "Dëse PDF konnt net opgemaach ginn. Probéiert nach eng Kéier.",
      retry: "Nach eng Kéier probéieren",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Bezuelen",
      payment_waiting: "Op Bezuelung waarden",
      payment_completed: "Bezuelt",
      table: {
        title: "Titel",
        amount: "Betrag",
        description: "Beschreiwung",
      },
      total_payment: "Betrag bezuelt",
      discount: "Remise",
      discount_code: "Remise Code",
      delivery_fee: "Transportkäschten",
      delivery_fee_after: "Keng Liwwerung bezuelt",

      total_price: "Ganzen Artikel Präis",
      total_items_discount: "Artikelen Remise",
      total_price_after_offers: "Ganzen no Uwendung vun Offeren",
      total_order_price_before_tax: "Gesamtpräis virun der Steier",

      buyer_payment: "Keefer Bezuelen Betrag",

      payment_is_in_require_capture_message:
        "Mir hunn Är Bezuelung kritt, mee si gouf nach net agezunn.",
      settle_the_earlier_bill_first: "Begläicht als éischt déi viregt Rechnung!",
      total: "Gesamtbetrag",
      invoice_pdf: "Rechnung eroflueden (PDF)",
      details: "Bezuelungsdetailer",
      subscribed: "Abonnement aktiv",
      unsubscribed: "Abonnement gekënnegt",
      not_paid_yet: "Nach net bezuelt",
      cash_review_pending: "D’Bezuelung a Boergeld gëtt iwwerpréift",
      by_subscription: "Per Abonnement",
      portal: "Abonnement verwalten",
      portal_note: "Rechnungshistorique, aktuell Pläng a gespäichert Bezuelmethoden.",
    },
    billing: {
      title: "Rechnungsdetailer",
      tax_id: "Steiernummer",
    },
    chat: {
      empty: "Froen zu dëser Bestellung? Schreift dem Verkeefer hei.",
      placeholder: "Schreift dem Verkeefer e Message",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "De Client ass net komm",
      your_timezone: "Är Zäitzon",
      provider_time: "Zäit vum Ubidder",
      add_to_calendar: "An de Kalenner bäifügen",
      appointment_reminder: "Schéckt mir eng Stonn virum Rendez-vous eng E-Mail",
      title: "Fortschrëtt vum Service",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Retourufroen",
    },
    files: {
      scan_note: "Scannt erofgeluede Fichiere mat Ärem Antivirus, ier Dir se opmaacht.",
      count: "{count} Fichier | {count} Fichieren",
      contact: "De Buttek kontaktéieren",
      paused: "D’Downloads si pauséiert.",
      paused_until: "D’Downloads si bis den {date} pauséiert.",
      paused_note: "Äre Fichier ass sécher an Är Bestellung bleift an Ärem Kont. Kontaktéiert de Buttek.",
      paused_until_note: "D’Downloads vum Buttek si fir de Moment opgebraucht. Äre Fichier ass sécher an Är Bestellung bleift an Ärem Kont. Kontaktéiert de Buttek, wann Dir e Fichier méi fréi braucht.",
      paused_list_note: "Kontaktéiert de Buttek, wann Dir e Fichier méi fréi braucht.",
      gone: "Dëse Fichier ass net méi disponibel.",
      gone_note: "Kontaktéiert de Buttek. Är Bestellung an d’Quittung bleiwen an Ärem Kont.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Widderruff vun der Bestellung",
      withdrawn: "Dës Bestellung gouf widderruff.",
      until: "Dir kënnt dës Bestellung bis den {date} widderruffen.",
      expired: "D'Widderruffsfrist fir dës Bestellung ass ofgelaf.",
      expired_on: "D'Widderruffsfrist fir dës Bestellung ass den {date} ofgelaf.",
      no_auto_refund:
        "Fir dës Bezuelmethod gëtt keng automatesch Réckerstattung ënnerstëtzt. Kontaktéiert w.e.g. de Verkeefer.",
      action: "Bestellung widderruffen",
      confirm_title: "Widderruff vun der Bestellung bestätegen",
      confirm_message:
        "Mat dëser Aktioun gëtt eng komplett automatesch Réckerstattung vum bezuelte Betrag ugefrot. Wann d'Bestellung nach net verschéckt gouf, gëtt se automatesch annuléiert.",
      confirm_check:
        "Ech bestätegen, datt ech dës Bestellung widderruffen an eng komplett Réckerstattung ufroe wëll.",
      confirm_action: "Widderruff bestätegen",
      submitted: "De Widderruff vun der Bestellung gouf ofgeschéckt.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Liwwerung",
      subtitle: "Keefer Informatiounen",
      confirm_received_action: "Produitsempfang bestätegen",
      confirm_received_info:
        "Klickt op d'Confirmatiounsknäppchen wann Dir d'Bestellung kritt hutt. Wann néideg, kënnt Dir e Referral ofginn wann Dir eng Bestätegung kritt.",
      confirm_title: "Hutt Dir Är Bestellung kritt?",
      confirm_pickup_title: "Hutt Dir Är Bestellung ofgeholl?",
      confirm_auto: "Soss gëtt se automatesch {when} ofgeschloss.",
      Recipient: "Empfänger",
      bill: "Rechnung",
      name: "Numm",
      tel: "Telefon",
      email: "E-Mail",
      country: "Land",
      state: "Staat",
      city: "Stad",
      address: "Adress",
      building_no: "Gebai Zuel",
      unit_no: "Eenheet Zuel",
      postal_code: "Postleitzuel",
      description: "Beschreiwung",
      order_delivered: "D'Bestellung ass geliwwert ginn.",
      delivery_time: "Liwwerzäit",
      tracking_code: "Tracking Code",
      tracking_url: "Tracking URL",
      copy: "Kopéieren",
      copied: "Kopéiert",
      track_carrier: "Um Site vum Transporteur verfollegen",
      delivered_on: "Geliwwert den {date}.",
      picked_up_on: "Ofgeholl den {date}.",
      cancelled_before_ship:
        "Dës Bestellung gouf annuléiert, ier se verschéckt gouf. Et gëtt näischt geliwwert.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Versandupdates",
        pickup_title: "Ofhuelupdates",
        carrier: "Verschéckt mat",
        service: "Versandservice",
        courier: "Kurier vum Geschäft",
        store: "Liwwerung vum Geschäft",
        call_courier: "Kurier uruffen",
        waiting: "Trackingupdates erschéngen hei, soubal d'Bestellung verschéckt ass.",
        waiting_pickup:
          "Hei gesitt Dir, wann Är Bestellung prett fir ofzehuelen ass.",
        placed: "Bestellung opginn",
        scheduled: "Ofhuele vum Transporteur geplangt",
        sent_service: "Un {carrier} iwwerginn",
        sent_courier: "Dem Kurier iwwerginn",
        sent_store: "Verschéckt vun {seller}",
        ready: "Prett fir ofzehuelen",
        ready_note: "Är Bestellung waart um Ofhuelpunkt op Iech.",
        transit: "Ënnerwee",
        transit_service:
          "{carrier} transportéiert Äre Pak. Nei Scans vum Transporteur erschéngen hei.",
        transit_courier: "{carrier} ass mat Ärer Bestellung ënnerwee.",
        transit_store:
          "{seller} liwwert dës Bestellung selwer. Dës Method huet kee Live-Tracking.",
        scan: "Update vum Transporteur",
        cod_paid: "Bezuelung bei der Liwwerung kasséiert",
        delivered: "Geliwwert",
        delivered_note: "Dem Empfänger iwwerginn",
        picked_up: "Ofgeholl",
        picked_up_note: "Um Ofhuelpunkt ofgeholl",
        returned: "Un de Verkeefer zréckgeschéckt",
        returned_note: "De Pak gouf zréckgeschéckt an ass net bei Iech ukomm.",
        canceled: "Versand annuléiert",
        canceled_note: "De Verkeefer oder den Transporteur huet dëse Versand annuléiert.",
        next_delivery: "Liwwerung",
        next_pickup: "Ofhuelen",
      },

      notifications: {
        confirm_delivery: "Är Bestellung ass bestätegt.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garantie vun Originalitéit vun Wueren",
      return: "Retour",
      return_item: "Artikel retournéieren",
      customized: "Personaliséiert",
      waiting_confirm: "Waart op d'Bestätegung vum Verkeefer fir dësen Artikel",
      returnable_until: "Retour méiglech bis den {date}",
      return_requested: "Retour ugefrot",
      view_request: "Ufro ukucken",
      table: {
        product: "Produit Numm",
        count: "Grof",
        unit_price: "Eenzelpräis",
        total_price: "Gesamtpräis",
        discount: "Remise",
        final_price: "Finale Präis",
        returned: "Zréckkomm",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Retour",
    count_input: "Zuel vun zréck Elementer",
    count_input_message: "Wéivill Artikele gitt Dir zréck?",
    reason_input: "Grond fir Retour",
    reason_input_message: "Wielt de Grond fir dëst Element zréckzeginn.",
    note_input: "Beschreiwung",
    note_input_hint: "Beschreift de Grond fir de Retour ..",
    note_input_message:
      "Beschreift de Grond fir dësen Artikel zréckzekommen wann néideg.",
    media_message:
      "Dir kënnt Bild, Audio oder Video vum Produkt hei eroplueden fir besser Ënnerstëtzung fir Produktstatusinformatioun ze kréien. Wiel vun der Datei gëtt automatesch geschéckt a confirméiert.",
    video: "Videomaterial",
    voice: "Stëmm",
    add_action: "Schécken Retour Ufro",
    notifications: "Är Retour Ufro ass erfollegräich registréiert.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Uerdnung",
    info: {
      title: "Kaaft virtuellt Produkt",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Meng perséinlech Informatioun",
    name: "Numm",
    email: "E-Mail",
    tel: "Telefon",
    identity: "Authentifikatioun",
    success_kyc: "Verifizéiert KYC",
    no_kyc: "Keng KYC",
    club: "Benotzer Niveau",
    subscription: "News Abonnement",
    leave_shop: "Verloossen dëse Buttek an ewechzehuelen all Client Niveau",
    leave_shop_action: "Loosst Buttek",
    edit_personal_info: "Perséinlech Informatioun änneren",
    leave_dialog: {
      title: "Loosst Buttek",
      message:
        "Aschreiwung an dësem Buttek wäert Är Bestellung Informatiounen an records net läschen.",
      action: "Loosst",
    },
    notifications: {
      leave_success: "Loosst Buttek",
    },
    club_table: {
      discount: "Remise",
      limit: "Grenz",
      currency: "Währung",
      free_shipping: "Versand fräi",
    },

    my_profile: {
      title: "Mäi Profil",
      subtitle: "Dëst sinn meng Clienteprofilinformatioune fir de Buttek.",
      edit_action: "Profil änneren"
    },
    subscribe_status: {
      subscribed: "Ech sinn ugemellt, fir déi lescht Neiegkeeten a Promotiounen per E-Mail ze kréien.",
      unsubscribed: "Ech sinn net ugemellt, fir Neiegkeeten oder Promotiounen per E-Mail ze kréien."
    },
    my_club: {
      subtitle: "Mäi Clubniveau a seng Virdeeler."
    },
    kyc: {
      subtitle: "Dëst sinn meng global Identifikatiounsinformatiounen."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Acompte fir d’Reservatioun",
    deposit_preview: {
      now: "Acompte elo",
      confirms: "De Verkeefer bestätegt",
      manual: "Keng automatesch Ofbuchung",
      later: "No der Bestätegung bezuelen",
      note: "Den Acompte gëtt vum Gesamtbetrag ofgezunn. Bezuelt de Rescht op der Säit vun Ärer Bestellung.",
      refunds: "Remboursement vum Acompte",
      rate: "{percent} % vun Ärem Acompte",
      kept: "De Verkeefer behält",
    },
    service_balance: "Reschtbetrag no der Bestätegung vum Verkeefer",
    service_cancel_refund: "Remboursement bei Annulatioun",
    service_no_show_refund: "Remboursement wann Dir net kommt",
    service_other_refund: "All aner Bezuelunge gi komplett rembourséiert.",
    service_deposit_separate: "Bestellt Servicer, déi en Acompte erfuerderen, separat.",
    vendor_service_contact_notice: "D’Verkeefer, déi dës Bestellung verschaffen, kënnen Är E-Mail-Adress an den Numm oder d’Telefonsnummer gesinn, déi Dir agitt.",
    order_summary: "Iwwersiicht vun der Bestellung",
    bill_unavailable: "Mir konnten Äre Gesamtbetrag net berechnen.",
    retry_bill: "Nach eng Kéier probéieren",
    title: "Akaafsweenschen",
    total_price: "Gesamtbetrag",
    shipping: "Transportkäschten",
    free_shipping: "Versand fräi",
    shipping_not_pay: "Net abegraff",
    total_discount: "Gesamtremise",
    customer_club: "Clientsklub-Member",
    customer_club_discount: "Member Remise",
    final_price: "Finale Bezuelen",
    lead_time: "Virbereedung Zäit",
    lead_time_unit: "Stonn",
    receive_time: "Preferenze Liwwerzäit",
    select_time: "Wielt d'Liwwerzäit",
    no_select_time: "Sou séier wéi méiglech",
    transportation_type: "Versand Typ",
    days_input: "Liwwerung Deeg",
    days_input_label: "Deeg",
    days_input_no_data: "Wielt op d'mannst een Dag",
    time_input: "Liwwerzäit",
    time_input_label: "Liwwerung um",
    time_input_label_no_data: "Wielt op d'mannst een Zäitintervall",
    support_cod: "Barbezuelung bei Liwwerung",
    not_support_cod: "Kann net lokal bezuelen!",
    final_confirm_action: "Finale Commande Bestätegung",
    pay_and_complete_action: "Elo bezuelen",
    pre_confirm_service: "Ufro ofginn",
    cross_selling_discount: "Kollektioun Remise",

    errors: {
      no_address: "Wielt d'Adress op déi Dir wëllt datt Är Bestellung geschéckt gëtt.",
      no_phone: "Gitt eng Kontaktnummer fir d'Empfang vu Wueren ze koordinéieren.",
      select_billing_country: "Wielt Äert Rechnungsland",
      select_billing_state: "Wielt Är Steierregioun",
    },
    same_billing_address: "Rechnungsinfo d'selwecht wéi Empfängerinformatioun",
    invoice_recipient: "Rechnungsempfänger",
    same_billing_address_desc:
      "D'Rechnungsadress ass d'selwecht wéi d'Versandadress.",
    custom_billing_info: "Verschidde Rechnungsinformatiounen",
    custom_billing_info_desc:
      "Dir kënnt Är TAX Nummer aginn an eng aner Adress fir Rechnung setzen.",
    basket_empty: "Kuerf ass eidel",
    browse_products: "Weider akafen",
    extra_shipping_count: "Dir kritt {count} Packagen.",
    select_location_error:
      "Fannt d'Plaz vun der Empfang vun der Sendung op der Kaart a klickt op den Indikator an der Mëtt vun der Kaart fir déi exakt Adress vum Empfänger ze bestëmmen.",

    billing_business_desc: "Et ass e Business Kont mat enger TAX Zuel.",
    billing_personal_desc: "Et ass e perséinleche Kont.",
    business_vat: {
      enter_details: "Rechnungsdetailer aginn",
      street_address: "Strooss an Hausnummer",
      number_hint: "Fir d'EU-TVA-Verifikatioun gitt de Landprefix mat an.",
      verification_details:
        "Bei der Verifikatioun ginn Är TVA-Nummer an Är Firmendetailer un den EU-System fir den Austausch vun TVA-Informatiounen (VIES) geschéckt.",
      verify: "TVA-Nummer verifizéieren",
      complete_details: "Gitt de registréierten Numm vun Ärer Firma an déi komplett Rechnungsadress an, fir ze verifizéieren.",
      verified: "TVA-Nummer a Firmendetailer verifizéiert. Fir dës Bestellung gëllen déi normal Steierreegelen.",
      reverse_charge: "TVA verifizéiert. Fir berechtegt Artikelen an dëser Bestellung gëllt d'Ëmkéier vun der Steierschold (Reverse Charge).",
      invalid: "D'TVA-Nummer konnt net validéiert ginn. Kontrolléiert d'Nummer an d'Land. Déi normal Steierreegele gëllen.",
      unavailable: "D'TVA-Verifikatioun ass temporär net verfügbar. Déi normal Steierreegele gëllen.",
      identity_unconfirmed: "VIES konnt dës Firmendetailer net bestätegen. Kontrolléiert de registréierten Numm an d'Adress. Déi normal Steierreegele gëllen.",
      not_eligible: "Dës Bestellung ass net berechtegt fir d'EU-TVA-Verifikatioun. Déi normal Steierreegele gëllen.",
      save_failed: "Är Rechnungsännerunge konnten net gespäichert ginn.",
      retry_save: "Nach eng Kéier späicheren",
    },
    removed_items: {
      title: "Net an dëser Bestellung abegraff",
      hint: "Dir kënnt de Rescht vun Ärem Kuerf ëmmer nach kafen. Wann Är Plaz oder Adress net stëmmt, korrigéiert se, an den Artikel kënnt zréck an de Kuerf.",
    },

    no_billing_title: "Keng Rechnung",
    no_billing_desc: "Loosst d'Rechnungsadress eidel.",

    can_pay_cod_message:"Dir kënnt dës Bestellung bar bei der Liwwerung bezuelen.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Stonn",
    count_input: "Grof",
    edit_add_ons: "Zousätz änneren",

    price_changed: "Präis huet geännert. neie Präis:",
    offer: "Kritt {count}x Artikel mat {percent}% Rabatt",
    offer_free: "Kritt {count}x gratis",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Meng Adressen",
    subtitle:"Kuckt Är gespäichert Adressen hei a füügt einfach eng nei dobäi.",
    new_action: "Nei Adress",
    receiver: "Empfänger",
    address: "Adress",
    building_no: "Nummereschëld",
    building_unit: "Eenheet",
    postcode: "Postleitzuel",
    tel: "Telefon",
    description: "Notiz",

    map: {
      title: "Meng Adressen",
      confirm: "Adress Aschreiwung",
      address_type: "Adress",
      receptor_type: "Empfänger",
    },
    add_dialog: {
      title: "Neien Adress Numm",
      message: "Gitt en Titel fir eng nei Adress.",
      address_name_input: "Adress (obligatoresch)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Retour Demanden",
    subtitle:"Kuckt Är Retourufroe hei. Fir Artikelen mat enger Retourpolitik kënnt Dir op der Bestellungssäit eng Retourufro ofginn.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Wonsch",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Meng Kommentaren",
    first_post: "Éischte Post",
    last_edit: "Lescht Ännerung",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Meng Kaddoskaarten",
    add_action: "Kaart dobäisetzen",
    add_card_dialog: {
      title: "Dobäizemaachen Cadeau Kaart",
      message:
        "Gitt d'Kaartnummer a Sécherheetscode un. Eng Geschenkkaart gëtt op Äre Kont bäigefüügt.",
      card_number_input: "Kaart Zuel",
      info: "Notiz: Wann Dir aus dem Geschäft kaaft, kritt Dir d'Optioun fir mat Kaddoskaarten ze bezuelen. Andeems Dir dës Optioun auswielt, gëtt de Betrag vun Ärem Opluedsaldo vum Bestellungsbetrag ofgezunn.",
      add_action: "Kaddo-Bong aschreiwen",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Vergläichen Produit",
    action_button: "Vergläichen",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Keng Produkter goufen op d'Vergläichslëscht bäigefüügt.",
      price: "Präis",
      type: "Typ",
      brand: "Mark",
      warranty: "Garantie",
      variants_comparison: "Vergläichen Produit Varianten",
      spec: "Technesch Spezifikatioune",
      pros: "Virdeeler",
      cons: "Nodeeler",
      user_review: "Benotzer Kommentaren",
      rating: "Bewäertung",
      rating_count: "Zuel vun Rezensiounen",
      info: "Dir kënnt dës Produktvergleichtabelle mat Äre Frënn deelen andeems Dir de folgende Link schéckt, oder gitt spéider Zougang andeems Dir dëse Link späichert.",
      copy_action: "Kopéiert Verglach Link",
      check_list: ["Jo", "Huet"],
      cross_list: ["Nee", "Huet net"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Nëmmen Originaler",
    only_has_discount: "Nëmmen reduzéiert",
    price_range: "Präis Gamme",
    brands: "Mark",
    main_shop_page: "Haaptsäit vum Buttek",
    home: "Doheem",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Léif {user}, Dir hutt dëst Produkt kaaft. Wat mengt Dir iwwer dëst Produkt?",
    notification: {
      title: "Gratulatioun",
      message: "Äre Kommentar gouf opgeholl.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Artikelen",
    add_new_blog: "Neien Artikel",
    popular: "Populär",
    topics: "Themen",
    suggestions: "Virschléi",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Iwwert ons",
    terms: "Benotzungsconditiounen",
    privacy: "Privatsphär Politik",
    contact_us: "Kontaktéiert eis",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Kontaktéiert eis Form",
    name: "Numm",
    email: "E-Mail",
    phone: "Telefon",
    message: "Noriicht",
    notifications: {
      success: "Är Noriicht gouf geschéckt.",
    },
    submitted_title: "Merci datt Dir un eis komm sidd!",
    submitted_message:
      "Mir schätzen Är Zäit fir eis ze kontaktéieren. Är Noriicht gouf empfaangen an eist Team iwwerpréift se de Moment. Mir äntweren esou séier wéi méiglech a soen Iech Merci fir Är Gedold an dëser Zäit. Ären Interessi a Feedback si wichteg fir eis, a mir engagéiere eis, Iech déi bescht méiglech Ënnerstëtzung ze bidden.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Chat mat eis",
    close: "Chat zoumaachen",
    write: "Schreift eng Noriicht",
    photo: "Foto derbäisetzen",
    photo_sign_in: "Mellt Iech un, fir eng Foto derbäizesetzen",
    photo_invalid: "Wielt eng PNG-, JPEG- oder WebP-Foto bis 5 MB.",
    photo_label: "Foto",
    remove_photo: "Foto ewechhuelen",
    emoji: "Emoji",
    hello: "Moien {name},",
    hello_guest: "Moien,",
    help: "wéi kënne mir hëllefen?",
    open: "Elo op",
    open_until: "Elo op, bis {time}",
    closed: "Elo zou",
    closed_until: "Zou, nees op vun {time} un",
    back_at: "Zeréck vun {time} un",
    day_time: "{day} um {time}",
    answer_minutes: "Äntwert normalerweis bannent e puer Minutten",
    answer_hours: "Äntwert normalerweis bannent enger Stonn | Äntwert normalerweis bannent {count} Stonnen",
    answer_days: "Äntwert normalerweis bannent engem Dag | Äntwert normalerweis bannent {count} Deeg",
    answer_morning: "Mir äntwere moies",
    answer_open: "Mir äntweren, wa mir nees op sinn",
    team: "{names} äntwert hei | {names} äntweren hei",
    answered: "{name} huet Iech geäntwert",
    typing: "Schreift…",
    from: "{name} vu {shop}",
    about: "Iwwer {name}",
    this_product: "Dëse Produit",
    order: "Bestellung {code}",
    quick: "Séier Äntwerten",
    conversations: "Är Gespréicher",
    sign_in: "Umellen",
    sign_in_help: "Kuckt Är Gespréicher a Bestellungen",
    fresh: "Neit Gespréich",
    start: "En neit Gespréich ufänken",
    end: "Gespréich ofschléissen",
    ended: "Gespréich ofgeschloss: {day}",
    rate: "Wéi ware mir?",
    rate_help: "{name} an d'Team gesinn Är Bewäertung.",
    rate_help_team: "Eist Team gesäit Är Bewäertung.",
    thanks: "Merci!",
    rate_1: "Schlecht",
    rate_2: "Mëttelméisseg",
    rate_3: "An der Rei",
    rate_4: "Gutt",
    rate_5: "Super",
    where: "Wouhin solle mir äntweren?",
    where_help: "Eis Äntwert kënnt hei a per E-Mail.",
    name: "Ären Numm",
    send_message: "Noriicht schécken",
    sent_title: "Noriicht geschéckt",
    away: "Mir hunn elo zou. Eis Äntwert kënnt och per E-Mail.",
    away_until: "Mir hunn elo zou a maachen nees op: {time}. Eis Äntwert kënnt och per E-Mail.",
    sent: "Geschéckt",
    not_sent: "Net geschéckt",
    retry: "Nach eng Kéier probéieren",
    copy_code: "Code kopéieren",
    off: "Remise",
    use_in_cart: "An der Weenche benotzen",
    used: "An Ärer Weenche benotzt",
    cart_empty: "Leet fir d'éischt en Artikel an d'Weenchen a benotzt dann dëse Code.",
    from_price: "Vun {price} un",
    up_to: "Bis zu {price}",
    until: "bis {date}",
    gift_card: "Geschenkkaart",
    gift_added: "Op Äre Kont derbäigesat",
    gift_cards: "Meng Geschenkkaarte kucken",
    in_cart: "An Ärer Weenchen",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Bezuelen Bestätegung",
      payment_success: "Bezuelung fäerdeg.",
      buy_title: "Kafen",
      pay_by_giftcards: "Är Bestellung gouf mat enger Geschenkkaart bezuelt.",
      free_order: "Är Bestellung ass gratis.",
      pay_by_cod: "Är Bestellung gouf als boer op Liwwerung bäigefüügt.",
      pay_by_dir:
        "Är Bestellung gouf erfollegräich dobäigesat. Elo kënnt Dir mat direktem Suen Transfert bezuelen an dann de Bezuelen Empfang op der Bestellung Säit eropluede.",
      pay_title: "Bezuelen",
      qr_code_payment: "Bezuelen QR Code Adress erstallt.",
      connecting_to_online_gateway: "Uschloss un den Online Bezuelungspaart.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Bleift bis un den Ufank",
    title_between_start_end: "Bleift bis zum Schluss",
    title_after_end: "Fäerdeg",
    title_no_start_end: "Ouni Zäit!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Dir kënnt e Kaddo pro Bestellung kréien.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Coupon auswielen",
    coupon_code: "Bong-Code",
    add_coupon: "Bong derbäisetzen",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "D'Avocado-Form ass net aktivéiert!",
    last_update: "Lescht Aktualiséierung:",
    step1:
      "1. Gitt den Numm an d'Detailer vum Produkt deen Dir wëllt bestellen a klickt op de Knäppchen derbäi.",
    title_plc: "Gitt den Numm vum Produkt un.",
    description_plc: "Hutt Dir méi Produktbeschreiwungen?",
    link_plc: "Hutt Dir e Link op de Produit?",
    image: "Produit Bild",
    image_msg: "Dir kënnt d'Produktbild schécken wann néideg.",
    add_item: "Artikel dobäisetzen",
    items_list: "Lëscht vun ugefrote Produiten",
    currency_msg: "Dir musst de Betrag vun dëser Bestellung mat dëser Währung bezuelen.",
    step2:
      "2. Nodeems Dir all déi gewënscht Elementer bäigefüügt hutt, klickt op d'Bestellungsrevisiounsufro Knäppchen. Op dëser Etapp wäerte mir d'Bestellung iwwerpréiwen an Iech iwwer de Präis wëssen. Andeems Dir op dëse Link klickt, kënnt Dir de Präis a Bezuelungslink gesinn.",
    order_action: "Uerdnung Aschreiwung",
    show_all: "Alles weisen",
    show_accepted: "Bestätegt Artikelen uweisen",
    last_orders: "Lëscht vun Äre rezent Commanden",
    pending_status: "an Iwwerpréiwung",
    check_now: "Bestellung kontrolléieren",
    add_new_order: "Maacht nei Bestellung",
    pay_online: "Bezuelen online",
    pricing_not_completed_message:
      "Är Bestellung gëtt iwwerpréift. Är Bestellung gëtt geschwënn iwwerpréift a geprägt an Dir kënnt d'Bestellung bezuelen.",

    select_address_message:
      "Gitt weg Är Adress, an da kënnt Dir d'Bestellung ofginn.",

    delete_item_dialog: {
      title: "Ewechzehuelen Artikel aus dem Shopping Weenchen",
      message: "Wëllt Dir dësen Artikel aus dem Weenchen läschen?",
      action: "Jo, läschen",
    },

    notifications: {
      order_success: "Är Bestellung gouf erfollegräich gemaach.",
      delete_success: "Element geläscht.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Uerdnung Kreatioun",
    message:
      "Erstellt d'Lëscht vun de Produkter déi Dir wëllt kafen andeems Dir de Produktcode scannt.",

    currency_msg: "Der Währung Dir wëllt bezuelen mat.",
    order_action: "Bezuelen",
    add_new_order: "Nei Uerdnung",
    continue_order: "Bestellung weider",

    delete_item_dialog: {
      title: "Ewechzehuelen Artikel aus dem Shopping Weenchen",
      message: "Wëllt Dir dësen Artikel aus dem Weenchen läschen?",
      action: "Jo, läschen",
    },
    notifications: {
      order_success: "Är Bestellung gouf erfollegräich gemaach.",
      delete_success: "Element geläscht.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Eroplueden Bild vun der Bezuelen Empfang.",
    upload_payment_receipt_done:
      "✔ Dir hutt d'Quittungsbild scho eropgelueden, waart op eis Zoustëmmung. Wann Dir musst änneren, kënnt Dir dat viregt Bild mat engem neien ersetzen.",
    public_form_title: "Kont Informatiounen fir Suen Transfert",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "To-do Lëscht",
      message: "Gitt d'Titele vun der Aarbecht déi Dir maache wëllt a loosst de Keefer wëssen wéi wäit et fortgeschratt ass.",
    },
    booking: {
      title: "Reservatioun / Reservatioun",
      message: "Dës Bestellung gëtt zu enger spezifizéierter Zäit veraarbecht, de Client huet déi gewënscht Period ausgewielt, wann Dir Ännerunge wëllt an der gewielter Period maachen, lass de Client wëssen.",

      selected_checkin: "Ausgewielten Check-in vum Client",
      selected_checkout: "Ausgewielten Ofschloss vum Client",
      change_days_question:
        "Muss Dir während de Client ausgewielt Deeg änneren?",
      show_calendar: "Kalenner vun de Bestellunge weisen",
    },
    pricing: {
      title: "Präisser",
      message: "Wéi vill kascht Dir fir dëse Service?",
    },
    subscription: {
      title: "Abonnement",
      message:
        "Dir kënnt d'Abonnementsperiod wielen andeems Dir dëse Service all Dag kaaft. Loosst de Keefer wëssen ob Dir d'Standardwäerter wëllt änneren, déi Dir scho aginn hutt.",
      duration: "Abonnement Period",
    },
    charge: {
      title: "Belaaschtung",
      message:
        "Dir hutt eng Belaaschtung fir dësen Artikel uginn. Dir kënnt de Betrag vun der Belaaschtung fir den Artikel änneren, deen de Client kaaft huet.",
      charge: "Belaaschtung",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Waart op den Zougang ze kontrolléieren ...",
    no_access_message:
      "Leider hutt Dir keen Zougang zu eisem Buttek.<br/> Weg Kontakt eis.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Bestellung deelen",
    title: "Deelt dës Bestellung mat aneren.",
    message:
      "Et ass e séchere Link, deelt et nëmmen mat deenen Dir kennt. Jiddereen mat dësem Link kann Är Bestellung duplizéieren an déi gewielte Adress gesinn. Et wäert Informatiounen iwwer Ären aktuelle Weenchen enthalen.",
    valid_period: "Dëse Link leeft no 48 Stonnen aus.",
    import_order_action: "Bestellung importéieren",
    retrieve_dialog_title: "Recuperéieren extern Uerdnung",
    address_included: "Deelen Kuerf Artikelen + Adress",
    address_excluded: "Deelt nëmmen Kuerfartikelen",
    shared_cart_title: "Äre gedeelte Kuerf",
    shared_cart_help: "Kuckt Iech dës Produiten un a setzt se an Äre Kuerf, wann Dir prett sidd.",
    shared_cart_quantity: "Quantitéit: {count}",
    shared_cart_action: "A mäi Kuerf setzen",
    shared_cart_added: "Artikelen an Äre Kuerf gesat",
    shared_cart_add_failed: "D'Artikele konnten net derbäigesat ginn. Probéiert w.e.g. nach eng Kéier.",
    shared_cart_unavailable: "Dëse Kuerf-Link ass net verfügbar. Frot de Geschäft, Iech en neie Link ze schécken.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Präisser",
    inventory: "Inventar",
    discount: "Remise",
  },

  rating: {
    product_rating_message:
      "Dëst Produkt huet eng Bewäertung vun {rate} vu 5 Stäre kritt a vun {rate_count} Leit bewäert.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Entdeckt!",
      same_tags_subtitle: "Fannt méi bemierkenswäert Zesummenhang Elementer.",
      same_category_subtitle: "Fannt méi bemierkenswäert Elementer an dëser Kategorie.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product} zesumme mat bestellen",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Buttek vu {vendor} kucken",
  },

  login: {
    welcome: "Wëllkomm",
  },


};
