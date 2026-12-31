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
    buy_in_store: "Bli në dyqan",
    buy_handoff: "Vazhdoni te dyqani për të përfunduar blerjen.",
    open_image: "Hap imazhin e produktit",
    select_media: "Zgjidh median {number}",
    previous_media: "Media e mëparshme",
    next_media: "Media tjetër",
    price_unavailable: "Çmimi nuk është i disponueshëm",
    price_unavailable_help: "Çmimi për këtë zgjedhje nuk është i disponueshëm. Hapni dyqanin për të parë çmimin aktual.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Shumë të varfër", "I varfër", "Normale", "Mirë", "I shkëlqyer"],

  /** @see SFooterSection **/
  footer: {
    map: "Harta",
    email: "E-mail",
    phone: "Telefoni",
    address: "Adresë",

    copyright:
      "Përdorimi i përmbajtjes vetëm për qëllime jo komerciale dhe duke iu referuar burimit (lidhja me {shop_title}). Të gjitha të drejtat e rezervuara për {shop_title}.",
    powered_by: "Mundësuar nga",
    privacy: "Politika e privatësisë",
    term_of_use: "Kushtet e përdorimit",
    shop_app_setting: "Cilësimet e dyqanit dhe GDPR",

    dialog_setting: {
      title: "Cilësimi i aplikacioneve të dyqaneve",
      app_list: "Lista e aplikacioneve",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "E shitur",
    review_unit: "Rishikimi",
    not_original: "Jo origjinale",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filtro",
    native: {
      title: "Hyrja në aplikacion",
      message:
        "Ky aplikacion kërkon qasje në informacionin e llogarisë tuaj të dyqanit. Kjo përfshin aksesin te emri, numri i kontaktit, adresa, emaili, historiku i porosive, porositja dhe postimi i komenteve në këtë dyqan.",
      message_bold:
        "Sigurohuni që të përdorni aplikacionin zyrtar të dyqanit për të hyrë në këtë dyqan.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Ndaj sipas",
    title_small: "Ndaj sipas..",
    nothing: "asgjë",
    most_views: "Shumica e shikimeve",
    most_likes: "Më popullorja",
    most_recent: "Më të rejat",
    most_sell: "Më i shitur",
    cheapest: "Më e lira",
    most_expensive: "Me i shtrenjte",
    only_available: "Në dispozicion",
    view_mode: {
      normal: "Normale",
      grid: "Rrjeti",
      list: "Pamje me rreshta",
      insta: "Pamje Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "E rreme",
    action: "Ankand",
    compare_limit: "Kufiri 10 artikujsh",
    compare_add: "Shto te Krahasimi",
    compare_be_in_list: "Në krahasim",

    type: "Lloji",
    brand: "Markë",
    category: "Kategoria",
    discount: "Zbritje",
    track_price: "Gjurmo çmimin",
    waiting_for_auction: "Në pritje të ankandit?",
    inform_auction: "Më tregoni për ankand",
    return_in_days: "Kthimi i garancisë për {days} ditë",
    support24h7: "Mbështetje 24 orë 7 ditë",
    support_normal: "Mbështetje për orarin e punës",
    original_guarantee: "Garancia origjinale",
    cod_payment: "Mbështetje me para në dorëzim",

    pros: "Pro",
    cons: "Kundër",

    external_link: "Lexo më shumë",
    notifications: {
      congratulation: "urime",
      waiting_list_add_success:
        "Ne do t'ju njoftojmë kur ky produkt të dalë në ankand.",
      waiting_list_delete_success: "Keni dalë nga lista e pritjes së ankandit.",
    },

    offer_message: "Bli {min_quantity} Merr {percent}% ulje për këta artikuj",
    up_to: "Deri në {per_order}x për porosi",
    get_free: "ÇLIROHEM",
    get_off: "PËRFERNI {percent}% ULJE",
    select_a_vendor_message: "Ju lutemi zgjidhni një shitës.",
    product_description_header: "Prezantimi i {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Sasia e faturuar · {count} {unit}",
    estimated_total: "Totali i vlerësuar",
    enter_area: "Vendosni gjerësinë dhe gjatësinë",
    enter_volume: "Vendosni gjerësinë, gjatësinë dhe lartësinë",
    check_dimensions: "Kontrolloni përmasat e shënuara",
    minimum_size: "Minimumi i faturimit · {count} {unit}",
    invalid_dimension: "Vendosni {range} {unit}",
    min_dimension: "Të paktën {min} {unit}",
    max_dimension: "Më së shumti {max} {unit}",
    size_unavailable: "Kjo masë është jashtë sasisë së disponueshme. Kontrolloni përmasat.",
    update_size: "Përditëso masën në shportë",
    waiting_for_availability: "Në pritje të disponueshmërisë",
    inform_me_when_available: "Duke pritur për këtë?",
    pay_buy: "Paguaj & Bli",
    quantity: "Numëroni",
    quantity_in_basket: "Artikujt në karrocë",
    count_unit: "x",
    remove: "Hiq",
    add_to_basket: "Shto në shportë",
    buy: "Blej",
    subscribe_now: "Abonohu Tani",
    unsubscribe: "Çregjistrohu",
    select_a_subscription_plan: "Së pari zgjidhni një plan!",
    manage_subscriptions: "Menaxho abonimet",
    notifications: {
      inform_add_success: "Ne do t'ju njoftojmë kur të jetë i disponueshëm.",
      inform_remove_success: "Ju jeni hequr nga lista e pritjes.",
    },
    zip_pin_input: "Kodi ZIP / PIN",
    zip_pin_not_available_msg: "Nuk është i disponueshëm në këtë vendndodhje!",
    zip_pin_placeholder: "Zgjidh kodin ZIP/PIN...",
    sales_location: "Nga po blini?",
    sales_location_country: "Vendi",
    sales_location_state: "Shteti ose rajoni",
    sales_location_postal: "Kodi postar",
    sales_location_use: "Përdor këtë vendndodhje",
    sales_location_saved: "Vendndodhja u zgjodh",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Rishikimi",
    spec: "Specifikime",
    comments: "Komentet",
    price: "Çmimi",
    rate: "Vlerësoni",
    comment: "Komentoni",
    warranty: "Garancia",
    return_policy: "Politika e Kthimit",
    guide: "Udhëzues",
    shipping: "Transporti",
    related_products_title: "Produkte të ngjashme",
    related_categories_title: "Zbuloni në koleksione",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Historia e porosive",
      profile: "Profili im",
      favorites: "Artikujt e preferuar",
      gift_cards: "Kartat e dhuratave",
      return_requests: "Porositë e kthyera",
      basket: "Karroca e blerjeve",
    },
    user_menu: {
      my_shops: "Dyqanet e Mia",
      go_to_admin: "Menaxho {shop_name}",
      exit_from: "Dil nga {shop_name}",
      logout_failed: "Dalja nuk u krye. Provoni përsëri.",
      chips: "{chips} Patate të skuqura",
    },
    login_to_shop: "Hyr në dyqan",
    login_to_shop_short: "identifikimi",
    item_in_basket_message: "{count} Ky artikull është në shportën tuaj.",
    search_title: "Kërko në dyqanin {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Karrocë",
    basket_is_empty: "Karroca juaj është bosh.",
    total_price: "Totali",
    view_basket: "Karroca juaj",
    more: "Më shumë ...",
    accept_and_pay: "Përfundimi",
    items: "Artikujt",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Refuzuar",
    table: {
      code: "Kodi i porosisë",
      reserved: "Data",
      delivery_state: "Statusi i dorëzimit",
      price: "Çmimi gjithsej",
      status: "Statusi i pagesës",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Kodi i porosisë",
      items: "Artikuj",
      reserved: "Data",
      delivery_state: "Statusi i fundit",
      price: "Çmimi gjithsej",
      status: "Statusi i pagesës",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Kartë Dhuratë",
      comments: "Komentet",
      favorites: "Të preferuarat",
      return_requests: "Kthimet",
      addresses: "Adresat",
      profile: "profili",
      orders: "Porositë",
      wallets: "Kuletat",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Kuletat e mia",
    subtitle: "Nëse kualifikoheni dhe një program cashback është aktiv, një pjesë e porosisë suaj do të kreditohet në kuletën tuaj. Këto fonde mund t'i përdorni në blerjen tuaj të ardhshme."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Gjendja e kuletës sime",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Rendit",

    hero: {
      placed: "Porositur më {date}",
      items: "{count} artikull | {count} artikuj",
      track: "Ndiq paketën",
      cancel_countdown: "Koha e mbetur para se kjo porosi të anulohet:",
      pay: { title: "Përfundoni pagesën", lead: "Porosia juaj u ruajt. Paguani tani dhe ne do t’ia dërgojmë shitësit." },
      review: { title: "Porosia u mor", lead: "Shitësi po e shqyrton porosinë tuaj dhe do ta konfirmojë së shpejti." },
      confirmed: { title: "Porosia u konfirmua", lead: "Shitësi e konfirmoi porosinë tuaj dhe do të fillojë ta përgatisë." },
      preparing: { title: "Porosia juaj po përgatitet", lead: "Shitësi po e përgatit porosinë tuaj." },
      sent: { title: "Në rrugë drejt jush", lead: "Porosia juaj u dërgua. Ndiqeni me të dhënat e gjurmimit më poshtë." },
      pickup: { title: "Gati për t’u marrë", lead: "Porosia juaj ju pret në pikën e marrjes." },
      pickup_action: "Detajet e marrjes",
      delivered: {
        title: "U dorëzua",
        lead: "Porosia juaj përfundoi. Faleminderit për blerjen.",
        lead_dated: "Porosia juaj u dorëzua më {date}.",
        lead_return: "Artikujt e përshtatshëm mund të kthehen deri më {date}.",
      },
      cancelled: { title: "Porosia u anulua", lead: "Kjo porosi u anulua." },
    },

    credit_notes: {
      title: "Notat e kreditit",
      invoice: "Fatura origjinale",
      issued: "Lëshuar më {date}",
      full: "Rimbursim i plotë",
      partial: "Rimbursim i pjesshëm",
      preview: "Shiko PDF-në",
      preview_named: "Shiko PDF-në e notës së kreditit {number}",
      download: "Shkarko PDF-në",
      download_named: "Shkarko PDF-në e notës së kreditit {number}",
      unavailable: "Notat e kreditit nuk u ngarkuan.",
      denied: "Notat e kreditit nuk janë të disponueshme me këtë qasje në porosi.",
      pdf_unavailable: "Ky PDF nuk u hap. Provoni përsëri.",
      retry: "Riprovo",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Pagesa",
      payment_waiting: "Në pritje të pagesës",
      payment_completed: "I paguar",
      table: {
        title: "Titulli",
        amount: "Shuma",
        description: "Përshkrim",
      },
      total_payment: "Shuma e paguar",
      discount: "Zbritje",
      discount_code: "Kodi i zbritjes",
      delivery_fee: "Kostoja e transportit",
      delivery_fee_after: "Asnjë dërgesë e paguar",

      total_price: "Çmimi gjithsej i artikujve",
      total_items_discount: "Zbritje për artikujt",
      total_price_after_offers: "Totali pas aplikimit të ofertave",
      total_order_price_before_tax: "Çmimi gjithsej para tatimit",

      buyer_payment: "Shuma e pagesës së blerësit",

      payment_is_in_require_capture_message:
        "E kemi marrë pagesën tuaj, por ajo ende nuk është kapur.",
      settle_the_earlier_bill_first: "Shlyeni fillimisht faturën e mëparshme!",
      total: "Totali",
      invoice_pdf: "Shkarko faturën (PDF)",
      details: "Detajet e pagesës",
      subscribed: "Abonimi aktiv",
      unsubscribed: "Abonimi u anulua",
      not_paid_yet: "Ende i papaguar",
      cash_review_pending: "Pagesa me para në dorë po verifikohet",
      by_subscription: "Me abonim",
      portal: "Menaxho abonimin",
      portal_note: "Historiku i faturimit, planet aktuale dhe mënyrat e ruajtura të pagesës.",
    },
    billing: {
      title: "Të dhënat e faturimit",
      tax_id: "Numri tatimor",
    },
    chat: {
      empty: "Keni pyetje për këtë porosi? Shkruajini shitësit këtu.",
      placeholder: "Shkruani një mesazh për shitësin",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Klienti nuk u paraqit",
      your_timezone: "Zona juaj kohore",
      provider_time: "Ora e ofruesit",
      add_to_calendar: "Shto në kalendar",
      appointment_reminder: "Më dërgo email një orë para takimit",
      title: "Ecuria e shërbimit",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Kërkesat për kthim",
    },
    files: {
      scan_note: "Skanoni skedarët e shkarkuar me antivirus para se t’i hapni.",
      count: "{count} skedar | {count} skedarë",
      contact: "Kontakto dyqanin",
      paused: "Shkarkimet janë pezulluar.",
      paused_until: "Shkarkimet janë pezulluar deri më {date}.",
      paused_note: "Skedari juaj është i sigurt dhe porosia mbetet në llogarinë tuaj. Kontaktoni dyqanin.",
      paused_until_note: "Shkarkimet e dyqanit janë shpenzuar për momentin. Skedari juaj është i sigurt dhe porosia mbetet në llogarinë tuaj. Kontaktoni dyqanin nëse ju duhet një skedar më herët.",
      paused_list_note: "Kontaktoni dyqanin nëse ju duhet një skedar më herët.",
      gone: "Ky skedar nuk është më i disponueshëm.",
      gone_note: "Kontaktoni dyqanin. Porosia dhe fatura e saj mbeten në llogarinë tuaj.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Tërheqja nga porosia",
      withdrawn: "Jeni tërhequr nga kjo porosi.",
      until: "Mund të tërhiqeni nga kjo porosi deri më {date}.",
      expired: "Afati i tërheqjes për këtë porosi ka skaduar.",
      expired_on: "Afati i tërheqjes për këtë porosi përfundoi më {date}.",
      no_auto_refund:
        "Rimbursimi automatik nuk mbështetet për këtë mënyrë pagese. Ju lutemi kontaktoni shitësin.",
      action: "Tërhiqu nga porosia",
      confirm_title: "Konfirmoni tërheqjen nga porosia",
      confirm_message:
        "Ky veprim kërkon rimbursim të plotë automatik të shumës së paguar. Nëse porosia nuk është dërguar, ajo do të anulohet automatikisht.",
      confirm_check:
        "Konfirmoj se dua të tërhiqem nga kjo porosi dhe kërkoj rimbursim të plotë.",
      confirm_action: "Konfirmo tërheqjen",
      submitted: "Kërkesa për tërheqje nga porosia u dërgua.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Dorëzimi",
      subtitle: "Informacioni i blerësit",
      confirm_received_action: "Konfirmo marrjen e produktit",
      confirm_received_info:
        "Klikoni butonin e konfirmimit nëse keni marrë porosinë. Nëse është e nevojshme, do të jeni në gjendje të paraqisni një referim nëse merrni konfirmim.",
      confirm_title: "E morët porosinë?",
      confirm_pickup_title: "E morët porosinë në pikën e marrjes?",
      confirm_auto: "Përndryshe, ajo përfundon automatikisht {when}.",
      Recipient: "Marrësi",
      bill: "Fatura",
      name: "Emri",
      tel: "Telefoni",
      email: "E-mail",
      country: "Vendi",
      state: "shteti",
      city: "Qyteti",
      address: "Adresë",
      building_no: "Numri i ndërtesës",
      unit_no: "Numri i njësisë",
      postal_code: "Kodi Postar",
      description: "Përshkrim",
      order_delivered: "Porosia është dorëzuar.",
      delivery_time: "Koha e dërgimit",
      tracking_code: "Kodi i ndjekjes",
      tracking_url: "Ndjekja e URL-së",
      copy: "Kopjo",
      copied: "U kopjua",
      track_carrier: "Ndiqe në faqen e transportuesit",
      delivered_on: "U dorëzua më {date}.",
      picked_up_on: "U mor më {date}.",
      cancelled_before_ship:
        "Kjo porosi u anulua para se të dërgohej. Asgjë nuk do të dorëzohet.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Përditësimet e dërgesës",
        pickup_title: "Përditësimet e marrjes",
        carrier: "Dërguar me",
        service: "Shërbimi i transportit",
        courier: "Korrieri i dyqanit",
        store: "Dorëzim nga dyqani",
        call_courier: "Telefono korrierin",
        waiting: "Përditësimet e gjurmimit shfaqen këtu sapo porosia të dërgohet.",
        waiting_pickup:
          "Këtu do të shihni kur porosia juaj të jetë gati për t’u marrë.",
        placed: "Porosia u bë",
        scheduled: "Marrja nga transportuesi u planifikua",
        sent_service: "Iu dorëzua {carrier}",
        sent_courier: "Iu dorëzua korrierit",
        sent_store: "Dërguar nga {seller}",
        ready: "Gati për t’u marrë",
        ready_note: "Porosia juaj ju pret në pikën e marrjes.",
        transit: "Në tranzit",
        transit_service:
          "{carrier} po e transporton paketën tuaj. Skanimet e reja të transportuesit shfaqen këtu.",
        transit_courier: "{carrier} është në rrugë me porosinë tuaj.",
        transit_store:
          "{seller} e dorëzon vetë këtë porosi. Kjo metodë nuk ka gjurmim në kohë reale.",
        scan: "Përditësim nga transportuesi",
        cod_paid: "Pagesa u arkëtua në dorëzim",
        delivered: "U dorëzua",
        delivered_note: "Iu dorëzua marrësit",
        picked_up: "U mor",
        picked_up_note: "U mor në pikën e marrjes",
        returned: "U kthye te shitësi",
        returned_note: "Paketa u kthye mbrapsht dhe nuk arriti te ju.",
        canceled: "Dërgesa u anulua",
        canceled_note: "Shitësi ose transportuesi e anuloi këtë dërgesë.",
        next_delivery: "Dorëzimi",
        next_pickup: "Marrja",
      },

      notifications: {
        confirm_delivery: "Porosia juaj është konfirmuar.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garancia e origjinalitetit të mallrave",
      return: "Kthimi",
      return_item: "Kthe artikullin",
      customized: "I personalizuar",
      waiting_confirm: "Në pritje të konfirmimit të shitësit për këtë artikull",
      returnable_until: "Mund të kthehet deri më {date}",
      return_requested: "Kthimi u kërkua",
      view_request: "Shiko kërkesën",
      table: {
        product: "Emri i produktit",
        count: "Numëroni",
        unit_price: "Çmimi për njësi",
        total_price: "Çmimi gjithsej",
        discount: "Zbritje",
        final_price: "Çmimi përfundimtar",
        returned: "U kthye",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Kthimi",
    count_input: "Numri i artikujve të kthyer",
    count_input_message: "Sa artikuj ktheni?",
    reason_input: "Arsyeja e kthimit",
    reason_input_message: "Zgjidhni arsyen e kthimit të këtij artikulli.",
    note_input: "Përshkrim",
    note_input_hint: "Përshkruani arsyen e kthimit..",
    note_input_message:
      "Përshkruani arsyen e kthimit të këtij artikulli nëse është e nevojshme.",
    media_message:
      "Mund të ngarkoni imazh, audio ose video të produktit këtu për të marrë mbështetje më të mirë për informacionin e statusit të produktit. Zgjedhja e skedarit do të dërgohet dhe konfirmohet automatikisht.",
    video: "Videoklip",
    voice: "Zëri",
    add_action: "Dërgo kërkesën për kthim",
    notifications: "Kërkesa juaj për kthim është regjistruar me sukses.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Rendit",
    info: {
      title: "Produkt digjital i blerë",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Informacioni im personal",
    name: "Emri",
    email: "E-mail",
    tel: "Telefoni",
    identity: "Autentifikimi",
    success_kyc: "KYC i verifikuar",
    no_kyc: "Pa KYC",
    club: "Niveli i përdoruesit",
    subscription: "Abonimi i lajmeve",
    leave_shop: "Dilni nga ky dyqan dhe hiqni të gjithë klientët në nivel",
    leave_shop_action: "Largohu nga dyqani",
    edit_personal_info: "Redakto të dhënat personale",
    leave_dialog: {
      title: "Largohu nga dyqani",
      message:
        "Çregjistrimi në këtë dyqan nuk do të fshijë informacionin dhe të dhënat e porosisë tuaj.",
      action: "Largohu",
    },
    notifications: {
      leave_success: "Largohu nga dyqani",
    },
    club_table: {
      discount: "Zbritje",
      limit: "Kufiri",
      currency: "Monedha",
      free_shipping: "Transport falas",
    },

    my_profile: {
      title: "Profili im",
      subtitle: "Ky është informacioni i profilit tim të klientit për dyqanin.",
      edit_action: "Ndrysho profilin"
    },
    subscribe_status: {
      subscribed: "Jam i abonuar të marr lajmet dhe promocionet më të fundit me e-mail.",
      unsubscribed: "Nuk jam i abonuar të marr lajme ose promocione me e-mail."
    },
    my_club: {
      subtitle: "Niveli im i klubit dhe përfitimet e tij."
    },
    kyc: {
      subtitle: "Ky është informacioni im global i identifikimit."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Parapagimi për rezervimin",
    deposit_preview: {
      now: "Parapagimi tani",
      confirms: "Shitësi konfirmon",
      manual: "Pa debitim automatik",
      later: "Paguani pas konfirmimit",
      note: "Parapagimi zbritet nga shuma totale. Paguani pjesën e mbetur në faqen e porosisë.",
      refunds: "Rimbursimi i parapagimit",
      rate: "{percent}% e parapagimit tuaj",
      kept: "Shitësi mban",
    },
    service_balance: "Shuma e mbetur pas konfirmimit nga shitësi",
    service_cancel_refund: "Rimbursimi në rast anulimi",
    service_no_show_refund: "Rimbursimi nëse nuk paraqiteni",
    service_other_refund: "Të gjitha pagesat e tjera rimbursohen plotësisht.",
    service_deposit_separate: "Porosit veçmas shërbimet që kërkojnë parapagim.",
    vendor_service_contact_notice: "Shitësit që trajtojnë këtë porosi mund të shohin adresën tuaj të emailit dhe emrin ose numrin e telefonit që vendosni.",
    order_summary: "Përmbledhja e porosisë",
    bill_unavailable: "Nuk mundëm ta llogaritnim totalin tuaj.",
    retry_bill: "Provo përsëri",
    title: "Karroca e blerjeve",
    total_price: "Shuma totale",
    shipping: "Kostoja e transportit",
    free_shipping: "Transport falas",
    shipping_not_pay: "Nuk përfshihen",
    total_discount: "Zbritje totale",
    customer_club: "Anëtar i Klubit të Klientëve",
    customer_club_discount: "Zbritje për anëtarët",
    final_price: "Pagesa përfundimtare",
    lead_time: "Koha e përgatitjes",
    lead_time_unit: "Ora",
    receive_time: "Koha e preferuar e dorëzimit",
    select_time: "Zgjidhni kohën e dorëzimit",
    no_select_time: "Sa me shpejt te jete e mundur",
    transportation_type: "Lloji i transportit",
    days_input: "Ditët e dorëzimit",
    days_input_label: "Ditët",
    days_input_no_data: "Zgjidhni të paktën një ditë",
    time_input: "Koha e dërgimit",
    time_input_label: "Dorëzimi në",
    time_input_label_no_data: "Zgjidhni të paktën një interval kohor",
    support_cod: "Para ne dore gjate dorezimit",
    not_support_cod: "Nuk mund të paguaj në vend!",
    final_confirm_action: "Konfirmimi përfundimtar i porosisë",
    pay_and_complete_action: "Paguaj tani",
    pre_confirm_service: "Paraqisni kërkesë",
    cross_selling_discount: "Zbritje në koleksion",

    errors: {
      no_address: "Zgjidhni adresën në të cilën dëshironi të dërgohet porosia juaj.",
      no_phone: "Vendosni një numër kontakti për të koordinuar marrjen e mallrave.",
      select_billing_country: "Zgjidhni vendin tuaj të faturimit",
      select_billing_state: "Zgjidhni rajonin tuaj tatimor",
    },
    same_billing_address: "Informacioni i faturimit është i njëjtë me informacionin e marrësit",
    invoice_recipient: "Marrësi i faturës",
    same_billing_address_desc:
      "Adresa e faturimit është e njëjtë me adresën e transportit.",
    custom_billing_info: "Informacione të ndryshme faturimi",
    custom_billing_info_desc:
      "Mund të vendosni numrin tuaj tatimor dhe të caktoni një adresë tjetër për faturim.",
    basket_empty: "Shporta është bosh",
    browse_products: "Vazhdo blerjet",
    extra_shipping_count: "Do të merrni {count} paketa.",
    select_location_error:
      "Gjeni vendin e marrjes së dërgesës në hartë dhe klikoni në treguesin në mes të hartës për të përcaktuar adresën e saktë të marrësit.",

    billing_business_desc: "Është një llogari biznesi me numër tatimor.",
    billing_personal_desc: "Është një llogari personale.",
    business_vat: {
      enter_details: "Vendosni të dhënat e faturimit",
      street_address: "Adresa e rrugës",
      number_hint: "Për verifikimin e numrit të TVSH-së në BE, përfshini prefiksin e vendit.",
      verification_details:
        "Verifikimi dërgon numrin tuaj të TVSH-së dhe të dhënat e biznesit në Sistemin e Shkëmbimit të Informacionit për TVSH-në (VIES) të BE-së.",
      verify: "Verifiko numrin e TVSH-së",
      complete_details: "Për verifikim, vendosni emrin e regjistruar të biznesit dhe adresën e plotë të faturimit.",
      verified: "Numri i TVSH-së dhe të dhënat e biznesit u verifikuan. Për këtë porosi zbatohen rregullat standarde tatimore.",
      reverse_charge: "TVSH-ja u verifikua. Për artikujt e përshtatshëm në këtë porosi zbatohet autongarkesa e TVSH-së.",
      invalid: "Numri i TVSH-së nuk u vërtetua. Kontrolloni numrin dhe vendin. Zbatohen rregullat standarde tatimore.",
      unavailable: "Verifikimi i TVSH-së është përkohësisht i padisponueshëm. Zbatohen rregullat standarde tatimore.",
      identity_unconfirmed: "VIES nuk mundi t’i konfirmonte këto të dhëna biznesi. Kontrolloni emrin dhe adresën e regjistruar. Zbatohen rregullat standarde tatimore.",
      not_eligible: "Kjo porosi nuk kualifikohet për verifikimin e TVSH-së në BE. Zbatohen rregullat standarde tatimore.",
      save_failed: "Ndryshimet e faturimit nuk u ruajtën.",
      retry_save: "Riprovo ruajtjen",
    },
    removed_items: {
      title: "Nuk përfshihet në këtë porosi",
      hint: "Mund ta blini ende pjesën tjetër të shportës suaj. Nëse vendndodhja ose adresa juaj është e gabuar, korrigjojeni dhe artikulli do të kthehet në shportë.",
    },

    no_billing_title: "Nuk ka faturim",
    no_billing_desc: "Lëreni adresën e faturimit bosh.",

    can_pay_cod_message:"Këtë porosi mund ta paguani me para në dorë në momentin e dorëzimit.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Ora",
    count_input: "Numëroni",
    edit_add_ons: "Ndrysho shtesat",

    price_changed: "Çmimi ka ndryshuar. çmim i ri:",
    offer: "Merr {count}x artikull me {percent}% ulje",
    offer_free: "Merr {count}x falas",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Adresat e mia",
    subtitle:"Shikoni këtu adresat tuaja të ruajtura dhe shtoni lehtësisht një të re.",
    new_action: "Adresa e re",
    receiver: "Marrësi",
    address: "Adresë",
    building_no: "targë",
    building_unit: "njësi",
    postcode: "Kodi Postar",
    tel: "Telefoni",
    description: "shënim",

    map: {
      title: "Adresat e mia",
      confirm: "Regjistrimi i adresës",
      address_type: "Adresë",
      receptor_type: "Marrësi",
    },
    add_dialog: {
      title: "Emri i adresës së re",
      message: "Futni një titull për një adresë të re.",
      address_name_input: "Adresa (kërkohet)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Kërkesat për kthim",
    subtitle:"Shikoni këtu kërkesat tuaja të kthimit. Për artikujt me politikë kthimi, mund të paraqisni një kërkesë kthimi në faqen e porosisë.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Lista e dëshirave",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Komentet e mia",
    first_post: "Postimi i parë",
    last_edit: "Redaktimi i fundit",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Kartat e mia të dhuratave",
    add_action: "Shto kartë",
    add_card_dialog: {
      title: "Shto një kartë dhuratë",
      message:
        "Futni numrin e kartës dhe kodin e sigurisë. Një kartë dhuratë do të shtohet në llogarinë tuaj.",
      card_number_input: "Numri i kartes",
      info: "Shënim: Kur blini nga dyqani, do t'ju shfaqet mundësia e pagesës me karta dhuratë. Duke zgjedhur këtë opsion, shuma e bilancit tuaj të rimbushjes do të zbritet nga shuma e porosisë.",
      add_action: "Regjistrimi i Kartës",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Krahasoni produktin",
    action_button: "Krahasoni",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Asnjë produkt nuk u shtua për krahasim.",
      price: "Çmimi",
      type: "Lloji",
      brand: "Markë",
      warranty: "Garancia",
      variants_comparison: "Krahasoni variantet e produktit",
      spec: "Specifikimet teknike",
      pros: "Pro",
      cons: "Kundër",
      user_review: "Komentet e përdoruesve",
      rating: "Vlerësimi",
      rating_count: "Numri i komenteve",
      info: "Ju mund ta ndani këtë tabelë të krahasimit të produkteve me miqtë tuaj duke dërguar lidhjen e mëposhtme, ose të hyni në të më vonë duke ruajtur këtë lidhje.",
      copy_action: "Kopjo lidhjen e krahasimit",
      check_list: ["po", "Ka"],
      cross_list: ["Nr", "nuk ka"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Vetëm origjinale",
    only_has_discount: "Vetëm me zbritje",
    price_range: "Gamë të çmimeve",
    brands: "Markë",
    main_shop_page: "Faqja kryesore e dyqanit",
    home: "Shtëpi",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "I nderuar {user}, e keni blerë këtë produkt. Çfarë mendoni për këtë produkt?",
    notification: {
      title: "urime",
      message: "Komenti juaj është regjistruar.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blogu",
    add_new_blog: "Shkrim i ri",
    popular: "Popullore",
    topics: "Temat",
    suggestions: "sugjerime",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Rreth nesh",
    terms: "Kushtet e përdorimit",
    privacy: "Politika e privatësisë",
    contact_us: "Na kontaktoni",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Formulari i kontaktit me ne",
    name: "Emri",
    email: "E-mail",
    phone: "Telefoni",
    message: "Mesazh",
    notifications: {
      success: "Mesazhi juaj është dërguar.",
    },
    submitted_title: "Faleminderit që na kontaktuat!",
    submitted_message:
      "Ne e vlerësojmë kohën tuaj për të na kontaktuar. Mesazhi juaj është marrë dhe ekipi ynë aktualisht po e shqyrton atë. Ne do të përgjigjemi sa më shpejt të jetë e mundur dhe ju falënderojmë për durimin tuaj gjatë kësaj kohe. Interesi dhe komentet tuaja janë të rëndësishme për ne dhe ne jemi të përkushtuar t'ju ofrojmë mbështetjen më të mirë të mundshme.",
  },
  store_chat: {
    title: "Biseda",
    open_chat: "Bisedoni me ne",
    close: "Mbyll bisedën",
    write: "Shkruani një mesazh",
    photo: "Shto një foto",
    photo_sign_in: "Hyni për të shtuar një foto",
    photo_invalid: "Zgjidhni një foto PNG, JPEG ose WebP deri në 5 MB.",
    photo_label: "Foto",
    remove_photo: "Hiq foton",
    emoji: "Emoji",
    hello: "Përshëndetje {name},",
    hello_guest: "Përshëndetje,",
    help: "si mund t'ju ndihmojmë?",
    open: "Hapur tani",
    open_until: "Hapur tani, deri në {time}",
    closed: "Mbyllur tani",
    closed_until: "Mbyllur, hapet: {time}",
    back_at: "Kthehemi: {time}",
    day_time: "{day} në {time}",
    answer_minutes: "Zakonisht përgjigjemi brenda pak minutash",
    answer_hours: "Zakonisht përgjigjemi brenda një ore | Zakonisht përgjigjemi brenda {count} orësh",
    answer_days: "Zakonisht përgjigjemi brenda një dite | Zakonisht përgjigjemi brenda {count} ditësh",
    answer_morning: "Përgjigjemi në mëngjes",
    answer_open: "Përgjigjemi kur të hapemi përsëri",
    team: "{names} përgjigjet këtu | {names} përgjigjen këtu",
    answered: "{name} ju u përgjigj",
    typing: "Po shkruan…",
    from: "{name} nga {shop}",
    about: "Rreth {name}",
    this_product: "Ky produkt",
    order: "Porosia {code}",
    quick: "Përgjigje të shpejta",
    conversations: "Bisedat tuaja",
    sign_in: "Hyni",
    sign_in_help: "Shikoni bisedat dhe porositë tuaja",
    fresh: "Bisedë e re",
    start: "Filloni një bisedë të re",
    end: "Përfundo bisedën",
    ended: "Biseda përfundoi: {day}",
    rate: "Si ia dolëm?",
    rate_help: "{name} dhe ekipi e shohin vlerësimin tuaj.",
    rate_help_team: "Ekipi ynë e sheh vlerësimin tuaj.",
    thanks: "Faleminderit!",
    rate_1: "Keq",
    rate_2: "Dobët",
    rate_3: "Mesatar",
    rate_4: "Mirë",
    rate_5: "Shkëlqyer",
    where: "Ku t'ju përgjigjemi?",
    where_help: "Përgjigjja jonë vjen këtu dhe me e-mail.",
    name: "Emri juaj",
    send_message: "Dërgo mesazhin",
    sent_title: "Mesazhi u dërgua",
    away: "Tani jemi mbyllur. Përgjigjja jonë vjen edhe me e-mail.",
    away_until: "Tani jemi mbyllur, hapemi: {time}. Përgjigjja jonë vjen edhe me e-mail.",
    sent: "Dërguar",
    not_sent: "Nuk u dërgua",
    retry: "Provoni përsëri",
    copy_code: "Kopjo kodin",
    off: "zbritje",
    use_in_cart: "Përdor në shportë",
    used: "U aplikua në shportën tuaj",
    cart_empty: "Fillimisht shtoni një artikull në shportë, pastaj përdorni këtë kod.",
    from_price: "Nga {price}",
    up_to: "Deri në {price}",
    until: "deri më {date}",
    gift_card: "Kartë dhuratë",
    gift_added: "U shtua në llogarinë tuaj",
    gift_cards: "Shiko kartat e mia dhuratë",
    in_cart: "Në shportën tuaj",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Konfirmim pagese",
      payment_success: "Pagesa u krye.",
      buy_title: "Blej",
      pay_by_giftcards: "Porosia juaj është paguar me një kartë dhuratë.",
      free_order: "Porosia juaj është falas.",
      pay_by_cod: "Porosia juaj është shtuar si para në dorëzim.",
      pay_by_dir:
        "Porosia juaj është shtuar me sukses. Tani mund të paguani me transfertë direkte të parave dhe më pas të ngarkoni faturën e pagesës në faqen e porosisë.",
      pay_title: "Pagesa",
      qr_code_payment: "U krijua adresa e kodit QR të pagesës.",
      connecting_to_online_gateway: "Lidhja me portën e pagesës në internet.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Mbeti në fillim",
    title_between_start_end: "Mbeti deri në fund",
    title_after_end: "Përfunduar",
    title_no_start_end: "Pa periudhë kohore!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Ju mund të merrni një dhuratë për çdo porosi.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Zgjidh kuponin",
    coupon_code: "Kodi kupon",
    add_coupon: "Shto kupon",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Forma e avokados nuk është e aktivizuar!",
    last_update: "Përditësimi i fundit:",
    step1:
      "1. Futni emrin dhe detajet e produktit që dëshironi të porosisni dhe klikoni butonin Shto.",
    title_plc: "Shkruani emrin e produktit.",
    description_plc: "A keni më shumë përshkrime të produkteve?",
    link_plc: "A keni një lidhje me produktin?",
    image: "Imazhi i produktit",
    image_msg: "Ju mund të dërgoni imazhin e produktit nëse është e nevojshme.",
    add_item: "Shto artikull",
    items_list: "Lista e produkteve të kërkuara",
    currency_msg: "Ju duhet të paguani shumën e kësaj porosie me këtë monedhë.",
    step2:
      "2. Pasi të keni shtuar të gjithë artikujt e dëshiruar, klikoni në butonin e kërkesës për rishikim të porosisë. Në këtë fazë, ne do të shqyrtojmë porosinë dhe do t'ju njoftojmë për çmimin. Duke klikuar në këtë lidhje, do të mund të shihni lidhjen e çmimit dhe pagesës.",
    order_action: "Regjistrimi i porosisë",
    show_all: "Shfaq të gjitha",
    show_accepted: "Shfaq artikujt e konfirmuar",
    last_orders: "Lista e porosive tuaja të fundit",
    pending_status: "në shqyrtim",
    check_now: "Kontrollo porosinë",
    add_new_order: "Bëni porosi të re",
    pay_online: "Paguani në internet",
    pricing_not_completed_message:
      "Porosia juaj po shqyrtohet. Porosia juaj do të shqyrtohet dhe do të vlerësohet së shpejti dhe ju do të jeni në gjendje ta paguani porosinë.",

    select_address_message:
      "Ju lutemi shkruani adresën tuaj dhe më pas mund të dorëzoni porosinë.",

    delete_item_dialog: {
      title: "Hiqeni artikullin nga karroca e blerjeve",
      message: "Dëshiron ta fshish këtë artikull nga karroca?",
      action: "Po, fshi",
    },

    notifications: {
      order_success: "Porosia juaj u bë me sukses.",
      delete_success: "Artikulli u fshi.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Krijimi i porosisë",
    message:
      "Krijoni grupin e produkteve që dëshironi të blini duke skanuar kodin e produktit.",

    currency_msg: "Monedha me të cilën dëshironi të paguani.",
    order_action: "Pagesa",
    add_new_order: "Rregull i ri",
    continue_order: "Vazhdo porosinë",

    delete_item_dialog: {
      title: "Hiqeni artikullin nga karroca e blerjeve",
      message: "Dëshiron ta fshish këtë artikull nga karroca?",
      action: "Po, fshi",
    },
    notifications: {
      order_success: "Porosia juaj u bë me sukses.",
      delete_success: "Artikulli u fshi.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Ngarko imazhin e faturës së pagesës.",
    upload_payment_receipt_done:
      "✔ E keni ngarkuar tashmë imazhin e faturës, prisni miratimin tonë. Nëse keni nevojë të ndryshoni, mund ta zëvendësoni imazhin e mëparshëm me një të ri.",
    public_form_title: "Informacioni i llogarisë për transferimin e parave",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Lista e detyrave",
      message: "Specifikoni titujt e punës që dëshironi të bëni dhe njoftoni blerësin se sa ka përparuar.",
    },
    booking: {
      title: "Rezervimi / Rezervimi",
      message: "Kjo porosi do të përpunohet në një kohë të caktuar, klienti ka zgjedhur periudhën e dëshiruar, nëse dëshironi të bëni ndonjë ndryshim në periudhën e zgjedhur, njoftoni klientin.",

      selected_checkin: "Regjistrimi i zgjedhur nga klienti",
      selected_checkout: "Largimi i zgjedhur nga klienti",
      change_days_question:
        "A keni nevojë të ndryshoni gjatë ditëve të zgjedhura nga klienti?",
      show_calendar: "Shfaq kalendarin e porosive",
    },
    pricing: {
      title: "Çmimet",
      message: "Sa paguani për këtë shërbim?",
    },
    subscription: {
      title: "Abonimi",
      message:
        "Ju mund të zgjidhni periudhën e abonimit duke blerë këtë shërbim në baza ditore. Njoftoni blerësin nëse dëshironi të ndryshoni vlerat e paracaktuara që keni futur tashmë.",
      duration: "Periudha e abonimit",
    },
    charge: {
      title: "Ngarkimi",
      message:
        "Ju keni specifikuar një tarifë për këtë artikull. Ju mund të ndryshoni shumën e tarifës për artikullin e blerë nga klienti.",
      charge: "Ngarkimi",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Në pritje për të kontrolluar qasjen...",
    no_access_message:
      "Fatkeqësisht, ju nuk keni akses në dyqanin tonë.<br/> Ju lutem na kontaktoni.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Ndani porosinë",
    title: "Ndani këtë porosi me të tjerët.",
    message:
      "Është një lidhje e sigurt, ndajeni vetëm me ata që njihni. Të gjithë me këtë lidhje mund të kopjojnë porosinë tuaj dhe të shohin adresën e zgjedhur. Ai do të përmbajë informacione për karrocën tuaj aktuale.",
    valid_period: "Kjo lidhje do të skadojë pas 48 orësh.",
    import_order_action: "Urdhër importi",
    retrieve_dialog_title: "Merr porosinë e jashtme",
    address_included: "Ndani artikujt e shportës + Adresën",
    address_excluded: "Ndani vetëm artikujt e shportës",
    shared_cart_title: "Shporta juaj e ndarë",
    shared_cart_help: "Shqyrtoni këto produkte dhe shtojini në shportën tuaj kur të jeni gati.",
    shared_cart_quantity: "Sasia: {count}",
    shared_cart_action: "Shto në shportën time",
    shared_cart_added: "Artikujt u shtuan në shportën tuaj",
    shared_cart_add_failed: "Artikujt nuk u shtuan. Provoni përsëri.",
    shared_cart_unavailable: "Kjo lidhje shporte nuk është e disponueshme. Kërkojini dyqanit t’ju dërgojë një lidhje të re.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Çmimet",
    inventory: "Inventari",
    discount: "Zbritje",
  },

  rating: {
    product_rating_message:
      "Ky produkt ka marrë një vlerësim prej {rate} nga 5 yje dhe është vlerësuar nga {rate_count} njerëz.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Eksploroni!",
      same_tags_subtitle: "Gjeni më shumë artikuj të rëndësishëm të lidhur.",
      same_category_subtitle: "Gjeni më shumë artikuj të shquar në këtë kategori.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Porosit {product} me",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Shiko dyqanin e {vendor}",
  },

  login: {
    welcome: "Mirë se vini",
  },


};
