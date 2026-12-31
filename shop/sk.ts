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
    buy_in_store: "Kúpiť v obchode",
    buy_handoff: "Pokračujte do obchodu a dokončite nákup.",
    open_image: "Otvoriť obrázok produktu",
    select_media: "Vybrať médium {number}",
    previous_media: "Predchádzajúce médium",
    next_media: "Ďalšie médium",
    price_unavailable: "Cena nie je k dispozícii",
    price_unavailable_help: "Cena pre tento výber nie je k dispozícii. Aktuálnu cenu nájdete v obchode.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Veľmi zlé", "Chudobný", "Normálne", "Dobre", "Výborne"],

  /** @see SFooterSection **/
  footer: {
    map: "Mapa",
    email: "E-mail",
    phone: "Telefón",
    address: "Adresa",

    copyright:
      "Používanie obsahu iba na nekomerčné účely a s odkazom na zdroj (odkaz na {shop_title}). Všetky práva vyhradené pre {shop_title}.",
    powered_by: "Poháňaný",
    privacy: "Zásady ochrany osobných údajov",
    term_of_use: "Podmienky používania",
    shop_app_setting: "Nastavenie obchodu a GDPR",

    dialog_setting: {
      title: "Nastavenie aplikácií obchodu",
      app_list: "Zoznam aplikácií",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Vypredané",
    review_unit: "Preskúmanie",
    not_original: "Nie originál",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filter",
    native: {
      title: "Prihlásenie do aplikácie",
      message:
        "Táto aplikácia vyžaduje prístup k informáciám o vašom účte obchodu. To zahŕňa prístup k menu, kontaktnému číslu, adrese, e-mailu, histórii objednávok, objednávke a uverejňovaniu komentárov v tomto obchode.",
      message_bold:
        "Na vstup do tohto obchodu použite oficiálnu aplikáciu obchodu.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Triediť podľa",
    title_small: "Triediť podľa..",
    nothing: "nič",
    most_views: "Najviac zobrazení",
    most_likes: "Najpopulárnejší",
    most_recent: "Najnovšie",
    most_sell: "Najpredávanejší",
    cheapest: "Najlacnejšie",
    most_expensive: "Najdrahšie",
    only_available: "Dostupné",
    view_mode: {
      normal: "Normálne",
      grid: "Mriežka",
      list: "Zoznam",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "falošný",
    action: "Aukcia",
    compare_limit: "Limit 10 položiek",
    compare_add: "Pridať do porovnania",
    compare_be_in_list: "V porovnávacom zozname",

    type: "Typ",
    brand: "Značka",
    category: "Kategória",
    discount: "Zľava",
    track_price: "Sledovať cenu",
    waiting_for_auction: "Čakáte na aukciu?",
    inform_auction: "Povedzte mi o aukcii",
    return_in_days: "{days} dní na vrátenie záruky",
    support24h7: "Podpora 24 hodín 7 dní",
    support_normal: "Podpora pracovnej doby",
    original_guarantee: "Pôvodná záruka",
    cod_payment: "Podpora na dobierku",

    pros: "Výhody",
    cons: "Zápory",

    external_link: "Čítaj viac",
    notifications: {
      congratulation: "gratulujem",
      waiting_list_add_success:
        "O vydražení tohto produktu vás budeme informovať.",
      waiting_list_delete_success: "Odišli ste z čakacej listiny aukcie.",
    },

    offer_message: "Kúpte {min_quantity} a získajte zľavu {percent} % na tieto položky",
    up_to: "Až {per_order}x na objednávku",
    get_free: "ZÍSKAŤ ZADARMO",
    get_off: "ZÍSKAJTE ZĽAVU {percent} %.",
    select_a_vendor_message: "Vyberte dodávateľa.",
    product_description_header: "Predstavujeme {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Účtované množstvo · {count} {unit}",
    estimated_total: "Odhadovaná cena spolu",
    enter_area: "Zadajte šírku a dĺžku",
    enter_volume: "Zadajte šírku, dĺžku a výšku",
    check_dimensions: "Skontrolujte označené rozmery",
    minimum_size: "Minimum na účtovanie · {count} {unit}",
    invalid_dimension: "Zadajte {range} {unit}",
    min_dimension: "Aspoň {min} {unit}",
    max_dimension: "Najviac {max} {unit}",
    size_unavailable: "Táto veľkosť je mimo dostupného množstva. Skontrolujte rozmery.",
    update_size: "Aktualizovať veľkosť v košíku",
    waiting_for_availability: "Čaká sa na dostupnosť",
    inform_me_when_available: "Čakáš na toto?",
    pay_buy: "Zaplatiť a kúpiť",
    quantity: "počítať",
    quantity_in_basket: "Položky v košíku",
    count_unit: "X",
    remove: "Odstrániť",
    add_to_basket: "Pridať do košíka",
    buy: "Kúpiť",
    subscribe_now: "Odoberaj teraz",
    unsubscribe: "Zrušte odber",
    select_a_subscription_plan: "Najprv si vyberte plán!",
    manage_subscriptions: "Spravovať odbery",
    notifications: {
      inform_add_success: "Keď bude k dispozícii, dáme vám vedieť.",
      inform_remove_success: "Boli ste vyradení zo zoznamu čakateľov.",
    },
    zip_pin_input: "PSČ / PIN",
    zip_pin_not_available_msg: "Nie je dostupné v tejto lokalite!",
    zip_pin_placeholder: "Vyberte kód PSČ/PIN...",
    sales_location: "Odkiaľ nakupujete?",
    sales_location_country: "Krajina",
    sales_location_state: "Kraj alebo oblasť",
    sales_location_postal: "PSČ",
    sales_location_use: "Použiť toto miesto",
    sales_location_saved: "Miesto vybrané",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Preskúmanie",
    spec: "Špec",
    comments: "Komentáre",
    price: "cena",
    rate: "ohodnotiť",
    comment: "Komentujte",
    warranty: "Záruka",
    return_policy: "Pravidlá vrátenia",
    guide: "Sprievodca",
    shipping: "Doprava",
    related_products_title: "Súvisiace produkty",
    related_categories_title: "Objavte v zbierkach",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "História objednávok",
      profile: "Môj profil",
      favorites: "Obľúbené položky",
      gift_cards: "Darčekové poukážky",
      return_requests: "Vrátené objednávky",
      basket: "Nákupný vozík",
    },
    user_menu: {
      my_shops: "Moje obchody",
      go_to_admin: "Spravovať {shop_name}",
      exit_from: "Odhlásiť sa z obchodu {shop_name}",
      logout_failed: "Odhlásenie sa nepodarilo. Skúste to znova.",
      chips: "{chips} Čipy",
    },
    login_to_shop: "Prihláste sa do obchodu",
    login_to_shop_short: "Prihlásiť sa",
    item_in_basket_message: "{count} Táto položka je vo vašom košíku.",
    search_title: "Hľadať v obchode {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Košík",
    basket_is_empty: "Vaša karta je prázdna.",
    total_price: "Celkom",
    view_basket: "Váš košík",
    more: "Viac...",
    accept_and_pay: "Odhlásiť sa",
    items: "položky",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Odmietnuté",
    table: {
      code: "Objednávkový kód",
      reserved: "Dátum",
      delivery_state: "Stav doručenia",
      price: "Celková cena",
      status: "Stav platby",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Objednávkový kód",
      items: "Položky",
      reserved: "Dátum",
      delivery_state: "Najnovší stav",
      price: "Celková cena",
      status: "Stav platby",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Darčeková karta",
      comments: "Komentáre",
      favorites: "Obľúbené",
      return_requests: "Návraty",
      addresses: "Adresy",
      profile: "profilu",
      orders: "objednávky",
      wallets: "Peňaženky",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Moje peňaženky",
    subtitle: "Ak máte nárok a cashback program je aktívny, časť vašej objednávky bude pripísaná do vašej peňaženky. Tieto prostriedky môžete použiť pri ďalšom nákupe."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Zostatok mojej peňaženky",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "objednať",

    hero: {
      placed: "Objednané {date}",
      items: "{count} položka | Položky: {count}",
      track: "Sledovať zásielku",
      cancel_countdown: "Zostávajúci čas do zrušenia objednávky:",
      pay: { title: "Dokončite platbu", lead: "Vaša objednávka je uložená. Zaplaťte teraz a my ju odovzdáme predajcovi." },
      review: { title: "Objednávka prijatá", lead: "Predajca kontroluje vašu objednávku a čoskoro ju potvrdí." },
      confirmed: { title: "Objednávka potvrdená", lead: "Predajca potvrdil vašu objednávku a začne ju pripravovať." },
      preparing: { title: "Vaša objednávka sa pripravuje", lead: "Predajca pripravuje vašu objednávku." },
      sent: { title: "Je na ceste k vám", lead: "Vaša objednávka bola odoslaná. Sledujte ju pomocou údajov o zásielke nižšie." },
      pickup: { title: "Pripravené na vyzdvihnutie", lead: "Vaša objednávka na vás čaká na výdajnom mieste." },
      pickup_action: "Podrobnosti o vyzdvihnutí",
      delivered: {
        title: "Doručené",
        lead: "Vaša objednávka je dokončená. Ďakujeme za nákup.",
        lead_dated: "Vaša objednávka bola doručená {date}.",
        lead_return: "Položky s možnosťou vrátenia môžete vrátiť do {date}.",
      },
      cancelled: { title: "Objednávka zrušená", lead: "Táto objednávka bola zrušená." },
    },

    credit_notes: {
      title: "Dobropisy",
      invoice: "Pôvodná faktúra",
      issued: "Vystavené {date}",
      full: "Úplné vrátenie peňazí",
      partial: "Čiastočné vrátenie peňazí",
      preview: "Zobraziť PDF",
      preview_named: "Zobraziť PDF dobropisu {number}",
      download: "Stiahnuť PDF",
      download_named: "Stiahnuť PDF dobropisu {number}",
      unavailable: "Dobropisy sa nepodarilo načítať.",
      denied: "S týmto prístupom k objednávke nie sú dobropisy k dispozícii.",
      pdf_unavailable: "Toto PDF sa nepodarilo otvoriť. Skúste to znova.",
      retry: "Skúsiť znova",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Platba",
      payment_waiting: "Čakanie na platbu",
      payment_completed: "Zaplatené",
      table: {
        title: "Názov",
        amount: "Suma",
        description: "Popis",
      },
      total_payment: "Čiastka vyplatená",
      discount: "Zľava",
      discount_code: "Zľavový kód",
      delivery_fee: "Náklady na dopravu",
      delivery_fee_after: "Žiadna dodávka neplatí",

      total_price: "Celková cena položiek",
      total_items_discount: "Zľava na položky",
      total_price_after_offers: "Celkom po uplatnení ponúk",
      total_order_price_before_tax: "Celková cena pred zdanením",

      buyer_payment: "Suma platby kupujúceho",

      payment_is_in_require_capture_message:
        "Vašu platbu sme prijali, ale ešte nebola zaúčtovaná.",
      settle_the_earlier_bill_first: "Najprv vyrovnajte predchádzajúci účet!",
      total: "Spolu",
      invoice_pdf: "Stiahnuť faktúru (PDF)",
      details: "Podrobnosti platby",
      subscribed: "Predplatné je aktívne",
      unsubscribed: "Predplatné zrušené",
      not_paid_yet: "Zatiaľ nezaplatené",
      cash_review_pending: "Platbu v hotovosti overujeme",
      by_subscription: "Predplatným",
      portal: "Spravovať predplatné",
      portal_note: "História fakturácie, aktuálne tarify a uložené platobné metódy.",
    },
    billing: {
      title: "Fakturačné údaje",
      tax_id: "DIČ",
    },
    chat: {
      empty: "Máte otázky k tejto objednávke? Napíšte tu predajcovi.",
      placeholder: "Napíšte správu predajcovi",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Zákazník sa nedostavil",
      your_timezone: "Vaše časové pásmo",
      provider_time: "Čas poskytovateľa",
      add_to_calendar: "Pridať do kalendára",
      appointment_reminder: "Poslať mi e-mail hodinu pred stretnutím",
      title: "Priebeh služby",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Žiadosti o vrátenie",
    },
    files: {
      scan_note: "Stiahnuté súbory pred otvorením skontrolujte antivírusom.",
      count: "{count} súbor | Súbory: {count}",
      contact: "Kontaktovať obchod",
      paused: "Sťahovanie je pozastavené.",
      paused_until: "Sťahovanie je pozastavené do {date}.",
      paused_note: "Váš súbor je v bezpečí a objednávka zostáva vo vašom účte. Kontaktujte obchod.",
      paused_until_note: "Obchod má sťahovanie zatiaľ vyčerpané. Váš súbor je v bezpečí a objednávka zostáva vo vašom účte. Ak súbor potrebujete skôr, kontaktujte obchod.",
      paused_list_note: "Ak súbor potrebujete skôr, kontaktujte obchod.",
      gone: "Tento súbor už nie je dostupný.",
      gone_note: "Kontaktujte obchod. Objednávka aj doklad zostávajú vo vašom účte.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Odstúpenie od objednávky",
      withdrawn: "Od tejto objednávky ste odstúpili.",
      until: "Od tejto objednávky môžete odstúpiť do {date}.",
      expired: "Lehota na odstúpenie od tejto objednávky uplynula.",
      expired_on: "Lehota na odstúpenie od tejto objednávky skončila {date}.",
      no_auto_refund:
        "Pri tomto spôsobe platby nie je automatické vrátenie peňazí podporované. Kontaktujte predajcu.",
      action: "Odstúpiť od objednávky",
      confirm_title: "Potvrďte odstúpenie od objednávky",
      confirm_message:
        "Touto akciou požiadate o úplné automatické vrátenie zaplatenej sumy. Ak objednávka ešte nebola odoslaná, automaticky sa zruší.",
      confirm_check:
        "Potvrdzujem, že chcem od tejto objednávky odstúpiť a požiadať o vrátenie celej sumy.",
      confirm_action: "Potvrdiť odstúpenie",
      submitted: "Odstúpenie od objednávky bolo odoslané.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Doručenie",
      subtitle: "Informácie o kupujúcom",
      confirm_received_action: "Potvrďte príjem produktu",
      confirm_received_info:
        "Ak ste objednávku dostali, kliknite na tlačidlo potvrdenia. V prípade potreby budete môcť odoslať odporúčanie, ak dostanete potvrdenie.",
      confirm_title: "Prišla vám objednávka?",
      confirm_pickup_title: "Vyzdvihli ste si objednávku?",
      confirm_auto: "Inak sa objednávka automaticky dokončí {when}.",
      Recipient: "Príjemca",
      bill: "Faktúra",
      name: "názov",
      tel: "Telefón",
      email: "E-mail",
      country: "Krajina",
      state: "Štát",
      city: "Mesto",
      address: "Adresa",
      building_no: "Číslo budovy",
      unit_no: "Číslo jednotky",
      postal_code: "PSČ",
      description: "Popis",
      order_delivered: "Objednávka bola doručená.",
      delivery_time: "Dodacia lehota",
      tracking_code: "Sledovací kód",
      tracking_url: "Sledovacia webová adresa",
      copy: "Kopírovať",
      copied: "Skopírované",
      track_carrier: "Sledovať na webe prepravcu",
      delivered_on: "Doručené {date}.",
      picked_up_on: "Vyzdvihnuté {date}.",
      cancelled_before_ship:
        "Táto objednávka bola zrušená pred odoslaním. Nič nebude doručené.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Stav zásielky",
        pickup_title: "Stav vyzdvihnutia",
        carrier: "Odoslané cez",
        service: "Prepravná služba",
        courier: "Kuriér obchodu",
        store: "Doručenie obchodom",
        call_courier: "Zavolať kuriérovi",
        waiting: "Informácie o sledovaní sa tu zobrazia po odoslaní objednávky.",
        waiting_pickup:
          "Tu uvidíte, keď bude vaša objednávka pripravená na vyzdvihnutie.",
        placed: "Objednávka vytvorená",
        scheduled: "Vyzdvihnutie prepravcom naplánované",
        sent_service: "Odovzdané prepravcovi {carrier}",
        sent_courier: "Odovzdané kuriérovi",
        sent_store: "Odoslané obchodom {seller}",
        ready: "Pripravené na vyzdvihnutie",
        ready_note: "Vaša objednávka na vás čaká na výdajnom mieste.",
        transit: "Na ceste",
        transit_service:
          "Vašu zásielku prepravuje {carrier}. Nové záznamy prepravcu sa zobrazia tu.",
        transit_courier: "{carrier} je na ceste s vašou objednávkou.",
        transit_store:
          "{seller} doručuje túto objednávku vo vlastnej réžii. Tento spôsob nemá sledovanie v reálnom čase.",
        scan: "Aktualizácia od prepravcu",
        cod_paid: "Platba prijatá pri doručení",
        delivered: "Doručené",
        delivered_note: "Odovzdané príjemcovi",
        picked_up: "Vyzdvihnuté",
        picked_up_note: "Vyzdvihnuté na výdajnom mieste",
        returned: "Vrátené predajcovi",
        returned_note: "Zásielka bola odoslaná späť a nedorazila k vám.",
        canceled: "Zásielka zrušená",
        canceled_note: "Predajca alebo prepravca túto zásielku zrušil.",
        next_delivery: "Doručenie",
        next_pickup: "Vyzdvihnutie",
      },

      notifications: {
        confirm_delivery: "Vaša objednávka je potvrdená.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Záruka originality tovaru",
      return: "Návrat",
      return_item: "Vrátiť položku",
      customized: "Prispôsobené",
      waiting_confirm: "Čaká sa na potvrdenie tejto položky predajcom",
      returnable_until: "Možno vrátiť do {date}",
      return_requested: "Požiadané o vrátenie",
      view_request: "Zobraziť žiadosť",
      table: {
        product: "Meno Produktu",
        count: "počítať",
        unit_price: "Jednotková cena",
        total_price: "Celková cena",
        discount: "Zľava",
        final_price: "Konečná cena",
        returned: "Vrátený",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Návrat",
    count_input: "Počet vrátených položiek",
    count_input_message: "Koľko položiek vraciate?",
    reason_input: "Dôvod návratu",
    reason_input_message: "Vyberte dôvod vrátenia tejto položky.",
    note_input: "Popis",
    note_input_hint: "Popíšte dôvod vrátenia..",
    note_input_message:
      "V prípade potreby opíšte dôvod vrátenia tejto položky.",
    media_message:
      "Tu môžete nahrať obrázok, zvuk alebo video produktu, aby ste získali lepšiu podporu pre informácie o stave produktu. Výber súboru sa automaticky odošle a potvrdí.",
    video: "Video",
    voice: "Hlas",
    add_action: "Odoslať žiadosť o vrátenie",
    notifications: "Vaša žiadosť o vrátenie bola úspešne zaregistrovaná.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "objednať",
    info: {
      title: "Zakúpený virtuálny produkt",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Moje osobné údaje",
    name: "názov",
    email: "E-mail",
    tel: "Telefón",
    identity: "Overenie",
    success_kyc: "Overené KYC",
    no_kyc: "Žiadne KYC",
    club: "Používateľská úroveň",
    subscription: "Odber noviniek",
    leave_shop: "Opustite tento obchod a odstráňte úroveň všetkých zákazníkov",
    leave_shop_action: "Opustiť obchod",
    edit_personal_info: "Upraviť osobné údaje",
    leave_dialog: {
      title: "Opustiť obchod",
      message:
        "Zrušením odberu tohto obchodu sa neodstránia informácie a záznamy o vašej objednávke.",
      action: "Odísť",
    },
    notifications: {
      leave_success: "Opustiť obchod",
    },
    club_table: {
      discount: "Zľava",
      limit: "Obmedzenie",
      currency: "mena",
      free_shipping: "Doprava zdarma",
    },

    my_profile: {
      title: "Môj profil",
      subtitle: "Toto sú informácie môjho zákazníckeho profilu pre obchod.",
      edit_action: "Upraviť profil"
    },
    subscribe_status: {
      subscribed: "Som prihlásený na odber najnovších správ a akcií e-mailom.",
      unsubscribed: "Nie som prihlásený na odber správ ani akcií e-mailom."
    },
    my_club: {
      subtitle: "Moja úroveň klubu a jej výhody."
    },
    kyc: {
      subtitle: "Toto sú moje globálne identifikačné údaje."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Záloha za rezerváciu",
    deposit_preview: {
      now: "Záloha teraz",
      confirms: "Predajca potvrdí",
      manual: "Bez automatického strhnutia platby",
      later: "Platba po potvrdení",
      note: "Záloha sa odpočíta z celkovej sumy. Zvyšok zaplaťte na stránke objednávky.",
      refunds: "Vrátenie zálohy",
      rate: "{percent} % zo zálohy",
      kept: "Predajca si ponechá",
    },
    service_balance: "Doplatok po potvrdení predajcom",
    service_cancel_refund: "Vrátenie platby pri zrušení",
    service_no_show_refund: "Vrátenie platby pri nedostavení sa",
    service_other_refund: "Ostatné platby sa vracajú v plnej výške.",
    service_deposit_separate: "Služby vyžadujúce zálohu objednajte samostatne.",
    vendor_service_contact_notice: "Predajcovia, ktorí vybavujú túto objednávku, vidia váš e-mail a prípadne aj meno alebo telefónne číslo, ktoré zadáte.",
    order_summary: "Súhrn objednávky",
    bill_unavailable: "Celkovú sumu sa nepodarilo vypočítať.",
    retry_bill: "Skúsiť znova",
    title: "Nákupný vozík",
    total_price: "Celková suma",
    shipping: "Náklady na dopravu",
    free_shipping: "Doprava zdarma",
    shipping_not_pay: "Nezahŕňa",
    total_discount: "Celková zľava",
    customer_club: "Člen klientskeho klubu",
    customer_club_discount: "Členská zľava",
    final_price: "Konečná platba",
    lead_time: "Čas prípravy",
    lead_time_unit: "hodina",
    receive_time: "Preferovaný čas doručenia",
    select_time: "Vyberte Čas doručenia",
    no_select_time: "Čo najskôr",
    transportation_type: "Typ dopravy",
    days_input: "Dodacie dni",
    days_input_label: "Dni",
    days_input_no_data: "Vyberte aspoň jeden deň",
    time_input: "Dodacia lehota",
    time_input_label: "Doručenie o",
    time_input_label_no_data: "Vyberte aspoň jeden časový interval",
    support_cod: "Platba na dobierku",
    not_support_cod: "Nie je možné platiť na mieste!",
    final_confirm_action: "Konečné potvrdenie objednávky",
    pay_and_complete_action: "Zaplatiť teraz",
    pre_confirm_service: "Odoslať žiadosť",
    cross_selling_discount: "Zľava na odber",

    errors: {
      no_address: "Vyberte adresu, na ktorú chcete poslať objednávku.",
      no_phone: "Zadajte kontaktné číslo pre koordináciu príjmu tovaru.",
      select_billing_country: "Vyberte krajinu fakturácie",
      select_billing_state: "Vyberte svoju daňovú oblasť",
    },
    same_billing_address: "Fakturačné údaje sú rovnaké ako údaje o príjemcovi",
    invoice_recipient: "Príjemca faktúry",
    same_billing_address_desc:
      "Fakturačná adresa je totožná s dodacou adresou.",
    custom_billing_info: "Iné fakturačné údaje",
    custom_billing_info_desc:
      "Môžete zadať svoje DIČ a nastaviť inú fakturačnú adresu.",
    basket_empty: "Košík je prázdny",
    browse_products: "Pokračovať v nákupe",
    extra_shipping_count: "Dostanete {count} balíkov.",
    select_location_error:
      "Nájdite na mape miesto prijatia zásielky a kliknutím na ukazovateľ v strede mapy určíte presnú adresu príjemcu.",

    billing_business_desc: "Je to podnikateľský účet s daňovým číslom.",
    billing_personal_desc: "Je to osobný účet.",
    business_vat: {
      enter_details: "Zadajte fakturačné údaje",
      street_address: "Ulica a číslo",
      number_hint: "Na overenie IČ DPH v EÚ uveďte predponu krajiny.",
      verification_details:
        "Pri overení sa vaše IČ DPH a údaje o firme odošlú do systému výmeny informácií o DPH v EÚ (VIES).",
      verify: "Overiť IČ DPH",
      complete_details: "Na overenie zadajte registrovaný názov firmy a úplnú fakturačnú adresu.",
      verified: "IČ DPH a údaje o firme boli overené. Na túto objednávku sa vzťahujú štandardné daňové pravidlá.",
      reverse_charge: "IČ DPH overené. Na oprávnené položky tejto objednávky sa uplatní prenesenie daňovej povinnosti.",
      invalid: "IČ DPH sa nepodarilo overiť. Skontrolujte číslo a krajinu. Uplatnia sa štandardné daňové pravidlá.",
      unavailable: "Overenie IČ DPH je dočasne nedostupné. Uplatnia sa štandardné daňové pravidlá.",
      identity_unconfirmed: "Systém VIES tieto údaje o firme nepotvrdil. Skontrolujte registrovaný názov a adresu. Uplatnia sa štandardné daňové pravidlá.",
      not_eligible: "Táto objednávka nespĺňa podmienky na overenie IČ DPH v EÚ. Uplatnia sa štandardné daňové pravidlá.",
      save_failed: "Zmeny fakturačných údajov sa nepodarilo uložiť.",
      retry_save: "Skúsiť uložiť znova",
    },
    removed_items: {
      title: "Nie je súčasťou tejto objednávky",
      hint: "Zvyšok košíka si môžete aj tak kúpiť. Ak máte nesprávne zadané miesto alebo adresu, opravte ich a položka sa vráti do košíka.",
    },

    no_billing_title: "Žiadne účtovanie",
    no_billing_desc: "Ponechajte fakturačnú adresu prázdnu.",

    can_pay_cod_message:"Túto objednávku môžete zaplatiť v hotovosti pri doručení.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "X",
    lead_unit: "hodina",
    count_input: "počítať",
    edit_add_ons: "Upraviť doplnky",

    price_changed: "Cena sa zmenila. nová cena:",
    offer: "Získajte zľavu {count}x položky o {percent} %.",
    offer_free: "Získajte {count}x zadarmo",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Moje adresy",
    subtitle:"Tu si pozrite uložené adresy a jednoducho pridajte novú.",
    new_action: "Nová adresa",
    receiver: "Príjemca",
    address: "Adresa",
    building_no: "poznávacia značka",
    building_unit: "jednotka",
    postcode: "PSČ",
    tel: "Telefón",
    description: "Poznámka",

    map: {
      title: "Moje adresy",
      confirm: "Registrácia adresy",
      address_type: "Adresa",
      receptor_type: "Príjemca",
    },
    add_dialog: {
      title: "Názov novej adresy",
      message: "Zadajte názov pre novú adresu.",
      address_name_input: "Adresa (povinné)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Žiadosti o vrátenie",
    subtitle:"Tu si pozrite svoje žiadosti o vrátenie. Pri položkách s pravidlami vrátenia môžete odoslať žiadosť o vrátenie na stránke objednávky.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Zoznam želaní",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Moje komentáre",
    first_post: "Prvý príspevok",
    last_edit: "Posledná úprava",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Moje darčekové poukážky",
    add_action: "Pridať kartu",
    add_card_dialog: {
      title: "Pridať darčekovú kartu",
      message:
        "Zadajte číslo karty a bezpečnostný kód. Na váš účet bude pridaná darčeková karta.",
      card_number_input: "Číslo karty",
      info: "Poznámka: Pri nákupe v obchode sa vám zobrazí možnosť platby darčekovými kartami. Výberom tejto možnosti sa suma vášho zostatku dobitia odpočíta od sumy objednávky.",
      add_action: "Registrácia karty",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Porovnať produkt",
    action_button: "Porovnaj",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Do porovnávacieho zoznamu neboli pridané žiadne produkty.",
      price: "cena",
      type: "Typ",
      brand: "Značka",
      warranty: "Záruka",
      variants_comparison: "Porovnajte varianty produktov",
      spec: "Technické špecifikácie",
      pros: "Výhody",
      cons: "Zápory",
      user_review: "Komentáre používateľov",
      rating: "Hodnotenie",
      rating_count: "Počet recenzií",
      info: "Túto tabuľku porovnávania produktov môžete zdieľať so svojimi priateľmi odoslaním nasledujúceho odkazu alebo k nej získať prístup neskôr uložením tohto odkazu.",
      copy_action: "Kopírovať odkaz na porovnanie",
      check_list: ["Áno", "Má"],
      cross_list: ["nie", "nie"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Iba originály",
    only_has_discount: "Len zľavnené",
    price_range: "Cenové rozpätie",
    brands: "Značka",
    main_shop_page: "Hlavná stránka obchodu",
    home: "Domov",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Vážený {user}, zakúpili ste si tento produkt. Čo si myslíte o tomto produkte?",
    notification: {
      title: "gratulujem",
      message: "Váš komentár bol zaznamenaný.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blog",
    add_new_blog: "Nový blog",
    popular: "Populárne",
    topics: "Témy",
    suggestions: "Návrhy",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "O nás",
    terms: "Podmienky používania",
    privacy: "Zásady ochrany osobných údajov",
    contact_us: "Kontaktuj nás",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Kontaktný formulár",
    name: "názov",
    email: "E-mail",
    phone: "Telefón",
    message: "Správa",
    notifications: {
      success: "Vaša správa bola odoslaná.",
    },
    submitted_title: "Ďakujeme, že ste nás oslovili!",
    submitted_message:
      "Vážime si váš čas, ktorý ste nám venovali. Vaša správa bola prijatá a náš tím ju momentálne kontroluje. Odpovieme vám čo najskôr a ďakujeme vám za trpezlivosť počas tohto obdobia. Váš záujem a spätná väzba sú pre nás dôležité a sme odhodlaní poskytnúť vám tú najlepšiu možnú podporu.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Napíšte nám",
    close: "Zavrieť chat",
    write: "Napíšte správu",
    photo: "Pridať fotku",
    photo_sign_in: "Na pridanie fotky sa prihláste",
    photo_invalid: "Vyberte fotku PNG, JPEG alebo WebP do 5 MB.",
    photo_label: "Fotka",
    remove_photo: "Odstrániť fotku",
    emoji: "Emoji",
    hello: "Dobrý deň, {name},",
    hello_guest: "Dobrý deň,",
    help: "ako vám môžeme pomôcť?",
    open: "Teraz máme otvorené",
    open_until: "Teraz máme otvorené, do {time}",
    closed: "Teraz máme zatvorené",
    closed_until: "Zatvorené, otvárame: {time}",
    back_at: "Vrátime sa: {time}",
    day_time: "{day} o {time}",
    answer_minutes: "Zvyčajne odpovedáme do niekoľkých minút",
    answer_hours: "Zvyčajne odpovedáme do hodiny | Zvyčajne odpovedáme do {count} hodín",
    answer_days: "Zvyčajne odpovedáme do jedného dňa | Zvyčajne odpovedáme do {count} dní",
    answer_morning: "Odpovieme ráno",
    answer_open: "Odpovieme, keď znova otvoríme",
    team: "{names} tu odpovedá | {names} tu odpovedajú",
    answered: "Nová odpoveď od: {name}",
    typing: "Píše…",
    from: "{name}, {shop}",
    about: "Predmet: {name}",
    this_product: "Tento produkt",
    order: "Objednávka {code}",
    quick: "Rýchle odpovede",
    conversations: "Vaše konverzácie",
    sign_in: "Prihlásiť sa",
    sign_in_help: "Zobrazte si svoje konverzácie a objednávky",
    fresh: "Nová konverzácia",
    start: "Začať novú konverzáciu",
    end: "Ukončiť konverzáciu",
    ended: "Konverzácia ukončená: {day}",
    rate: "Ako sme si viedli?",
    rate_help: "Vaše hodnotenie uvidí {name} a tím.",
    rate_help_team: "Vaše hodnotenie uvidí náš tím.",
    thanks: "Ďakujeme!",
    rate_1: "Zlé",
    rate_2: "Slabé",
    rate_3: "Ujde to",
    rate_4: "Dobré",
    rate_5: "Skvelé",
    where: "Kam vám máme odpovedať?",
    where_help: "Odpoveď príde sem aj e-mailom.",
    name: "Vaše meno",
    send_message: "Odoslať správu",
    sent_title: "Správa odoslaná",
    away: "Teraz máme zatvorené. Odpoveď príde aj e-mailom.",
    away_until: "Teraz máme zatvorené, otvárame: {time}. Odpoveď príde aj e-mailom.",
    sent: "Odoslané",
    not_sent: "Neodoslané",
    retry: "Skúsiť znova",
    copy_code: "Kopírovať kód",
    off: "zľava",
    use_in_cart: "Použiť v košíku",
    used: "Použitý vo vašom košíku",
    cart_empty: "Najprv pridajte tovar do košíka a potom použite tento kód.",
    from_price: "Od {price}",
    up_to: "Až {price}",
    until: "do {date}",
    gift_card: "Darčeková karta",
    gift_added: "Pridaná do vášho účtu",
    gift_cards: "Moje darčekové karty",
    in_cart: "Vo vašom košíku",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Potvrdenie platby",
      payment_success: "Platba dokončená.",
      buy_title: "Kúpiť",
      pay_by_giftcards: "Vaša objednávka bola zaplatená darčekovou kartou.",
      free_order: "Vaša objednávka je bezplatná.",
      pay_by_cod: "Vaša objednávka bola pridaná ako dobierka.",
      pay_by_dir:
        "Vaša objednávka bola úspešne pridaná. Teraz môžete zaplatiť priamym prevodom peňazí a následne nahrať potvrdenie o platbe na stránku objednávky.",
      pay_title: "Platba",
      qr_code_payment: "Platobná adresa QR kódu bola vytvorená.",
      connecting_to_online_gateway: "Pripojenie k online platobnej bráne.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Zostalo na začiatok",
    title_between_start_end: "Zostalo do konca",
    title_after_end: "Dokončené",
    title_no_start_end: "Bez časového obdobia!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Ku každej objednávke môžete dostať jeden darček.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Vybrať kupón",
    coupon_code: "Kód kupónu",
    add_coupon: "Pridať kupón",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Forma avokáda nie je povolená!",
    last_update: "Posledná aktualizácia:",
    step1:
      "1. Zadajte názov a podrobnosti o produkte, ktorý si chcete objednať, a kliknite na tlačidlo Pridať.",
    title_plc: "Zadajte názov produktu.",
    description_plc: "Máte viac popisov produktov?",
    link_plc: "Máte odkaz na produkt?",
    image: "Obrázok produktu",
    image_msg: "V prípade potreby môžete poslať obrázok produktu.",
    add_item: "Pridať položku",
    items_list: "Zoznam požadovaných produktov",
    currency_msg: "Sumu tejto objednávky musíte zaplatiť touto menou.",
    step2:
      "2. Po pridaní všetkých požadovaných položiek kliknite na tlačidlo žiadosti o kontrolu objednávky. V tejto fáze skontrolujeme objednávku a dáme vám vedieť o cene. Kliknutím na tento odkaz sa vám zobrazí cena a odkaz na platbu.",
    order_action: "Registrácia objednávky",
    show_all: "Ukázať všetko",
    show_accepted: "Zobraziť potvrdené položky",
    last_orders: "Zoznam vašich posledných objednávok",
    pending_status: "prebieha posudzovanie",
    check_now: "Skontrolujte objednávku",
    add_new_order: "Urobte novú objednávku",
    pay_online: "Plaťte online",
    pricing_not_completed_message:
      "Vaša objednávka sa kontroluje. Vaša objednávka bude čoskoro skontrolovaná a ocenená a vy budete môcť objednávku zaplatiť.",

    select_address_message:
      "Zadajte svoju adresu a potom môžete odoslať objednávku.",

    delete_item_dialog: {
      title: "Odstráňte položku z nákupného košíka",
      message: "Chcete odstrániť túto položku z košíka?",
      action: "Áno, vymazať",
    },

    notifications: {
      order_success: "Vaša objednávka bola úspešne odoslaná.",
      delete_success: "Položka bola odstránená.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Vytvorenie objednávky",
    message:
      "Vytvorte si zoznam produktov, ktoré chcete kúpiť naskenovaním kódu produktu.",

    currency_msg: "Mena, ktorou chcete platiť.",
    order_action: "Platba",
    add_new_order: "Nová objednávka",
    continue_order: "Pokračovať v objednávke",

    delete_item_dialog: {
      title: "Odstráňte položku z nákupného košíka",
      message: "Chcete odstrániť túto položku z košíka?",
      action: "Áno, vymazať",
    },
    notifications: {
      order_success: "Vaša objednávka bola úspešne odoslaná.",
      delete_success: "Položka bola odstránená.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Nahrajte obrázok potvrdenia o platbe.",
    upload_payment_receipt_done:
      "✔ Obrázok účtenky ste už nahrali, počkajte na naše schválenie. Ak potrebujete zmenu, predchádzajúci obrázok môžete nahradiť novým.",
    public_form_title: "Informácie o účte na prevod peňazí",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Zoznam úloh",
      message: "Zadajte názvy práce, ktorú chcete vykonať, a dajte kupujúcemu vedieť, ako ďaleko pokročila.",
    },
    booking: {
      title: "Rezervácia / Rezervácia",
      message: "Táto objednávka bude spracovaná v určenom čase, zákazník si vybral požadované obdobie, ak chcete vo vybranom období vykonať nejaké zmeny, dajte zákazníkovi vedieť.",

      selected_checkin: "Check-in vybraný zákazníkom",
      selected_checkout: "Odhlásenie vybrané zákazníkom",
      change_days_question:
        "Potrebujete zmeniť počas zákazníkom vybraných dní?",
      show_calendar: "Zobraziť Kalendár objednávok",
    },
    pricing: {
      title: "Stanovenie cien",
      message: "Koľko si účtujete za túto službu?",
    },
    subscription: {
      title: "Predplatné",
      message:
        "Obdobie predplatného si môžete zvoliť zakúpením tejto služby na dennej báze. Informujte kupujúceho, ak chcete zmeniť predvolené hodnoty, ktoré ste už zadali.",
      duration: "Obdobie predplatného",
    },
    charge: {
      title: "Nabite",
      message:
        "Zadali ste poplatok za túto položku. Môžete zmeniť výšku poplatku za položku zakúpenú zákazníkom.",
      charge: "Nabite",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Čaká sa na kontrolu prístupu...",
    no_access_message:
      "Bohužiaľ nemáte prístup do nášho obchodu.<br/> Prosím kontaktuj nás.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Zdieľať objednávku",
    title: "Zdieľajte túto objednávku s ostatnými.",
    message:
      "Je to bezpečný odkaz, zdieľajte ho iba s tými, ktorých poznáte. Každý s týmto odkazom môže duplikovať vašu objednávku a zobraziť vybranú adresu. Bude obsahovať informácie o vašom aktuálnom košíku.",
    valid_period: "Platnosť tohto odkazu vyprší po 48 hodinách.",
    import_order_action: "Importovať objednávku",
    retrieve_dialog_title: "Získať externú objednávku",
    address_included: "Zdieľať položky košíka + adresa",
    address_excluded: "Zdieľať iba položky košíka",
    shared_cart_title: "Váš zdieľaný košík",
    shared_cart_help: "Pozrite si tieto produkty a keď budete pripravení, pridajte ich do košíka.",
    shared_cart_quantity: "Množstvo: {count}",
    shared_cart_action: "Pridať do môjho košíka",
    shared_cart_added: "Položky boli pridané do košíka",
    shared_cart_add_failed: "Položky sa nepodarilo pridať. Skúste to znova.",
    shared_cart_unavailable: "Tento odkaz na košík nie je dostupný. Požiadajte obchod o nový odkaz.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Ceny",
    inventory: "Inventár",
    discount: "Zľava",
  },

  rating: {
    product_rating_message:
      "Tento produkt získal hodnotenie {rate} z 5 hviezdičiek a ohodnotilo ho {rate_count} ľudí.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Preskúmajte!",
      same_tags_subtitle: "Nájdite ďalšie pozoruhodné súvisiace položky.",
      same_category_subtitle: "Ďalšie pozoruhodné položky nájdete v tejto kategórii.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Objednať {product} s",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Zobraziť obchod {vendor}",
  },

  login: {
    welcome: "Vitajte",
  },


};
