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
    buy_in_store: "Cumprà in buttega",
    buy_handoff: "Cuntinuate in a buttega per compie a vostra compra.",
    open_image: "Apre l'imagine di u pruduttu",
    select_media: "Selezziunà u media {number}",
    previous_media: "Media precedente",
    next_media: "Media seguente",
    price_unavailable: "Prezzu micca dispunibule",
    price_unavailable_help: "U prezzu di sta selezzione ùn hè micca dispunibule. Aprite a buttega per verificà u prezzu attuale.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Assai male", "Male", "Normale", "Bene", "Eccellente"],

  /** @see SFooterSection **/
  footer: {
    map: "Mappa",
    email: "E-mail",
    phone: "Telefunu",
    address: "Indirizzu",

    copyright:
      "L'usu di u cuntenutu solu per scopi micca cummerciale è cun riferimentu à a fonte (ligame cù {shop_title}). Tutti i diritti riservati à {shop_title}.",
    powered_by: "Alimentatu da",
    privacy: "Pulitica di privacy",
    term_of_use: "Termini d'usu",
    shop_app_setting: "Configurazione di a tenda è GDPR",

    dialog_setting: {
      title: "Configurazione di l'applicazioni di a tenda",
      app_list: "Lista di l'applicazioni",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Esauritu",
    review_unit: "recensione",
    not_original: "Micca uriginale",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filtru",
    native: {
      title: "Accessu à l'applicazione",
      message:
        "Questa app richiede l'accessu à l'infurmazioni di u vostru contu di a tenda. Questu include l'accessu à u nome, u numeru di cuntattu, l'indirizzu, l'email, a storia di l'ordine, l'ordine è a publicazione di cumenti nantu à sta tenda.",
      message_bold:
        "Assicuratevi di utilizà l'app ufficiale di a tenda per entra in questa tenda.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Ordine per",
    title_small: "Ordina per..",
    nothing: "Nunda",
    most_views: "I più visti",
    most_likes: "I più populari",
    most_recent: "I più novi",
    most_sell: "I più venduti",
    cheapest: "U più prezzu",
    most_expensive: "U più caru",
    only_available: "Disponibile",
    view_mode: {
      normal: "Normale",
      grid: "Griglia",
      list: "Lista",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Falsu",
    action: "Asta",
    compare_limit: "Limitu di 10 articuli",
    compare_add: "Aghjunghje à u paragone",
    compare_be_in_list: "In a lista di paragone",

    type: "Tipu",
    brand: "Marca",
    category: "Categoria",
    discount: "Scontu",
    track_price: "Seguità u prezzu",
    waiting_for_auction: "Aspettate l'asta ?",
    inform_auction: "Parlami di l'asta",
    return_in_days: "{days} ghjorni di garanzia di ritornu",
    support24h7: "Supportu 24 ore 7 ghjorni",
    support_normal: "Supportu per l'ore di travagliu",
    original_guarantee: "Garanzia originale",
    cod_payment: "Pagamentu à a consegna supportatu",

    pros: "Vantaghji",
    cons: "Svantaghji",

    external_link: "Leghjite più",
    notifications: {
      congratulation: "Felicitazioni",
      waiting_list_add_success:
        "Vi avvisemu quandu stu pruduttu hè vendutu à l'asta.",
      waiting_list_delete_success: "Sò surtitu da a lista d'attesa di l'asta.",
    },

    offer_message: "Cumprate {min_quantity} è ottenite {percent}% di scontu nantu à questi articuli",
    up_to: "Finu à {per_order}x per ordine",
    get_free: "OTTENITE GRATIS",
    get_off: "OTTENITE {percent}% DI SCONTU",
    select_a_vendor_message: "Per piacè selezziunate un venditore.",
    product_description_header: "Presentazione di {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Quantità fatturata · {count} {unit}",
    estimated_total: "Tutale stimatu",
    enter_area: "Inserite a larghezza è a lunghezza",
    enter_volume: "Inserite a larghezza, a lunghezza è l'altezza",
    check_dimensions: "Verificate e dimensioni marcate",
    minimum_size: "Minimu fatturatu · {count} {unit}",
    invalid_dimension: "Inserite {range} {unit}",
    min_dimension: "Almenu {min} {unit}",
    max_dimension: "À u più {max} {unit}",
    size_unavailable: "Sta misura hè fora di a quantità dispunibule. Verificate e dimensioni.",
    update_size: "Aghjurnà a misura in u carrettu",
    waiting_for_availability: "Aspittendu a dispunibilità",
    inform_me_when_available: "Aspittendu questu?",
    pay_buy: "Paga è cumprà",
    quantity: "Quantità",
    quantity_in_basket: "Articuli in u carrettu",
    count_unit: "x",
    remove: "Elimina",
    add_to_basket: "Aghjunghje à u carrettu",
    buy: "Cumprà",
    subscribe_now: "Abbonate avà",
    unsubscribe: "Disabunà",
    select_a_subscription_plan: "Prima sceglite un pianu!",
    manage_subscriptions: "Gestisce l'abbonamenti",
    notifications: {
      inform_add_success: "Vi faremu sapè quandu hè dispunibule.",
      inform_remove_success: "Avete statu cacciatu da a lista d'attesa.",
    },
    zip_pin_input: "Codice postale / PIN",
    zip_pin_not_available_msg: "Micca dispunibule in questu locu!",
    zip_pin_placeholder: "Selezziunate u codice postale/PIN...",
    sales_location: "Da induve cumprate?",
    sales_location_country: "Paese",
    sales_location_state: "Statu o regione",
    sales_location_postal: "Codice postale",
    sales_location_use: "Aduprà stu locu",
    sales_location_saved: "Locu selezziunatu",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Descrizzione",
    spec: "Specifiche",
    comments: "Recensioni",
    price: "Prezzu",
    rate: "Valutazione",
    comment: "Cummentu",
    warranty: "Garanzia",
    return_policy: "Pulitica di ritornu",
    guide: "Guida",
    shipping: "Spedizione",
    related_products_title: "Vi puderia ancu piacè",
    related_categories_title: "Scopre in cullezzione",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Storia di ordini",
      profile: "U mo prufilu",
      favorites: "Articuli preferiti",
      gift_cards: "Carte rigalu",
      return_requests: "Ordini restituiti",
      basket: "Carrettu di shopping",
    },
    user_menu: {
      my_shops: "I mo magazini",
      go_to_admin: "Gestisce {shop_name}",
      exit_from: "Esci da {shop_name}",
      logout_failed: "Ùn hè statu pussibule di scunnettesi. Pruvate torna.",
      chips: "{chips} gettoni",
    },
    login_to_shop: "Accede à u magazinu",
    login_to_shop_short: "accede",
    item_in_basket_message: "{count} Stu articulu hè in u vostru carrettu.",
    search_title: "Cerca in a tenda {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Carrettu",
    basket_is_empty: "U vostru carrettu hè viotu.",
    total_price: "Totale",
    view_basket: "U vostru carrettu",
    more: "Più...",
    accept_and_pay: "Finalizà l'ordine",
    items: "Articulu/i",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Rifiutata",
    table: {
      code: "Codice di ordine",
      reserved: "Data",
      delivery_state: "Statu di consegna",
      price: "Prezzu tutale",
      status: "Statu di pagamentu",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Codice di ordine",
      items: "Articuli",
      reserved: "Data",
      delivery_state: "Ultimu statutu",
      price: "Prezzu tutale",
      status: "Statu di pagamentu",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Carta rigalu",
      comments: "Cumenti",
      favorites: "Preferiti",
      return_requests: "Ritorna",
      addresses: "Indirizzi",
      profile: "prufilu",
      orders: "Ordini",
      wallets: "Portafogli",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "I mo portafogli",
    subtitle: "Sè vo site eligibile è un prugramma di rimborsu hè attivu, una parte di u vostru ordine serà accreditata in u vostru portafogliu. Pudete aduprà sti fondi in u vostru prossimu acquistu."
  },
  /**
   * @see SWalletInput
   */
  wallet_input: {
    my_wallet_balance: "Saldo di u mo portafogliu",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Ordine",

    hero: {
      placed: "Passatu u {date}",
      items: "{count} articulu | {count} articuli",
      track: "Seguità u pacchettu",
      cancel_countdown: "Tempu chì ferma prima chì st'ordine sia annullatu:",
      pay: { title: "Compiite u vostru pagamentu", lead: "U vostru ordine hè arregistratu. Pagate avà è u manderemu à u venditore." },
      review: { title: "Ordine ricevutu", lead: "U venditore esamina u vostru ordine è u cunfirmerà prestu." },
      confirmed: { title: "Ordine cunfirmatu", lead: "U venditore hà cunfirmatu u vostru ordine è cumincerà à preparallu." },
      preparing: { title: "U vostru ordine hè in preparazione", lead: "U venditore prepara u vostru ordine." },
      sent: { title: "In strada versu voi", lead: "U vostru ordine hè statu speditu. Seguitatelu cù l'infurmazioni di seguimentu quì sottu." },
      pickup: { title: "Prontu à esse ritiratu", lead: "U vostru ordine vi aspetta à u puntu di ritiru." },
      pickup_action: "Dettagli di ritiru",
      delivered: {
        title: "Cunsegnatu",
        lead: "U vostru ordine hè compiu. Grazie per a vostra compra.",
        lead_dated: "U vostru ordine hè statu cunsegnatu u {date}.",
        lead_return: "L'articuli ammissibili ponu esse resi finu à u {date}.",
      },
      cancelled: { title: "Ordine annullatu", lead: "St'ordine hè statu annullatu." },
    },

    credit_notes: {
      title: "Note di creditu",
      invoice: "Fattura originale",
      issued: "Emessa u {date}",
      full: "Rimborsu tutale",
      partial: "Rimborsu parziale",
      preview: "Vede u PDF",
      preview_named: "Vede u PDF di a nota di creditu {number}",
      download: "Scaricà u PDF",
      download_named: "Scaricà u PDF di a nota di creditu {number}",
      unavailable: "Ùn hè statu pussibule di caricà e note di creditu.",
      denied: "E note di creditu ùn sò micca dispunibule cù st'accessu à l'ordine.",
      pdf_unavailable: "Ùn hè statu pussibule d'apre stu PDF. Pruvate torna.",
      retry: "Pruvà torna",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Pagamentu",
      payment_waiting: "Aspittendu u pagamentu",
      payment_completed: "Pagatu",
      table: {
        title: "Titulu",
        amount: "Quantità",
        description: "Descrizzione",
      },
      total_payment: "A quantità pagata",
      discount: "Scontu",
      discount_code: "Codice di sconto",
      delivery_fee: "Costu di spedizione",
      delivery_fee_after: "Nisuna spesa di consegna pagata",

      total_price: "U prezzu tutale di l'articuli",
      total_items_discount: "Scontu nantu à l'articuli",
      total_price_after_offers: "Totale dopu l'applicazione di l'offerte",
      total_order_price_before_tax: "Prezzu tutale senza imposte",

      buyer_payment: "Quantità pagata da u cumpratore",

      payment_is_in_require_capture_message:
        "Avemu ricevutu u vostru pagamentu, ma ùn hè ancu statu catturatu.",
      settle_the_earlier_bill_first: "Saldate prima a fattura precedente!",
      total: "Tutale",
      invoice_pdf: "Scaricà a fattura (PDF)",
      details: "Dettagli di u pagamentu",
      subscribed: "Abbunamentu attivu",
      unsubscribed: "Abbunamentu annullatu",
      not_paid_yet: "Micca ancu pagatu",
      cash_review_pending: "Pagamentu in cuntanti in corsu di verificazione",
      by_subscription: "Per abbunamentu",
      portal: "Gestisce l'abbunamentu",
      portal_note: "Storia di fatturazione, piani attuali è metodi di pagamentu arregistrati.",
    },
    billing: {
      title: "Dettagli di fatturazione",
      tax_id: "Numeru fiscale",
    },
    chat: {
      empty: "Avete dumande nantu à st'ordine? Scrivite quì à u venditore.",
      placeholder: "Scrivite un messaghju à u venditore",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "U cliente ùn s’hè presentatu",
      your_timezone: "U vostru fusu orariu",
      provider_time: "Ora di u prestatore",
      add_to_calendar: "Aghjunghje à u calendariu",
      appointment_reminder: "Mandatemi un’email un’ora prima di l’appuntamentu",
      title: "Avanzamentu di u serviziu",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Dumande di resa",
    },
    files: {
      scan_note: "Verificate i schedarii scaricati cù u vostru antivirus nanzu d'apreli.",
      count: "{count} schedariu | {count} schedarii",
      contact: "Cuntattate u magazinu",
      paused: "I scaricamenti sò in pausa.",
      paused_until: "I scaricamenti sò in pausa finu à u {date}.",
      paused_note: "U vostru schedariu hè sicuru è u vostru ordine ferma in u vostru contu. Cuntattate u magazinu.",
      paused_until_note: "I scaricamenti di u magazinu sò esauriti per avà. U vostru schedariu hè sicuru è u vostru ordine ferma in u vostru contu. Cuntattate u magazinu s’è vo avete bisognu di un schedariu prima.",
      paused_list_note: "Cuntattate u magazinu s’è vo avete bisognu di un schedariu prima.",
      gone: "Stu schedariu ùn hè più dispunibule.",
      gone_note: "Cuntattate u magazinu. U vostru ordine è a so ricevuta fermanu in u vostru contu.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Recessu di l'ordine",
      withdrawn: "U recessu hè statu esercitatu per st'ordine.",
      until: "Pudete esercità u recessu per st'ordine finu à u {date}.",
      expired: "U termine di recessu per st'ordine hè scadutu.",
      expired_on: "U termine di recessu per st'ordine hè finitu u {date}.",
      no_auto_refund:
        "U rimborsu autumaticu ùn hè micca suppurtatu per stu metodu di pagamentu. Cuntattate u venditore.",
      action: "Esercità u recessu",
      confirm_title: "Cunfirmà u recessu di l'ordine",
      confirm_message:
        "St'azzione dumanda un rimborsu autumaticu tutale di a somma pagata. S'è l'ordine ùn hè ancu statu speditu, serà annullatu autumaticamente.",
      confirm_check:
        "Cunfirmu ch'e vogliu esercità u recessu per st'ordine è dumandà un rimborsu tutale.",
      confirm_action: "Cunfirmà u recessu",
      submitted: "U recessu di l'ordine hè statu mandatu.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Consegna",
      subtitle: "Infurmazione di u cumpratore",
      confirm_received_action: "Cunfirmà a Ricevuta di u Produttu",
      confirm_received_info:
        "Cliccate u buttone di cunferma s'ellu avete ricevutu l'ordine. Se necessariu, puderà mandà un riferimentu se ricevi cunferma.",
      confirm_title: "Avete ricevutu u vostru ordine?",
      confirm_pickup_title: "Avete ritiratu u vostru ordine?",
      confirm_auto: "Altrimente, si compie autumaticamente {when}.",
      Recipient: "Destinatariu",
      bill: "Fattura",
      name: "Nome",
      tel: "Telefunu",
      email: "E-mail",
      country: "Paese",
      state: "Statu",
      city: "Cità",
      address: "Indirizzu",
      building_no: "Numaru di l'edificiu",
      unit_no: "Numeru d'unità",
      postal_code: "Codice postale",
      description: "Descrizzione",
      order_delivered: "L'ordine hè statu consegnatu.",
      delivery_time: "Tempu di consegna",
      tracking_code: "Codice di seguimentu",
      tracking_url: "URL di seguimentu",
      copy: "Cupià",
      copied: "Cupiatu",
      track_carrier: "Seguità nantu à u situ di u traspurtatore",
      delivered_on: "Cunsegnatu u {date}.",
      picked_up_on: "Ritiratu u {date}.",
      cancelled_before_ship:
        "St'ordine hè statu annullatu nanzu à a spedizione. Nunda ùn serà cunsegnatu.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Nutizie di a spedizione",
        pickup_title: "Nutizie di u ritiru",
        carrier: "Speditu cù",
        service: "Serviziu di spedizione",
        courier: "Fattorinu di a buttega",
        store: "Cunsegna da a buttega",
        call_courier: "Chjamà u fattorinu",
        waiting: "E nutizie di seguimentu cumpariscenu quì quandu l'ordine serà speditu.",
        waiting_pickup:
          "Viderete quì quandu u vostru ordine serà prontu à esse ritiratu.",
        placed: "Ordine passatu",
        scheduled: "Ritiru da u traspurtatore prugrammatu",
        sent_service: "Rimessu à {carrier}",
        sent_courier: "Rimessu à u fattorinu",
        sent_store: "Speditu da {seller}",
        ready: "Prontu à esse ritiratu",
        ready_note: "U vostru ordine vi aspetta à u puntu di ritiru.",
        transit: "In transitu",
        transit_service:
          "{carrier} traspurta u vostru pacchettu. E nove scansioni di u traspurtatore cumpariscenu quì.",
        transit_courier: "{carrier} hè in strada cù u vostru ordine.",
        transit_store:
          "{seller} cunsegna direttamente st'ordine. Stu metodu ùn hà micca seguimentu in tempu reale.",
        scan: "Nutizia di u traspurtatore",
        cod_paid: "Pagamentu incassatu à a cunsegna",
        delivered: "Cunsegnatu",
        delivered_note: "Rimessu à u destinatariu",
        picked_up: "Ritiratu",
        picked_up_note: "Ritiratu à u puntu di ritiru",
        returned: "Resu à u venditore",
        returned_note: "U pacchettu hè statu rimandatu è ùn vi hè micca ghjuntu.",
        canceled: "Spedizione annullata",
        canceled_note: "U venditore o u traspurtatore hà annullatu sta spedizione.",
        next_delivery: "Cunsegna",
        next_pickup: "Ritiru",
      },

      notifications: {
        confirm_delivery: "U vostru ordine hè cunfirmatu.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garanzia di l'uriginale di e merchenzie",
      return: "Ritorna",
      return_item: "Rende l'articulu",
      customized: "Persunalizatu",
      waiting_confirm: "In attesa di a cunferma di u venditore per st'articulu",
      returnable_until: "Si pò rende finu à u {date}",
      return_requested: "Resa dumandata",
      view_request: "Vede a dumanda",
      table: {
        product: "Nome di u pruduttu",
        count: "Quantità",
        unit_price: "Prezzu unità",
        total_price: "Prezzu tutale",
        discount: "Scontu",
        final_price: "Prezzu finale",
        returned: "Riturnatu",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Ritorna",
    count_input: "Numaru di articuli restituiti",
    count_input_message: "Quanti articuli vulete riturnà?",
    reason_input: "Motivu di ritornu",
    reason_input_message: "Selezziunate u mutivu di rinvià stu articulu.",
    note_input: "Descrizzione",
    note_input_hint: "Scrivite u mutivu di u ritornu ..",
    note_input_message:
      "Descrivite u mutivu di rinvià stu articulu se necessariu.",
    media_message:
      "Pudete carricà l'imaghjini, l'audio o u video di u pruduttu quì per uttene un supportu megliu per l'infurmazioni di u statutu di u produttu. Selezziunà u schedariu hà da mandà automaticamente è cunfirmà.",
    video: "Video",
    voice: "Voce",
    add_action: "Mandate a dumanda di ritornu",
    notifications: "A vostra dumanda di ritornu hè stata registrata cù successu.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Ordine",
    info: {
      title: "Cumpratu un pruduttu virtuale",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "A mo infurmazione persunale",
    name: "Nome",
    email: "E-mail",
    tel: "Telefunu",
    identity: "Autentificazione",
    success_kyc: "KYC verificatu",
    no_kyc: "Nisun KYC",
    club: "Livellu d'Usuariu",
    subscription: "Abbonamentu di notizie",
    leave_shop: "Lascià stu magazinu è sguassà tutti i livelli di cliente",
    leave_shop_action: "Lascià a tenda",
    edit_personal_info: "Edite l'infurmazioni persunali",
    leave_dialog: {
      title: "Lascià a tenda",
      message:
        "L'annullamentu di l'abbonamentu à sta tenda ùn sguasserà micca l'infurmazioni è i registri di l'ordine.",
      action: "Lasciate",
    },
    notifications: {
      leave_success: "Lascià a tenda",
    },
    club_table: {
      discount: "Scontu",
      limit: "Limitu",
      currency: "valuta",
      free_shipping: "Spedizione gratuita",
    },

    my_profile: {
      title: "U mo prufilu",
      subtitle: "Queste sò l’infurmazioni di u mo prufilu di cliente per u magazinu.",
      edit_action: "Mudificà u prufilu"
    },
    subscribe_status: {
      subscribed: "Sò abbonatu per riceve l’ultime nutizie è prumuzioni per email.",
      unsubscribed: "Ùn sò micca abbonatu per riceve nutizie o prumuzioni per email."
    },
    my_club: {
      subtitle: "U mo livellu di club è i so benefici."
    },
    kyc: {
      subtitle: "Queste sò e mo informazioni d’identificazione glubale."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Accontu di riservazione",
    deposit_preview: {
      now: "Accontu avà",
      confirms: "U venditore cunfirma",
      manual: "Nisun addebitu automaticu",
      later: "Pagate dopu à a cunferma",
      note: "L’accontu hè deduttu da u tutale. Pagate u restu nant’à a pagina di u vostru ordine.",
      refunds: "Rimborsu di l’accontu",
      rate: "{percent}% di u vostru accontu",
      kept: "U venditore tene",
    },
    service_balance: "Restu dopu à a cunferma di u venditore",
    service_cancel_refund: "Rimborsu in casu d’annullamentu",
    service_no_show_refund: "Rimborsu in casu d’assenza",
    service_other_refund: "L’altri pagamenti sò rimbursati in tuttu.",
    service_deposit_separate: "Cumandate à parte i servizii chì richiedenu un accontu.",
    vendor_service_contact_notice: "I venditori chì trattanu st’ordine ponu vede u vostru indirizzu email è u nome o u numeru di telefunu chì inserite.",
    order_summary: "Riassuntu di l'ordine",
    bill_unavailable: "Ùn avemu micca pussutu calculà u vostru tutale.",
    retry_bill: "Pruvà torna",
    title: "Carrettu di shopping",
    total_price: "A quantità tutale",
    shipping: "Costu di spedizione",
    free_shipping: "Spedizione gratuita",
    shipping_not_pay: "Micca inclusu",
    total_discount: "Scontu tutale",
    customer_club: "Membru di u club clienti",
    customer_club_discount: "Scontu per i membri",
    final_price: "Pagamentu finale",
    lead_time: "Tempu di preparazione",
    lead_time_unit: "Ora",
    receive_time: "Tempu di consegna preferitu",
    select_time: "Selezziunà u tempu di consegna",
    no_select_time: "U prima pussibule",
    transportation_type: "Tipu di spedizione",
    days_input: "Ghjorni di consegna",
    days_input_label: "Ghjorni",
    days_input_no_data: "Sceglie almenu un ghjornu",
    time_input: "Tempu di consegna",
    time_input_label: "Consegna à",
    time_input_label_no_data: "Sceglie almenu un intervallu di tempu",
    support_cod: "Pagamentu à a consegna",
    not_support_cod: "Incapace di pagà in u locu!",
    final_confirm_action: "Conferma finale di l'ordine",
    pay_and_complete_action: "Paga avà",
    pre_confirm_service: "Invia a dumanda",
    cross_selling_discount: "Sconto di cullezzione",

    errors: {
      no_address: "Selezziunate l'indirizzu chì vulete chì u vostru ordine sia speditu.",
      no_phone: "Inserite un numeru di cuntattu per coordinà a ricezione di merchenzie.",
      select_billing_country: "Sceglite u vostru paese di fattura",
      select_billing_state: "Sceglite a vostra regione fiscale",
    },
    same_billing_address: "L'infurmazione di fatturazione hè uguale à l'infurmazione di u destinatariu",
    invoice_recipient: "Destinatariu di a fattura",
    same_billing_address_desc:
      "L'indirizzu di fatturazione hè u listessu cum'è l'indirizzu di spedizione.",
    custom_billing_info: "Diverse infurmazione di fattura",
    custom_billing_info_desc:
      "Pudete inserisce u vostru numeru TAX è stabilisce un indirizzu diversu per a fatturazione.",
    basket_empty: "A cesta hè viota",
    browse_products: "Cuntinuà e compre",
    extra_shipping_count: "Riceverete {count} pacchetti.",
    select_location_error:
      "Truvate u locu di ricezione di a spedizione nantu à a mappa è cliccate nantu à l'indicatore à mezu à a mappa per determinà l'indirizzu esatta di u destinatariu.",

    billing_business_desc: "Hè un contu cummerciale cù un numeru TAX.",
    billing_personal_desc: "Hè un contu persunale.",
    business_vat: {
      enter_details: "Inserite i dettagli di fatturazione",
      street_address: "Indirizzu",
      number_hint: "Per a verificazione di l'IVA di l'UE, includite u prefissu di u paese.",
      verification_details:
        "A verificazione manda u vostru numeru d'IVA è i dettagli di a vostra impresa à u Sistema di scambiu d'infurmazioni nantu à l'IVA di l'UE (VIES).",
      verify: "Verificà u numeru d'IVA",
      complete_details: "Inserite u nome registratu di a vostra impresa è l'indirizzu cumpletu di fatturazione per verificà.",
      verified: "Numeru d'IVA è dettagli di l'impresa verificati. E regule fiscale ordinarie s'applicanu à st'ordine.",
      reverse_charge: "IVA verificata. L'autoliquidazione s'applica à l'articuli ammissibili di st'ordine.",
      invalid: "Ùn hè statu pussibule di validà u numeru d'IVA. Verificate u numeru è u paese. S'applicanu e regule fiscale ordinarie.",
      unavailable: "A verificazione di l'IVA ùn hè micca dispunibule per avà. S'applicanu e regule fiscale ordinarie.",
      identity_unconfirmed: "VIES ùn hà micca pussutu cunfirmà sti dettagli di l'impresa. Verificate u nome è l'indirizzu registrati. S'applicanu e regule fiscale ordinarie.",
      not_eligible: "St'ordine ùn hè micca ammissibule per a verificazione di l'IVA di l'UE. S'applicanu e regule fiscale ordinarie.",
      save_failed: "Ùn hè statu pussibule di salvà i vostri cambiamenti di fatturazione.",
      retry_save: "Pruvà torna à salvà",
    },
    removed_items: {
      title: "Micca inclusu in st'ordine",
      hint: "Pudete sempre cumprà u restu di u vostru carrettu. Sè u vostru locu o u vostru indirizzu hè sbagliatu, currigitelu è l'articulu tornerà in u carrettu.",
    },

    no_billing_title: "Nisuna fattura",
    no_billing_desc: "Lasciate l'indirizzu di fatturazione viotu.",

    can_pay_cod_message: "Pudete pagà questu ordine in contanti à a consegna.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Ora",
    count_input: "Quantità",
    edit_add_ons: "Mudificà l'opzioni aghjunte",

    price_changed: "U prezzu hè cambiatu. Novu prezzu:",
    offer: "Ottenite {count}x articulu cù {percent}% di scontu",
    offer_free: "Ricevi {count}x gratisi",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "I mo Indirizzi",
    subtitle: "Vede quì i vostri indirizzi salvati è aghjunghjite facilmente unu novu.",
    new_action: "Indirizzu novu",
    receiver: "Destinatariu",
    address: "Indirizzu",
    building_no: "Numeru di u bastimentu",
    building_unit: "Unità",
    postcode: "Codice postale",
    tel: "Telefunu",
    description: "Nota",

    map: {
      title: "I mo Indirizzi",
      confirm: "Registrazione di l'indirizzu",
      address_type: "Indirizzu",
      receptor_type: "Destinatariu",
    },
    add_dialog: {
      title: "Novu nome d’indirizzu",
      message: "Inserite un titulu per un novu indirizzu.",
      address_name_input: "Indirizzu (obligatoriu)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "E dumande di ritornu",
    subtitle: "Vede quì e vostre richieste di ritornu. Per l’articuli cù una pulitica di ritornu, pudete mandà una richiesta di ritornu nantu à a pagina di l’ordine.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Lista di desideri",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "I mo cumenti",
    first_post: "Primu postu",
    last_edit: "Ultima edizione",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "E mo carte rigalu",
    add_action: "Aghjunghjite a carta",
    add_card_dialog: {
      title: "Aghjunghjite una carta rigalu",
      message:
        "Inserite u numeru di carta è u codice di sicurità. Una carta rigalu serà aghjuntu à u vostru contu.",
      card_number_input: "numeru di carta",
      info: "Nota: quandu cumprate da a tenda, vi sarà mostrata l'opzione di pagà cù carte rigalu. Se sceglite questa opzione, a quantità serà dedutta da u vostru saldo è applicata à u tutale di l'ordine.",
      add_action: "Registrazione di carta",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Comparare u pruduttu",
    action_button: "Comparare",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Nisun pruduttu hè statu aghjuntu à a lista di paragone.",
      price: "Prezzu",
      type: "Tipu",
      brand: "Marca",
      warranty: "Garanzia",
      variants_comparison: "Comparare varianti di produttu",
      spec: "Specificazioni tecniche",
      pros: "Vantaghji",
      cons: "Svantaghji",
      user_review: "Cumenti di l'utilizatori",
      rating: "Valutazione",
      rating_count: "Numero di recensioni",
      info: "Pudete sparte stu tavulu di paragone di u produttu cù i vostri amichi mandendu u ligame seguente, o accede più tardi salvendu stu ligame.",
      copy_action: "Copia u ligame di cunfrontu",
      check_list: ["Iè", "Hà"],
      cross_list: ["Innò", "Ùn hà micca"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Solu originali",
    only_has_discount: "Solu scontu",
    price_range: "Gamma di prezzu",
    brands: "Marca",
    main_shop_page: "Pagina principale di u magazinu",
    home: "Casa",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Caru {user}, Avete acquistatu stu pruduttu. Chì ne pensate di stu pruduttu?",
    notification: {
      title: "Felicitazione",
      message: "U vostru cumentu hè statu arregistratu.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blog",
    add_new_blog: "Blog novu",
    popular: "Pupulare",
    topics: "Temi",
    suggestions: "Suggerimenti",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Nantu à noi",
    terms: "Termini d'usu",
    privacy: "Pulitica di privacy",
    contact_us: "Cuntatta ci",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Cuntattateci",
    name: "Nome",
    email: "E-mail",
    phone: "Telefunu",
    message: "Missaghju",
    notifications: {
      success: "U vostru messagiu hè statu mandatu.",
    },
    submitted_title: "Grazie per avè righjuntu à noi!",
    submitted_message:
      "Apprezzemu u vostru tempu per cuntattateci. U vostru missaghju hè statu ricevutu è a nostra squadra hè attualmente esaminata. Risponderemu u più prestu pussibule, è vi ringraziemu per a vostra pacienza durante stu tempu. U vostru interessu è i vostri feedback sò impurtanti per noi, è simu impegnati à furnisce u megliu sustegnu pussibule.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Chattate cun noi",
    close: "Chjude u chat",
    write: "Scrivite un missaghju",
    photo: "Aghjunghje una foto",
    photo_sign_in: "Cunnettatevi per aghjunghje una foto",
    photo_invalid: "Sceglite una foto PNG, JPEG o WebP finu à 5 MB.",
    photo_label: "Foto",
    remove_photo: "Caccià a foto",
    emoji: "Emoji",
    hello: "Bonghjornu {name},",
    hello_guest: "Bonghjornu,",
    help: "cumu vi pudemu aiutà?",
    open: "Apertu avà",
    open_until: "Apertu avà, finu à {time}",
    closed: "Chjosu avà",
    closed_until: "Chjosu, apre: {time}",
    back_at: "Turnemu: {time}",
    day_time: "{day} à {time}",
    answer_minutes: "Di solitu rispondimu in pochi minuti",
    answer_hours: "Di solitu rispondimu in un'ora | Di solitu rispondimu in {count} ore",
    answer_days: "Di solitu rispondimu in un ghjornu | Di solitu rispondimu in {count} ghjorni",
    answer_morning: "Rispondimu in mattinata",
    answer_open: "Rispondimu quandu riapremu",
    team: "{names} risponde quì | {names} rispondenu quì",
    answered: "{name} vi hà rispostu",
    typing: "Scrive…",
    from: "{name} di {shop}",
    about: "À prupositu di {name}",
    this_product: "Stu pruduttu",
    order: "Ordine {code}",
    quick: "Risposte rapide",
    conversations: "E vostre cunversazioni",
    sign_in: "Cunnettassi",
    sign_in_help: "Viditi e vostre cunversazioni è i vostri ordini",
    fresh: "Nova cunversazione",
    start: "Principià una nova cunversazione",
    end: "Finisce a cunversazione",
    ended: "Cunversazione finita: {day}",
    rate: "Cumu hè andata?",
    rate_help: "{name} è a squadra vedenu a vostra valutazione.",
    rate_help_team: "A nostra squadra vede a vostra valutazione.",
    thanks: "Grazie!",
    rate_1: "Male",
    rate_2: "Debule",
    rate_3: "Cusì cusì",
    rate_4: "Bè",
    rate_5: "Ottimu",
    where: "Induve vi rispondimu?",
    where_help: "A nostra risposta ghjunghje quì è per e-mail.",
    name: "U vostru nome",
    send_message: "Mandà u missaghju",
    sent_title: "Missaghju mandatu",
    away: "Avà simu chjosi. A nostra risposta ghjunghje ancu per e-mail.",
    away_until: "Avà simu chjosi è apremu {time}. A nostra risposta ghjunghje ancu per e-mail.",
    sent: "Mandatu",
    not_sent: "Micca mandatu",
    retry: "Pruvà torna",
    copy_code: "Cupià u codice",
    off: "di scontu",
    use_in_cart: "Aduprà in u carrettu",
    used: "Appiecatu à u vostru carrettu",
    cart_empty: "Prima aghjunghjite un articulu à u carrettu, poi aduprate stu codice.",
    from_price: "Da {price}",
    up_to: "Finu à {price}",
    until: "finu à u {date}",
    gift_card: "Carta rigalu",
    gift_added: "Aghjunta à u vostru contu",
    gift_cards: "Vede e mo carte rigalu",
    in_cart: "In u vostru carrettu",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Cunfirmazione di pagamentu",
      payment_success: "Pagamentu cumpletu.",
      buy_title: "Cumprà",
      pay_by_giftcards: "U vostru ordine hè statu pagatu cù una carta rigalu.",
      free_order: "U vostru ordine hè liberu.",
      pay_by_cod: "U vostru ordine hè statu aghjuntu cum'è pagamentu à a consegna.",
      pay_by_dir:
        "U vostru ordine hè statu aghjuntu cù successu. Avà pudete pagà per trasferimentu di soldi direttu è poi caricate a ricevuta di pagamentu in a pagina di l'ordine.",
      pay_title: "Pagamentu",
      qr_code_payment: "L'indirizzu QR di pagamentu hè statu creatu.",
      connecting_to_online_gateway: "Cunnessione à a porta di pagamentu in linea.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Restava à u principiu",
    title_between_start_end: "Restava finu à a fine",
    title_after_end: "Finitu",
    title_no_start_end: "Senza periodu di tempu!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Pudete riceve un rigalu per ordine.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Sceglie un cuponu",
    coupon_code: "Codice di cuponu",
    add_coupon: "Aghjunghjite cuponu",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "A forma di avocado ùn hè micca attivata!",
    last_update: "Ultima aghjurnazione",
    step1:
      "1. Inserite u nome è i ditaglii di u pruduttu chì vulete ordene è cliccate nantu à u buttone Aggiungi.",
    title_plc: "Inserite u nome di u pruduttu.",
    description_plc: "Avete più descrizzioni di i prudutti?",
    link_plc: "Avete un ligame à u pruduttu?",
    image: "Image di u produttu",
    image_msg: "Pudete mandà l'imaghjini di u produttu se necessariu.",
    add_item: "Aghjunghje articulu",
    items_list: "Lista di i prudutti dumandati",
    currency_msg: "Duvete pagà a quantità di questu ordine cù questa munita.",
    step2:
      "2. Dopu à aghjunghje tutti l 'articuli bramatu, cliccate nant'à u buttone dumanda di rivista ordine. À questu stadiu, avemu da riviseghjà l'ordine è vi farà sapè di u prezzu. Cliccà nant'à stu ligame, vi sarà capaci di vede u ligame prezzu è pagamentu.",
    order_action: "Registrazione di l'ordine",
    show_all: "Mostra tuttu",
    show_accepted: "Mostra Articuli cunfirmati",
    last_orders: "Lista di i vostri ordini recenti",
    pending_status: "in rivisione",
    check_now: "Verificate l'ordine",
    add_new_order: "Fà un novu ordine",
    pay_online: "Paga in linea",
    pricing_not_completed_message:
      "U vostru ordine hè in rivisione. U vostru ordine serà rivisatu è prezzu prestu è puderete pagà l'ordine.",

    select_address_message:
      "Per piacè inserite u vostru indirizzu, è dopu pudete mandà l'ordine.",

    delete_item_dialog: {
      title: "Elimina l'articulu da u carrettu",
      message: "Vulete sguassà stu articulu da u carrettu ?",
      action: "Iè, sguassate",
    },

    notifications: {
      order_success: "U vostru ordine hè statu piazzatu bè.",
      delete_success: "Elementu eliminatu.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Creazione di ordini",
    message:
      "Crea a lista di i prudutti chì vulete cumprà scannendu u codice di u produttu.",

    currency_msg: "A munita chì vulete pagà.",
    order_action: "Pagamentu",
    add_new_order: "Novu ordine",
    continue_order: "Cuntinuà l'ordine",

    delete_item_dialog: {
      title: "Elimina l'articulu da u carrettu",
      message: "Vulete sguassà stu articulu da u carrettu ?",
      action: "Iè, sguassate",
    },
    notifications: {
      order_success: "U vostru ordine hè statu piazzatu bè.",
      delete_success: "Elementu eliminatu.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Caricate l'imaghjini di a ricevuta di pagamentu.",
    upload_payment_receipt_done:
      "✔ Avete digià caricatu l'imaghjini di a ricevuta, aspettate a nostra appruvazioni. Sè avete bisognu di cambià, pudete rimpiazzà l'imaghjina precedente cù una nova.",
    public_form_title: "L'infurmazione di u contu per u trasferimentu di soldi",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Lista da fà",
      message: "Specificate i tituli di u travagliu chì vulete fà è fate à u cumpratore sapè quantu hè avanzatu.",
    },
    booking: {
      title: "Prenotazione / Riservazione",
      message: "L'intervallu di date per riceve questu ordine hè statu sceltu da mè.",

      selected_checkin: "Check-in sceltu da u cliente",
      selected_checkout: "Check-out sceltu da u cliente",
      change_days_question:
        "Avete bisognu di cambià durante i ghjorni selezziunati da u cliente?",
      show_calendar: "Mostra u calendariu di ordini",
    },
    pricing: {
      title: "Prezzi",
      message: "Quantu pagate per stu serviziu?",
    },
    subscription: {
      title: "Abbonamentu",
      message:
        "Pudete sceglie u periodu di abbunamentu per cumprà stu serviziu ogni ghjornu. Fate sapè à u cumpratore se vulete cambià i valori predeterminati chì avete digià inseritu.",
      duration: "Periudu di abbunamentu",
    },
    charge: {
      title: "Carica",
      message:
        "Avete specificatu una carica per questu articulu. Pudete cambià a quantità di carica per l'articulu acquistatu da u cliente.",
      charge: "Carica",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Aspetta per verificà l'accessu...",
    no_access_message:
      "Sfurtunatamente, ùn avete micca accessu à a nostra tenda. <br/>Per piacè cuntattateci.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Sparte l'ordine",
    title: "Condividi stu ordine cù l'altri.",
    message:
      "Hè un ligame sicuru, sparte solu cù quelli chì cunnosci. Tutti cù stu ligame ponu duplicà u vostru ordine è vede l'indirizzu sceltu. Contenerà infurmazioni nantu à u vostru carrettu attuale.",
    valid_period: "Stu ligame scade dopu à 48 ore.",
    import_order_action: "Ordine d'importazione",
    retrieve_dialog_title: "Ritruvà l'ordine esternu",
    address_included: "Sparte l'articuli di a cesta + Indirizzu",
    address_excluded: "Sparte solu l'articuli di cesti",
    shared_cart_title: "U vostru carrettu spartutu",
    shared_cart_help: "Fighjate sti prudutti è aghjunghjiteli à u vostru carrettu quandu site pronti.",
    shared_cart_quantity: "Quantità: {count}",
    shared_cart_action: "Aghjunghje à u mo carrettu",
    shared_cart_added: "Articuli aghjunti à u vostru carrettu",
    shared_cart_add_failed: "Ùn hè statu pussibule d'aghjunghje l'articuli. Pruvate torna.",
    shared_cart_unavailable: "Stu ligame di carrettu ùn hè micca dispunibule. Dumandate à a buttega di mandavvi un ligame novu.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Prezzi",
    inventory: "Invintariu",
    discount: "Scontu",
  },

  rating: {
    product_rating_message:
      "Stu pruduttu hà ricevutu una valutazione di {rate} fora di 5 stelle è valutatu da {rate_count} persone.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Esplora!",
      same_tags_subtitle: "Truvate articuli cunnessi più notevuli.",
      same_category_subtitle: "Truvate articuli più notevoli in questa categuria.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Ordinate {product} cù",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Vede u magazinu di {vendor}",
  },

  login: {
    welcome: "Benvenutu",
  },


};
