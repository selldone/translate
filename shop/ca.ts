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
    buy_in_store: "Compra a la botiga",
    buy_handoff: "Continua a la botiga per completar la compra.",
    open_image: "Obre la imatge del producte",
    select_media: "Selecciona l'element multimèdia {number}",
    previous_media: "Element multimèdia anterior",
    next_media: "Element multimèdia següent",
    price_unavailable: "Preu no disponible",
    price_unavailable_help: "El preu d'aquesta selecció no està disponible. Obre la botiga per consultar el preu actual.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Molt pobre", "Pobre", "Normal", "Bé", "Excel · lent"],

  /** @see SFooterSection **/
  footer: {
    map: "Mapa",
    email: "Correu electrònic",
    phone: "Telèfon",
    address: "adreça",

    copyright:
      "L'ús del contingut només amb finalitats no comercials i amb referència a la font (enllaç amb {shop_title}). Tots els drets reservats a {shop_title}.",
    powered_by: "Impulsat per",
    privacy: "Política de privacitat",
    term_of_use: "Condicions d'ús",
    shop_app_setting: "Configuració de la botiga i GDPR",

    dialog_setting: {
      title: "Configuració d'aplicacions de botiga",
      app_list: "Llistat d'aplicacions",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Venut",
    review_unit: "Revisió",
    not_original: "No és original",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filtre",
    native: {
      title: "Inici de sessió de l'aplicació",
      message:
        "Aquesta aplicació requereix accés a la informació del vostre compte de botiga. Això inclou l'accés al nom, número de contacte, adreça, correu electrònic, historial de comandes, comandes i publicació de comentaris en aquesta botiga.",
      message_bold:
        "Assegureu-vos d'utilitzar l'aplicació oficial de la botiga per entrar a aquesta botiga.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Ordenar per",
    title_small: "Ordenar per..",
    nothing: "Res",
    most_views: "La majoria de vistes",
    most_likes: "El més popular",
    most_recent: "El més nou",
    most_sell: "Més venuda",
    cheapest: "El més barat",
    most_expensive: "Més car",
    only_available: "Disponible",
    view_mode: {
      normal: "Normal",
      grid: "Quadrícula",
      list: "Llista",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Fals",
    action: "Subhasta",
    compare_limit: "Límit de 10 articles",
    compare_add: "Afegeix per comparar",
    compare_be_in_list: "A la llista de comparació",

    type: "Tipus",
    brand: "Marca",
    category: "Categoria",
    discount: "Descompte",
    track_price: "Preu de seguiment",
    waiting_for_auction: "Esteu esperant la subhasta?",
    inform_auction: "Parla'm de la subhasta",
    return_in_days: "Devolució de la garantia de {days} dies",
    support24h7: "Suport 24 hores 7 dies",
    support_normal: "Suport a l'horari laboral",
    original_guarantee: "Garantia original",
    cod_payment: "Suport contra reemborsament",

    pros: "Avantatges",
    cons: "Contres",

    external_link: "Llegeix més",
    notifications: {
      congratulation: "Felicitats",
      waiting_list_add_success:
        "T'avisarem quan aquest producte sigui subhastat.",
      waiting_list_delete_success: "Heu sortit de la llista d'espera de la subhasta.",
    },

    offer_message: "Compra {min_quantity} Aconsegueix un {percent}% de descompte en aquests articles",
    up_to: "Fins a {per_order}x per comanda",
    get_free: "OBTENIR GRATIS",
    get_off: "OBTENIU un {percent}% de descompte",
    select_a_vendor_message: "Seleccioneu un venedor.",
    product_description_header: "Presentació de {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Quantitat facturada · {count} {unit}",
    estimated_total: "Total estimat",
    enter_area: "Introdueix l'amplada i la llargada",
    enter_volume: "Introdueix l'amplada, la llargada i l'alçada",
    check_dimensions: "Revisa les mides marcades",
    minimum_size: "Mínim facturable · {count} {unit}",
    invalid_dimension: "Introdueix {range} {unit}",
    min_dimension: "Com a mínim {min} {unit}",
    max_dimension: "Com a màxim {max} {unit}",
    size_unavailable: "Aquesta mida queda fora de la quantitat disponible. Revisa les mides.",
    update_size: "Actualitza la mida a la cistella",
    waiting_for_availability: "Esperant disponibilitat",
    inform_me_when_available: "Esperant això?",
    pay_buy: "Paga i compra",
    quantity: "Compte",
    quantity_in_basket: "Articles al carro",
    count_unit: "x",
    remove: "Eliminar",
    add_to_basket: "Afegeix a la cistella",
    buy: "Comprar",
    subscribe_now: "Subscriu-te ara",
    unsubscribe: "Cancel·la la subscripció",
    select_a_subscription_plan: "Seleccioneu primer un pla!",
    manage_subscriptions: "Gestionar les subscripcions",
    notifications: {
      inform_add_success: "T'informarem quan estigui disponible.",
      inform_remove_success: "Has estat eliminat de la llista d'espera.",
    },
    zip_pin_input: "Codi postal / PIN",
    zip_pin_not_available_msg: "No disponible en aquesta ubicació!",
    zip_pin_placeholder: "Selecciona el codi postal/PIN...",
    sales_location: "Des d'on compres?",
    sales_location_country: "País",
    sales_location_state: "Estat o regió",
    sales_location_postal: "Codi postal",
    sales_location_use: "Utilitza aquesta ubicació",
    sales_location_saved: "Ubicació seleccionada",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Descripció",
    spec: "Especificacions",
    comments: "Ressenyes",
    price: "Preu",
    rate: "Valoració",
    comment: "Comentari",
    warranty: "Garantia",
    return_policy: "Política de devolució",
    guide: "Guia",
    shipping: "Enviament",
    related_products_title: "També et pot agradar",
    related_categories_title: "Descobreix a les col·leccions",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Història de comandes",
      profile: "El meu perfil",
      favorites: "Articles preferits",
      gift_cards: "Targetes regal",
      return_requests: "Comandes retornades",
      basket: "Carret de compra",
    },
    user_menu: {
      my_shops: "Les meves botigues",
      go_to_admin: "Gestiona {shop_name}",
      exit_from: "Tanca la sessió de {shop_name}",
      logout_failed: "No s'ha pogut tancar la sessió. Torna-ho a provar.",
      chips: "{chips} Xips",
    },
    login_to_shop: "Inicieu sessió a la botiga",
    login_to_shop_short: "iniciar Sessió",
    item_in_basket_message: "{count} Aquest article és al vostre carretó.",
    search_title: "Cerca a la botiga {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Carro",
    basket_is_empty: "El teu carro està buit.",
    total_price: "Total",
    view_basket: "El teu carretó",
    more: "Més...",
    accept_and_pay: "Pagament",
    items: "Element(s)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Rebutjada",
    table: {
      code: "Codi de comanda",
      reserved: "Data",
      delivery_state: "Estat de l'entrega",
      price: "Preu total",
      status: "Estat de pagament",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Codi de comanda",
      items: "Elements",
      reserved: "Data",
      delivery_state: "Últim estat",
      price: "Preu total",
      status: "Estat de pagament",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Targeta Regal",
      comments: "Comentaris",
      favorites: "Preferits",
      return_requests: "Devolucions",
      addresses: "Adreces",
      profile: "Perfil",
      orders: "Comandes",
      wallets: "Carteres",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Les meves carteres",
    subtitle: "Si compleixes els requisits i hi ha un programa de reemborsament actiu, una part de la teva comanda s’abonarà a la teva cartera. Pots utilitzar aquests fons en la teva propera compra."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Saldo de la meva cartera",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Ordre",

    hero: {
      placed: "Feta el {date}",
      items: "{count} article | {count} articles",
      track: "Segueix el paquet",
      cancel_countdown: "Temps restant abans que es cancel·li aquesta comanda:",
      pay: { title: "Completa el pagament", lead: "La teva comanda s'ha desat. Paga ara i l'enviarem al venedor." },
      review: { title: "Comanda rebuda", lead: "El venedor està revisant la teva comanda i la confirmarà aviat." },
      confirmed: { title: "Comanda confirmada", lead: "El venedor ha confirmat la teva comanda i començarà a preparar-la." },
      preparing: { title: "S'està preparant la teva comanda", lead: "El venedor està preparant la teva comanda." },
      sent: { title: "De camí cap a tu", lead: "La teva comanda s'ha enviat. Segueix-la amb les dades de seguiment de sota." },
      pickup: { title: "A punt per recollir", lead: "La teva comanda t'espera al punt de recollida." },
      pickup_action: "Detalls de la recollida",
      delivered: {
        title: "Lliurada",
        lead: "La teva comanda s'ha completat. Gràcies per la compra.",
        lead_dated: "La teva comanda es va lliurar el {date}.",
        lead_return: "Pots retornar els articles aptes fins al {date}.",
      },
      cancelled: { title: "Comanda cancel·lada", lead: "Aquesta comanda s'ha cancel·lat." },
    },

    credit_notes: {
      title: "Factures rectificatives",
      invoice: "Factura original",
      issued: "Emesa el {date}",
      full: "Reemborsament total",
      partial: "Reemborsament parcial",
      preview: "Mostra el PDF",
      preview_named: "Mostra el PDF de la factura rectificativa {number}",
      download: "Baixa el PDF",
      download_named: "Baixa el PDF de la factura rectificativa {number}",
      unavailable: "No s'han pogut carregar les factures rectificatives.",
      denied: "Les factures rectificatives no estan disponibles amb aquest accés a la comanda.",
      pdf_unavailable: "No s'ha pogut obrir aquest PDF. Torna-ho a provar.",
      retry: "Torna-ho a provar",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Pagament",
      payment_waiting: "Esperant el pagament",
      payment_completed: "Pagat",
      table: {
        title: "Títol",
        amount: "Import",
        description: "Descripció",
      },
      total_payment: "Quantitat pagada",
      discount: "Descompte",
      discount_code: "Codi de descompte",
      delivery_fee: "Despeses d'enviament",
      delivery_fee_after: "Sense lliurament pagat",

      total_price: "Preu total dels articles",
      total_items_discount: "Descompte d'articles",
      total_price_after_offers: "Total després d'aplicar ofertes",
      total_order_price_before_tax: "Preu total abans d'impostos",

      buyer_payment: "Import del pagament del comprador",

      payment_is_in_require_capture_message:
        "Hem rebut el teu pagament, però encara no s’ha capturat.",
      settle_the_earlier_bill_first: "Liquida primer la factura anterior!",
      total: "Total",
      invoice_pdf: "Baixa la factura (PDF)",
      details: "Detalls del pagament",
      subscribed: "Subscripció activa",
      unsubscribed: "Subscripció cancel·lada",
      not_paid_yet: "Encara no s'ha pagat",
      cash_review_pending: "Pagament en efectiu en revisió",
      by_subscription: "Per subscripció",
      portal: "Gestiona la subscripció",
      portal_note: "Historial de facturació, plans actuals i mètodes de pagament desats.",
    },
    billing: {
      title: "Dades de facturació",
      tax_id: "NIF",
    },
    chat: {
      empty: "Tens preguntes sobre aquesta comanda? Escriu al venedor aquí.",
      placeholder: "Escriu un missatge al venedor",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "El client no s’ha presentat",
      your_timezone: "La teva zona horària",
      provider_time: "Hora del proveïdor",
      add_to_calendar: "Afegeix al calendari",
      appointment_reminder: "Envia’m un correu una hora abans de la cita",
      title: "Progrés del servei",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Sol·licituds de devolució",
    },
    files: {
      scan_note: "Analitza els fitxers baixats amb l'antivirus abans d'obrir-los.",
      count: "{count} fitxer | {count} fitxers",
      contact: "Contacta amb la botiga",
      paused: "Les descàrregues estan en pausa.",
      paused_until: "Les descàrregues estan en pausa fins al {date}.",
      paused_note: "El teu fitxer està segur i la comanda es queda al teu compte. Contacta amb la botiga.",
      paused_until_note: "De moment, la botiga ha esgotat les descàrregues. El teu fitxer està segur i la comanda es queda al teu compte. Contacta amb la botiga si necessites un fitxer abans.",
      paused_list_note: "Contacta amb la botiga si necessites un fitxer abans.",
      gone: "Aquest fitxer ja no està disponible.",
      gone_note: "Contacta amb la botiga. La comanda i el rebut es queden al teu compte.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Desistiment de la comanda",
      withdrawn: "S'ha desistit d'aquesta comanda.",
      until: "Pots desistir d'aquesta comanda fins al {date}.",
      expired: "El termini de desistiment d'aquesta comanda ha vençut.",
      expired_on: "El termini de desistiment d'aquesta comanda va acabar el {date}.",
      no_auto_refund:
        "Aquest mètode de pagament no admet el reemborsament automàtic. Contacta amb el venedor.",
      action: "Desisteix de la comanda",
      confirm_title: "Confirma el desistiment de la comanda",
      confirm_message:
        "Aquesta acció sol·licita el reemborsament automàtic complet de l'import pagat. Si la comanda encara no s'ha enviat, es cancel·larà automàticament.",
      confirm_check:
        "Confirmo que vull desistir d'aquesta comanda i sol·licitar el reemborsament complet.",
      confirm_action: "Confirma el desistiment",
      submitted: "S'ha enviat el desistiment de la comanda.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Lliurament",
      subtitle: "Informació del comprador",
      confirm_received_action: "Confirmeu la recepció del producte",
      confirm_received_info:
        "Feu clic al botó de confirmació si heu rebut la comanda. Si és necessari, podreu enviar una referència si rebeu una confirmació.",
      confirm_title: "Has rebut la comanda?",
      confirm_pickup_title: "Has recollit la comanda?",
      confirm_auto: "Si no, es completarà automàticament {when}.",
      Recipient: "Destinatari",
      bill: "Factura",
      name: "Nom",
      tel: "Telèfon",
      email: "Correu electrònic",
      country: "País",
      state: "Estat",
      city: "ciutat",
      address: "adreça",
      building_no: "Número d'edifici",
      unit_no: "Número d'unitat",
      postal_code: "Codi postal",
      description: "Descripció",
      order_delivered: "La comanda ha estat lliurada.",
      delivery_time: "Hora d'entrega",
      tracking_code: "Codi de seguiment",
      tracking_url: "URL de seguiment",
      copy: "Copia",
      copied: "Copiat",
      track_carrier: "Segueix-lo al web del transportista",
      delivered_on: "Lliurada el {date}.",
      picked_up_on: "Recollida el {date}.",
      cancelled_before_ship:
        "Aquesta comanda es va cancel·lar abans de l'enviament. No es lliurarà res.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Novetats de l'enviament",
        pickup_title: "Novetats de la recollida",
        carrier: "Enviat amb",
        service: "Servei d'enviament",
        courier: "Missatger de la botiga",
        store: "Lliurament de la botiga",
        call_courier: "Truca al missatger",
        waiting: "Les novetats de seguiment apareixeran aquí quan s'enviï la comanda.",
        waiting_pickup:
          "Aquí veuràs quan la comanda estigui a punt per recollir.",
        placed: "Comanda feta",
        scheduled: "Recollida del transportista programada",
        sent_service: "Lliurat a {carrier}",
        sent_courier: "Lliurat al missatger",
        sent_store: "Enviat per {seller}",
        ready: "A punt per recollir",
        ready_note: "La teva comanda t'espera al punt de recollida.",
        transit: "En trànsit",
        transit_service:
          "{carrier} transporta el teu paquet. Els nous escanejos del transportista apareixeran aquí.",
        transit_courier: "{carrier} és de camí amb la teva comanda.",
        transit_store:
          "{seller} lliura aquesta comanda directament. Aquest mètode no té seguiment en temps real.",
        scan: "Novetat del transportista",
        cod_paid: "Pagament cobrat al lliurament",
        delivered: "Lliurat",
        delivered_note: "Lliurat al destinatari",
        picked_up: "Recollit",
        picked_up_note: "Recollit al punt de recollida",
        returned: "Retornat al venedor",
        returned_note: "El paquet es va retornar i no t'ha arribat.",
        canceled: "Enviament cancel·lat",
        canceled_note: "El venedor o el transportista han cancel·lat aquest enviament.",
        next_delivery: "Lliurament",
        next_pickup: "Recollida",
      },

      notifications: {
        confirm_delivery: "La teva comanda està confirmada.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garantia d'originalitat de la mercaderia",
      return: "Tornar",
      return_item: "Retorna l'article",
      customized: "Personalitzat",
      waiting_confirm: "Esperant que el venedor confirmi aquest article",
      returnable_until: "Es pot retornar fins al {date}",
      return_requested: "Devolució sol·licitada",
      view_request: "Mostra la sol·licitud",
      table: {
        product: "nom del producte",
        count: "Compte",
        unit_price: "Preu unitari",
        total_price: "Preu total",
        discount: "Descompte",
        final_price: "Preu final",
        returned: "Tornat",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Tornar",
    count_input: "Nombre d'articles retornats",
    count_input_message: "Quants articles retornes?",
    reason_input: "Motiu de retorn",
    reason_input_message: "Seleccioneu el motiu de la devolució d'aquest article.",
    note_input: "Descripció",
    note_input_hint: "Descriu el motiu de la devolució..",
    note_input_message:
      "Descriu el motiu per tornar aquest article si cal.",
    media_message:
      "Podeu penjar imatges, àudio o vídeo del producte aquí per obtenir un millor suport per a la informació de l'estat del producte. Si seleccioneu el fitxer, s'enviarà i confirmarà automàticament.",
    video: "Vídeo",
    voice: "veu",
    add_action: "Enviar sol·licitud de devolució",
    notifications: "La vostra sol·licitud de devolució s'ha registrat correctament.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Ordre",
    info: {
      title: "Producte virtual comprat",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "La meva informació personal",
    name: "Nom",
    email: "Correu electrònic",
    tel: "Tel?fon",
    identity: "Autenticació",
    success_kyc: "KYC verificat",
    no_kyc: "Sense KYC",
    club: "Nivell d'usuari",
    subscription: "Subscripció de notícies",
    leave_shop: "Surt d'aquesta botiga i elimina tots els nivells de clients",
    leave_shop_action: "Sortir de la botiga",
    edit_personal_info: "Edita la informació personal",
    leave_dialog: {
      title: "Sortir de la botiga",
      message:
        "La cancel·lació de la subscripció a aquesta botiga no suprimirà la informació i els registres de la vostra comanda.",
      action: "marxar",
    },
    notifications: {
      leave_success: "Sortir de la botiga",
    },
    club_table: {
      discount: "Descompte",
      limit: "Límit",
      currency: "Moneda",
      free_shipping: "Enviament gratuït",
    },

    my_profile: {
      title: "El meu perfil",
      subtitle: "Aquesta és la informació del meu perfil de client per a la botiga.",
      edit_action: "Edita el perfil"
    },
    subscribe_status: {
      subscribed: "Estic subscrit per rebre les últimes notícies i promocions per correu electrònic.",
      unsubscribed: "No estic subscrit per rebre notícies ni promocions per correu electrònic."
    },
    my_club: {
      subtitle: "El meu nivell del club i els seus avantatges."
    },
    kyc: {
      subtitle: "Aquesta és la meva informació d’identificació global."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Bestreta de la reserva",
    deposit_preview: {
      now: "Bestreta ara",
      confirms: "El venedor confirma",
      manual: "Sense càrrec automàtic",
      later: "Paga després de la confirmació",
      note: "La bestreta es descompta del total. Paga la resta des de la pàgina de la comanda.",
      refunds: "Devolució de la bestreta",
      rate: "{percent}% de la bestreta",
      kept: "El venedor es queda",
    },
    service_balance: "Import pendent després de la confirmació del venedor",
    service_cancel_refund: "Reemborsament per cancel·lació",
    service_no_show_refund: "Reemborsament si no t’hi presentes",
    service_other_refund: "La resta de pagaments es reemborsen íntegrament.",
    service_deposit_separate: "Demana per separat els serveis que requereixen una bestreta.",
    vendor_service_contact_notice: "Els venedors que gestionen aquesta comanda poden veure el teu correu electrònic i el nom o el telèfon que introdueixis.",
    order_summary: "Resum de la comanda",
    bill_unavailable: "No hem pogut calcular el total.",
    retry_bill: "Torna-ho a provar",
    title: "Carret de compra",
    total_price: "Suma total",
    shipping: "Despeses d'enviament",
    free_shipping: "Enviament gratuït",
    shipping_not_pay: "No inclòs",
    total_discount: "Descompte total",
    customer_club: "Membre del Club Client",
    customer_club_discount: "Descompte per a socis",
    final_price: "Pagament final",
    lead_time: "Temps de preparació",
    lead_time_unit: "Hores",
    receive_time: "Termini de lliurament preferit",
    select_time: "Seleccioneu Temps de lliurament",
    no_select_time: "El més aviat possible",
    transportation_type: "Tipus d'enviament",
    days_input: "Dies de lliurament",
    days_input_label: "Dies",
    days_input_no_data: "Seleccioneu almenys un dia",
    time_input: "Hora d'entrega",
    time_input_label: "Lliurament a",
    time_input_label_no_data: "Seleccioneu almenys un interval de temps",
    support_cod: "Efectiu a l'entrega",
    not_support_cod: "No es pot pagar localment!",
    final_confirm_action: "Confirmació final de la comanda",
    pay_and_complete_action: "Paga ara",
    pre_confirm_service: "Envieu la sol·licitud",
    cross_selling_discount: "Descompte de recollida",

    errors: {
      no_address: "Seleccioneu l'adreça a la qual voleu que s'enviï la vostra comanda.",
      no_phone: "Introduïu un número de contacte per coordinar la recepció de mercaderies.",
      select_billing_country: "Seleccioneu el vostre país de facturació",
      select_billing_state: "Seleccioneu la vostra regió fiscal",
    },
    same_billing_address: "La informació de facturació és la mateixa que la del destinatari",
    invoice_recipient: "Destinatari de la factura",
    same_billing_address_desc:
      "L'adreça de facturació és la mateixa que l'adreça d'enviament.",
    custom_billing_info: "Informació de facturació diferent",
    custom_billing_info_desc:
      "Podeu introduir el vostre número fiscal i establir una adreça diferent per a la facturació.",
    basket_empty: "La cistella està buida",
    browse_products: "Continua comprant",
    extra_shipping_count: "Rebràs {count} paquets.",
    select_location_error:
      "Cerqueu el lloc de recepció de l'enviament al mapa i feu clic a l'indicador que hi ha al mig del mapa per determinar l'adreça exacta del destinatari.",

    billing_business_desc: "És un compte d'empresa amb un número fiscal.",
    billing_personal_desc: "És un compte personal.",
    business_vat: {
      enter_details: "Introdueix les dades de facturació",
      street_address: "Adreça",
      number_hint: "Per a la verificació de l'IVA de la UE, inclou el prefix del país.",
      verification_details:
        "En verificar-lo, s'envien el teu número d'IVA i les dades de l'empresa al sistema d'intercanvi d'informació sobre l'IVA de la UE (VIES).",
      verify: "Verifica el número d'IVA",
      complete_details: "Introdueix el nom registrat de l'empresa i l'adreça de facturació completa per verificar-lo.",
      verified: "Número d'IVA i dades de l'empresa verificats. S'apliquen les normes fiscals habituals a aquesta comanda.",
      reverse_charge: "IVA verificat. S'aplica la inversió del subjecte passiu als articles aptes d'aquesta comanda.",
      invalid: "No s'ha pogut validar el número d'IVA. Revisa el número i el país. S'apliquen les normes fiscals habituals.",
      unavailable: "La verificació de l'IVA no està disponible temporalment. S'apliquen les normes fiscals habituals.",
      identity_unconfirmed: "VIES no ha pogut confirmar aquestes dades de l'empresa. Revisa el nom i l'adreça registrats. S'apliquen les normes fiscals habituals.",
      not_eligible: "Aquesta comanda no és apta per a la verificació de l'IVA de la UE. S'apliquen les normes fiscals habituals.",
      save_failed: "No s'han pogut desar els canvis de facturació.",
      retry_save: "Torna a desar",
    },
    removed_items: {
      title: "No inclòs en aquesta comanda",
      hint: "Encara pots comprar la resta de la cistella. Si la teva ubicació o adreça és incorrecta, corregeix-la i l'article tornarà a la cistella.",
    },

    no_billing_title: "Sense facturació",
    no_billing_desc: "Deixa l'adreça de facturació buida.",

    can_pay_cod_message:"Pots pagar aquesta comanda en efectiu en el moment del lliurament.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Hores",
    count_input: "Compte",
    edit_add_ons: "Edita els complements",

    price_changed: "El preu ha canviat. nou preu:",
    offer: "Aconsegueix {count}x articles amb un {percent}% de descompte",
    offer_free: "Aconsegueix {count}x gratis",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Les meves adreces",
    subtitle:"Consulta aquí les teves adreces desades i afegeix-ne una de nova fàcilment.",
    new_action: "Adreça nova",
    receiver: "Destinatari",
    address: "adreça",
    building_no: "número de l’edifici",
    building_unit: "unitat",
    postcode: "Codi postal",
    tel: "Tel?fon",
    description: "Nota",

    map: {
      title: "Les meves adreces",
      confirm: "Registre de l'adreça",
      address_type: "adreça",
      receptor_type: "Destinatari",
    },
    add_dialog: {
      title: "Nom de l'adreça nova",
      message: "Introduïu un títol per a una adreça nova.",
      address_name_input: "Adreça (obligatori)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Sol·licituds de devolució",
    subtitle:"Consulta aquí les teves sol·licituds de devolució. Per als articles amb política de devolució, pots enviar una sol·licitud de devolució a la pàgina de la comanda.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Llista de desitjos",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Els meus comentaris",
    first_post: "Primera publicació",
    last_edit: "Última edició",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Les meves targetes regal",
    add_action: "Afegeix la targeta",
    add_card_dialog: {
      title: "Afegeix una targeta regal",
      message:
        "Introduïu el número de la targeta i el codi de seguretat. S'afegirà una targeta regal al vostre compte.",
      card_number_input: "Número de targeta",
      info: "Nota: En comprar a la botiga, se us mostrarà l'opció de pagar amb targetes regal. En seleccionar aquesta opció, l'import del saldo de recàrrega es descomptarà de l'import de la comanda.",
      add_action: "Registre de la targeta",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Compara el producte",
    action_button: "Compara",

    /** {@see SComparisonList} **/
    list: {
      no_data: "No s'ha afegit cap producte a la llista de comparació.",
      price: "Preu",
      type: "Tipus",
      brand: "Marca",
      warranty: "Garantia",
      variants_comparison: "Compara variants de producte",
      spec: "Especificacions tècniques",
      pros: "Avantatges",
      cons: "Contres",
      user_review: "Comentaris dels usuaris",
      rating: "Valoració",
      rating_count: "Nombre de ressenyes",
      info: "Podeu compartir aquesta taula de comparació de productes amb els vostres amics enviant el següent enllaç, o accedir-hi més endavant desant aquest enllaç.",
      copy_action: "Copia l'enllaç de comparació",
      check_list: ["Sí", "Té"],
      cross_list: ["No", "No ho ha fet"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Només originals",
    only_has_discount: "Només amb descompte",
    price_range: "Gamma de preus",
    brands: "Marca",
    main_shop_page: "Pàgina principal de la botiga",
    home: "a casa",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Benvolgut {user}, Heu comprat aquest producte. Què en penseu d'aquest producte?",
    notification: {
      title: "Felicitats",
      message: "El teu comentari s'ha enregistrat.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Bloc",
    add_new_blog: "Nou Blog",
    popular: "Popular",
    topics: "Temes",
    suggestions: "Suggeriments",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Sobre nosaltres",
    terms: "Condicions d'ús",
    privacy: "Política de privacitat",
    contact_us: "Contacta amb nosaltres",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Formulari de contacte amb nosaltres",
    name: "Nom",
    email: "Correu electrònic",
    phone: "Telèfon",
    message: "Missatge",
    notifications: {
      success: "El teu missatge ha estat enviat.",
    },
    submitted_title: "Gràcies per posar-vos en contacte amb nosaltres!",
    submitted_message:
      "Agraïm el vostre temps en contactar amb nosaltres. S'ha rebut el teu missatge i el nostre equip l'està revisant. Responderem el més aviat possible i us agraïm la vostra paciència durant aquest temps. El vostre interès i comentaris són importants per a nosaltres, i ens comprometem a oferir-vos el millor suport possible.",
  },
  store_chat: {
    title: "Xat",
    open_chat: "Xateja amb nosaltres",
    close: "Tanca el xat",
    write: "Escriu un missatge",
    photo: "Afegeix una foto",
    photo_sign_in: "Inicia sessió per afegir una foto",
    photo_invalid: "Tria una foto PNG, JPEG o WebP de fins a 5 MB.",
    photo_label: "Foto",
    remove_photo: "Treu la foto",
    emoji: "Emoji",
    hello: "Hola, {name},",
    hello_guest: "Hola,",
    help: "com et podem ajudar?",
    open: "Obert ara",
    open_until: "Obert ara, fins a les {time}",
    closed: "Tancat ara",
    closed_until: "Tancat, obre: {time}",
    back_at: "Tornem: {time}",
    day_time: "{day} a les {time}",
    answer_minutes: "Solem respondre en pocs minuts",
    answer_hours: "Solem respondre en una hora | Solem respondre en {count} hores",
    answer_days: "Solem respondre en un dia | Solem respondre en {count} dies",
    answer_morning: "Responem al matí",
    answer_open: "Responem quan tornem a obrir",
    team: "{names} respon aquí | {names} responen aquí",
    answered: "{name} t'ha respost",
    typing: "Escrivint…",
    from: "{name} de {shop}",
    about: "Sobre {name}",
    this_product: "Aquest producte",
    order: "Comanda {code}",
    quick: "Respostes ràpides",
    conversations: "Les teves converses",
    sign_in: "Inicia sessió",
    sign_in_help: "Consulta les teves converses i comandes",
    fresh: "Conversa nova",
    start: "Comença una conversa nova",
    end: "Finalitza la conversa",
    ended: "Conversa finalitzada: {day}",
    rate: "Com ho hem fet?",
    rate_help: "{name} i l'equip veuen la teva valoració.",
    rate_help_team: "El nostre equip veu la teva valoració.",
    thanks: "Gràcies!",
    rate_1: "Malament",
    rate_2: "Fluix",
    rate_3: "Correcte",
    rate_4: "Bé",
    rate_5: "Genial",
    where: "On et responem?",
    where_help: "La resposta t'arribarà aquí i per correu electrònic.",
    name: "El teu nom",
    send_message: "Envia el missatge",
    sent_title: "Missatge enviat",
    away: "Ara estem tancats. La resposta també t'arribarà per correu electrònic.",
    away_until: "Ara estem tancats i obrim {time}. La resposta també t'arribarà per correu electrònic.",
    sent: "Enviat",
    not_sent: "No enviat",
    retry: "Torna-ho a provar",
    copy_code: "Copia el codi",
    off: "dte.",
    use_in_cart: "Fes-lo servir al carro",
    used: "Aplicat al teu carro",
    cart_empty: "Primer afegeix un article al carro i després fes servir aquest codi.",
    from_price: "A partir de {price}",
    up_to: "Fins a {price}",
    until: "fins al {date}",
    gift_card: "Targeta regal",
    gift_added: "Afegida al teu compte",
    gift_cards: "Mostra les meves targetes regal",
    in_cart: "Al teu carro",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Confirmació de pagament",
      payment_success: "Pagament completat.",
      buy_title: "Comprar",
      pay_by_giftcards: "La teva comanda s'ha pagat amb una targeta regal.",
      free_order: "La teva comanda és gratuïta.",
      pay_by_cod: "La teva comanda s'ha afegit com a pagament contra lliurament.",
      pay_by_dir:
        "La teva comanda s'ha afegit correctament. Ara podeu pagar per transferència directa de diners i després carregar el rebut de pagament a la pàgina de la comanda.",
      pay_title: "Pagament",
      qr_code_payment: "S'ha creat l'adreça del codi QR de pagament.",
      connecting_to_online_gateway: "Connexió a la passarel·la de pagament en línia.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Quedava fins al principi",
    title_between_start_end: "Es va quedar fins al final",
    title_after_end: "Acabat",
    title_no_start_end: "Sense període de temps!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Podeu rebre un regal per comanda.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Tria un cupó",
    coupon_code: "Codi de cupó",
    add_coupon: "Afegeix el cupó",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "El formulari d'alvocat no està habilitat!",
    last_update: "Darrera actualització:",
    step1:
      "1. Introduïu el nom i les dades del producte que voleu demanar i feu clic al botó Afegeix.",
    title_plc: "Introduïu el nom del producte.",
    description_plc: "Tens més descripcions de productes?",
    link_plc: "Tens un enllaç al producte?",
    image: "Imatge del producte",
    image_msg: "Podeu enviar la imatge del producte si cal.",
    add_item: "Afegeix un element",
    items_list: "Llistat de productes sol·licitats",
    currency_msg: "Heu de pagar l'import d'aquesta comanda amb aquesta moneda.",
    step2:
      "2. Després d'afegir tots els articles desitjats, feu clic al botó de sol·licitud de revisió de la comanda. En aquesta fase, revisarem la comanda i us informarem del preu. En fer clic en aquest enllaç podreu veure el preu i l'enllaç de pagament.",
    order_action: "Registre de comanda",
    show_all: "Mostrar tots",
    show_accepted: "Mostra els elements confirmats",
    last_orders: "Llista de les vostres comandes recents",
    pending_status: "sota revisió",
    check_now: "Comprova la comanda",
    add_new_order: "Fer una nova comanda",
    pay_online: "Paga en línia",
    pricing_not_completed_message:
      "La teva comanda s'està revisant. La vostra comanda es revisarà i es valorarà aviat i podreu pagar la comanda.",

    select_address_message:
      "Introduïu la vostra adreça i després podreu enviar la comanda.",

    delete_item_dialog: {
      title: "Elimina l'article del carretó de la compra",
      message: "Voleu eliminar aquest article del carretó?",
      action: "Sí, esborra",
    },

    notifications: {
      order_success: "La teva comanda s'ha fet correctament.",
      delete_success: "Element suprimit.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Creació d'ordres",
    message:
      "Creeu la llista de productes que voleu comprar escanejant el codi del producte.",

    currency_msg: "La moneda amb la qual voleu pagar.",
    order_action: "Pagament",
    add_new_order: "Nou ordre",
    continue_order: "Continuar la comanda",

    delete_item_dialog: {
      title: "Elimina l'article del carretó de la compra",
      message: "Voleu eliminar aquest article del carretó?",
      action: "Sí, esborra",
    },
    notifications: {
      order_success: "La teva comanda s'ha fet correctament.",
      delete_success: "Element suprimit.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Carregueu la imatge del rebut de pagament.",
    upload_payment_receipt_done:
      "✔ Ja has penjat la imatge del rebut, espera la nostra aprovació. Si heu de canviar, podeu substituir la imatge anterior per una de nova.",
    public_form_title: "Informació del compte per a la transferència de diners",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Llista de tasques pendents",
      message: "Especifiqueu els títols de l'obra que voleu fer i feu saber al comprador fins a quin punt ha avançat.",
    },
    booking: {
      title: "Reserva / Reserva",
      message: "Aquesta comanda es processarà en un moment determinat, el client ha seleccionat el període desitjat, si voleu fer algun canvi en el període seleccionat, feu-ho saber al client.",

      selected_checkin: "Facturació seleccionada pel client",
      selected_checkout: "Sortida seleccionada pel client",
      change_days_question:
        "Necessites canviar durant els dies seleccionats pel client?",
      show_calendar: "Mostra el calendari de comandes",
    },
    pricing: {
      title: "Preus",
      message: "Quant cobres per aquest servei?",
    },
    subscription: {
      title: "Subscripció",
      message:
        "Podeu triar el període de subscripció comprant aquest servei diàriament. Feu saber al comprador si voleu canviar els valors predeterminats que ja heu introduït.",
      duration: "Període de subscripció",
    },
    charge: {
      title: "Càrrega",
      message:
        "Heu especificat un càrrec per a aquest article. Podeu canviar l'import del càrrec per a l'article comprat pel client.",
      charge: "Càrrega",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "S'està esperant per comprovar l'accés...",
    no_access_message:
      "Malauradament, no teniu accés a la nostra botiga.<br/> Si us plau, poseu-vos en contacte amb nosaltres.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Comparteix l'ordre",
    title: "Comparteix aquesta comanda amb altres persones.",
    message:
      "És un enllaç segur, només compartiu-lo amb els que coneixeu. Tothom amb aquest enllaç pot duplicar la teva comanda i veure l'adreça seleccionada. Contindrà informació sobre el vostre carretó actual.",
    valid_period: "Aquest enllaç caducarà al cap de 48 hores.",
    import_order_action: "Comanda d'importació",
    retrieve_dialog_title: "Recuperar l'ordre extern",
    address_included: "Comparteix articles de cistella + Adreça",
    address_excluded: "Comparteix només articles de la cistella",
    shared_cart_title: "La teva cistella compartida",
    shared_cart_help: "Revisa aquests productes i afegeix-los a la teva cistella quan vulguis.",
    shared_cart_quantity: "Quantitat: {count}",
    shared_cart_action: "Afegeix a la meva cistella",
    shared_cart_added: "Articles afegits a la cistella",
    shared_cart_add_failed: "No s'han pogut afegir els articles. Torna-ho a provar.",
    shared_cart_unavailable: "Aquest enllaç de cistella no està disponible. Demana a la botiga que t'enviï un enllaç nou.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Preus",
    inventory: "Inventari",
    discount: "Descompte",
  },

  rating: {
    product_rating_message:
      "Aquest producte ha rebut una puntuació de {rate} de 5 estrelles i ha rebut una puntuació per {rate_count} persones.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Explora!",
      same_tags_subtitle: "Trobeu articles relacionats més notables.",
      same_category_subtitle: "Trobeu més articles destacats en aquesta categoria.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Demana {product} amb",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Mostra la botiga de {vendor}",
  },

  login: {
    welcome: "Benvingut/da",
  },


};
