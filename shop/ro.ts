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
    buy_in_store: "Cumpără din magazin",
    buy_handoff: "Continuați în magazin pentru a finaliza achiziția.",
    open_image: "Deschide imaginea produsului",
    select_media: "Selectează elementul media {number}",
    previous_media: "Elementul media anterior",
    next_media: "Elementul media următor",
    price_unavailable: "Preț indisponibil",
    price_unavailable_help: "Prețul pentru această selecție nu este disponibil. Deschideți magazinul pentru a verifica prețul actual.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Foarte slab", "Slab", "Normal", "Bun", "Excelent"],

  /** @see SFooterSection **/
  footer: {
    map: "Hartă",
    email: "E-mail",
    phone: "Telefon",
    address: "Adresă",

    copyright:
      "Utilizarea conținutului numai în scopuri necomerciale și cu referire la sursă (link {shop_title}). Toate drepturile rezervate {shop_title}.",
    powered_by: "Cu sprijinul",
    privacy: "Politica de Confidențialitate",
    term_of_use: "Termeni de utilizare",
    shop_app_setting: "GDPR",

    dialog_setting: {
      title: "Setări aplicații magazin",
      app_list: "Lista aplicațiilor",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Vândut",
    review_unit: "Revizuire",
    not_original: "Neoriginal",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filtrează",
    native: {
      title: "Autentificare site",
      message:
        "Această aplicație necesită acces la informațiile contului dvs. de magazin. Acest lucru include acces la nume, număr de contact, adresă, e-mail, istoricul comenzilor, comenzi și recenzii în acest magazin.",
      message_bold:
        "Asigurați-vă că utilizați linkul oficial al magazinului pentru a intra.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Filtrează după",
    title_small: "Filtrează după..",
    nothing: "Nimic",
    most_views: "Cele mai vizualizate",
    most_likes: "Cele mai populare",
    most_recent: "Cele mai noi",
    most_sell: "Cele mai bine vândute",
    cheapest: "Cele mai ieftine",
    most_expensive: "Cele mai scumpe",
    only_available: "Disponibil",
    view_mode: {
      normal: "Normal",
      grid: "Grilă",
      list: "Listă",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Fals",
    action: "Licitaţie",
    compare_limit: "Limită de 10 articole",
    compare_add: "Adaugă pentru a compara",
    compare_be_in_list: "În lista de comparare",

    type: "Tip",
    brand: "Marca",
    category: "Categorie",
    discount: "Reducere",
    track_price: "Urmăriți prețul",
    waiting_for_auction: "Așteptați reducerea? Click aici",
    inform_auction: "Anunță-mă când se reduce prețul",
    return_in_days: "{days} zile pentru retur",
    support24h7: "Asistență 24/7",
    support_normal: "Orar de lucru pentru suport",
    original_guarantee: "Garanție",
    cod_payment: "Suport ramburs la livrare",

    pros: "Avantaje",
    cons: "Contra",

    external_link: "Citește mai mult",
    notifications: {
      congratulation: "Felicitări",
      waiting_list_add_success:
        "Vă vom anunța când acest produs va avea reducere de preț.",
      waiting_list_delete_success: "Ai ieșit din lista de așteptare pentru reducerea de preț.",
    },

    offer_message: "Cumpără {min_quantity} și primești o reducere de {percent}% pentru aceste articole",
    up_to: "Până la {per_order}x per comandă",
    get_free: "GRATUIT",
    get_off: "PROFITĂ DE {percent}% REDUCERE",
    select_a_vendor_message: "Vă rugăm să selectați un furnizor.",
    product_description_header: "Vă prezentăm {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Cantitate facturată · {count} {unit}",
    estimated_total: "Total estimat",
    enter_area: "Introduceți lățimea și lungimea",
    enter_volume: "Introduceți lățimea, lungimea și înălțimea",
    check_dimensions: "Verificați dimensiunile marcate",
    minimum_size: "Minim facturat · {count} {unit}",
    invalid_dimension: "Introduceți {range} {unit}",
    min_dimension: "Cel puțin {min} {unit}",
    max_dimension: "Cel mult {max} {unit}",
    size_unavailable: "Această dimensiune nu se încadrează în cantitatea disponibilă. Verificați dimensiunile.",
    update_size: "Actualizează dimensiunea în coș",
    waiting_for_availability: "În așteptare disponibilitate produs",
    inform_me_when_available: "Aștepți acest produs? Informează-mă când va fi disponibil.",
    pay_buy: "Cumpără",
    quantity: "Numără",
    quantity_in_basket: "Articole în coș",
    count_unit: "X",
    remove: "Elimină",
    add_to_basket: "Adaugă în coș",
    buy: "Cumpără",
    subscribe_now: "Abonează-te acum",
    unsubscribe: "Dezabonați-vă",
    select_a_subscription_plan: "Selectează mai întâi un plan!",
    manage_subscriptions: "Gestionați abonamentele",
    notifications: {
      inform_add_success: "Vă vom anunța când va fi disponibil.",
      inform_remove_success: "Ați fost eliminat din lista de așteptare.",
    },
    zip_pin_input: "Cod ZIP / PIN",
    zip_pin_not_available_msg: "Nu este disponibil în această locație!",
    zip_pin_placeholder: "Selectați codul ZIP/PIN...",
    sales_location: "De unde cumpărați?",
    sales_location_country: "Țară",
    sales_location_state: "Stat sau regiune",
    sales_location_postal: "Cod poștal",
    sales_location_use: "Folosește această locație",
    sales_location_saved: "Locație selectată",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Descriere",
    spec: "Specificații",
    comments: "Recenzii",
    price: "Preț",
    rate: "Rată",
    comment: "Recenzie",
    warranty: "garanție",
    return_policy: "POLITICA DE RETURNARE",
    guide: "Ghid",
    shipping: "livrare",
    related_products_title: "Îți mai recomandăm și:",
    related_categories_title: "Descoperiți în colecții",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Istoricul comenzilor",
      profile: "Profilul meu",
      favorites: "Articole preferate",
      gift_cards: "Carduri cadou",
      return_requests: "Comenzi returnate",
      basket: "Coș de cumpărături",
    },
    user_menu: {
      my_shops: "Magazinele mele",
      go_to_admin: "Gestionați {shop_name}",
      exit_from: "Deconectați-vă de la {shop_name}",
      logout_failed: "Deconectarea nu a reușit. Încercați din nou.",
      chips: "{chips} Chips-uri",
    },
    login_to_shop: "Conectați-vă la magazin",
    login_to_shop_short: "Autentificare",
    item_in_basket_message: "Articol adăugat în coșul dumneavoastră. Cantitate: {count}",
    search_title: "Căutați în magazin {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Coș de cumpărături",
    basket_is_empty: "Coșul tău este gol.",
    total_price: "Total",
    view_basket: "Sumar comandă",
    more: "Mai mult...",
    accept_and_pay: "Verifică",
    items: "articol(e)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Respins",
    table: {
      code: "Cod de comandă",
      reserved: "Data",
      delivery_state: "Starea livrării",
      price: "Prețul total",
      status: "Starea plății",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Cod de comanda",
      items: "Articole",
      reserved: "Data",
      delivery_state: "Ultima stare",
      price: "Prețul total",
      status: "Starea plății",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Card cadou",
      comments: "Recenzii",
      favorites: "Favorite",
      return_requests: "Cereri retur",
      addresses: "Adrese",
      profile: "Profil",
      orders: "Comenzi",
      wallets: "Portofele",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Portofelele mele",
    subtitle: "Dacă sunteți eligibil și un program de cashback este activ, o parte din comanda dvs. va fi creditată în portofel. Puteți folosi aceste fonduri la următoarea achiziție."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Soldul portofelului meu",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Comandă",

    hero: {
      placed: "Plasată pe {date}",
      items: "{count} articol | Articole: {count}",
      track: "Urmărește coletul",
      cancel_countdown: "Timp rămas până la anularea comenzii:",
      pay: { title: "Finalizați plata", lead: "Comanda dvs. este salvată. Plătiți acum și o vom trimite vânzătorului." },
      review: { title: "Comandă primită", lead: "Vânzătorul analizează comanda dvs. și o va confirma în curând." },
      confirmed: { title: "Comandă confirmată", lead: "Vânzătorul v-a confirmat comanda și va începe să o pregătească." },
      preparing: { title: "Comanda dvs. este în pregătire", lead: "Vânzătorul vă pregătește comanda." },
      sent: { title: "Comanda este pe drum", lead: "Comanda dvs. a fost expediată. Urmăriți-o folosind detaliile de mai jos." },
      pickup: { title: "Gata de ridicare", lead: "Comanda vă așteaptă la punctul de ridicare." },
      pickup_action: "Detalii ridicare",
      delivered: {
        title: "Livrată",
        lead: "Comanda dvs. este finalizată. Vă mulțumim pentru cumpărături.",
        lead_dated: "Comanda dvs. a fost livrată pe {date}.",
        lead_return: "Articolele eligibile pot fi returnate până la {date}.",
      },
      cancelled: { title: "Comandă anulată", lead: "Această comandă a fost anulată." },
    },

    credit_notes: {
      title: "Note de credit",
      invoice: "Factura originală",
      issued: "Emisă pe {date}",
      full: "Rambursare integrală",
      partial: "Rambursare parțială",
      preview: "Vezi PDF",
      preview_named: "Vezi PDF-ul notei de credit {number}",
      download: "Descarcă PDF",
      download_named: "Descarcă PDF-ul notei de credit {number}",
      unavailable: "Notele de credit nu au putut fi încărcate.",
      denied: "Notele de credit nu sunt disponibile cu acest acces la comandă.",
      pdf_unavailable: "Acest PDF nu a putut fi deschis. Încercați din nou.",
      retry: "Reîncearcă",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Plată",
      payment_waiting: "Plată în așteptare",
      payment_completed: "Plătit",
      table: {
        title: "Titlu",
        amount: "Cantitate",
        description: "Descriere",
      },
      total_payment: "Suma plătită",
      discount: "Reducere",
      discount_code: "Cod de reducere",
      delivery_fee: "Cost de livrare",
      delivery_fee_after: "Nicio livrare plătită",

      total_price: "Prețul total al articolelor",
      total_items_discount: "Reducere articole",
      total_price_after_offers: "Total după aplicarea ofertelor",
      total_order_price_before_tax: "Preț total fără taxe",

      buyer_payment: "Suma de plată a cumpărătorului",

      payment_is_in_require_capture_message:
        "Am primit plata dvs., dar încă nu a fost încasată.",
      settle_the_earlier_bill_first: "Achitați mai întâi factura anterioară!",
      total: "Total",
      invoice_pdf: "Descarcă factura (PDF)",
      details: "Detalii de plată",
      subscribed: "Abonament activ",
      unsubscribed: "Abonament anulat",
      not_paid_yet: "Neplătit încă",
      cash_review_pending: "Plata în numerar este în curs de verificare",
      by_subscription: "Prin abonament",
      portal: "Gestionează abonamentul",
      portal_note: "Istoricul facturilor, planurile actuale și metodele de plată salvate.",
    },
    billing: {
      title: "Detalii de facturare",
      tax_id: "Cod fiscal",
    },
    chat: {
      empty: "Aveți întrebări despre această comandă? Scrieți-i vânzătorului aici.",
      placeholder: "Scrieți un mesaj vânzătorului",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Clientul nu s-a prezentat",
      your_timezone: "Fusul tău orar",
      provider_time: "Ora furnizorului",
      add_to_calendar: "Adaugă în calendar",
      appointment_reminder: "Trimite-mi un e-mail cu o oră înainte de programare",
      title: "Progresul serviciului",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Cereri de retur",
    },
    files: {
      scan_note: "Scanați fișierele descărcate cu antivirusul înainte de a le deschide.",
      count: "{count} fișier | Fișiere: {count}",
      contact: "Contactați magazinul",
      paused: "Descărcările sunt întrerupte.",
      paused_until: "Descărcările sunt întrerupte până la {date}.",
      paused_note: "Fișierul dvs. este în siguranță, iar comanda rămâne în contul dvs. Contactați magazinul.",
      paused_until_note: "Descărcările magazinului s-au epuizat deocamdată. Fișierul dvs. este în siguranță, iar comanda rămâne în contul dvs. Contactați magazinul dacă aveți nevoie de un fișier mai devreme.",
      paused_list_note: "Contactați magazinul dacă aveți nevoie de un fișier mai devreme.",
      gone: "Acest fișier nu mai este disponibil.",
      gone_note: "Contactați magazinul. Comanda și chitanța rămân în contul dvs.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Retragerea din comandă",
      withdrawn: "V-ați retras din această comandă.",
      until: "Vă puteți retrage din această comandă până la {date}.",
      expired: "Perioada de retragere pentru această comandă a expirat.",
      expired_on: "Perioada de retragere pentru această comandă s-a încheiat pe {date}.",
      no_auto_refund:
        "Rambursarea automată nu este disponibilă pentru această metodă de plată. Contactați vânzătorul.",
      action: "Retrage-te din comandă",
      confirm_title: "Confirmați retragerea din comandă",
      confirm_message:
        "Această acțiune solicită rambursarea automată integrală a sumei plătite. Dacă comanda nu a fost expediată, va fi anulată automat.",
      confirm_check:
        "Confirm că doresc să mă retrag din această comandă și să solicit rambursarea integrală.",
      confirm_action: "Confirmă retragerea",
      submitted: "Cererea de retragere din comandă a fost trimisă.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Livrare",
      subtitle: "Informații despre cumpărător",
      confirm_received_action: "Confirmați primirea produsului",
      confirm_received_info:
        "Faceți clic pe butonul de confirmare dacă ați primit comanda. Dacă doriți, veți putea trimite o recomandare după ce primiți confirmarea.",
      confirm_title: "Ați primit comanda?",
      confirm_pickup_title: "Ați ridicat comanda?",
      confirm_auto: "În caz contrar, se finalizează automat {when}.",
      Recipient: "Destinatar",
      bill: "Factura fiscală",
      name: "Nume",
      tel: "Telefon",
      email: "E-mail",
      country: "Țară",
      state: "Stat",
      city: "Oraș",
      address: "Adresă",
      building_no: "Număr",
      unit_no: "Numărul de unitate",
      postal_code: "Cod poștal",
      description: "Descriere",
      order_delivered: "Comanda a fost livrată.",
      delivery_time: "Timp de livrare",
      tracking_code: "Cod de urmărire",
      tracking_url: "URL de urmărire",
      copy: "Copiază",
      copied: "Copiat",
      track_carrier: "Urmărește pe site-ul curierului",
      delivered_on: "Livrată pe {date}.",
      picked_up_on: "Ridicată pe {date}.",
      cancelled_before_ship:
        "Această comandă a fost anulată înainte de expediere. Nu se va livra nimic.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Actualizări expediere",
        pickup_title: "Actualizări ridicare",
        carrier: "Expediat prin",
        service: "Serviciu de livrare",
        courier: "Curierul magazinului",
        store: "Livrare de către magazin",
        call_courier: "Sună curierul",
        waiting: "Actualizările de urmărire apar aici după expedierea comenzii.",
        waiting_pickup:
          "Veți vedea aici când comanda este gata de ridicare.",
        placed: "Comandă plasată",
        scheduled: "Preluare de către curier programată",
        sent_service: "Predată către {carrier}",
        sent_courier: "Predată curierului",
        sent_store: "Expediată de {seller}",
        ready: "Gata de ridicare",
        ready_note: "Comanda vă așteaptă la punctul de ridicare.",
        transit: "În tranzit",
        transit_service:
          "{carrier} transportă coletul dvs. Noile scanări ale curierului apar aici.",
        transit_courier: "{carrier} este pe drum cu comanda dvs.",
        transit_store:
          "{seller} livrează singur această comandă. Această metodă nu are urmărire în timp real.",
        scan: "Actualizare de la curier",
        cod_paid: "Plată încasată la livrare",
        delivered: "Livrată",
        delivered_note: "Predată destinatarului",
        picked_up: "Ridicată",
        picked_up_note: "Ridicată de la punctul de ridicare",
        returned: "Returnată vânzătorului",
        returned_note: "Coletul a fost trimis înapoi și nu a ajuns la dvs.",
        canceled: "Expediere anulată",
        canceled_note: "Vânzătorul sau curierul a anulat această expediere.",
        next_delivery: "Livrare",
        next_pickup: "Ridicare",
      },

      notifications: {
        confirm_delivery: "Comanda dvs. este confirmată.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garanția originalității mărfurilor",
      return: "Înapoi",
      return_item: "Returnează articolul",
      customized: "Personalizat",
      waiting_confirm: "Se așteaptă confirmarea vânzătorului pentru acest articol",
      returnable_until: "Returnabil până la {date}",
      return_requested: "Retur solicitat",
      view_request: "Vezi cererea",
      table: {
        product: "Numele produsului",
        count: "Numără",
        unit_price: "Preț unitar",
        total_price: "Preț total",
        discount: "Reducere",
        final_price: "Preț final",
        returned: "Returnat",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Retur",
    count_input: "Numărul de articole returnate",
    count_input_message: "Câte articole returnați?",
    reason_input: "Motivul returului",
    reason_input_message: "Vă rugăm selectați motivul returnării acestui articol.",
    note_input: "Descriere",
    note_input_hint: "Descrieți motivul returului",
    note_input_message:
      "Descrieți motivul returnării acestui articol dacă este necesar.",
    media_message:
      "Puteți încărca aici imaginea, audio sau videoclipul produsului pentru a obține asistență mai bună pentru informațiile despre starea produsului.",
    video: "Video",
    voice: "Voce",
    add_action: "Trimiteți cererea de retur",
    notifications: "Solicitarea dvs. de returnare a fost înregistrată cu succes.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Comanda",
    info: {
      title: "Produs virtual achiziționat",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Informațiile mele personale",
    name: "Nume",
    email: "E-mail",
    tel: "Telefon",
    identity: "Autentificare",
    success_kyc: "KYC verificat",
    no_kyc: "Fără KYC",
    club: "Nivel de utilizator",
    subscription: "Abonare la noutăți",
    leave_shop: "Părăsiți acest magazin și eliminați nivelul tuturor clienților",
    leave_shop_action: "Părăsiți magazinul",
    edit_personal_info: "Editați informațiile personale",
    leave_dialog: {
      title: "Părăsiți magazinul",
      message:
        "Dezabonarea la acest magazin nu va șterge informațiile și înregistrările comenzii dvs.",
      action: "Părăsesc magazinul",
    },
    notifications: {
      leave_success: "Ați ieșit din magazin",
    },
    club_table: {
      discount: "Reducere",
      limit: "Limită",
      currency: "Monedă",
      free_shipping: "Transport gratuit",
    },

    my_profile: {
      title: "Profilul meu",
      subtitle: "Acestea sunt informațiile profilului meu de client pentru magazin.",
      edit_action: "Editați profilul"
    },
    subscribe_status: {
      subscribed: "Sunt abonat să primesc cele mai recente știri și promoții prin e-mail.",
      unsubscribed: "Nu sunt abonat să primesc știri sau promoții prin e-mail."
    },
    my_club: {
      subtitle: "Nivelul clubului meu și beneficiile acestuia."
    },
    kyc: {
      subtitle: "Acestea sunt informațiile mele globale de identificare."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Avans pentru rezervare",
    deposit_preview: {
      now: "Avans acum",
      confirms: "Vânzătorul confirmă",
      manual: "Fără debitare automată",
      later: "Plătește după confirmare",
      note: "Avansul se scade din total. Plătește diferența din pagina comenzii.",
      refunds: "Restituirea avansului",
      rate: "{percent}% din avansul tău",
      kept: "Vânzătorul reține",
    },
    service_balance: "Rest de plată după confirmarea vânzătorului",
    service_cancel_refund: "Rambursare în caz de anulare",
    service_no_show_refund: "Rambursare în caz de neprezentare",
    service_other_refund: "Celelalte plăți se rambursează integral.",
    service_deposit_separate: "Comandă separat serviciile care necesită avans.",
    vendor_service_contact_notice: "Vânzătorii care se ocupă de această comandă vă pot vedea adresa de e-mail și numele sau numărul de telefon pe care îl introduceți.",
    order_summary: "Sumarul comenzii",
    bill_unavailable: "Nu am putut calcula totalul.",
    retry_bill: "Încearcă din nou",
    title: "Coș de cumpărături",
    total_price: "Valoare totală",
    shipping: "Cost de livrare",
    free_shipping: "Transport gratuit",
    shipping_not_pay: "Nu este inclus",
    total_discount: "Reducere totală",
    customer_club: "Membru Club Client",
    customer_club_discount: "Reducere pentru membri",
    final_price: "Plata finală",
    lead_time: "Timp de livrare",
    lead_time_unit: "Ore",
    receive_time: "Timp de livrare preferat",
    select_time: "Selectați timp de livrare",
    no_select_time: "Cât mai repede posibil",
    transportation_type: "Tip de livrare",
    days_input: "Zile de livrare",
    days_input_label: "Zile",
    days_input_no_data: "Selectați cel puțin o zi",
    time_input: "Timp de livrare",
    time_input_label: "Livrare la",
    time_input_label_no_data: "Selectați cel puțin un interval de timp",
    support_cod: "Plata la livrare",
    not_support_cod: "Nu se poate plăti local!",
    final_confirm_action: "Confirmarea finală a comenzii",
    pay_and_complete_action: "Plătește acum",
    pre_confirm_service: "Trimite cererea",
    cross_selling_discount: "Reducere la colectare",

    errors: {
      no_address: "Selectați adresa la care doriți să fie expediată comanda.",
      no_phone: "Introduceți un număr de contact pentru livrare.",
      select_billing_country: "Selectați țara de facturare",
      select_billing_state: "Selectați regiunea dvs. fiscală",
    },
    same_billing_address: "Informațiile de facturare sunt aceleași cu informațiile de livrare",
    invoice_recipient: "Destinatarul facturii",
    same_billing_address_desc:
      "Adresa de facturare este aceeași cu adresa de expediere.",
    custom_billing_info: "Informații de facturare diferite",
    custom_billing_info_desc:
      "Puteți introduce numărul dvs. de taxe și puteți seta o altă adresă pentru facturare.",
    basket_empty: "Coșul este gol",
    browse_products: "Continuă cumpărăturile",
    extra_shipping_count: "Veți primi {count} pachete.",
    select_location_error:
      "Găsiți locul de primire a expedierii pe hartă și faceți clic pe indicatorul din mijlocul hărții pentru a determina adresa exactă a destinatarului.",

    billing_business_desc: "Este un cont de afaceri cu un număr TAX.",
    billing_personal_desc: "Este un cont personal.",
    business_vat: {
      enter_details: "Introduceți datele de facturare",
      street_address: "Stradă și număr",
      number_hint: "Pentru verificarea codului de TVA UE, includeți prefixul țării.",
      verification_details:
        "Verificarea trimite codul dvs. de TVA și datele firmei către Sistemul de schimb de informații privind TVA (VIES) al UE.",
      verify: "Verifică codul de TVA",
      complete_details: "Pentru verificare, introduceți denumirea înregistrată a firmei și adresa completă de facturare.",
      verified: "Codul de TVA și datele firmei au fost verificate. Pentru această comandă se aplică regulile fiscale standard.",
      reverse_charge: "TVA verificat. Pentru articolele eligibile din această comandă se aplică taxarea inversă.",
      invalid: "Codul de TVA nu a putut fi validat. Verificați codul și țara. Se aplică regulile fiscale standard.",
      unavailable: "Verificarea TVA este temporar indisponibilă. Se aplică regulile fiscale standard.",
      identity_unconfirmed: "VIES nu a putut confirma aceste date ale firmei. Verificați denumirea și adresa înregistrate. Se aplică regulile fiscale standard.",
      not_eligible: "Această comandă nu este eligibilă pentru verificarea TVA UE. Se aplică regulile fiscale standard.",
      save_failed: "Modificările datelor de facturare nu au putut fi salvate.",
      retry_save: "Reîncearcă salvarea",
    },
    removed_items: {
      title: "Neinclus în această comandă",
      hint: "Puteți cumpăra în continuare restul coșului. Dacă locația sau adresa dvs. este greșită, corectați-o și articolul va reveni în coș.",
    },

    no_billing_title: "Fără facturare",
    no_billing_desc: "Lăsați adresa de facturare goală.",

    can_pay_cod_message:"Puteți plăti această comandă numerar la livrare.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "X",
    lead_unit: "Ore",
    count_input: "Numără",
    edit_add_ons: "Editează opțiunile suplimentare",

    price_changed: "Prețul s-a schimbat. Preț nou:",
    offer: "Obțineți {count}x articol cu {percent}% reducere",
    offer_free: "Obțineți {count}x gratuit",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Adresele mele",
    subtitle:"Vedeți aici adresele salvate și adăugați cu ușurință una nouă.",
    new_action: "Adresa nouă",
    receiver: "Destinatar",
    address: "Livrare",
    building_no: "Număr clădire",
    building_unit: "Unitate",
    postcode: "Cod poștal",
    tel: "Telefon",
    description: "Notă",

    map: {
      title: "Adresele mele",
      confirm: "Confirm adresa",
      address_type: "Livrare",
      receptor_type: "Destinatar",
    },
    add_dialog: {
      title: "Nume pentru adresa nouă",
      message: "Introduceți un nume pentru o nouă adresă - de ex.: Birou.",
      address_name_input: "Adresa (obligatoriu)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Cereri de retur",
    subtitle:"Vedeți aici cererile dvs. de returnare. Pentru articolele cu politică de retur, puteți trimite o cerere de returnare pe pagina comenzii.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Lista de dorințe",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Recenziile mele",
    first_post: "Prima postare",
    last_edit: "Ultima modificare",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Cardurile mele cadou",
    add_action: "Adăugați card",
    add_card_dialog: {
      title: "Adăugați card cadou",
      message:
        "Introduceți numărul cardului și codul de securitate. Un card cadou va fi adăugat în contul dvs.",
      card_number_input: "Număr de card",
      info: "Notă: Când cumpărați din magazin, vi se va afișa opțiunea de a plăti cu carduri cadou. Prin selectarea acestei opțiuni, suma soldului dvs. va fi dedusă din suma comenzii.",
      add_action: "Înregistrare card",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Comparați produsul",
    action_button: "Comparaţie",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Nu au fost adăugate produse în lista de comparație.",
      price: "Preț",
      type: "Tip",
      brand: "Marca",
      warranty: "Garanție",
      variants_comparison: "Comparați variantele de produse",
      spec: "Specificații tehnice",
      pros: "Avantaje",
      cons: "Contra",
      user_review: "Recenziile utilizatorilor",
      rating: "Evaluare",
      rating_count: "Numărul de recenzii",
      info: "Puteți partaja acest tabel de comparare a produselor cu prietenii dvs. trimițând următorul link sau îl puteți accesa mai târziu salvând linkul.",
      copy_action: "Copiați linkul de comparație",
      check_list: ["da", "Are"],
      cross_list: ["Nu", "Nu are"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Doar originale",
    only_has_discount: "Doar cu reducere",
    price_range: "Gama de prețuri",
    brands: "Marca",
    main_shop_page: "Pagina principală a magazinului",
    home: "Acasă",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Stimate {user}, ați achiziționat acest produs. Ce parere aveți despre el?",
    notification: {
      title: "Felicitări",
      message: "Recenzia dvs. a fost înregistrată.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blog",
    add_new_blog: "Articol nou",
    popular: "Popular",
    topics: "Subiecte",
    suggestions: "Sugestii",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Despre noi",
    terms: "Termeni și condiții",
    privacy: "Politica de confidențialitate și cookies",
    contact_us: "Contactează-ne",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Formular de contact",
    name: "Nume",
    email: "E-mail",
    phone: "Telefon",
    message: "Mesaj",
    notifications: {
      success: "Mesajul tau a fost trimis.",
    },
    submitted_title: "Vă mulțumim că ne-ați contactat!",
    submitted_message:
      "Apreciem timpul acordat pentru a ne contacta. Mesajul dvs. a fost primit și echipa noastră îl examinează în prezent. Vă vom răspunde cât mai curând posibil și vă mulțumim pentru răbdare în acest timp. Interesul și feedbackul dumneavoastră sunt importante pentru noi și ne angajăm să vă oferim cel mai bun suport posibil.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Scrieți-ne pe chat",
    close: "Închide chatul",
    write: "Scrieți un mesaj",
    photo: "Adaugă o fotografie",
    photo_sign_in: "Conectați-vă pentru a adăuga o fotografie",
    photo_invalid: "Alegeți o fotografie PNG, JPEG sau WebP de maximum 5 MB.",
    photo_label: "Fotografie",
    remove_photo: "Elimină fotografia",
    emoji: "Emoji",
    hello: "Bună, {name},",
    hello_guest: "Bună,",
    help: "cu ce vă putem ajuta?",
    open: "Deschis acum",
    open_until: "Deschis acum, până la {time}",
    closed: "Închis acum",
    closed_until: "Închis, deschidem: {time}",
    back_at: "Revenim: {time}",
    day_time: "{day} la {time}",
    answer_minutes: "De obicei răspundem în câteva minute",
    answer_hours: "De obicei răspundem într-o oră | De obicei răspundem în {count} ore",
    answer_days: "De obicei răspundem într-o zi | De obicei răspundem în {count} zile",
    answer_morning: "Răspundem dimineață",
    answer_open: "Răspundem când redeschidem",
    team: "{names} răspunde aici | {names} răspund aici",
    answered: "{name} v-a răspuns",
    typing: "Scrie…",
    from: "{name} de la {shop}",
    about: "Despre {name}",
    this_product: "Acest produs",
    order: "Comanda {code}",
    quick: "Răspunsuri rapide",
    conversations: "Conversațiile dvs.",
    sign_in: "Autentificare",
    sign_in_help: "Vedeți conversațiile și comenzile dvs.",
    fresh: "Conversație nouă",
    start: "Începeți o conversație nouă",
    end: "Încheie conversația",
    ended: "Conversație încheiată: {day}",
    rate: "Cum ne-am descurcat?",
    rate_help: "{name} și echipa văd evaluarea dvs.",
    rate_help_team: "Echipa noastră vede evaluarea dvs.",
    thanks: "Vă mulțumim!",
    rate_1: "Rău",
    rate_2: "Slab",
    rate_3: "Acceptabil",
    rate_4: "Bine",
    rate_5: "Excelent",
    where: "Unde să vă răspundem?",
    where_help: "Răspunsul nostru vine aici și prin e-mail.",
    name: "Numele dvs.",
    send_message: "Trimite mesajul",
    sent_title: "Mesaj trimis",
    away: "Acum este închis. Răspunsul nostru vine și prin e-mail.",
    away_until: "Acum este închis, deschidem {time}. Răspunsul nostru vine și prin e-mail.",
    sent: "Trimis",
    not_sent: "Netrimis",
    retry: "Încercați din nou",
    copy_code: "Copiază codul",
    off: "reducere",
    use_in_cart: "Folosește în coș",
    used: "Aplicat în coșul dvs.",
    cart_empty: "Adăugați mai întâi un produs în coș, apoi folosiți acest cod.",
    from_price: "De la {price}",
    up_to: "Până la {price}",
    until: "până la {date}",
    gift_card: "Card cadou",
    gift_added: "Adăugat în contul dvs.",
    gift_cards: "Vezi cardurile mele cadou",
    in_cart: "În coșul dvs.",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Confirmarea plății",
      payment_success: "Plata finalizată.",
      buy_title: "Cumpără",
      pay_by_giftcards: "Comanda dvs. a fost plătită cu un card cadou.",
      free_order: "Comanda dvs. este gratuită.",
      pay_by_cod: "Comanda dvs. a fost adăugată ca ramburs la livrare.",
      pay_by_dir:
        "Comanda dvs. a fost adăugată cu succes. Acum puteți plăti prin transfer direct de bani și apoi puteți încărca chitanța de plată pe pagina comenzii.",
      pay_title: "Plată",
      qr_code_payment: "Adresa codului QR de plată a fost creată.",
      connecting_to_online_gateway: "Conectarea la metoda de plată online.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Rămas până la începere",
    title_between_start_end: "Rămas până la final",
    title_after_end: "Terminat",
    title_no_start_end: "Fără perioadă de timp!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Puteți primi un cadou per comandă.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Alege cuponul",
    coupon_code: "Cod cupon",
    add_coupon: "Adăugați cupon",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Forma de avocado nu este activată!",
    last_update: "Ultima actualizare:",
    step1:
      "1. Introduceți numele și detaliile produsului pe care doriți să îl comandați și faceți clic pe butonul Adaugă.",
    title_plc: "Introduceți numele produsului.",
    description_plc: "Aveți mai multe descrieri de produse?",
    link_plc: "Aveți un link către produs?",
    image: "imaginea produsului",
    image_msg: "Puteți trimite imaginea produsului dacă este necesar.",
    add_item: "Adaugare element",
    items_list: "Lista produselor solicitate",
    currency_msg: "Trebuie să plătiți suma acestei comenzi cu această monedă.",
    step2:
      "2. După ce ați adăugat toate articolele dorite, faceți clic pe butonul de solicitare de revizuire a comenzii. În această etapă, vom analiza comanda și vă vom informa despre preț. Făcând clic pe acest link, veți putea vedea prețul și linkul de plată.",
    order_action: "Înregistrarea comenzii",
    show_all: "Arată tot",
    show_accepted: "Afișați articolele confirmate",
    last_orders: "Lista comenzilor tale recente",
    pending_status: "în curs de revizuire",
    check_now: "Verificați comanda",
    add_new_order: "Faceți o nouă comandă",
    pay_online: "Plătiți online",
    pricing_not_completed_message:
      "Comanda dvs. este în curs de examinare. Comanda dvs. va fi revizuită, vom stabili prețul și apoi veți putea plăti comanda.",

    select_address_message:
      "Vă rugăm să introduceți adresa dvs. și apoi puteți trimite comanda.",

    delete_item_dialog: {
      title: "Scoateți articolul din coșul de cumpărături",
      message: "Doriți să ștergeți acest articol din coș?",
      action: "Da, șterge",
    },

    notifications: {
      order_success: "Comanda dvs. a fost plasată cu succes.",
      delete_success: "Element șters.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Crearea comenzii",
    message:
      "Creați lista de produse pe care doriți să le cumpărați scanând codul produsului.",

    currency_msg: "Moneda cu care doriți să plătiți.",
    order_action: "Plată",
    add_new_order: "Comandă nouă",
    continue_order: "Continuați comanda",

    delete_item_dialog: {
      title: "Scoateți articolul din coșul de cumpărături",
      message: "Doriți să ștergeți acest articol din coș?",
      action: "Da, șterge",
    },
    notifications: {
      order_success: "Comanda dvs. a fost plasată cu succes.",
      delete_success: "Element șters.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Încărcați foto/scanare chitanță plată.",
    upload_payment_receipt_done:
      "✔ Ați încărcat deja imaginea chitanței, așteptați aprobarea noastră. Dacă trebuie să o schimbați, puteți înlocui imaginea anterioară cu una nouă.",
    public_form_title: "Informații despre cont pentru transferul de bani",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Lista de lucruri de făcut",
      message: "Specificați titlurile lucrării pe care doriți să o faceți și spuneți cumpărătorului cât de mult a progresat.",
    },
    booking: {
      title: "Rezervare",
      message: "Această comandă va fi procesată la o oră specificată, clientul a selectat perioada dorită, dacă doriți să faceți modificări în perioada selectată, anunțați clientul.",

      selected_checkin: "Check-in selectat de către client",
      selected_checkout: "Check-out selectat de către client",
      change_days_question:
        "Trebuie să schimbați în zilele selectate de client?",
      show_calendar: "Afișați calendarul comenzilor",
    },
    pricing: {
      title: "Prețuri",
      message: "Cât plătiți pentru acest serviciu?",
    },
    subscription: {
      title: "Abonament",
      message:
        "Puteți alege perioada de abonament cumpărând acest serviciu zilnic. Anunțați cumpărătorul dacă doriți să modificați valorile implicite pe care le-ați introdus deja.",
      duration: "Perioada de abonament",
    },
    charge: {
      title: "Taxare",
      message:
        "Ați specificat o taxă pentru acest articol. Puteți modifica valoarea taxei pentru articolul achiziționat de client.",
      charge: "Taxează",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Se așteaptă verificarea accesului...",
    no_access_message:
      "Din păcate, nu aveți acces la magazinul nostru.<br/> Va rog sa ne contactati.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Distribuie comanda",
    title: "Distribuiți această comandă altora.",
    message:
      "Este un link securizat, distribuiți-l doar celor pe care îi cunoașteți. Toți cei care au acest link vă pot duplica comanda și pot vedea adresa selectată. Acesta va conține informații despre coșul dvs. actual.",
    valid_period: "Acest link va expira după 48 de ore.",
    import_order_action: "Comanda de import",
    retrieve_dialog_title: "Preluați comanda externă",
    address_included: "Distribuie articole din coș + Adresă",
    address_excluded: "Distribuiți numai articolele din coș",
    shared_cart_title: "Coșul dvs. partajat",
    shared_cart_help: "Verificați aceste produse și adăugați-le în coș când sunteți gata.",
    shared_cart_quantity: "Cantitate: {count}",
    shared_cart_action: "Adaugă în coșul meu",
    shared_cart_added: "Articolele au fost adăugate în coș",
    shared_cart_add_failed: "Articolele nu au putut fi adăugate. Încercați din nou.",
    shared_cart_unavailable: "Acest link de coș nu este disponibil. Cereți magazinului să vă trimită un link nou.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Preturi",
    inventory: "Inventar",
    discount: "Reducere",
  },

  rating: {
    product_rating_message:
      "Acest produs a primit o evaluare de {rate} din 5 stele și a fost evaluat de {rate_count} persoane.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Explora!",
      same_tags_subtitle: "Găsiți mai multe articole conexe remarcabile.",
      same_category_subtitle: "Găsiți mai multe articole remarcabile în această categorie.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Comandați {product} împreună cu",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Vedeți magazinul {vendor}",
  },

  login: {
    welcome: "Bun venit",
  },


};
