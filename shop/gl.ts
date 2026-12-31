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
    buy_in_store: "Mercar na tenda",
    buy_handoff: "Continúa na tenda para completar a compra.",
    open_image: "Abrir a imaxe do produto",
    select_media: "Seleccionar o elemento multimedia {number}",
    previous_media: "Elemento multimedia anterior",
    next_media: "Seguinte elemento multimedia",
    price_unavailable: "Prezo non dispoñible",
    price_unavailable_help: "O prezo desta selección non está dispoñible. Abre a tenda para consultar o prezo actual.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Moi pobre", "Pobre", "Normal", "Ben", "Excelente"],

  /** @see SFooterSection **/
  footer: {
    map: "Mapa",
    email: "Correo electrónico",
    phone: "Teléfono",
    address: "Enderezo",

    copyright:
      "O uso do contido só para fins non comerciais e con referencia á fonte (ligazón con {shop_title}). Todos os dereitos reservados para {shop_title}.",
    powered_by: "Impulsado por",
    privacy: "Política de Privacidade",
    term_of_use: "Condicións de uso",
    shop_app_setting: "Configuración da tenda e GDPR",

    dialog_setting: {
      title: "Configuración de aplicacións da tenda",
      app_list: "Lista de solicitudes",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Vendido",
    review_unit: "Revisión",
    not_original: "Non orixinal",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filtro",
    native: {
      title: "Inicio de sesión da aplicación",
      message:
        "Esta aplicación require acceso á información da túa conta da tenda. Isto inclúe o acceso ao nome, número de contacto, enderezo, correo electrónico, historial de pedidos, pedidos e comentarios nesta tenda.",
      message_bold:
        "Asegúrate de usar a aplicación oficial da tenda para entrar nesta tenda.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Ordenar por",
    title_small: "Ordenar por..",
    nothing: "Nada",
    most_views: "A maioría das vistas",
    most_likes: "O máis popular",
    most_recent: "O máis novo",
    most_sell: "Mais vendido",
    cheapest: "O máis barato",
    most_expensive: "O máis caro",
    only_available: "Dispoñible",
    view_mode: {
      normal: "Normal",
      grid: "Reixa",
      list: "Lista",
      insta: "Estilo Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Falso",
    action: "Poxa",
    compare_limit: "Límite de 10 elementos",
    compare_add: "Engadir para comparar",
    compare_be_in_list: "Na lista de comparación",

    type: "Tipo",
    brand: "Marca",
    category: "Categoría",
    discount: "Desconto",
    track_price: "Rastrexar o prezo",
    waiting_for_auction: "Agardando pola poxa?",
    inform_auction: "Fálame da poxa",
    return_in_days: "Devolución de garantía de {days} días",
    support24h7: "Soporte 24 horas 7 días",
    support_normal: "Apoio horario laboral",
    original_guarantee: "Garantía orixinal",
    cod_payment: "Soporte contra reembolso",

    pros: "Vantaxes",
    cons: "Desvantaxes",

    external_link: "Le máis",
    notifications: {
      congratulation: "Parabéns",
      waiting_list_add_success:
        "Avisarémosche cando se poxa este produto.",
      waiting_list_delete_success: "Saíches da lista de espera da poxa.",
    },

    offer_message: "Compra {min_quantity} Obtén un desconto do {percent} % nestes artigos",
    up_to: "Ata {per_order}x por pedido",
    get_free: "OBTER GRATUITAMENTE",
    get_off: "OBTÉN un {percent} % de DESCONTO",
    select_a_vendor_message: "Selecciona un provedor.",
    product_description_header: "Presentación de {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Cantidade facturada · {count} {unit}",
    estimated_total: "Total estimado",
    enter_area: "Introduce o ancho e o longo",
    enter_volume: "Introduce o ancho, o longo e o alto",
    check_dimensions: "Revisa as medidas marcadas",
    minimum_size: "Mínimo facturable · {count} {unit}",
    invalid_dimension: "Introduce {range} {unit}",
    min_dimension: "Polo menos {min} {unit}",
    max_dimension: "Como máximo {max} {unit}",
    size_unavailable: "Este tamaño queda fóra da cantidade dispoñible. Revisa as medidas.",
    update_size: "Actualizar o tamaño no carriño",
    waiting_for_availability: "Agardando dispoñibilidade",
    inform_me_when_available: "Agardando por isto?",
    pay_buy: "Pagar e mercar",
    quantity: "Conta",
    quantity_in_basket: "Artigos no carro",
    count_unit: "x",
    remove: "Quitar",
    add_to_basket: "Engadir á cesta",
    buy: "Mercar",
    subscribe_now: "Subscríbete agora",
    unsubscribe: "Cancelar a subscrición",
    select_a_subscription_plan: "Seleccione primeiro un plan!",
    manage_subscriptions: "Xestionar subscricións",
    notifications: {
      inform_add_success: "Avisarémosche cando estea dispoñible.",
      inform_remove_success: "Foi eliminado da lista de espera.",
    },
    zip_pin_input: "Código postal / PIN",
    zip_pin_not_available_msg: "Non dispoñible nesta localización!",
    zip_pin_placeholder: "Seleccione o código postal/PIN...",
    sales_location: "Desde onde compras?",
    sales_location_country: "País",
    sales_location_state: "Estado ou rexión",
    sales_location_postal: "Código postal",
    sales_location_use: "Usar esta localización",
    sales_location_saved: "Localización seleccionada",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Revisión",
    spec: "Especificación",
    comments: "Comentarios",
    price: "Prezo",
    rate: "Valora",
    comment: "Comenta",
    warranty: "Garantía",
    return_policy: "Política de devolucións",
    guide: "Guía",
    shipping: "Envío",
    related_products_title: "Produtos relacionados",
    related_categories_title: "Descubrir en coleccións",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Historial de pedidos",
      profile: "O meu perfil",
      favorites: "Elementos favoritos",
      gift_cards: "Tarxetas de agasallo",
      return_requests: "Pedidos devoltos",
      basket: "Carriño da compra",
    },
    user_menu: {
      my_shops: "As miñas tendas",
      go_to_admin: "Xestionar {shop_name}",
      exit_from: "Pechar sesión de {shop_name}",
      logout_failed: "Non se puido pechar a sesión. Téntao de novo.",
      chips: "{chips} Patacas fritas",
    },
    login_to_shop: "Inicia sesión na tenda",
    login_to_shop_short: "acceder",
    item_in_basket_message: "{count} Este artigo está na túa cesta.",
    search_title: "Busca na tenda {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Carro",
    basket_is_empty: "O teu carro está baleiro.",
    total_price: "Total",
    view_basket: "O teu carro",
    more: "Máis...",
    accept_and_pay: "Comprobar",
    items: "Elemento(s)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Rexeitado",
    table: {
      code: "Código de pedido",
      reserved: "Data",
      delivery_state: "Estado de entrega",
      price: "Prezo total",
      status: "Estado de pago",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Código de pedido",
      items: "Elementos",
      reserved: "Data",
      delivery_state: "Último estado",
      price: "Prezo total",
      status: "Estado de pago",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Tarxeta REGALO",
      comments: "Comentarios",
      favorites: "Favoritos",
      return_requests: "Devolucións",
      addresses: "Enderezos",
      profile: "perfil",
      orders: "Ordes",
      wallets: "Carteiras",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "As miñas carteiras",
    subtitle: "Se cumpres os requisitos e hai un programa de reembolso activo, unha parte do teu pedido acreditarase na túa carteira. Podes usar estes fondos na túa próxima compra."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Saldo da miña carteira',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Orde",

    hero: {
      placed: "Feito o {date}",
      items: "{count} artigo | {count} artigos",
      track: "Seguir o paquete",
      cancel_countdown: "Tempo restante antes de que se cancele este pedido:",
      pay: { title: "Completa o pagamento", lead: "O teu pedido está gardado. Paga agora e enviarémosllo ao vendedor." },
      review: { title: "Pedido recibido", lead: "O vendedor está a revisar o teu pedido e confirmarao en breve." },
      confirmed: { title: "Pedido confirmado", lead: "O vendedor confirmou o teu pedido e comezará a preparalo." },
      preparing: { title: "O teu pedido está en preparación", lead: "O vendedor está a preparar o teu pedido." },
      sent: { title: "De camiño cara a ti", lead: "O teu pedido foi enviado. Sígueo cos datos de seguimento de abaixo." },
      pickup: { title: "Listo para recoller", lead: "O teu pedido agárdate no punto de recollida." },
      pickup_action: "Detalles da recollida",
      delivered: {
        title: "Entregado",
        lead: "O teu pedido está completado. Grazas pola túa compra.",
        lead_dated: "O teu pedido entregouse o {date}.",
        lead_return: "Os artigos aptos pódense devolver ata o {date}.",
      },
      cancelled: { title: "Pedido cancelado", lead: "Este pedido foi cancelado." },
    },

    credit_notes: {
      title: "Facturas rectificativas",
      invoice: "Factura orixinal",
      issued: "Emitida o {date}",
      full: "Reembolso total",
      partial: "Reembolso parcial",
      preview: "Ver o PDF",
      preview_named: "Ver o PDF da factura rectificativa {number}",
      download: "Descargar o PDF",
      download_named: "Descargar o PDF da factura rectificativa {number}",
      unavailable: "Non se puideron cargar as facturas rectificativas.",
      denied: "As facturas rectificativas non están dispoñibles con este acceso ao pedido.",
      pdf_unavailable: "Non se puido abrir este PDF. Téntao de novo.",
      retry: "Tentar de novo",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Pago",
      payment_waiting: "Agardando o pago",
      payment_completed: "Pagado",
      table: {
        title: "Título",
        amount: "Cantidade",
        description: "Descrición",
      },
      total_payment: "Cantidade pagada",
      discount: "Desconto",
      discount_code: "Código de desconto",
      delivery_fee: "Costes de envío",
      delivery_fee_after: "Non se pagou entrega",

      total_price: "Prezo total dos artigos",
      total_items_discount: "Desconto de artigos",
      total_price_after_offers: "Total despois de aplicar ofertas",
      total_order_price_before_tax: "Prezo total sen impostos",

      buyer_payment: "Importe do pago do comprador",

      payment_is_in_require_capture_message:
        "Recibimos o teu pagamento, pero aínda non se confirmou definitivamente.",
      settle_the_earlier_bill_first: "Liquida primeiro a factura anterior!",
      total: "Total",
      invoice_pdf: "Descargar a factura (PDF)",
      details: "Detalles do pagamento",
      subscribed: "Subscrición activa",
      unsubscribed: "Subscrición cancelada",
      not_paid_yet: "Aínda sen pagar",
      cash_review_pending: "Pagamento en efectivo en revisión",
      by_subscription: "Por subscrición",
      portal: "Xestionar a subscrición",
      portal_note: "Historial de facturación, plans actuais e métodos de pagamento gardados.",
    },
    billing: {
      title: "Datos de facturación",
      tax_id: "NIF",
    },
    chat: {
      empty: "Tes preguntas sobre este pedido? Escríbelle ao vendedor aquí.",
      placeholder: "Escribe unha mensaxe ao vendedor",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "O cliente non se presentou",
      your_timezone: "O teu fuso horario",
      provider_time: "Hora do provedor",
      add_to_calendar: "Engadir ao calendario",
      appointment_reminder: "Enviarme un correo unha hora antes da cita",
      title: "Progreso do servizo",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Solicitudes de devolución",
    },
    files: {
      scan_note: "Analiza os ficheiros descargados co antivirus antes de abrilos.",
      count: "{count} ficheiro | {count} ficheiros",
      contact: "Contactar coa tenda",
      paused: "As descargas están en pausa.",
      paused_until: "As descargas están en pausa ata o {date}.",
      paused_note: "O teu ficheiro está a salvo e o pedido segue na túa conta. Contacta coa tenda.",
      paused_until_note: "De momento, a tenda esgotou as descargas. O teu ficheiro está a salvo e o pedido segue na túa conta. Contacta coa tenda se necesitas un ficheiro antes.",
      paused_list_note: "Contacta coa tenda se necesitas un ficheiro antes.",
      gone: "Este ficheiro xa non está dispoñible.",
      gone_note: "Contacta coa tenda. O teu pedido e o seu recibo seguen na túa conta.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Desistencia do pedido",
      withdrawn: "Desististe deste pedido.",
      until: "Podes desistir deste pedido ata o {date}.",
      expired: "O prazo de desistencia deste pedido expirou.",
      expired_on: "O prazo de desistencia deste pedido rematou o {date}.",
      no_auto_refund:
        "Este método de pagamento non admite o reembolso automático. Contacta co vendedor.",
      action: "Desistir do pedido",
      confirm_title: "Confirmar a desistencia do pedido",
      confirm_message:
        "Esta acción solicita o reembolso automático completo do importe pagado. Se o pedido aínda non se enviou, cancelarase automaticamente.",
      confirm_check:
        "Confirmo que quero desistir deste pedido e solicitar o reembolso completo.",
      confirm_action: "Confirmar a desistencia",
      submitted: "Enviouse a desistencia do pedido.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Entrega",
      subtitle: "Información do comprador",
      confirm_received_action: "Confirme a recepción do produto",
      confirm_received_info:
        "Fai clic no botón de confirmación se recibiches o pedido. Se é necesario, poderás enviar unha referencia se recibes unha confirmación.",
      confirm_title: "Recibiches o teu pedido?",
      confirm_pickup_title: "Recolliches o teu pedido?",
      confirm_auto: "Se non, completarase automaticamente {when}.",
      Recipient: "Recipiente",
      bill: "Factura",
      name: "Nome",
      tel: "Teléfono",
      email: "Correo electrónico",
      country: "País",
      state: "Estado",
      city: "Cidade",
      address: "Enderezo",
      building_no: "Número de edificio",
      unit_no: "Número de unidade",
      postal_code: "Código postal",
      description: "Descrición",
      order_delivered: "O pedido foi entregado.",
      delivery_time: "Tempo de entrega",
      tracking_code: "Código de seguimento",
      tracking_url: "URL de seguimento",
      copy: "Copiar",
      copied: "Copiado",
      track_carrier: "Seguir no sitio do transportista",
      delivered_on: "Entregado o {date}.",
      picked_up_on: "Recollido o {date}.",
      cancelled_before_ship:
        "Este pedido cancelouse antes do envío. Non se entregará nada.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Novidades do envío",
        pickup_title: "Novidades da recollida",
        carrier: "Enviado con",
        service: "Servizo de envío",
        courier: "Repartidor da tenda",
        store: "Entrega da tenda",
        call_courier: "Chamar ao repartidor",
        waiting: "As novidades de seguimento aparecerán aquí cando se envíe o pedido.",
        waiting_pickup:
          "Aquí verás cando o teu pedido estea listo para recoller.",
        placed: "Pedido feito",
        scheduled: "Recollida do transportista programada",
        sent_service: "Entregado a {carrier}",
        sent_courier: "Entregado ao repartidor",
        sent_store: "Enviado por {seller}",
        ready: "Listo para recoller",
        ready_note: "O teu pedido agárdate no punto de recollida.",
        transit: "En tránsito",
        transit_service:
          "{carrier} leva o teu paquete. Aquí aparecerán os novos rexistros do transportista.",
        transit_courier: "{carrier} vai de camiño co teu pedido.",
        transit_store:
          "{seller} entrega este pedido directamente. Este método non ten seguimento en tempo real.",
        scan: "Novidade do transportista",
        cod_paid: "Pagamento cobrado na entrega",
        delivered: "Entregado",
        delivered_note: "Entregado ao destinatario",
        picked_up: "Recollido",
        picked_up_note: "Recollido no punto de recollida",
        returned: "Devolto ao vendedor",
        returned_note: "O paquete foi devolto e non chegou a ti.",
        canceled: "Envío cancelado",
        canceled_note: "O vendedor ou o transportista cancelou este envío.",
        next_delivery: "Entrega",
        next_pickup: "Recollida",
      },

      notifications: {
        confirm_delivery: "O teu pedido está confirmado.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garantía de orixinalidade dos bens",
      return: "Volver",
      return_item: "Devolver o artigo",
      customized: "Personalizado",
      waiting_confirm: "Agardando a que o vendedor confirme este artigo",
      returnable_until: "Pódese devolver ata o {date}",
      return_requested: "Devolución solicitada",
      view_request: "Ver a solicitude",
      table: {
        product: "Nome do produto",
        count: "Conta",
        unit_price: "Prezo por unidade",
        total_price: "Prezo total",
        discount: "Desconto",
        final_price: "Prezo final",
        returned: "Devolto",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Volver",
    count_input: "Número de artigos devoltos",
    count_input_message: "Cantos artigos devolves?",
    reason_input: "Motivo da devolución",
    reason_input_message: "Seleccione o motivo para devolver este artigo.",
    note_input: "Descrición",
    note_input_hint: "Describe o motivo da devolución..",
    note_input_message:
      "Describe o motivo para devolver este artigo se é necesario.",
    media_message:
      "Podes cargar aquí imaxes, audio ou vídeo do produto para obter unha mellor compatibilidade coa información do estado do produto. Ao seleccionar o ficheiro enviarase e confirmarase automaticamente.",
    video: "Vídeo",
    voice: "Voz",
    add_action: "Enviar solicitude de devolución",
    notifications: "A túa solicitude de devolución rexistrouse correctamente.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Orde",
    info: {
      title: "Produto virtual adquirido",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "A miña información persoal",
    name: "Nome",
    email: "Correo electrónico",
    tel: "Teléfono",
    identity: "Autenticación",
    success_kyc: "KYC verificado",
    no_kyc: "Sen KYC",
    club: "Nivel Usuario",
    subscription: "Subscrición de noticias",
    leave_shop: "Sae desta tenda e elimina todos os niveis de clientes",
    leave_shop_action: "Saír da tenda",
    edit_personal_info: "Editar información persoal",
    leave_dialog: {
      title: "Saír da tenda",
      message:
        "A cancelar a subscrición a esta tenda non eliminará a información e os rexistros do teu pedido.",
      action: "Saír",
    },
    notifications: {
      leave_success: "Saír da tenda",
    },
    club_table: {
      discount: "Desconto",
      limit: "Límite",
      currency: "Moeda",
      free_shipping: "Envio gratuito",
    },

    my_profile: {
      title: "O meu perfil",
      subtitle: "Esta é a información do meu perfil de cliente para a tenda.",
      edit_action: "Editar perfil"
    },
    subscribe_status: {
      subscribed: "Estou subscrito/a para recibir as últimas noticias e promocións por correo electrónico.",
      unsubscribed: "Non estou subscrito/a para recibir novas nin promocións por correo electrónico."
    },
    my_club: {
      subtitle: "O meu nivel de club e os seus beneficios."
    },
    kyc: {
      subtitle: "Esta é a miña información de identificación global."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Anticipo da reserva",
    deposit_preview: {
      now: "Anticipo agora",
      confirms: "O vendedor confirma",
      manual: "Sen cobramento automático",
      later: "Paga tras a confirmación",
      note: "O anticipo descóntase do total. Paga o resto desde a páxina do pedido.",
      refunds: "Devolución do anticipo",
      rate: "{percent} % do teu anticipo",
      kept: "O vendedor conserva",
    },
    service_balance: "Saldo tras a confirmación do vendedor",
    service_cancel_refund: "Reembolso se cancelas",
    service_no_show_refund: "Reembolso se non te presentas",
    service_other_refund: "O resto dos pagamentos reembólsase integramente.",
    service_deposit_separate: "Pide por separado os servizos que requiren un anticipo.",
    vendor_service_contact_notice: "Os vendedores que xestionan este pedido poden ver o teu correo electrónico e o nome ou teléfono que indiques.",
    order_summary: "Resumo do pedido",
    bill_unavailable: "Non puidemos calcular o total.",
    retry_bill: "Tentar de novo",
    title: "Carriño da compra",
    total_price: "Cantidade total",
    shipping: "Costes de envío",
    free_shipping: "Envio gratuito",
    shipping_not_pay: "Non incluído",
    total_discount: "Desconto total",
    customer_club: "Membro do Club Cliente",
    customer_club_discount: "Desconto para membros",
    final_price: "Pago final",
    lead_time: "Tempo de preparación",
    lead_time_unit: "Hora",
    receive_time: "Tempo de entrega preferente",
    select_time: "Seleccione Tempo de entrega",
    no_select_time: "Canto antes",
    transportation_type: "Tipo de envío",
    days_input: "Días de entrega",
    days_input_label: "Días",
    days_input_no_data: "Seleccione polo menos un día",
    time_input: "Tempo de entrega",
    time_input_label: "Entrega en",
    time_input_label_no_data: "Seleccione polo menos un intervalo de tempo",
    support_cod: "Contra reembolso",
    not_support_cod: "Non se pode pagar localmente!",
    final_confirm_action: "Confirmación final do pedido",
    pay_and_complete_action: "Paga agora",
    pre_confirm_service: "Enviar solicitude",
    cross_selling_discount: "Desconto de recollida",

    errors: {
      no_address: "Seleccione o enderezo ao que desexa que se envíe o seu pedido.",
      no_phone: "Introduza un número de contacto para coordinar a recepción de mercadorías.",
      select_billing_country: "Seleccione o seu país de facturación",
      select_billing_state: "Seleccione a súa rexión fiscal",
    },
    same_billing_address: "A información de facturación é a mesma que a información do destinatario",
    invoice_recipient: "Destinatario da factura",
    same_billing_address_desc:
      "O enderezo de facturación é o mesmo que o enderezo de envío.",
    custom_billing_info: "Información de facturación diferente",
    custom_billing_info_desc:
      "Podes introducir o teu número fiscal e establecer un enderezo diferente para a facturación.",
    basket_empty: "A cesta está baleira",
    browse_products: "Seguir mercando",
    extra_shipping_count: "Recibirás {count} paquetes.",
    select_location_error:
      "Busca no mapa o lugar de recepción do envío e fai clic no indicador do medio para determinar o enderezo exacto do destinatario.",

    billing_business_desc: "É unha conta de empresa cun número fiscal.",
    billing_personal_desc: "É unha conta persoal.",
    business_vat: {
      enter_details: "Introduce os datos de facturación",
      street_address: "Enderezo",
      number_hint: "Para a verificación do IVE da UE, inclúe o prefixo do país.",
      verification_details:
        "Ao verificalo, envíanse o teu número de IVE e os datos da empresa ao Sistema de Intercambio de Información sobre o IVE da UE (VIES).",
      verify: "Verificar o número de IVE",
      complete_details: "Introduce o nome rexistrado da empresa e o enderezo de facturación completo para verificalo.",
      verified: "Número de IVE e datos da empresa verificados. Aplícanse as normas fiscais habituais a este pedido.",
      reverse_charge: "IVE verificado. Aplícase a inversión do suxeito pasivo aos artigos aptos deste pedido.",
      invalid: "Non se puido validar o número de IVE. Revisa o número e o país. Aplícanse as normas fiscais habituais.",
      unavailable: "A verificación do IVE non está dispoñible temporalmente. Aplícanse as normas fiscais habituais.",
      identity_unconfirmed: "VIES non puido confirmar estes datos da empresa. Revisa o nome e o enderezo rexistrados. Aplícanse as normas fiscais habituais.",
      not_eligible: "Este pedido non cumpre os requisitos para a verificación do IVE da UE. Aplícanse as normas fiscais habituais.",
      save_failed: "Non se puideron gardar os cambios de facturación.",
      retry_save: "Tentar gardar de novo",
    },
    removed_items: {
      title: "Non incluído neste pedido",
      hint: "Aínda podes mercar o resto do teu carriño. Se a túa localización ou o teu enderezo son incorrectos, corríxeos e o artigo volverá ao carriño.",
    },

    no_billing_title: "Sen facturación",
    no_billing_desc: "Deixa o enderezo de facturación baleiro.",

    can_pay_cod_message:"Podes pagar este pedido en efectivo no momento da entrega.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Hora",
    count_input: "Conta",
    edit_add_ons: "Editar complementos",

    price_changed: "O prezo cambiou. novo prezo:",
    offer: "Obtén {count}x artigos cun {percent} % de desconto",
    offer_free: "Obtén {count}x gratis",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Os meus enderezos",
    subtitle:"Consulta aquí os teus enderezos gardados e engade un novo facilmente.",
    new_action: "Novo enderezo",
    receiver: "Destinatario",
    address: "Enderezo",
    building_no: "matrícula",
    building_unit: "unidade",
    postcode: "Código postal",
    tel: "Teléfono",
    description: "Nota",

    map: {
      title: "Os meus enderezos",
      confirm: "Rexistro do enderezo",
      address_type: "Enderezo",
      receptor_type: "Recipiente",
    },
    add_dialog: {
      title: "Nome do novo enderezo",
      message: "Introduza un título para un novo enderezo.",
      address_name_input: "Enderezo (obrigatorio)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Solicitudes de devolución",
    subtitle:"Consulta aquí as túas solicitudes de devolución. Para artigos cunha política de devolución, podes enviar unha solicitude na páxina do pedido.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Lista de desexos",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Os meus comentarios",
    first_post: "Primeira publicación",
    last_edit: "Última edición",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "As miñas tarxetas de agasallo",
    add_action: "Engadir tarxeta",
    add_card_dialog: {
      title: "Engadir tarxeta de agasallo",
      message:
        "Introduza o número de tarxeta e o código de seguridade. Engadirase unha tarxeta de agasallo á túa conta.",
      card_number_input: "Número de tarxeta",
      info: "Nota: ao mercar na tenda, amosarase a opción de pagar con tarxetas regalo. Ao seleccionar esta opción, o importe do saldo de recarga descontarase do importe do pedido.",
      add_action: "Rexistro de tarxeta",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Comparar produto",
    action_button: "Comparar",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Non se engadiu ningún produto á lista de comparación.",
      price: "Prezo",
      type: "Tipo",
      brand: "Marca",
      warranty: "Garantía",
      variants_comparison: "Comparar variantes de produtos",
      spec: "Especificacións técnicas",
      pros: "Vantaxes",
      cons: "Desvantaxes",
      user_review: "Comentarios dos usuarios",
      rating: "Valoración",
      rating_count: "Número de comentarios",
      info: "Podes compartir esta táboa de comparación de produtos cos teus amigos enviando a seguinte ligazón ou acceder a ela máis tarde gardando esta ligazón.",
      copy_action: "Copiar a ligazón de comparación",
      check_list: ["Si", "Ten"],
      cross_list: ["Non", "Non"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Só orixinais",
    only_has_discount: "Só con desconto",
    price_range: "Franxa de prezo",
    brands: "Marca",
    main_shop_page: "Páxina principal da tenda",
    home: "Casa",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Estimado {user}: Compraches este produto. Que opinas deste produto?",
    notification: {
      title: "Parabéns",
      message: "O teu comentario foi gravado.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blog",
    add_new_blog: "Novo Blog",
    popular: "Popular",
    topics: "Temas",
    suggestions: "Suxestións",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Sobre nós",
    terms: "Condicións de uso",
    privacy: "Política de Privacidade",
    contact_us: "Póñase en contacto connosco",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Formulario de contacto",
    name: "Nome",
    email: "Correo electrónico",
    phone: "Teléfono",
    message: "Mensaxe",
    notifications: {
      success: "A túa mensaxe foi enviada.",
    },
    submitted_title: "Grazas por achegarnos a nós!",
    submitted_message:
      "Agradecemos o seu tempo en contactar connosco. Recibiuse a túa mensaxe e o noso equipo está a revisándoa. Responderemos canto antes e agradecemos a súa paciencia durante este tempo. O teu interese e comentarios son importantes para nós, e estamos comprometidos a ofrecerche o mellor apoio posible.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Fala connosco",
    close: "Pechar o chat",
    write: "Escribe unha mensaxe",
    photo: "Engadir unha foto",
    photo_sign_in: "Inicia sesión para engadir unha foto",
    photo_invalid: "Escolle unha foto PNG, JPEG ou WebP de ata 5 MB.",
    photo_label: "Foto",
    remove_photo: "Quitar a foto",
    emoji: "Emoji",
    hello: "Ola, {name},",
    hello_guest: "Ola,",
    help: "como podemos axudarche?",
    open: "Aberto agora",
    open_until: "Aberto agora, ata as {time}",
    closed: "Pechado agora",
    closed_until: "Pechado, abre: {time}",
    back_at: "Volvemos: {time}",
    day_time: "{day} ás {time}",
    answer_minutes: "Adoitamos responder en poucos minutos",
    answer_hours: "Adoitamos responder nunha hora | Adoitamos responder en {count} horas",
    answer_days: "Adoitamos responder nun día | Adoitamos responder en {count} días",
    answer_morning: "Respondemos pola mañá",
    answer_open: "Respondemos cando volvamos abrir",
    team: "{names} responde aquí | {names} responden aquí",
    answered: "{name} respondeuche",
    typing: "Escribindo…",
    from: "{name} de {shop}",
    about: "Sobre {name}",
    this_product: "Este produto",
    order: "Pedido {code}",
    quick: "Respostas rápidas",
    conversations: "As túas conversas",
    sign_in: "Iniciar sesión",
    sign_in_help: "Consulta as túas conversas e pedidos",
    fresh: "Nova conversa",
    start: "Comezar unha nova conversa",
    end: "Finalizar a conversa",
    ended: "Conversa finalizada: {day}",
    rate: "Que tal o fixemos?",
    rate_help: "{name} e o equipo ven a túa valoración.",
    rate_help_team: "O noso equipo ve a túa valoración.",
    thanks: "Grazas!",
    rate_1: "Mal",
    rate_2: "Frouxo",
    rate_3: "Regular",
    rate_4: "Ben",
    rate_5: "Xenial",
    where: "Onde che respondemos?",
    where_help: "A nosa resposta chegarache aquí e por correo electrónico.",
    name: "O teu nome",
    send_message: "Enviar mensaxe",
    sent_title: "Mensaxe enviada",
    away: "Agora estamos pechados. A nosa resposta tamén chegará por correo electrónico.",
    away_until: "Agora estamos pechados e abrimos {time}. A nosa resposta tamén chegará por correo electrónico.",
    sent: "Enviado",
    not_sent: "Non enviado",
    retry: "Tentar de novo",
    copy_code: "Copiar código",
    off: "desc.",
    use_in_cart: "Usar no carro",
    used: "Aplicado no teu carro",
    cart_empty: "Primeiro engade un artigo ao carro e despois usa este código.",
    from_price: "Desde {price}",
    up_to: "Ata {price}",
    until: "ata o {date}",
    gift_card: "Tarxeta agasallo",
    gift_added: "Engadida á túa conta",
    gift_cards: "Ver as miñas tarxetas agasallo",
    in_cart: "No teu carro",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Confirmación de pago",
      payment_success: "Pago completado.",
      buy_title: "Mercar",
      pay_by_giftcards: "O teu pedido pagouse cunha tarxeta de agasallo.",
      free_order: "O teu pedido é gratuíto.",
      pay_by_cod: "Engadiuse o teu pedido como pago contra entrega.",
      pay_by_dir:
        "O teu pedido engadiuse correctamente. Agora podes pagar mediante transferencia directa de diñeiro e despois cargar o recibo de pago na páxina do pedido.",
      pay_title: "Pago",
      qr_code_payment: "Creouse o enderezo do código QR de pago.",
      connecting_to_online_gateway: "Conexión á pasarela de pago en liña.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Quedou ata o comezo",
    title_between_start_end: "Quedou ata o final",
    title_after_end: "Rematou",
    title_no_start_end: "Sen período de tempo!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Podes recibir un agasallo por pedido.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Escoller cupón",
    coupon_code: "Código de cupón",
    add_coupon: "Engadir cupón",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "O formulario de aguacate non está activado!",
    last_update: "Última actualización:",
    step1:
      "1. Introduza o nome e os detalles do produto que quere pedir e prema no botón Engadir.",
    title_plc: "Introduza o nome do produto.",
    description_plc: "Tes máis descricións de produtos?",
    link_plc: "Tes unha ligazón ao produto?",
    image: "Imaxe do produto",
    image_msg: "Podes enviar a imaxe do produto se é necesario.",
    add_item: "Engadir elemento",
    items_list: "Lista de produtos solicitados",
    currency_msg: "Debes pagar o importe deste pedido con esta moeda.",
    step2:
      "2. Despois de engadir todos os elementos desexados, faga clic no botón de solicitude de revisión de pedidos. Nesta fase, revisaremos o pedido e informarémosche sobre o prezo. Premendo nesta ligazón poderás ver o prezo e a ligazón de pago.",
    order_action: "Orde de rexistro",
    show_all: "Amosalo todo",
    show_accepted: "Mostrar elementos confirmados",
    last_orders: "Lista dos teus pedidos recentes",
    pending_status: "baixo revisión",
    check_now: "Comproba a orde",
    add_new_order: "Fai un novo pedido",
    pay_online: "Paga en liña",
    pricing_not_completed_message:
      "O teu pedido estase revisando. O teu pedido revisarase e valorarase en breve e poderás pagar o pedido.",

    select_address_message:
      "Introduza o seu enderezo e, a continuación, pode enviar o pedido.",

    delete_item_dialog: {
      title: "Elimina o artigo da cesta da compra",
      message: "Queres eliminar este artigo do carro?",
      action: "Si, borrar",
    },

    notifications: {
      order_success: "O teu pedido realizouse correctamente.",
      delete_success: "Elemento eliminado.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Creación de pedidos",
    message:
      "Crea a lista de produtos que queres comprar escaneando o código do produto.",

    currency_msg: "A moeda coa que quere pagar.",
    order_action: "Pago",
    add_new_order: "Nova orde",
    continue_order: "Continuar a orde",

    delete_item_dialog: {
      title: "Elimina o artigo da cesta da compra",
      message: "Queres eliminar este artigo do carro?",
      action: "Si, borrar",
    },
    notifications: {
      order_success: "O teu pedido realizouse correctamente.",
      delete_success: "Elemento eliminado.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Carga a imaxe do recibo do pagamento.",
    upload_payment_receipt_done:
      "✔ Xa cargaches a imaxe do recibo, agarda a nosa aprobación. Se precisa cambiar, pode substituír a imaxe anterior por outra nova.",
    public_form_title: "Información da conta para a transferencia de diñeiro",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Lista de tarefas pendentes",
      message: "Especifica os títulos do traballo que queres facer e fai saber ao comprador ata que punto avanzou.",
    },
    booking: {
      title: "Reserva / Reserva",
      message: "Este pedido procesarase nun momento determinado, o cliente seleccionou o período desexado, se quere facer algún cambio no período seleccionado, comuníquese ao cliente.",

      selected_checkin: "Facturación seleccionada polo cliente",
      selected_checkout: "Check-out seleccionado polo cliente",
      change_days_question:
        "Necesitas cambiar durante os días seleccionados polo cliente?",
      show_calendar: "Mostrar o calendario de pedidos",
    },
    pricing: {
      title: "Prezos",
      message: "Canto cobras por este servizo?",
    },
    subscription: {
      title: "Subscrición",
      message:
        "Podes escoller o período de subscrición comprando este servizo a diario. Informe ao comprador se quere cambiar os valores predeterminados que xa introduciu.",
      duration: "Período de subscrición",
    },
    charge: {
      title: "Cargar",
      message:
        "Especificou un cargo por este artigo. Pode cambiar o importe do cargo para o artigo adquirido polo cliente.",
      charge: "Cargar",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Agardando para comprobar o acceso...",
    no_access_message:
      "Desafortunadamente, non tes acceso á nosa tenda.<br/> Póñase en contacto connosco.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Compartir pedido",
    title: "Comparte este pedido con outros.",
    message:
      "É unha ligazón segura, só compártea con aqueles que coñeces. Todos os que teñan esta ligazón poden duplicar o teu pedido e ver o enderezo seleccionado. Conterá información sobre o teu carro actual.",
    valid_period: "Esta ligazón caducará despois de 48 horas.",
    import_order_action: "Pedido de importación",
    retrieve_dialog_title: "Recuperar orde externa",
    address_included: "Compartir artigos da cesta + Enderezo",
    address_excluded: "Comparte só os artigos da cesta",
    shared_cart_title: "O teu carriño compartido",
    shared_cart_help: "Revisa estes produtos e engádeos ao teu carriño cando queiras.",
    shared_cart_quantity: "Cantidade: {count}",
    shared_cart_action: "Engadir ao meu carriño",
    shared_cart_added: "Artigos engadidos ao teu carriño",
    shared_cart_add_failed: "Non se puideron engadir os artigos. Téntao de novo.",
    shared_cart_unavailable: "Esta ligazón do carriño non está dispoñible. Pídelle á tenda que che envíe unha ligazón nova.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Prezos",
    inventory: "Inventario",
    discount: "Desconto",
  },

  rating: {
    product_rating_message:
      "Este produto recibiu unha valoración de {rate} de 5 estrelas e valorado por {rate_count} persoas.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Explora!",
      same_tags_subtitle: "Busca elementos relacionados máis destacables.",
      same_category_subtitle: "Atopa máis artigos notables nesta categoría.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Pide {product} con",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Ver a tenda de {vendor}",
  },

  login: {
    welcome: "Benvido/a",
  },


};
