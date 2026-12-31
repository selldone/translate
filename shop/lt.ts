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
    buy_in_store: "Pirkti parduotuvėje",
    buy_handoff: "Tęskite parduotuvėje, kad užbaigtumėte pirkimą.",
    open_image: "Atidaryti prekės nuotrauką",
    select_media: "Pasirinkti mediją {number}",
    previous_media: "Ankstesnė medija",
    next_media: "Kita medija",
    price_unavailable: "Kaina nepasiekiama",
    price_unavailable_help: "Šio pasirinkimo kaina nepasiekiama. Atidarykite parduotuvę ir patikrinkite dabartinę kainą.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Labai prastas", "Vargšas", "Normalus", "Gerai", "Puikiai"],

  /** @see SFooterSection **/
  footer: {
    map: "Žemėlapis",
    email: "El. paštas",
    phone: "Telefonas",
    address: "Adresas",

    copyright:
      "Turinys naudojamas tik nekomerciniais tikslais ir nurodant šaltinį (nuoroda į {shop_title}). Visos teisės saugomos {shop_title}.",
    powered_by: "Maitinamas",
    privacy: "Privatumo politika",
    term_of_use: "Naudojimo sąlygos",
    shop_app_setting: "Parduotuvės nustatymas ir GDPR",

    dialog_setting: {
      title: "Parduotuvės programų nustatymas",
      app_list: "Programų sąrašas",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Išparduota",
    review_unit: "Apžvalga",
    not_original: "Ne originalus",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filtras",
    native: {
      title: "Programos prisijungimas",
      message:
        "Šiai programai reikalinga prieiga prie parduotuvės paskyros informacijos. Tai apima prieigą prie vardo, kontaktinio numerio, adreso, el. pašto, užsakymų istorijos, užsakymų ir komentarų apie šią parduotuvę paskelbimo.",
      message_bold:
        "Norėdami patekti į šią parduotuvę, būtinai naudokite oficialią parduotuvės programą.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Rūšiuoti pagal",
    title_small: "Rūšiuoti pagal..",
    nothing: "Nieko",
    most_views: "Dauguma peržiūrų",
    most_likes: "Populiariausias",
    most_recent: "Naujausias",
    most_sell: "Geriausiai parduodamas",
    cheapest: "Pigiausias",
    most_expensive: "Brangiausia",
    only_available: "Yra",
    view_mode: {
      normal: "Normalus",
      grid: "Tinklelis",
      list: "Sąrašas",
      insta: "Insta stilius",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Netikras",
    action: "Aukcionas",
    compare_limit: "10 prekių limitas",
    compare_add: "Pridėti prie palyginimo",
    compare_be_in_list: "Palyginimo sąraše",

    type: "Tipas",
    brand: "Prekės ženklas",
    category: "Kategorija",
    discount: "Nuolaida",
    track_price: "Stebėti kainą",
    waiting_for_auction: "Lauki aukciono?",
    inform_auction: "Papasakok apie aukcioną",
    return_in_days: "{days} dienų garantijos grąžinimas",
    support24h7: "Palaikymas 24 valandas 7 dienas",
    support_normal: "Pagalba darbo valandomis",
    original_guarantee: "Originali garantija",
    cod_payment: "Pagalba grynaisiais pristatymo metu",

    pros: "Argumentai \"už\"",
    cons: "Minusai",

    external_link: "Skaityti daugiau",
    notifications: {
      congratulation: "Sveikinu",
      waiting_list_add_success:
        "Mes jus informuosime, kai šis produktas bus parduodamas aukcione.",
      waiting_list_delete_success: "Jūs išėjote iš aukciono laukiančiųjų sąrašo.",
    },

    offer_message: "Pirkite {min_quantity} Gaukite {percent} % nuolaidą šioms prekėms",
    up_to: "Iki {per_order} x už užsakymą",
    get_free: "IŠSIVADUOTI",
    get_off: "GAUTI {percent} % NUOLAIDA",
    select_a_vendor_message: "Pasirinkite pardavėją.",
    product_description_header: "Pristatome {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Apmokestinamas kiekis · {count} {unit}",
    estimated_total: "Numatoma bendra suma",
    enter_area: "Įveskite plotį ir ilgį",
    enter_volume: "Įveskite plotį, ilgį ir aukštį",
    check_dimensions: "Patikrinkite pažymėtus matmenis",
    minimum_size: "Minimalus apmokestinamas kiekis · {count} {unit}",
    invalid_dimension: "Įveskite {range} {unit}",
    min_dimension: "Ne mažiau kaip {min} {unit}",
    max_dimension: "Ne daugiau kaip {max} {unit}",
    size_unavailable: "Šis dydis nepatenka į galimo kiekio ribas. Patikrinkite matmenis.",
    update_size: "Atnaujinti dydį krepšelyje",
    waiting_for_availability: "Laukiama laisvumo",
    inform_me_when_available: "Lauki šito?",
    pay_buy: "Mokėkite ir pirkite",
    quantity: "Suskaičiuoti",
    quantity_in_basket: "Prekės krepšelyje",
    count_unit: "x",
    remove: "Pašalinti",
    add_to_basket: "Į krepšelį",
    buy: "Pirkti",
    subscribe_now: "Prenumeruokite Dabar",
    unsubscribe: "Atsisakyti prenumeratos",
    select_a_subscription_plan: "Pirmiausia pasirinkite planą!",
    manage_subscriptions: "Tvarkyti prenumeratas",
    notifications: {
      inform_add_success: "Informuosime, kai jis bus pasiekiamas.",
      inform_remove_success: "Jūs buvote pašalintas iš laukiančiųjų sąrašo.",
    },
    zip_pin_input: "Pašto kodas / PIN",
    zip_pin_not_available_msg: "Šioje vietoje nepasiekiama!",
    zip_pin_placeholder: "Pasirinkite pašto/PIN kodą...",
    sales_location: "Iš kur perkate?",
    sales_location_country: "Šalis",
    sales_location_state: "Apskritis arba regionas",
    sales_location_postal: "Pašto kodas",
    sales_location_use: "Naudoti šią vietą",
    sales_location_saved: "Vieta pasirinkta",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Apžvalga",
    spec: "Specifikacija",
    comments: "komentarai",
    price: "Kaina",
    rate: "Įvertink",
    comment: "komentuoti",
    warranty: "Garantija",
    return_policy: "Gražinimo politika",
    guide: "Vadovas",
    shipping: "Siuntimas",
    related_products_title: "Susiję produktai",
    related_categories_title: "Atraskite kolekcijose",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Užsakymų istorija",
      profile: "Mano profilis",
      favorites: "Mėgstamiausi daiktai",
      gift_cards: "Dovanų kuponai",
      return_requests: "Grąžinti užsakymai",
      basket: "Pirkinių krepšelis",
    },
    user_menu: {
      my_shops: "Mano parduotuvės",
      go_to_admin: "Tvarkyti {shop_name}",
      exit_from: "Atsijungti {shop_name}",
      logout_failed: "Nepavyko atsijungti. Bandykite dar kartą.",
      chips: "{chips} Traškučiai",
    },
    login_to_shop: "Prisijunkite prie parduotuvės",
    login_to_shop_short: "Prisijungti",
    item_in_basket_message: "{count} Ši prekė yra jūsų krepšelyje.",
    search_title: "Ieškoti parduotuvėje {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Krepšelis",
    basket_is_empty: "Jūsų krepšelis tuščias.",
    total_price: "Iš viso",
    view_basket: "Jūsų krepšelis",
    more: "Daugiau...",
    accept_and_pay: "Patikra",
    items: "Prekė (-ės)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Atstumtas",
    table: {
      code: "Užsakymo kodas",
      reserved: "Data",
      delivery_state: "Pristatymo būsena",
      price: "Visa kaina",
      status: "Mokėjimo būsena",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Užsakymo kodas",
      items: "Daiktai",
      reserved: "Data",
      delivery_state: "Naujausia būsena",
      price: "Visa kaina",
      status: "Mokėjimo būsena",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Dovanų kortelė",
      comments: "komentarai",
      favorites: "Mėgstamiausi",
      return_requests: "Grąžina",
      addresses: "Adresai",
      profile: "profilis",
      orders: "Užsakymai",
      wallets: "Piniginės",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Mano piniginės",
    subtitle: "Jei atitinkate sąlygas ir cashback programa aktyvi, dalis jūsų užsakymo bus įskaityta į piniginę. Šias lėšas galėsite panaudoti kitam pirkiniui."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Mano piniginės likutis',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Įsakymas",

    hero: {
      placed: "Pateiktas {date}",
      items: "{count} prekė | Prekių: {count}",
      track: "Sekti siuntą",
      cancel_countdown: "Liko laiko, kol šis užsakymas bus atšauktas:",
      pay: { title: "Užbaikite mokėjimą", lead: "Jūsų užsakymas išsaugotas. Sumokėkite dabar ir mes jį perduosime pardavėjui." },
      review: { title: "Užsakymas gautas", lead: "Pardavėjas peržiūri jūsų užsakymą ir netrukus jį patvirtins." },
      confirmed: { title: "Užsakymas patvirtintas", lead: "Pardavėjas patvirtino jūsų užsakymą ir pradės jį ruošti." },
      preparing: { title: "Jūsų užsakymas ruošiamas", lead: "Pardavėjas ruošia jūsų užsakymą." },
      sent: { title: "Jau keliauja pas jus", lead: "Jūsų užsakymas išsiųstas. Sekite jį pagal toliau pateiktą sekimo informaciją." },
      pickup: { title: "Paruoštas atsiimti", lead: "Jūsų užsakymas laukia atsiėmimo punkte." },
      pickup_action: "Atsiėmimo informacija",
      delivered: {
        title: "Pristatytas",
        lead: "Jūsų užsakymas įvykdytas. Dėkojame, kad pirkote.",
        lead_dated: "Jūsų užsakymas pristatytas {date}.",
        lead_return: "Tinkamas grąžinti prekes galima grąžinti iki {date}.",
      },
      cancelled: { title: "Užsakymas atšauktas", lead: "Šis užsakymas buvo atšauktas." },
    },

    credit_notes: {
      title: "Kreditinės sąskaitos",
      invoice: "Pradinė sąskaita faktūra",
      issued: "Išrašyta {date}",
      full: "Visiškas pinigų grąžinimas",
      partial: "Dalinis pinigų grąžinimas",
      preview: "Peržiūrėti PDF",
      preview_named: "Peržiūrėti kreditinės sąskaitos {number} PDF",
      download: "Atsisiųsti PDF",
      download_named: "Atsisiųsti kreditinės sąskaitos {number} PDF",
      unavailable: "Nepavyko įkelti kreditinių sąskaitų.",
      denied: "Su šia užsakymo prieiga kreditinės sąskaitos nepasiekiamos.",
      pdf_unavailable: "Nepavyko atidaryti šio PDF. Bandykite dar kartą.",
      retry: "Bandyti dar kartą",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Mokėjimas",
      payment_waiting: "Laukiama apmokėjimo",
      payment_completed: "Mokama",
      table: {
        title: "Pavadinimas",
        amount: "Suma",
        description: "apibūdinimas",
      },
      total_payment: "Sumokėta suma",
      discount: "Nuolaida",
      discount_code: "Nuolaidos kodas",
      delivery_fee: "Siuntimo kaina",
      delivery_fee_after: "Pristatymas neapmokėtas",

      total_price: "Bendra prekių kaina",
      total_items_discount: "Prekės Nuolaida",
      total_price_after_offers: "Iš viso pritaikius pasiūlymus",
      total_order_price_before_tax: "Bendra kaina neatskaičius mokesčių",

      buyer_payment: "Pirkėjo mokėjimo suma",

      payment_is_in_require_capture_message:
        "Gavome jūsų mokėjimą, bet jis dar nebuvo galutinai nuskaitytas.",
      settle_the_earlier_bill_first: "Pirmiausia apmokėkite ankstesnę sąskaitą!",
      total: "Iš viso",
      invoice_pdf: "Atsisiųsti sąskaitą faktūrą (PDF)",
      details: "Mokėjimo informacija",
      subscribed: "Prenumerata aktyvi",
      unsubscribed: "Prenumerata atšaukta",
      not_paid_yet: "Dar neapmokėta",
      cash_review_pending: "Mokėjimas grynaisiais tikrinamas",
      by_subscription: "Pagal prenumeratą",
      portal: "Tvarkyti prenumeratą",
      portal_note: "Mokėjimų istorija, dabartiniai planai ir išsaugoti mokėjimo būdai.",
    },
    billing: {
      title: "Atsiskaitymo duomenys",
      tax_id: "Mokesčių mokėtojo kodas",
    },
    chat: {
      empty: "Turite klausimų dėl šio užsakymo? Parašykite pardavėjui čia.",
      placeholder: "Parašykite žinutę pardavėjui",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Klientas neatvyko",
      your_timezone: "Jūsų laiko juosta",
      provider_time: "Paslaugos teikėjo laikas",
      add_to_calendar: "Pridėti prie kalendoriaus",
      appointment_reminder: "Atsiųsti el. laišką likus valandai iki susitikimo",
      title: "Paslaugos eiga",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Grąžinimo prašymai",
    },
    files: {
      scan_note: "Prieš atidarydami atsisiųstus failus, patikrinkite juos antivirusine programa.",
      count: "{count} failas | Failų: {count}",
      contact: "Susisiekti su parduotuve",
      paused: "Atsisiuntimai pristabdyti.",
      paused_until: "Atsisiuntimai pristabdyti iki {date}.",
      paused_note: "Jūsų failas saugus, o užsakymas lieka jūsų paskyroje. Susisiekite su parduotuve.",
      paused_until_note: "Parduotuvės atsisiuntimai kol kas išnaudoti. Jūsų failas saugus, o užsakymas lieka jūsų paskyroje. Jei failo reikia anksčiau, susisiekite su parduotuve.",
      paused_list_note: "Jei failo reikia anksčiau, susisiekite su parduotuve.",
      gone: "Šis failas nebepasiekiamas.",
      gone_note: "Susisiekite su parduotuve. Jūsų užsakymas ir jo kvitas lieka jūsų paskyroje.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Užsakymo atsisakymas",
      withdrawn: "Šio užsakymo atsisakyta.",
      until: "Šio užsakymo galite atsisakyti iki {date}.",
      expired: "Šio užsakymo atsisakymo laikotarpis baigėsi.",
      expired_on: "Šio užsakymo atsisakymo laikotarpis baigėsi {date}.",
      no_auto_refund:
        "Šiam mokėjimo būdui automatinis pinigų grąžinimas nepalaikomas. Susisiekite su pardavėju.",
      action: "Atsisakyti užsakymo",
      confirm_title: "Patvirtinkite užsakymo atsisakymą",
      confirm_message:
        "Šiuo veiksmu prašoma automatiškai grąžinti visą sumokėtą sumą. Jei užsakymas dar neišsiųstas, jis bus atšauktas automatiškai.",
      confirm_check:
        "Patvirtinu, kad noriu atsisakyti šio užsakymo ir prašau grąžinti visą sumą.",
      confirm_action: "Patvirtinti atsisakymą",
      submitted: "Užsakymo atsisakymas pateiktas.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Pristatymas",
      subtitle: "Pirkėjo informacija",
      confirm_received_action: "Patvirtinkite gaminio gavimą",
      confirm_received_info:
        "Spustelėkite patvirtinimo mygtuką, jei gavote užsakymą. Jei reikės, galėsite pateikti siuntimą, jei gausite patvirtinimą.",
      confirm_title: "Gavote užsakymą?",
      confirm_pickup_title: "Atsiėmėte užsakymą?",
      confirm_auto: "Kitu atveju jis bus užbaigtas automatiškai {when}.",
      Recipient: "Gavėjas",
      bill: "Sąskaita faktūra",
      name: "vardas",
      tel: "Telefonas",
      email: "El. paštas",
      country: "Šalis",
      state: "valstybė",
      city: "Miestas",
      address: "Adresas",
      building_no: "Pastato numeris",
      unit_no: "Vieneto numeris",
      postal_code: "Pašto indeksas",
      description: "apibūdinimas",
      order_delivered: "Užsakymas pristatytas.",
      delivery_time: "Pristatymo laikas",
      tracking_code: "Sekimo kodas",
      tracking_url: "Stebėjimo URL",
      copy: "Kopijuoti",
      copied: "Nukopijuota",
      track_carrier: "Sekti vežėjo svetainėje",
      delivered_on: "Pristatyta {date}.",
      picked_up_on: "Atsiimta {date}.",
      cancelled_before_ship:
        "Šis užsakymas buvo atšauktas prieš išsiuntimą. Niekas nebus pristatyta.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Siuntos naujienos",
        pickup_title: "Atsiėmimo naujienos",
        carrier: "Vežėjas",
        service: "Pristatymo paslauga",
        courier: "Parduotuvės kurjeris",
        store: "Parduotuvės pristatymas",
        call_courier: "Skambinti kurjeriui",
        waiting: "Sekimo naujienos atsiras čia, kai užsakymas bus išsiųstas.",
        waiting_pickup:
          "Čia matysite, kai jūsų užsakymas bus paruoštas atsiimti.",
        placed: "Užsakymas pateiktas",
        scheduled: "Suplanuotas vežėjo paėmimas",
        sent_service: "Perduota vežėjui {carrier}",
        sent_courier: "Perduota kurjeriui",
        sent_store: "Išsiuntė {seller}",
        ready: "Paruošta atsiimti",
        ready_note: "Jūsų užsakymas laukia atsiėmimo punkte.",
        transit: "Kelyje",
        transit_service:
          "{carrier} gabena jūsų siuntą. Nauji vežėjo nuskaitymai bus rodomi čia.",
        transit_courier: "{carrier} jau veža jūsų užsakymą.",
        transit_store:
          "{seller} šį užsakymą pristato pats. Šiam būdui sekimas realiuoju laiku neteikiamas.",
        scan: "Vežėjo atnaujinimas",
        cod_paid: "Apmokėta pristatymo metu",
        delivered: "Pristatyta",
        delivered_note: "Įteikta gavėjui",
        picked_up: "Atsiimta",
        picked_up_note: "Atsiimta atsiėmimo punkte",
        returned: "Grąžinta pardavėjui",
        returned_note: "Siunta buvo grąžinta ir jūsų nepasiekė.",
        canceled: "Siunta atšaukta",
        canceled_note: "Pardavėjas arba vežėjas atšaukė šią siuntą.",
        next_delivery: "Pristatymas",
        next_pickup: "Atsiėmimas",
      },

      notifications: {
        confirm_delivery: "Jūsų užsakymas patvirtintas.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Prekių originalumo garantija",
      return: "Grįžti",
      return_item: "Grąžinti prekę",
      customized: "Pritaikyta",
      waiting_confirm: "Laukiama, kol pardavėjas patvirtins šią prekę",
      returnable_until: "Galima grąžinti iki {date}",
      return_requested: "Pateiktas grąžinimo prašymas",
      view_request: "Peržiūrėti prašymą",
      table: {
        product: "produkto pavadinimas",
        count: "Suskaičiuoti",
        unit_price: "Vieneto kaina",
        total_price: "Visa kaina",
        discount: "Nuolaida",
        final_price: "Galutinė kaina",
        returned: "Sugrįžo",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Grįžti",
    count_input: "Grąžintų prekių skaičius",
    count_input_message: "Kiek prekių grąžinate?",
    reason_input: "Grąžinimo priežastis",
    reason_input_message: "Pasirinkite šios prekės grąžinimo priežastį.",
    note_input: "apibūdinimas",
    note_input_hint: "Aprašykite grąžinimo priežastį..",
    note_input_message:
      "Jei reikia, aprašykite šios prekės grąžinimo priežastį.",
    media_message:
      "Čia galite įkelti gaminio vaizdą, garso ar vaizdo įrašą, kad gautumėte geresnį produkto būsenos informacijos palaikymą. Pasirinkus failą, jis bus automatiškai išsiųstas ir patvirtintas.",
    video: "Vaizdo įrašas",
    voice: "Balsas",
    add_action: "Siųsti grąžinimo prašymą",
    notifications: "Jūsų grąžinimo užklausa sėkmingai užregistruota.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Įsakymas",
    info: {
      title: "Įsigytas virtualus produktas",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Mano asmeninė informacija",
    name: "vardas",
    email: "El. paštas",
    tel: "Telefonas",
    identity: "Autentifikavimas",
    success_kyc: "Patvirtinta KYC",
    no_kyc: "Be KYC",
    club: "Vartotojo lygis",
    subscription: "Naujienų prenumerata",
    leave_shop: "Išeikite iš šios parduotuvės ir pašalinkite visų klientų lygį",
    leave_shop_action: "Išeiti iš parduotuvės",
    edit_personal_info: "Redaguoti asmeninę informaciją",
    leave_dialog: {
      title: "Išeiti iš parduotuvės",
      message:
        "Atsisakius šios parduotuvės prenumeratos, užsakymo informacija ir įrašai nebus ištrinti.",
      action: "Palikti",
    },
    notifications: {
      leave_success: "Išeiti iš parduotuvės",
    },
    club_table: {
      discount: "Nuolaida",
      limit: "Riba",
      currency: "Valiuta",
      free_shipping: "Nemokamas pristatymas",
    },

    my_profile: {
      title: "Mano profilis",
      subtitle: "Tai mano kliento profilio informacija šiai parduotuvei.",
      edit_action: "Redaguoti profilį"
    },
    subscribe_status: {
      subscribed: "Esu užsiprenumeravęs gauti naujausias naujienas ir akcijas el. paštu.",
      unsubscribed: "Nesu užsiprenumeravęs gauti naujienų ar akcijų el. paštu."
    },
    my_club: {
      subtitle: "Mano klubo lygis ir jo privalumai."
    },
    kyc: {
      subtitle: "Tai mano pasaulinė identifikavimo informacija."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Rezervacijos avansas",
    deposit_preview: {
      now: "Avansas dabar",
      confirms: "Pardavėjas patvirtina",
      manual: "Pinigai automatiškai nenuskaitomi",
      later: "Mokėkite po patvirtinimo",
      note: "Avansas išskaičiuojamas iš bendros sumos. Likutį sumokėkite užsakymo puslapyje.",
      refunds: "Avanso grąžinimas",
      rate: "{percent} % jūsų avanso",
      kept: "Pardavėjui lieka",
    },
    service_balance: "Likutis pardavėjui patvirtinus",
    service_cancel_refund: "Grąžinama atšaukus",
    service_no_show_refund: "Grąžinama neatvykus",
    service_other_refund: "Visi kiti mokėjimai grąžinami visiškai.",
    service_deposit_separate: "Paslaugas, kurioms reikia avanso, užsisakykite atskirai.",
    vendor_service_contact_notice: "Šį užsakymą vykdantys pardavėjai mato jūsų el. pašto adresą ir jūsų įvestą vardą ar telefono numerį.",
    order_summary: "Užsakymo suvestinė",
    bill_unavailable: "Nepavyko apskaičiuoti bendros sumos.",
    retry_bill: "Bandyti dar kartą",
    title: "Pirkinių krepšelis",
    total_price: "Visas kiekis",
    shipping: "Siuntimo kaina",
    free_shipping: "Nemokamas pristatymas",
    shipping_not_pay: "Neįtrauktos",
    total_discount: "Visa nuolaida",
    customer_club: "Klientų klubo narys",
    customer_club_discount: "Nuolaida nariams",
    final_price: "Galutinis mokėjimas",
    lead_time: "Paruošimo laikas",
    lead_time_unit: "Valanda",
    receive_time: "Pageidaujamas pristatymo laikas",
    select_time: "Pasirinkite Pristatymo laikas",
    no_select_time: "Kuo greičiau",
    transportation_type: "Siuntimo tipas",
    days_input: "Pristatymo dienos",
    days_input_label: "Dienos",
    days_input_no_data: "Pasirinkite bent vieną dieną",
    time_input: "Pristatymo laikas",
    time_input_label: "Pristatymas adresu",
    time_input_label_no_data: "Pasirinkite bent vieną laiko intervalą",
    support_cod: "Mokėti pristatymo metu",
    not_support_cod: "Negaliu atsiskaityti vietoje!",
    final_confirm_action: "Galutinis užsakymo patvirtinimas",
    pay_and_complete_action: "Sumokėk dabar",
    pre_confirm_service: "Pateikti užklausą",
    cross_selling_discount: "Kolekcijos nuolaida",

    errors: {
      no_address: "Pasirinkite adresą, kuriuo norite išsiųsti užsakymą.",
      no_phone: "Įveskite kontaktinį numerį prekių gavimo koordinavimui.",
      select_billing_country: "Pasirinkite atsiskaitymo šalį",
      select_billing_state: "Pasirinkite savo mokesčių regioną",
    },
    same_billing_address: "Atsiskaitymo informacija tokia pati kaip ir Gavėjo informacija",
    invoice_recipient: "Sąskaitos gavėjas",
    same_billing_address_desc:
      "Atsiskaitymo adresas yra toks pat kaip ir pristatymo adresas.",
    custom_billing_info: "Skirtinga atsiskaitymo informacija",
    custom_billing_info_desc:
      "Galite įvesti savo TAX numerį ir nustatyti kitą adresą atsiskaitymui.",
    basket_empty: "Krepšelis tuščias",
    browse_products: "Tęsti apsipirkimą",
    extra_shipping_count: "Gausite {count} siuntinių.",
    select_location_error:
      "Žemėlapyje susiraskite siuntos gavimo vietą ir spustelėkite žemėlapio viduryje esantį indikatorių, kad nustatytumėte tikslų gavėjo adresą.",

    billing_business_desc: "Tai verslo sąskaita su TAX numeriu.",
    billing_personal_desc: "Tai asmeninė sąskaita.",
    business_vat: {
      enter_details: "Įveskite atsiskaitymo duomenis",
      street_address: "Gatvė ir namo numeris",
      number_hint: "ES PVM patikrinimui nurodykite šalies prefiksą.",
      verification_details:
        "Tikrinant jūsų PVM mokėtojo kodas ir įmonės duomenys siunčiami į ES PVM informacijos mainų sistemą (VIES).",
      verify: "Patikrinti PVM mokėtojo kodą",
      complete_details: "Norėdami patikrinti, įveskite registruotą įmonės pavadinimą ir visą atsiskaitymo adresą.",
      verified: "PVM mokėtojo kodas ir įmonės duomenys patikrinti. Šiam užsakymui taikomos standartinės mokesčių taisyklės.",
      reverse_charge: "PVM patikrintas. Tinkamoms šio užsakymo prekėms taikomas atvirkštinis apmokestinimas.",
      invalid: "Nepavyko patvirtinti PVM mokėtojo kodo. Patikrinkite kodą ir šalį. Taikomos standartinės mokesčių taisyklės.",
      unavailable: "PVM patikrinimas laikinai nepasiekiamas. Taikomos standartinės mokesčių taisyklės.",
      identity_unconfirmed: "VIES nepavyko patvirtinti šių įmonės duomenų. Patikrinkite registruotą pavadinimą ir adresą. Taikomos standartinės mokesčių taisyklės.",
      not_eligible: "Šiam užsakymui ES PVM patikrinimas netaikomas. Taikomos standartinės mokesčių taisyklės.",
      save_failed: "Nepavyko išsaugoti atsiskaitymo duomenų pakeitimų.",
      retry_save: "Bandyti išsaugoti dar kartą",
    },
    removed_items: {
      title: "Neįtraukta į šį užsakymą",
      hint: "Likusias krepšelio prekes vis tiek galite įsigyti. Jei jūsų vieta arba adresas neteisingi, pataisykite juos ir prekė grįš į krepšelį.",
    },

    no_billing_title: "Jokio atsiskaitymo",
    no_billing_desc: "Atsiskaitymo adresą palikite tuščią.",

    can_pay_cod_message:"Už šį užsakymą galite sumokėti grynaisiais pristatymo metu.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Valanda",
    count_input: "Suskaičiuoti",
    edit_add_ons: "Redaguoti priedus",

    price_changed: "Kaina pasikeitė. nauja kaina:",
    offer: "Gaukite {count}x prekę su {percent}% nuolaida",
    offer_free: "Gaukite {count}x nemokamai",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Mano adresai",
    subtitle:"Čia peržiūrėkite išsaugotus adresus ir lengvai pridėkite naują.",
    new_action: "Naujas adresas",
    receiver: "Gavėjas",
    address: "Adresas",
    building_no: "valstybinis numeris",
    building_unit: "vienetas",
    postcode: "Pašto indeksas",
    tel: "Telefonas",
    description: "Pastaba",

    map: {
      title: "Mano adresai",
      confirm: "Adreso registracija",
      address_type: "Adresas",
      receptor_type: "Gavėjas",
    },
    add_dialog: {
      title: "Naujas adreso pavadinimas",
      message: "Įveskite naujo adreso pavadinimą.",
      address_name_input: "Adresas (būtina)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Prašymai grąžinti",
    subtitle:"Čia peržiūrėkite grąžinimo užklausas. Prekėms su grąžinimo politika grąžinimo užklausą galite pateikti užsakymo puslapyje.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Norų sąrašas",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Mano komentarai",
    first_post: "Pirmas postas",
    last_edit: "Paskutinis redagavimas",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Mano dovanų kortelės",
    add_action: "Pridėti kortelę",
    add_card_dialog: {
      title: "Pridėti dovanų kortelę",
      message:
        "Įveskite kortelės numerį ir apsaugos kodą. Dovanų kortelė bus pridėta prie jūsų paskyros.",
      card_number_input: "Kortelės numeris",
      info: "Pastaba: perkant parduotuvėje Jums bus parodyta galimybė atsiskaityti dovanų kortelėmis. Pasirinkus šią parinktį, jūsų papildymo balanso suma bus išskaičiuota iš užsakymo sumos.",
      add_action: "Kortelės registracija",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Palyginti produktą",
    action_button: "Palyginti",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Į palyginimo sąrašą nebuvo įtraukta jokių produktų.",
      price: "Kaina",
      type: "Tipas",
      brand: "Prekės ženklas",
      warranty: "Garantija",
      variants_comparison: "Palyginkite gaminių variantus",
      spec: "Techninės specifikacijos",
      pros: "Argumentai \"už\"",
      cons: "Minusai",
      user_review: "Vartotojų komentarai",
      rating: "Įvertinimas",
      rating_count: "Apžvalgų skaičius",
      info: "Galite pasidalinti šia produktų palyginimo lentele su draugais atsiųsdami šią nuorodą arba pasiekti ją vėliau išsaugodami šią nuorodą.",
      copy_action: "Nukopijuokite palyginimo nuorodą",
      check_list: ["Taip", "Turi"],
      cross_list: ["Nr", "Nėra"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Tik originalai",
    only_has_discount: "Tik su nuolaida",
    price_range: "Kainų diapazonas",
    brands: "Prekės ženklas",
    main_shop_page: "Parduotuvės pagrindinis puslapis",
    home: "Namai",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Gerb. {user}, įsigijote šį produktą. Ką manote apie šį produktą?",
    notification: {
      title: "Sveikinu",
      message: "Jūsų komentaras įrašytas.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Dienoraštis",
    add_new_blog: "Naujas dienoraštis",
    popular: "Populiarus",
    topics: "Temos",
    suggestions: "Pasiūlymai",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Apie mus",
    terms: "Naudojimo sąlygos",
    privacy: "Privatumo politika",
    contact_us: "Susisiekite su mumis",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Susisiekite su mumis forma",
    name: "vardas",
    email: "El. paštas",
    phone: "Telefonas",
    message: "Pranešimas",
    notifications: {
      success: "Jūsų žinutė buvo išsiųsta.",
    },
    submitted_title: "Dėkojame, kad susisiekėte su mumis!",
    submitted_message:
      "Dėkojame už jūsų skirtą laiką susisiekus su mumis. Jūsų žinutė gauta ir mūsų komanda šiuo metu ją peržiūri. Atsakysime kuo greičiau ir dėkojame už kantrybę šiuo laikotarpiu. Jūsų susidomėjimas ir atsiliepimai mums svarbūs, todėl esame įsipareigoję suteikti jums geriausią įmanomą pagalbą.",
  },
  store_chat: {
    title: "Pokalbis",
    open_chat: "Parašykite mums",
    close: "Uždaryti pokalbį",
    write: "Parašykite žinutę",
    photo: "Pridėti nuotrauką",
    photo_sign_in: "Prisijunkite, kad pridėtumėte nuotrauką",
    photo_invalid: "Pasirinkite PNG, JPEG arba WebP nuotrauką iki 5 MB.",
    photo_label: "Nuotrauka",
    remove_photo: "Pašalinti nuotrauką",
    emoji: "Jaustukai",
    hello: "Sveiki, {name},",
    hello_guest: "Sveiki,",
    help: "kuo galime padėti?",
    open: "Dabar dirbame",
    open_until: "Dabar dirbame, iki {time}",
    closed: "Dabar nedirbame",
    closed_until: "Nedirbame, atsidarysime: {time}",
    back_at: "Grįšime: {time}",
    day_time: "{day} {time}",
    answer_minutes: "Paprastai atsakome per kelias minutes",
    answer_hours: "Paprastai atsakome per valandą | Paprastai atsakome per {count} val.",
    answer_days: "Paprastai atsakome per dieną | Paprastai atsakome per {count} d.",
    answer_morning: "Atsakysime ryte",
    answer_open: "Atsakysime, kai vėl atsidarysime",
    team: "Čia atsako {names} | Čia atsako {names}",
    answered: "Naujas atsakymas nuo: {name}",
    typing: "Rašo…",
    from: "{name}, {shop}",
    about: "Tema: {name}",
    this_product: "Ši prekė",
    order: "Užsakymas {code}",
    quick: "Greiti atsakymai",
    conversations: "Jūsų pokalbiai",
    sign_in: "Prisijungti",
    sign_in_help: "Peržiūrėkite savo pokalbius ir užsakymus",
    fresh: "Naujas pokalbis",
    start: "Pradėti naują pokalbį",
    end: "Baigti pokalbį",
    ended: "Pokalbis baigtas: {day}",
    rate: "Kaip mums sekėsi?",
    rate_help: "Jūsų įvertinimą matys {name} ir komanda.",
    rate_help_team: "Jūsų įvertinimą matys mūsų komanda.",
    thanks: "Ačiū!",
    rate_1: "Blogai",
    rate_2: "Prastai",
    rate_3: "Neblogai",
    rate_4: "Gerai",
    rate_5: "Puikiai",
    where: "Kur jums atsakyti?",
    where_help: "Atsakymą gausite čia ir el. paštu.",
    name: "Jūsų vardas",
    send_message: "Siųsti žinutę",
    sent_title: "Žinutė išsiųsta",
    away: "Šiuo metu nedirbame. Atsakymą gausite ir el. paštu.",
    away_until: "Šiuo metu nedirbame, atsidarysime: {time}. Atsakymą gausite ir el. paštu.",
    sent: "Išsiųsta",
    not_sent: "Neišsiųsta",
    retry: "Bandyti dar kartą",
    copy_code: "Kopijuoti kodą",
    off: "nuolaida",
    use_in_cart: "Naudoti krepšelyje",
    used: "Pritaikytas jūsų krepšelyje",
    cart_empty: "Pirmiausia įdėkite prekę į krepšelį, tada naudokite šį kodą.",
    from_price: "Nuo {price}",
    up_to: "Iki {price}",
    until: "iki {date}",
    gift_card: "Dovanų kortelė",
    gift_added: "Pridėta prie jūsų paskyros",
    gift_cards: "Mano dovanų kortelės",
    in_cart: "Jūsų krepšelyje",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Mokėjimo patvirtinimas",
      payment_success: "Mokėjimas baigtas.",
      buy_title: "Pirkti",
      pay_by_giftcards: "Jūsų užsakymas buvo apmokėtas dovanų kortele.",
      free_order: "Jūsų užsakymas nemokamas.",
      pay_by_cod: "Jūsų užsakymas buvo pridėtas kaip grynieji pristatymo metu.",
      pay_by_dir:
        "Jūsų užsakymas sėkmingai pridėtas. Dabar galite sumokėti tiesioginiu pinigų pervedimu ir įkelti mokėjimo kvitą užsakymo puslapyje.",
      pay_title: "Mokėjimas",
      qr_code_payment: "Mokėjimo QR kodo adresas sukurtas.",
      connecting_to_online_gateway: "Prisijungimas prie internetinio mokėjimo šliuzo.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Liko pradžioje",
    title_between_start_end: "Išliko iki galo",
    title_after_end: "Baigta",
    title_no_start_end: "Be laiko!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Vieno užsakymo metu galite gauti vieną dovaną.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Pasirinkti kuponą",
    coupon_code: "Kupono kodas",
    add_coupon: "Pridėti kuponą",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Avokado forma neįjungta!",
    last_update: "Paskutiniai pakeitimai:",
    step1:
      "1. Įveskite norimos užsakyti prekės pavadinimą bei duomenis ir spustelėkite mygtuką Pridėti.",
    title_plc: "Įveskite gaminio pavadinimą.",
    description_plc: "Ar turite daugiau produktų aprašymų?",
    link_plc: "Ar turite nuorodą į produktą?",
    image: "Produkto vaizdas",
    image_msg: "Jei reikia, galite atsiųsti prekės vaizdą.",
    add_item: "Pridėti daiktą",
    items_list: "Prašomų produktų sąrašas",
    currency_msg: "Užsakymo sumą turite sumokėti šia valiuta.",
    step2:
      "2. Sudėję visas norimas prekes, paspauskite užsakymo peržiūros užklausos mygtuką. Šiame etape peržiūrėsime užsakymą ir informuosime apie kainą. Paspaudę šią nuorodą, galėsite matyti kainos ir mokėjimo nuorodą.",
    order_action: "Užsakymo registracija",
    show_all: "Rodyti viską",
    show_accepted: "Rodyti patvirtintus elementus",
    last_orders: "Naujausių jūsų užsakymų sąrašas",
    pending_status: "Peržiūrimas",
    check_now: "Patikrinkite užsakymą",
    add_new_order: "Padaryti naują užsakymą",
    pay_online: "Mokėti internetu",
    pricing_not_completed_message:
      "Jūsų užsakymas peržiūrimas. Jūsų užsakymas netrukus bus peržiūrėtas ir įkainotas, o jūs galėsite apmokėti užsakymą.",

    select_address_message:
      "Įveskite savo adresą ir galėsite pateikti užsakymą.",

    delete_item_dialog: {
      title: "Išimkite prekę iš pirkinių krepšelio",
      message: "Ar norite ištrinti šią prekę iš krepšelio?",
      action: "Taip, ištrinti",
    },

    notifications: {
      order_success: "Jūsų užsakymas sėkmingai atliktas.",
      delete_success: "Elementas ištrintas.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Užsakymo kūrimas",
    message:
      "Sukurkite norimų įsigyti produktų sąrašą nuskaitydami prekės kodą.",

    currency_msg: "Valiuta, kuria norite atsiskaityti.",
    order_action: "Mokėjimas",
    add_new_order: "Naujas užsakymas",
    continue_order: "Tęsti užsakymą",

    delete_item_dialog: {
      title: "Išimkite prekę iš pirkinių krepšelio",
      message: "Ar norite ištrinti šią prekę iš krepšelio?",
      action: "Taip, ištrinti",
    },
    notifications: {
      order_success: "Jūsų užsakymas sėkmingai atliktas.",
      delete_success: "Elementas ištrintas.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Įkelti mokėjimo kvito vaizdą.",
    upload_payment_receipt_done:
      "✔ Jau įkėlėte kvito vaizdą, laukite mūsų patvirtinimo. Jei reikia pakeisti, ankstesnį vaizdą galite pakeisti nauju.",
    public_form_title: "Sąskaitos informacija pinigų pervedimui",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Užduočių sąrašas",
      message: "Nurodykite darbų, kuriuos norite atlikti, pavadinimus ir praneškite pirkėjui, kiek jis pažengęs.",
    },
    booking: {
      title: "Užsakymas / Rezervacija",
      message: "Šis užsakymas bus apdorotas nurodytu laiku, klientas pasirinko norimą laikotarpį, jei pasirinktu laikotarpiu norite atlikti kokius nors pakeitimus, informuokite klientą.",

      selected_checkin: "Kliento pasirinkta registracija",
      selected_checkout: "Kliento pasirinktas išsiregistravimas",
      change_days_question:
        "Ar reikia keisti kliento pasirinktomis dienomis?",
      show_calendar: "Rodyti užsakymų kalendorių",
    },
    pricing: {
      title: "Kainodara",
      message: "Kiek mokate už šią paslaugą?",
    },
    subscription: {
      title: "Prenumerata",
      message:
        "Prenumeratos laikotarpį galite pasirinkti pirkdami šią paslaugą kasdien. Praneškite pirkėjui, jei norite pakeisti numatytąsias reikšmes, kurias jau įvedėte.",
      duration: "Prenumeratos laikotarpis",
    },
    charge: {
      title: "Apmokestinti",
      message:
        "Nurodėte mokestį už šią prekę. Galite pakeisti kliento įsigytos prekės mokesčio sumą.",
      charge: "Apmokestinti",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Laukiama prieigos patikrinimo...",
    no_access_message:
      "Deja, jūs neturite prieigos prie mūsų parduotuvės.<br/> Prašome susisiekti su mumis.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Pasidalinkite užsakymu",
    title: "Pasidalinkite šiuo užsakymu su kitais.",
    message:
      "Tai saugi nuoroda, bendrinkite ją tik su pažįstamais žmonėmis. Kiekvienas, turintis šią nuorodą, gali pakartoti jūsų užsakymą ir matyti pasirinktą adresą. Joje bus informacija apie dabartinį jūsų krepšelį.",
    valid_period: "Ši nuoroda nustos galioti po 48 valandų.",
    import_order_action: "Importo užsakymas",
    retrieve_dialog_title: "Gauti išorinį užsakymą",
    address_included: "Dalytis krepšelio prekėmis + Adresas",
    address_excluded: "Dalinkitės tik krepšelio prekėmis",
    shared_cart_title: "Su jumis pasidalytas krepšelis",
    shared_cart_help: "Peržiūrėkite šias prekes ir, kai būsite pasiruošę, įdėkite jas į savo krepšelį.",
    shared_cart_quantity: "Kiekis: {count}",
    shared_cart_action: "Įdėti į mano krepšelį",
    shared_cart_added: "Prekės įdėtos į jūsų krepšelį",
    shared_cart_add_failed: "Nepavyko įdėti prekių. Bandykite dar kartą.",
    shared_cart_unavailable: "Ši krepšelio nuoroda nepasiekiama. Paprašykite parduotuvės atsiųsti naują nuorodą.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Kainos",
    inventory: "Inventorius",
    discount: "Nuolaida",
  },

  rating: {
    product_rating_message:
      "Šis produktas buvo įvertintas {rate} iš 5 žvaigždučių ir jį įvertino {rate_count} žmonės.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Naršyti!",
      same_tags_subtitle: "Raskite daugiau įdomių susijusių elementų.",
      same_category_subtitle: "Raskite daugiau nuostabių prekių šioje kategorijoje.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Užsakykite {product} kartu su",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Peržiūrėti {vendor} parduotuvę",
  },

  login: {
    welcome: "Sveiki",
  },


};
