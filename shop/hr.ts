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
    buy_in_store: "Kupi u trgovini",
    buy_handoff: "Nastavite u trgovinu i dovršite kupnju.",
    open_image: "Otvori sliku proizvoda",
    select_media: "Odaberi medij {number}",
    previous_media: "Prethodni medij",
    next_media: "Sljedeći medij",
    price_unavailable: "Cijena nije dostupna",
    price_unavailable_help: "Cijena za ovaj odabir nije dostupna. Otvorite trgovinu i provjerite trenutačnu cijenu.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Vrlo slaba", "Jadna", "Normalan", "Dobro", "Izvrsno"],

  /** @see SFooterSection **/
  footer: {
    map: "Karta",
    email: "E-mail",
    phone: "Telefon",
    address: "Adresa",

    copyright:
      "Korištenje sadržaja samo u nekomercijalne svrhe i s referencom na izvor (veza s {shop_title}). Sva prava pridržana za {shop_title}.",
    powered_by: "Pokreće",
    privacy: "Politika privatnosti",
    term_of_use: "Uvjeti korištenja",
    shop_app_setting: "Postavka trgovine i GDPR",

    dialog_setting: {
      title: "Postavka aplikacija za kupovinu",
      app_list: "Popis prijava",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Prodano",
    review_unit: "Pregled",
    not_original: "Nije originalno",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "filtar",
    native: {
      title: "Prijava aplikacije",
      message:
        "Ova aplikacija zahtijeva pristup podacima o vašem računu trgovine. To uključuje pristup imenu, kontakt broju, adresi, e-pošti, povijesti narudžbi, naručivanju i objavljivanju komentara na ovoj trgovini.",
      message_bold:
        "Svakako upotrijebite službenu aplikaciju trgovine za ulazak u ovu trgovinu.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Poredaj po",
    title_small: "Poredaj po..",
    nothing: "Ništa",
    most_views: "Većina pregleda",
    most_likes: "Najpopularniji",
    most_recent: "Najnoviji",
    most_sell: "Najprodavaniji",
    cheapest: "Najjeftinije",
    most_expensive: "Najskuplja",
    only_available: "Dostupno",
    view_mode: {
      normal: "Normalan",
      grid: "Mreža",
      list: "Popis",
      insta: "Insta stil",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Lažna",
    action: "Aukcija",
    compare_limit: "Ograničenje od 10 stavki",
    compare_add: "Dodaj u usporedbu",
    compare_be_in_list: "Na popisu za usporedbu",

    type: "Tip",
    brand: "Marka",
    category: "Kategorija",
    discount: "Popust",
    track_price: "Pratite cijenu",
    waiting_for_auction: "Čekate aukciju?",
    inform_auction: "Reci mi nešto o aukciji",
    return_in_days: "{days} dana Povrat jamstva",
    support24h7: "Podrška 24 sata 7 dana",
    support_normal: "Podrška za radno vrijeme",
    original_guarantee: "Originalna garancija",
    cod_payment: "Podrška pouzećem",

    pros: "Prednosti",
    cons: "Protiv",

    external_link: "Čitaj više",
    notifications: {
      congratulation: "Čestitamo",
      waiting_list_add_success:
        "Obavijestit ćemo vas kada ovaj proizvod bude na dražbi.",
      waiting_list_delete_success: "Izašli ste s liste čekanja na dražbi.",
    },

    offer_message: "Kupite {min_quantity} Dobijte {percent}% popusta za ove artikle",
    up_to: "Do {per_order}x po narudžbi",
    get_free: "DOBITI BESPLATNO",
    get_off: "OSTVARITE {percent}% POPUSTA",
    select_a_vendor_message: "Odaberite dobavljača.",
    product_description_header: "Predstavljamo {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Obračunska količina · {count} {unit}",
    estimated_total: "Procijenjeni ukupni iznos",
    enter_area: "Unesite širinu i duljinu",
    enter_volume: "Unesite širinu, duljinu i visinu",
    check_dimensions: "Provjerite označene dimenzije",
    minimum_size: "Minimalna obračunska količina · {count} {unit}",
    invalid_dimension: "Unesite {range} {unit}",
    min_dimension: "Najmanje {min} {unit}",
    max_dimension: "Najviše {max} {unit}",
    size_unavailable: "Ova veličina premašuje dostupnu količinu. Provjerite dimenzije.",
    update_size: "Ažuriraj veličinu u košarici",
    waiting_for_availability: "Čeka se dostupnost",
    inform_me_when_available: "Čekate ovo?",
    pay_buy: "Plati i kupi",
    quantity: "Računati",
    quantity_in_basket: "Artikli u košarici",
    count_unit: "x",
    remove: "Ukloniti",
    add_to_basket: "Dodaj u košaricu",
    buy: "Kupiti",
    subscribe_now: "Pretplatite se sada",
    unsubscribe: "Odjavi pretplatu",
    select_a_subscription_plan: "Prvo odaberite plan!",
    manage_subscriptions: "Upravljanje pretplatama",
    notifications: {
      inform_add_success: "Obavijestit ćemo vas kada bude dostupno.",
      inform_remove_success: "Uklonjeni ste s liste čekanja.",
    },
    zip_pin_input: "Poštanski broj / PIN",
    zip_pin_not_available_msg: "Nije dostupno na ovoj lokaciji!",
    zip_pin_placeholder: "Odaberite poštanski/PIN kod...",
    sales_location: "Odakle kupujete?",
    sales_location_country: "Država",
    sales_location_state: "Županija ili regija",
    sales_location_postal: "Poštanski broj",
    sales_location_use: "Koristi ovu lokaciju",
    sales_location_saved: "Lokacija odabrana",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Pregled",
    spec: "Specifikacije",
    comments: "Komentari",
    price: "Cijena",
    rate: "Stopa",
    comment: "Komentar",
    warranty: "Jamstvo",
    return_policy: "Politika povrata",
    guide: "Vodič",
    shipping: "dostava",
    related_products_title: "Povezani proizvodi",
    related_categories_title: "Otkrijte u zbirkama",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Povijest narudžbi",
      profile: "Moj profil",
      favorites: "Omiljene stavke",
      gift_cards: "Darovne kartice",
      return_requests: "Vraćene narudžbe",
      basket: "Košarica za kupovinu",
    },
    user_menu: {
      my_shops: "Moje trgovine",
      go_to_admin: "Upravljajte {shop_name}",
      exit_from: "Odjava {shop_name}",
      logout_failed: "Odjava nije uspjela. Pokušajte ponovno.",
      chips: "{chips} Čips",
    },
    login_to_shop: "Prijavite se u trgovinu",
    login_to_shop_short: "prijaviti se",
    item_in_basket_message: "{count} Ovaj artikl je u vašoj košarici.",
    search_title: "Traži u trgovini {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Košarica",
    basket_is_empty: "Vaša košarica je prazna.",
    total_price: "Ukupno",
    view_basket: "Vaša košarica",
    more: "Više...",
    accept_and_pay: "Provjeri",
    items: "Stavke",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Odbijeno",
    table: {
      code: "Šifra narudžbe",
      reserved: "Datum",
      delivery_state: "Status isporuke",
      price: "Ukupna cijena",
      status: "Status plaćanja",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Šifra narudžbe",
      items: "Stavke",
      reserved: "Datum",
      delivery_state: "Najnoviji status",
      price: "Ukupna cijena",
      status: "Status plaćanja",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Poklon kartica",
      comments: "Komentari",
      favorites: "Favoriti",
      return_requests: "Vraća",
      addresses: "Adrese",
      profile: "profil",
      orders: "Narudžbe",
      wallets: "Novčanici",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Moji novčanici",
    subtitle: "Ako ispunjavate uvjete i aktivan je program povrata novca, dio vaše narudžbe bit će dodijeljen vašem novčaniku. Ta sredstva možete koristiti pri sljedećoj kupnji."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Stanje mog novčanika',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Narudžba",

    hero: {
      placed: "Naručeno {date}",
      items: "{count} artikl | Artikli: {count}",
      track: "Prati paket",
      cancel_countdown: "Preostalo vrijeme do otkazivanja ove narudžbe:",
      pay: { title: "Dovršite plaćanje", lead: "Vaša je narudžba spremljena. Platite sada i proslijedit ćemo je prodavatelju." },
      review: { title: "Narudžba primljena", lead: "Prodavatelj pregledava vašu narudžbu i uskoro će je potvrditi." },
      confirmed: { title: "Narudžba potvrđena", lead: "Prodavatelj je potvrdio vašu narudžbu i počet će je pripremati." },
      preparing: { title: "Vaša se narudžba priprema", lead: "Prodavatelj priprema vašu narudžbu." },
      sent: { title: "Na putu do vas", lead: "Vaša je narudžba poslana. Pratite je pomoću podataka za praćenje u nastavku." },
      pickup: { title: "Spremno za preuzimanje", lead: "Vaša vas narudžba čeka na mjestu preuzimanja." },
      pickup_action: "Pojedinosti preuzimanja",
      delivered: {
        title: "Dostavljeno",
        lead: "Vaša je narudžba dovršena. Hvala na kupnji.",
        lead_dated: "Vaša je narudžba dostavljena {date}.",
        lead_return: "Artikle koji se mogu vratiti možete vratiti do {date}.",
      },
      cancelled: { title: "Narudžba otkazana", lead: "Ova je narudžba otkazana." },
    },

    credit_notes: {
      title: "Knjižna odobrenja",
      invoice: "Izvorni račun",
      issued: "Izdano {date}",
      full: "Potpuni povrat novca",
      partial: "Djelomični povrat novca",
      preview: "Pregledaj PDF",
      preview_named: "Pregledaj PDF knjižnog odobrenja {number}",
      download: "Preuzmi PDF",
      download_named: "Preuzmi PDF knjižnog odobrenja {number}",
      unavailable: "Knjižna odobrenja nije moguće učitati.",
      denied: "Knjižna odobrenja nisu dostupna uz ovaj pristup narudžbi.",
      pdf_unavailable: "Ovaj PDF nije moguće otvoriti. Pokušajte ponovno.",
      retry: "Pokušaj ponovno",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Plaćanje",
      payment_waiting: "Čeka se plaćanje",
      payment_completed: "Plaćeno",
      table: {
        title: "Titula",
        amount: "Iznos",
        description: "Opis",
      },
      total_payment: "Uplaćeni iznos",
      discount: "Popust",
      discount_code: "Kod za popust",
      delivery_fee: "Trošak dostave",
      delivery_fee_after: "Nije plaćena dostava",

      total_price: "Ukupna cijena predmeta",
      total_items_discount: "Popust na artikle",
      total_price_after_offers: "Ukupno nakon primjene ponuda",
      total_order_price_before_tax: "Ukupna cijena prije poreza",

      buyer_payment: "Iznos plaćanja kupca",

      payment_is_in_require_capture_message:
        "Primili smo vašu uplatu, ali još nije naplaćena.",
      settle_the_earlier_bill_first: "Najprije podmirite prethodni račun!",
      total: "Ukupno",
      invoice_pdf: "Preuzmi račun (PDF)",
      details: "Pojedinosti plaćanja",
      subscribed: "Pretplata aktivna",
      unsubscribed: "Pretplata otkazana",
      not_paid_yet: "Još nije plaćeno",
      cash_review_pending: "Provjera gotovinskog plaćanja u tijeku",
      by_subscription: "Pretplatom",
      portal: "Upravljaj pretplatom",
      portal_note: "Povijest naplate, trenutačni paketi i spremljeni načini plaćanja.",
    },
    billing: {
      title: "Podaci za račun",
      tax_id: "Porezni broj",
    },
    chat: {
      empty: "Imate pitanja o ovoj narudžbi? Pošaljite poruku prodavatelju ovdje.",
      placeholder: "Napišite poruku prodavatelju",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Kupac se nije pojavio",
      your_timezone: "Vaša vremenska zona",
      provider_time: "Vrijeme pružatelja usluge",
      add_to_calendar: "Dodaj u kalendar",
      appointment_reminder: "Pošaljite mi e-poruku sat vremena prije termina",
      title: "Napredak usluge",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Zahtjevi za povrat",
    },
    files: {
      scan_note: "Prije otvaranja skenirajte preuzete datoteke antivirusnim programom.",
      count: "{count} datoteka | Datoteke: {count}",
      contact: "Kontaktirajte trgovinu",
      paused: "Preuzimanja su pauzirana.",
      paused_until: "Preuzimanja su pauzirana do {date}.",
      paused_note: "Vaša je datoteka sigurna, a narudžba ostaje na vašem računu. Kontaktirajte trgovinu.",
      paused_until_note: "Preuzimanja trgovine zasad su potrošena. Vaša je datoteka sigurna, a narudžba ostaje na vašem računu. Kontaktirajte trgovinu ako vam datoteka treba ranije.",
      paused_list_note: "Kontaktirajte trgovinu ako vam datoteka treba ranije.",
      gone: "Ova datoteka više nije dostupna.",
      gone_note: "Kontaktirajte trgovinu. Vaša narudžba i potvrda ostaju na vašem računu.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Odustanak od narudžbe",
      withdrawn: "Odustali ste od ove narudžbe.",
      until: "Od ove narudžbe možete odustati do {date}.",
      expired: "Rok za odustanak od ove narudžbe je istekao.",
      expired_on: "Rok za odustanak od ove narudžbe istekao je {date}.",
      no_auto_refund:
        "Automatski povrat novca nije podržan za ovaj način plaćanja. Obratite se prodavatelju.",
      action: "Odustani od narudžbe",
      confirm_title: "Potvrdite odustanak od narudžbe",
      confirm_message:
        "Ovom radnjom tražite potpuni automatski povrat plaćenog iznosa. Ako narudžba još nije poslana, automatski će se otkazati.",
      confirm_check:
        "Potvrđujem da želim odustati od ove narudžbe i zatražiti potpuni povrat novca.",
      confirm_action: "Potvrdi odustanak",
      submitted: "Odustanak od narudžbe je poslan.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Dostava",
      subtitle: "Podaci o kupcu",
      confirm_received_action: "Potvrdite primitak proizvoda",
      confirm_received_info:
        "Kliknite na gumb za potvrdu ako ste primili narudžbu. Ako je potrebno, moći ćete poslati uputnicu ako dobijete potvrdu.",
      confirm_title: "Jeste li primili narudžbu?",
      confirm_pickup_title: "Jeste li preuzeli narudžbu?",
      confirm_auto: "U suprotnom će se automatski dovršiti {when}.",
      Recipient: "Primatelj",
      bill: "Dostavnica",
      name: "Ime",
      tel: "Telefon",
      email: "E-mail",
      country: "Zemlja",
      state: "država",
      city: "Grad",
      address: "Adresa",
      building_no: "Broj zgrade",
      unit_no: "Broj jedinice",
      postal_code: "Poštanski broj",
      description: "Opis",
      order_delivered: "Narudžba je isporučena.",
      delivery_time: "Vrijeme isporuke",
      tracking_code: "Kod za praćenje",
      tracking_url: "URL za praćenje",
      copy: "Kopiraj",
      copied: "Kopirano",
      track_carrier: "Prati na stranici prijevoznika",
      delivered_on: "Dostavljeno {date}.",
      picked_up_on: "Preuzeto {date}.",
      cancelled_before_ship:
        "Ova je narudžba otkazana prije slanja. Ništa neće biti dostavljeno.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Status pošiljke",
        pickup_title: "Status preuzimanja",
        carrier: "Poslano putem",
        service: "Dostavna služba",
        courier: "Dostavljač trgovine",
        store: "Dostava trgovine",
        call_courier: "Nazovi dostavljača",
        waiting: "Podaci o praćenju pojavit će se ovdje nakon slanja narudžbe.",
        waiting_pickup:
          "Ovdje ćete vidjeti kada vaša narudžba bude spremna za preuzimanje.",
        placed: "Narudžba zaprimljena",
        scheduled: "Zakazano preuzimanje pošiljke od prijevoznika",
        sent_service: "Predano prijevozniku {carrier}",
        sent_courier: "Predano dostavljaču",
        sent_store: "Poslala trgovina {seller}",
        ready: "Spremno za preuzimanje",
        ready_note: "Vaša vas narudžba čeka na mjestu preuzimanja.",
        transit: "U prijevozu",
        transit_service:
          "{carrier} prevozi vaš paket. Nova očitanja prijevoznika pojavit će se ovdje.",
        transit_courier: "{carrier} je na putu s vašom narudžbom.",
        transit_store:
          "{seller} ovu narudžbu dostavlja samostalno. Ovaj način nema praćenje uživo.",
        scan: "Ažuriranje prijevoznika",
        cod_paid: "Naplaćeno pri dostavi",
        delivered: "Dostavljeno",
        delivered_note: "Predano primatelju",
        picked_up: "Preuzeto",
        picked_up_note: "Preuzeto na mjestu preuzimanja",
        returned: "Vraćeno prodavatelju",
        returned_note: "Paket je vraćen i nije stigao do vas.",
        canceled: "Pošiljka otkazana",
        canceled_note: "Prodavatelj ili prijevoznik otkazao je ovu pošiljku.",
        next_delivery: "Dostava",
        next_pickup: "Preuzimanje",
      },

      notifications: {
        confirm_delivery: "Vaša narudžba je potvrđena.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Jamstvo originalnosti robe",
      return: "Povratak",
      return_item: "Vrati artikl",
      customized: "Prilagođeno",
      waiting_confirm: "Čeka se da prodavatelj potvrdi ovaj artikl",
      returnable_until: "Povrat moguć do {date}",
      return_requested: "Zatražen povrat",
      view_request: "Pogledaj zahtjev",
      table: {
        product: "ime proizvoda",
        count: "Računati",
        unit_price: "Jedinična cijena",
        total_price: "Ukupna cijena",
        discount: "Popust",
        final_price: "Konačna cijena",
        returned: "Vraćeno",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Povratak",
    count_input: "Broj vraćenih artikala",
    count_input_message: "Koliko artikala vraćate?",
    reason_input: "Razlog povratka",
    reason_input_message: "Odaberite razlog za vraćanje ovog artikla.",
    note_input: "Opis",
    note_input_hint: "Opišite razlog povratka..",
    note_input_message:
      "Opišite razlog vraćanja ovog artikla ako je potrebno.",
    media_message:
      "Ovdje možete prenijeti sliku, audio ili video proizvoda kako biste dobili bolju podršku za informacije o statusu proizvoda. Odabir datoteke automatski će se poslati i potvrditi.",
    video: "Video",
    voice: "Glas",
    add_action: "Pošaljite zahtjev za povrat",
    notifications: "Vaš zahtjev za povrat je uspješno registriran.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Narudžba",
    info: {
      title: "Kupljeni virtualni proizvod",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Moji osobni podaci",
    name: "Ime",
    email: "E-mail",
    tel: "Telefon",
    identity: "Ovjera",
    success_kyc: "Provjereni KYC",
    no_kyc: "Bez KYC-a",
    club: "Korisnička razina",
    subscription: "Pretplata na vijesti",
    leave_shop: "Napustite ovu trgovinu i uklonite sve razine kupaca",
    leave_shop_action: "Napusti trgovinu",
    edit_personal_info: "Uredite osobne podatke",
    leave_dialog: {
      title: "Napusti trgovinu",
      message:
        "Otkazivanjem pretplate na ovu trgovinu neće se izbrisati podaci o vašoj narudžbi i zapisi.",
      action: "Napustiti",
    },
    notifications: {
      leave_success: "Napusti trgovinu",
    },
    club_table: {
      discount: "Popust",
      limit: "Ograničiti",
      currency: "Valuta",
      free_shipping: "Besplatna dostava",
    },

    my_profile: {
      title: "Moj profil",
      subtitle: "Ovo su podaci mog korisničkog profila za trgovinu.",
      edit_action: "Uredi profil"
    },
    subscribe_status: {
      subscribed: "Pretplaćen/a sam na primanje najnovijih vijesti i promocija e-poštom.",
      unsubscribed: "Nisam pretplaćen/a na primanje vijesti ni promocija e-poštom."
    },
    my_club: {
      subtitle: "Moja klupska razina i njezine pogodnosti."
    },
    kyc: {
      subtitle: "Ovo su moji globalni identifikacijski podaci."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Predujam za rezervaciju",
    deposit_preview: {
      now: "Predujam sada",
      confirms: "Prodavač potvrđuje",
      manual: "Bez automatske naplate",
      later: "Platite nakon potvrde",
      note: "Predujam se odbija od ukupnog iznosa. Ostatak platite na stranici narudžbe.",
      refunds: "Povrat predujma",
      rate: "{percent} % vašeg predujma",
      kept: "Prodavač zadržava",
    },
    service_balance: "Ostatak nakon potvrde prodavatelja",
    service_cancel_refund: "Povrat pri otkazivanju",
    service_no_show_refund: "Povrat u slučaju nedolaska",
    service_other_refund: "Ostale se uplate vraćaju u cijelosti.",
    service_deposit_separate: "Usluge koje zahtijevaju predujam naručite zasebno.",
    vendor_service_contact_notice: "Prodavači koji obrađuju ovu narudžbu mogu vidjeti vašu adresu e-pošte i ime ili broj telefona ako ih unesete.",
    order_summary: "Sažetak narudžbe",
    bill_unavailable: "Nismo mogli izračunati ukupni iznos.",
    retry_bill: "Pokušaj ponovno",
    title: "Košarica za kupovinu",
    total_price: "Ukupni iznos",
    shipping: "Trošak dostave",
    free_shipping: "Besplatna dostava",
    shipping_not_pay: "Nije uključeno",
    total_discount: "Totalni popust",
    customer_club: "Član Kluba klijenata",
    customer_club_discount: "Popust za članove",
    final_price: "Završna isplata",
    lead_time: "Vrijeme pripreme",
    lead_time_unit: "Sat",
    receive_time: "Željeno vrijeme isporuke",
    select_time: "Odaberite Vrijeme isporuke",
    no_select_time: "Čim prije",
    transportation_type: "Vrsta dostave",
    days_input: "Dani isporuke",
    days_input_label: "dana",
    days_input_no_data: "Odaberite barem jedan dan",
    time_input: "Vrijeme isporuke",
    time_input_label: "Dostava na",
    time_input_label_no_data: "Odaberite barem jedan vremenski interval",
    support_cod: "Pouzećem",
    not_support_cod: "Nije moguće platiti lokalno!",
    final_confirm_action: "Konačna potvrda narudžbe",
    pay_and_complete_action: "Plati sada",
    pre_confirm_service: "Pošaljite zahtjev",
    cross_selling_discount: "Popust za kolekciju",

    errors: {
      no_address: "Odaberite adresu na koju želite da se vaša narudžba pošalje.",
      no_phone: "Unesite kontakt broj za koordinaciju prijema robe.",
      select_billing_country: "Odaberite svoju zemlju za naplatu",
      select_billing_state: "Odaberite svoju poreznu regiju",
    },
    same_billing_address: "Podaci o naplati isti kao i podaci o primatelju",
    invoice_recipient: "Primatelj računa",
    same_billing_address_desc:
      "Adresa za naplatu ista je kao adresa za dostavu.",
    custom_billing_info: "Različite informacije o naplati",
    custom_billing_info_desc:
      "Možete unijeti svoj POREZNI broj i postaviti drugu adresu za naplatu.",
    basket_empty: "Košarica je prazna",
    browse_products: "Nastavi kupnju",
    extra_shipping_count: "Primit ćete {count} paketa.",
    select_location_error:
      "Na karti pronađite mjesto primitka pošiljke i kliknite na indikator u sredini karte kako biste odredili točnu adresu primatelja.",

    billing_business_desc: "To je poslovni račun s poreznim brojem.",
    billing_personal_desc: "To je osobni račun.",
    business_vat: {
      enter_details: "Unesite podatke za račun",
      street_address: "Ulica i kućni broj",
      number_hint: "Za provjeru PDV ID broja u EU-u navedite prefiks države.",
      verification_details:
        "Provjerom se vaš PDV ID broj i podaci o tvrtki šalju u sustav razmjene informacija o PDV-u u EU-u (VIES).",
      verify: "Provjeri PDV ID broj",
      complete_details: "Za provjeru unesite registrirani naziv tvrtke i potpunu adresu za račun.",
      verified: "PDV ID broj i podaci o tvrtki su provjereni. Za ovu narudžbu vrijede standardna porezna pravila.",
      reverse_charge: "PDV ID broj je provjeren. Na prihvatljive artikle u ovoj narudžbi primjenjuje se prijenos porezne obveze.",
      invalid: "PDV ID broj nije moguće potvrditi. Provjerite broj i državu. Vrijede standardna porezna pravila.",
      unavailable: "Provjera PDV ID broja trenutačno nije dostupna. Vrijede standardna porezna pravila.",
      identity_unconfirmed: "Sustav VIES nije mogao potvrditi ove podatke o tvrtki. Provjerite registrirani naziv i adresu. Vrijede standardna porezna pravila.",
      not_eligible: "Ova narudžba ne ispunjava uvjete za provjeru PDV ID broja u EU-u. Vrijede standardna porezna pravila.",
      save_failed: "Promjene podataka za račun nije moguće spremiti.",
      retry_save: "Ponovno pokušaj spremiti",
    },
    removed_items: {
      title: "Nije uključeno u ovu narudžbu",
      hint: "I dalje možete kupiti ostatak košarice. Ako su vaša lokacija ili adresa pogrešne, ispravite ih i artikl će se vratiti u košaricu.",
    },

    no_billing_title: "Nema naplate",
    no_billing_desc: "Ostavite adresu za naplatu praznu.",

    can_pay_cod_message:"Ovu narudžbu možete platiti gotovinom prilikom dostave.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Sat",
    count_input: "Računati",
    edit_add_ons: "Uredi dodatke",

    price_changed: "Cijena se promijenila. nova cijena:",
    offer: "Dobijte {count}x artikl za {percent}% popusta",
    offer_free: "Dobijte {count}x besplatno",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Moje adrese",
    subtitle:"Ovdje pregledajte svoje spremljene adrese i jednostavno dodajte novu.",
    new_action: "Nova adresa",
    receiver: "Primatelj",
    address: "Adresa",
    building_no: "registarske tablice",
    building_unit: "jedinica",
    postcode: "Poštanski broj",
    tel: "Telefon",
    description: "Bilješka",

    map: {
      title: "Moje adrese",
      confirm: "Adresa registracije",
      address_type: "Adresa",
      receptor_type: "Primatelj",
    },
    add_dialog: {
      title: "Novo ime adrese",
      message: "Unesite naslov za novu adresu.",
      address_name_input: "Adresa (obavezno)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Zahtjevi za povrat",
    subtitle:"Ovdje pregledajte svoje zahtjeve za povrat. Za artikle s pravilima povrata možete poslati zahtjev na stranici narudžbe.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Popis želja",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Moji komentari",
    first_post: "Prvi post",
    last_edit: "Posljednje uređivanje",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Moje poklon kartice",
    add_action: "Dodaj karticu",
    add_card_dialog: {
      title: "Dodajte poklon karticu",
      message:
        "Unesite broj kartice i sigurnosni kod. Darovna kartica bit će dodana na vaš račun.",
      card_number_input: "Broj kartice",
      info: "Napomena: Prilikom kupovine u trgovini bit će vam prikazana opcija plaćanja poklon karticama. Odabirom ove opcije od iznosa narudžbe oduzet će se iznos vašeg salda dopune.",
      add_action: "Registracija kartice",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Usporedi proizvod",
    action_button: "Usporedi",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Nijedan proizvod nije dodan na popis za usporedbu.",
      price: "Cijena",
      type: "Tip",
      brand: "Marka",
      warranty: "Jamstvo",
      variants_comparison: "Usporedite varijante proizvoda",
      spec: "Tehničke specifikacije",
      pros: "Prednosti",
      cons: "Protiv",
      user_review: "Komentari korisnika",
      rating: "Ocjena",
      rating_count: "Broj recenzija",
      info: "Ovu tablicu usporedbe proizvoda možete podijeliti sa svojim prijateljima slanjem sljedeće veze ili joj pristupiti kasnije spremanjem ove veze.",
      copy_action: "Kopiraj vezu za usporedbu",
      check_list: ["Da", "Ima"],
      cross_list: ["Ne", "nije"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Samo originali",
    only_has_discount: "Samo sniženo",
    price_range: "Raspon cijena",
    brands: "Marka",
    main_shop_page: "Glavna stranica trgovine",
    home: "Dom",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Poštovani {user}, kupili ste ovaj proizvod. Što mislite o ovom proizvodu?",
    notification: {
      title: "Čestitam",
      message: "Vaš komentar je zabilježen.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blog",
    add_new_blog: "Novi blog",
    popular: "Popularan",
    topics: "Teme",
    suggestions: "Prijedlozi",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "O nama",
    terms: "Uvjeti korištenja",
    privacy: "Politika privatnosti",
    contact_us: "Kontaktirajte nas",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Kontaktirajte nas obrazac",
    name: "Ime",
    email: "E-mail",
    phone: "Telefon",
    message: "Poruka",
    notifications: {
      success: "Vaša poruka je poslana.",
    },
    submitted_title: "Hvala što ste nam se obratili!",
    submitted_message:
      "Cijenimo vaše vrijeme koje ste potrošili da nas kontaktirate. Vaša poruka je primljena i naš je tim trenutno pregledava. Odgovorit ćemo što je prije moguće i zahvaljujemo vam na strpljenju tijekom ovog vremena. Vaš interes i povratne informacije su nam važni, a mi smo posvećeni pružanju najbolje moguće podrške.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Pišite nam",
    close: "Zatvori chat",
    write: "Napišite poruku",
    photo: "Dodaj fotografiju",
    photo_sign_in: "Prijavite se da biste dodali fotografiju",
    photo_invalid: "Odaberite PNG, JPEG ili WebP fotografiju do 5 MB.",
    photo_label: "Fotografija",
    remove_photo: "Ukloni fotografiju",
    emoji: "Emoji",
    hello: "Bok, {name},",
    hello_guest: "Bok,",
    help: "kako vam možemo pomoći?",
    open: "Sada je otvoreno",
    open_until: "Sada je otvoreno, do {time}",
    closed: "Sada je zatvoreno",
    closed_until: "Zatvoreno, otvaramo: {time}",
    back_at: "Vraćamo se: {time}",
    day_time: "{day} u {time}",
    answer_minutes: "Obično odgovaramo za nekoliko minuta",
    answer_hours: "Obično odgovaramo za sat vremena | Obično odgovaramo u roku od {count} h",
    answer_days: "Obično odgovaramo u roku od jednog dana | Obično odgovaramo u roku od {count} dana",
    answer_morning: "Odgovorit ćemo ujutro",
    answer_open: "Odgovorit ćemo kad ponovno otvorimo",
    team: "{names} odgovara ovdje | {names} odgovaraju ovdje",
    answered: "Novi odgovor od: {name}",
    typing: "Piše…",
    from: "{name} iz trgovine {shop}",
    about: "Tema: {name}",
    this_product: "Ovaj proizvod",
    order: "Narudžba {code}",
    quick: "Brzi odgovori",
    conversations: "Vaši razgovori",
    sign_in: "Prijava",
    sign_in_help: "Pogledajte svoje razgovore i narudžbe",
    fresh: "Novi razgovor",
    start: "Započni novi razgovor",
    end: "Završi razgovor",
    ended: "Razgovor je završen: {day}",
    rate: "Kako nam je išlo?",
    rate_help: "{name} i tim vide vašu ocjenu.",
    rate_help_team: "Naš tim vidi vašu ocjenu.",
    thanks: "Hvala vam!",
    rate_1: "Loše",
    rate_2: "Slabo",
    rate_3: "U redu",
    rate_4: "Dobro",
    rate_5: "Odlično",
    where: "Gdje da vam odgovorimo?",
    where_help: "Naš odgovor stiže ovdje i e-poštom.",
    name: "Vaše ime",
    send_message: "Pošalji poruku",
    sent_title: "Poruka je poslana",
    away: "Sada je zatvoreno. Naš odgovor stiže i e-poštom.",
    away_until: "Sada je zatvoreno, otvaramo: {time}. Naš odgovor stiže i e-poštom.",
    sent: "Poslano",
    not_sent: "Nije poslano",
    retry: "Pokušaj ponovno",
    copy_code: "Kopiraj kod",
    off: "popusta",
    use_in_cart: "Iskoristi u košarici",
    used: "Primijenjen u vašoj košarici",
    cart_empty: "Prvo dodajte proizvod u košaricu, a zatim iskoristite ovaj kod.",
    from_price: "Od {price}",
    up_to: "Do {price}",
    until: "do {date}",
    gift_card: "Poklon kartica",
    gift_added: "Dodana na vaš račun",
    gift_cards: "Moje poklon kartice",
    in_cart: "U vašoj košarici",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Potvrda uplate",
      payment_success: "Plaćanje je završeno.",
      buy_title: "Kupiti",
      pay_by_giftcards: "Vaša narudžba je plaćena poklon karticom.",
      free_order: "Vaša narudžba je besplatna.",
      pay_by_cod: "Vaša narudžba je dodana kao pouzećem.",
      pay_by_dir:
        "Vaša narudžba je uspješno dodana. Sada možete platiti izravnim prijenosom novca, a zatim prenijeti potvrdu o uplati na stranicu za narudžbu.",
      pay_title: "Plaćanje",
      qr_code_payment: "Kreirana adresa QR koda za plaćanje.",
      connecting_to_online_gateway: "Povezivanje s pristupnikom za online plaćanje.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Ostalo do početka",
    title_between_start_end: "Ostalo do kraja",
    title_after_end: "Gotovo",
    title_no_start_end: "Bez vremenskog perioda!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Po narudžbi možete dobiti jedan poklon.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Odaberi kupon",
    coupon_code: "Kod kupona",
    add_coupon: "Dodajte kupon",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Obrazac za avokado nije omogućen!",
    last_update: "Zadnje ažuriranje:",
    step1:
      "1. Unesite naziv i detalje proizvoda koji želite naručiti i kliknite gumb Dodaj.",
    title_plc: "Unesite naziv proizvoda.",
    description_plc: "Imate li još opisa proizvoda?",
    link_plc: "Imate li link na proizvod?",
    image: "Slika proizvoda",
    image_msg: "Po potrebi možete poslati sliku proizvoda.",
    add_item: "Dodaj Predmet",
    items_list: "Popis traženih proizvoda",
    currency_msg: "Iznos ove narudžbe morate platiti ovom valutom.",
    step2:
      "2. Nakon što dodate sve željene artikle, kliknite na gumb Zahtjev za pregled narudžbe. U ovoj fazi pregledat ćemo narudžbu i obavijestiti vas o cijeni. Klikom na ovaj link moći ćete vidjeti cijenu i link za plaćanje.",
    order_action: "Registracija narudžbe",
    show_all: "Pokaži sve",
    show_accepted: "Prikaži potvrđene artikle",
    last_orders: "Popis vaših nedavnih narudžbi",
    pending_status: "pod pregledom",
    check_now: "Provjerite narudžbu",
    add_new_order: "Napravite novu narudžbu",
    pay_online: "Plaćajte online",
    pricing_not_completed_message:
      "Vaša se narudžba pregledava. Vaša narudžba će uskoro biti pregledana i ocijenjena cijena te ćete moći platiti narudžbu.",

    select_address_message:
      "Unesite svoju adresu, a zatim možete predati narudžbu.",

    delete_item_dialog: {
      title: "Uklonite artikl iz košarice",
      message: "Želite li izbrisati ovaj artikl iz košarice?",
      action: "Da, izbriši",
    },

    notifications: {
      order_success: "Vaša narudžba je uspješno poslana.",
      delete_success: "Stavka je izbrisana.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Kreiranje narudžbe",
    message:
      "Napravite popis proizvoda koje želite kupiti skeniranjem koda proizvoda.",

    currency_msg: "Valuta kojom želite platiti.",
    order_action: "Plaćanje",
    add_new_order: "Novi poredak",
    continue_order: "Nastavite narudžbu",

    delete_item_dialog: {
      title: "Uklonite artikl iz košarice",
      message: "Želite li izbrisati ovaj artikl iz košarice?",
      action: "Da, izbriši",
    },
    notifications: {
      order_success: "Vaša narudžba je uspješno poslana.",
      delete_success: "Stavka je izbrisana.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Prenesite sliku potvrde o uplati.",
    upload_payment_receipt_done:
      "✔ Već ste prenijeli sliku računa, pričekajte naše odobrenje. Ako trebate promijeniti, prethodnu sliku možete zamijeniti novom.",
    public_form_title: "Podaci o računu za prijenos novca",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Popis obaveza",
      message: "Navedite naslove posla koji želite obaviti i obavijestite kupca koliko je daleko napredovao.",
    },
    booking: {
      title: "Rezervacija / rezervacija",
      message: "Ova narudžba će biti obrađena u određeno vrijeme, kupac je odabrao željeni period, ako želite napraviti bilo kakve promjene u odabranom razdoblju, obavijestite kupca.",

      selected_checkin: "Odabrana prijava od strane korisnika",
      selected_checkout: "Odabrana odjava od strane kupca",
      change_days_question:
        "Trebate li promijeniti tijekom dana koje je kupac izabrao?",
      show_calendar: "Prikaži kalendar narudžbi",
    },
    pricing: {
      title: "Određivanje cijene",
      message: "Koliko naplaćujete ovu uslugu?",
    },
    subscription: {
      title: "Pretplata",
      message:
        "Možete odabrati razdoblje pretplate kupnjom ove usluge na dnevnoj bazi. Obavijestite kupca ako želite promijeniti zadane vrijednosti koje ste već unijeli.",
      duration: "Razdoblje pretplate",
    },
    charge: {
      title: "Naplatiti",
      message:
        "Naveli ste naknadu za ovu stavku. Možete promijeniti iznos naknade za artikl koji je kupac kupio.",
      charge: "Naplatiti",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Čeka se provjera pristupa...",
    no_access_message:
      "Nažalost, nemate pristup našoj trgovini.<br/> Molimo kontaktirajte nas.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Redoslijed dijeljenja",
    title: "Podijelite ovu narudžbu s drugima.",
    message:
      "To je sigurna veza, dijelite je samo s onima koje poznajete. Svatko s ovom vezom može duplicirati vašu narudžbu i vidjeti odabranu adresu. Sadržat će informacije o vašoj trenutnoj košarici.",
    valid_period: "Ova će veza isteći nakon 48 sati.",
    import_order_action: "Narudžba uvoza",
    retrieve_dialog_title: "Dohvati vanjski nalog",
    address_included: "Podijelite artikle u košarici + adresu",
    address_excluded: "Podijelite samo artikle iz košarice",
    shared_cart_title: "Vaša dijeljena košarica",
    shared_cart_help: "Pregledajte ove proizvode i dodajte ih u svoju košaricu kada budete spremni.",
    shared_cart_quantity: "Količina: {count}",
    shared_cart_action: "Dodaj u moju košaricu",
    shared_cart_added: "Artikli su dodani u vašu košaricu",
    shared_cart_add_failed: "Artikle nije bilo moguće dodati. Pokušajte ponovno.",
    shared_cart_unavailable: "Ova poveznica na košaricu nije dostupna. Zatražite od trgovine novu poveznicu.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Cijene",
    inventory: "Inventar",
    discount: "Popust",
  },

  rating: {
    product_rating_message:
      "Ovaj je proizvod dobio ocjenu {rate} od 5 zvjezdica i ocijenilo ga je {rate_count} ljudi.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Istražiti!",
      same_tags_subtitle: "Pronađite još izvanrednih povezanih stavki.",
      same_category_subtitle: "Pronađite još izvanrednih predmeta u ovoj kategoriji.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Naručite {product} s",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Pogledajte trgovinu {vendor}",
  },

  login: {
    welcome: "Dobro došli",
  },


};
