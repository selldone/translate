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
    buy_in_store: "Comprar na loja",
    buy_handoff: "Continue na loja para concluir sua compra.",
    open_image: "Abrir imagem do produto",
    select_media: "Selecionar mídia {number}",
    previous_media: "Mídia anterior",
    next_media: "Próxima mídia",
    price_unavailable: "Preço indisponível",
    price_unavailable_help: "O preço desta seleção está indisponível. Abra a loja para conferir o preço atual.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Muito pobre", "Pobre", "Normal", "Bom", "Excelente"],

  /** @see SFooterSection **/
  footer: {
    map: "Mapa",
    email: "E-mail",
    phone: "Telefone",
    address: "Endereço",

    copyright:
      "O uso de conteúdo apenas para fins não comerciais e com referência à fonte (link com {shop_title}). Todos os direitos reservados a {shop_title}.",
    powered_by: "Distribuído por",
    privacy: "Política de Privacidade",
    term_of_use: "Termos de uso",
    shop_app_setting: "Configuração da loja e GDPR",

    dialog_setting: {
      title: "Configuração de aplicativos da loja",
      app_list: "Lista de aplicativos",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Vendido",
    review_unit: "Análise",
    not_original: "Não é original",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filtro",
    native: {
      title: "Acesso ao aplicativo",
      message:
        "Este aplicativo requer acesso às informações da sua conta da loja. Isso inclui acesso ao nome, número de contato, endereço, e-mail, histórico de pedidos, pedidos e postagem de comentários nesta loja.",
      message_bold:
        "Certifique-se de usar o aplicativo oficial da loja para entrar nesta loja.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Ordenar por",
    title_small: "Ordenar por..",
    nothing: "Nada",
    most_views: "A maioria das visualizações",
    most_likes: "Mais popular",
    most_recent: "O mais novo",
    most_sell: "Mais vendidos",
    cheapest: "Mais barato",
    most_expensive: "Mais caro",
    only_available: "Disponível",
    view_mode: {
      normal: "Normal",
      grid: "Rede",
      list: "Lista",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Falso",
    action: "Leilão",
    compare_limit: "limite de 10 itens",
    compare_add: "Adicionar para comparar",
    compare_be_in_list: "Na lista de comparação",

    type: "Tipo",
    brand: "Marca",
    category: "Categoria",
    discount: "Desconto",
    track_price: "Acompanhar preço",
    waiting_for_auction: "Esperando o leilão?",
    inform_auction: "Fale-me sobre o leilão",
    return_in_days: "Devolução de garantia de {days} dias",
    support24h7: "Suporte 24 horas 7 dias",
    support_normal: "Apoio ao horário de trabalho",
    original_guarantee: "Garantia original",
    cod_payment: "Suporte a dinheiro na entrega",

    pros: "Prós",
    cons: "Contras",

    external_link: "consulte Mais informação",
    notifications: {
      congratulation: "Parabéns",
      waiting_list_add_success:
        "Iremos notificá-lo quando este produto for leiloado.",
      waiting_list_delete_success: "Você saiu da lista de espera do leilão.",
    },

    offer_message: "Compre {min_quantity} e ganhe {percent}% de desconto nestes itens",
    up_to: "Até {per_order}x por pedido",
    get_free: "LIBERTA-TE",
    get_off: "GANHE {percent}% DE DESCONTO",
    select_a_vendor_message: "Selecione um fornecedor.",
    product_description_header: "Apresentando {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Quantidade cobrada · {count} {unit}",
    estimated_total: "Total estimado",
    enter_area: "Informe a largura e o comprimento",
    enter_volume: "Informe a largura, o comprimento e a altura",
    check_dimensions: "Verifique as dimensões destacadas",
    minimum_size: "Cobrança mínima · {count} {unit}",
    invalid_dimension: "Informe {range} {unit}",
    min_dimension: "No mínimo {min} {unit}",
    max_dimension: "No máximo {max} {unit}",
    size_unavailable: "Este tamanho está fora da quantidade disponível. Verifique as dimensões.",
    update_size: "Atualizar tamanho no carrinho",
    waiting_for_availability: "Aguardando disponibilidade",
    inform_me_when_available: "Esperando por isso?",
    pay_buy: "Pague e compre",
    quantity: "Contar",
    quantity_in_basket: "Itens no carrinho",
    count_unit: "x",
    remove: "Remover",
    add_to_basket: "Adicionar ao carrinho",
    buy: "Comprar",
    subscribe_now: "Inscreva-se agora",
    unsubscribe: "Cancelar subscrição",
    select_a_subscription_plan: "Selecione um plano primeiro!",
    manage_subscriptions: "Gerenciar assinaturas",
    notifications: {
      inform_add_success: "Avisaremos quando estiver disponível.",
      inform_remove_success: "Você foi removido da lista de espera.",
    },
    zip_pin_input: "Código postal / PIN",
    zip_pin_not_available_msg: "Não disponível neste local!",
    zip_pin_placeholder: "Selecione o código postal/PIN...",
    sales_location: "De onde você está comprando?",
    sales_location_country: "País",
    sales_location_state: "Estado ou região",
    sales_location_postal: "CEP ou código postal",
    sales_location_use: "Usar este local",
    sales_location_saved: "Local selecionado",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Análise",
    spec: "Especificação",
    comments: "Comentários",
    price: "Preço",
    rate: "Avaliar",
    comment: "Comente",
    warranty: "garantia",
    return_policy: "Política de devolução",
    guide: "Guia",
    shipping: "Envio",
    related_products_title: "Produtos relacionados",
    related_categories_title: "Descubra nas coleções",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Histórico de pedidos",
      profile: "Meu perfil",
      favorites: "Itens favoritos",
      gift_cards: "Cartões de presente",
      return_requests: "Pedidos devolvidos",
      basket: "Carrinho de compras",
    },
    user_menu: {
      my_shops: "Minhas lojas",
      go_to_admin: "Gerenciar {shop_name}",
      exit_from: "Sair de {shop_name}",
      logout_failed: "Não foi possível sair. Tente novamente.",
      chips: "{chips} Fichas",
    },
    login_to_shop: "Entrar na loja",
    login_to_shop_short: "Conecte-se",
    item_in_basket_message: "{count} Este item está em seu carrinho.",
    search_title: "Pesquise na loja {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Carrinho",
    basket_is_empty: "Seu carrinho está vazio.",
    total_price: "Total",
    view_basket: "Seu carrinho",
    more: "Mais ...",
    accept_and_pay: "Confira",
    items: "Itens)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Rejeitado",
    table: {
      code: "Código de encomenda",
      reserved: "Encontro",
      delivery_state: "Status de entrega",
      price: "Preço total",
      status: "Status do pagamento",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Código de encomenda",
      items: "Itens",
      reserved: "Encontro",
      delivery_state: "Status mais recente",
      price: "Preço total",
      status: "Status do pagamento",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Cartão Presente",
      comments: "Comentários",
      favorites: "Favoritos",
      return_requests: "Devoluções",
      addresses: "Endereços",
      profile: "Perfil",
      orders: "Pedidos",
      wallets: "Carteiras",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Minhas carteiras",
    subtitle: "Se você for elegível e um programa de cashback estiver ativo, uma parte do seu pedido será creditada na sua carteira. Você pode usar esses fundos na sua próxima compra."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Saldo da minha carteira",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Pedido",

    hero: {
      placed: "Feito em {date}",
      items: "{count} item | {count} itens",
      track: "Rastrear pacote",
      cancel_countdown: "Tempo restante até o cancelamento deste pedido:",
      pay: { title: "Conclua seu pagamento", lead: "Seu pedido foi salvo. Pague agora e nós o enviaremos ao vendedor." },
      review: { title: "Pedido recebido", lead: "O vendedor está analisando seu pedido e vai confirmá-lo em breve." },
      confirmed: { title: "Pedido confirmado", lead: "O vendedor confirmou seu pedido e vai começar a prepará-lo." },
      preparing: { title: "Seu pedido está sendo preparado", lead: "O vendedor está preparando seu pedido." },
      sent: { title: "A caminho", lead: "Seu pedido foi enviado. Acompanhe-o com os dados de rastreamento abaixo." },
      pickup: { title: "Pronto para retirada", lead: "Seu pedido está esperando por você no ponto de retirada." },
      pickup_action: "Detalhes da retirada",
      delivered: {
        title: "Entregue",
        lead: "Seu pedido foi concluído. Obrigado pela sua compra.",
        lead_dated: "Seu pedido foi entregue em {date}.",
        lead_return: "Os itens elegíveis podem ser devolvidos até {date}.",
      },
      cancelled: { title: "Pedido cancelado", lead: "Este pedido foi cancelado." },
    },

    credit_notes: {
      title: "Notas de crédito",
      invoice: "Fatura original",
      issued: "Emitida em {date}",
      full: "Reembolso total",
      partial: "Reembolso parcial",
      preview: "Ver PDF",
      preview_named: "Ver PDF da nota de crédito {number}",
      download: "Baixar PDF",
      download_named: "Baixar PDF da nota de crédito {number}",
      unavailable: "Não foi possível carregar as notas de crédito.",
      denied: "As notas de crédito não estão disponíveis com este acesso ao pedido.",
      pdf_unavailable: "Não foi possível abrir este PDF. Tente novamente.",
      retry: "Tentar novamente",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Pagamento",
      payment_waiting: "À espera de pagamento",
      payment_completed: "Pago",
      table: {
        title: "Título",
        amount: "Resultar",
        description: "Descrição",
      },
      total_payment: "Quantia paga",
      discount: "Desconto",
      discount_code: "Código de desconto",
      delivery_fee: "Frete",
      delivery_fee_after: "Sem entrega paga",

      total_price: "Preço total dos itens",
      total_items_discount: "Desconto de itens",
      total_price_after_offers: "Total após a aplicação de ofertas",
      total_order_price_before_tax: "Preço total antes dos impostos",

      buyer_payment: "Valor do pagamento do comprador",

      payment_is_in_require_capture_message:
        "Recebemos seu pagamento, mas ele ainda não foi capturado.",
      settle_the_earlier_bill_first: "Quite primeiro a fatura anterior!",
      total: "Total",
      invoice_pdf: "Baixar fatura (PDF)",
      details: "Detalhes do pagamento",
      subscribed: "Assinatura ativa",
      unsubscribed: "Assinatura cancelada",
      not_paid_yet: "Ainda não pago",
      cash_review_pending: "Pagamento em dinheiro em análise",
      by_subscription: "Por assinatura",
      portal: "Gerenciar assinatura",
      portal_note: "Histórico de cobrança, planos atuais e formas de pagamento salvas.",
    },
    billing: {
      title: "Dados de cobrança",
      tax_id: "ID fiscal",
    },
    chat: {
      empty: "Dúvidas sobre este pedido? Envie uma mensagem ao vendedor aqui.",
      placeholder: "Escreva uma mensagem para o vendedor",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "O cliente não compareceu",
      your_timezone: "Seu fuso horário",
      provider_time: "Horário do prestador",
      add_to_calendar: "Adicionar ao calendário",
      appointment_reminder: "Enviar um e-mail uma hora antes do agendamento",
      title: "Andamento do serviço",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Solicitações de devolução",
    },
    files: {
      scan_note: "Verifique os arquivos baixados com seu antivírus antes de abri-los.",
      count: "{count} arquivo | {count} arquivos",
      contact: "Entrar em contato com a loja",
      paused: "Os downloads estão pausados.",
      paused_until: "Os downloads estão pausados até {date}.",
      paused_note: "Seu arquivo está seguro e seu pedido continua na sua conta. Entre em contato com a loja.",
      paused_until_note: "Os downloads da loja se esgotaram por enquanto. Seu arquivo está seguro e seu pedido continua na sua conta. Entre em contato com a loja se precisar de um arquivo antes.",
      paused_list_note: "Entre em contato com a loja se precisar de um arquivo antes.",
      gone: "Este arquivo não está mais disponível.",
      gone_note: "Entre em contato com a loja. Seu pedido e o recibo continuam na sua conta.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Desistência do pedido",
      withdrawn: "Você desistiu deste pedido.",
      until: "Você pode desistir deste pedido até {date}.",
      expired: "O prazo de desistência deste pedido expirou.",
      expired_on: "O prazo de desistência deste pedido terminou em {date}.",
      no_auto_refund:
        "O reembolso automático não está disponível para esta forma de pagamento. Entre em contato com o vendedor.",
      action: "Desistir do pedido",
      confirm_title: "Confirmar desistência do pedido",
      confirm_message:
        "Esta ação solicita o reembolso automático integral do valor pago. Se o pedido ainda não tiver sido enviado, ele será cancelado automaticamente.",
      confirm_check:
        "Confirmo que quero desistir deste pedido e solicitar o reembolso integral.",
      confirm_action: "Confirmar desistência",
      submitted: "A desistência do pedido foi enviada.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Entrega",
      subtitle: "Informações do comprador",
      confirm_received_action: "Confirme o recebimento do produto",
      confirm_received_info:
        "Clique no botão de confirmação se você recebeu o pedido. Se necessário, você poderá enviar uma referência se receber a confirmação.",
      confirm_title: "Recebeu seu pedido?",
      confirm_pickup_title: "Retirou seu pedido?",
      confirm_auto: "Caso contrário, ele será concluído automaticamente {when}.",
      Recipient: "Destinatário",
      bill: "Fatura",
      name: "Nome",
      tel: "Telefone",
      email: "E-mail",
      country: "País",
      state: "Estado",
      city: "Cidade",
      address: "Endereço",
      building_no: "Número do prédio",
      unit_no: "Número de unidade",
      postal_code: "Código postal",
      description: "Descrição",
      order_delivered: "O pedido foi entregue.",
      delivery_time: "Tempo de entrega",
      tracking_code: "Código de acompanhamento",
      tracking_url: "URL de rastreamento",
      copy: "Copiar",
      copied: "Copiado",
      track_carrier: "Rastrear no site da transportadora",
      delivered_on: "Entregue em {date}.",
      picked_up_on: "Retirado em {date}.",
      cancelled_before_ship:
        "Este pedido foi cancelado antes do envio. Nada será entregue.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Atualizações do envio",
        pickup_title: "Atualizações da retirada",
        carrier: "Enviado com",
        service: "Serviço de entrega",
        courier: "Entregador da loja",
        store: "Entrega pela loja",
        call_courier: "Ligar para o entregador",
        waiting: "As atualizações de rastreamento aparecerão aqui quando o pedido for enviado.",
        waiting_pickup:
          "Você verá aqui quando seu pedido estiver pronto para retirada.",
        placed: "Pedido realizado",
        scheduled: "Coleta pela transportadora agendada",
        sent_service: "Repassado à transportadora {carrier}",
        sent_courier: "Repassado ao entregador",
        sent_store: "Enviado por {seller}",
        ready: "Pronto para retirada",
        ready_note: "Seu pedido está esperando por você no ponto de retirada.",
        transit: "Em trânsito",
        transit_service:
          "{carrier} está transportando seu pacote. Novas atualizações da transportadora aparecem aqui.",
        transit_courier: "{carrier} está a caminho com seu pedido.",
        transit_store:
          "{seller} faz a entrega deste pedido. Este método não tem rastreamento em tempo real.",
        scan: "Atualização da transportadora",
        cod_paid: "Pagamento recebido na entrega",
        delivered: "Entregue",
        delivered_note: "Entregue ao destinatário",
        picked_up: "Retirado",
        picked_up_note: "Coletado no ponto de retirada",
        returned: "Devolvido ao vendedor",
        returned_note: "O pacote foi devolvido e não chegou até você.",
        canceled: "Envio cancelado",
        canceled_note: "O vendedor ou a transportadora cancelou este envio.",
        next_delivery: "Entrega",
        next_pickup: "Retirada",
      },

      notifications: {
        confirm_delivery: "Seu pedido está confirmado.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garantia de originalidade dos produtos",
      return: "Retornar",
      return_item: "Devolver item",
      customized: "Personalizado",
      waiting_confirm: "Aguardando o vendedor confirmar este item",
      returnable_until: "Pode ser devolvido até {date}",
      return_requested: "Devolução solicitada",
      view_request: "Ver solicitação",
      table: {
        product: "Nome do Produto",
        count: "Contar",
        unit_price: "Preço unitário",
        total_price: "Preço total",
        discount: "Desconto",
        final_price: "Preço final",
        returned: "Devolvida",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Retornar",
    count_input: "Número de itens devolvidos",
    count_input_message: "Quantos itens você devolve?",
    reason_input: "Razão para retornar",
    reason_input_message: "Selecione o motivo da devolução deste item.",
    note_input: "Descrição",
    note_input_hint: "Descreva o motivo da devolução..",
    note_input_message:
      "Descreva o motivo da devolução deste item, se necessário.",
    media_message:
      "Você pode fazer upload de imagem, áudio ou vídeo do produto aqui para obter melhor suporte para informações de status do produto. A seleção do arquivo enviará e confirmará automaticamente.",
    video: "Vídeo",
    voice: "Voz",
    add_action: "Enviar pedido de devolução",
    notifications: "O seu pedido de devolução foi registado com sucesso.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Pedido",
    info: {
      title: "Produto virtual comprado",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Minha informação pessoal",
    name: "Nome",
    email: "E-mail",
    tel: "Telefone",
    identity: "Autenticação",
    success_kyc: "KYC verificado",
    no_kyc: "Sem KYC",
    club: "Nível de usuário",
    subscription: "Assinatura de notícias",
    leave_shop: "Saia desta loja e remova todos os níveis de clientes",
    leave_shop_action: "Sair da loja",
    edit_personal_info: "Editar informações pessoais",
    leave_dialog: {
      title: "Sair da loja",
      message:
        "O cancelamento da inscrição nesta loja não excluirá as informações e os registros do seu pedido.",
      action: "Deixar",
    },
    notifications: {
      leave_success: "Sair da loja",
    },
    club_table: {
      discount: "Desconto",
      limit: "Limite",
      currency: "Moeda",
      free_shipping: "Frete grátis",
    },

    my_profile: {
      title: "Meu perfil",
      subtitle: "Estas são as informações do meu perfil de cliente para a loja.",
      edit_action: "Editar perfil"
    },
    subscribe_status: {
      subscribed: "Estou inscrito para receber as últimas notícias e promoções por e-mail.",
      unsubscribed: "Não estou inscrito para receber notícias ou promoções por e-mail."
    },
    my_club: {
      subtitle: "Meu nível de clube e seus benefícios."
    },
    kyc: {
      subtitle: "Estas são minhas informações globais de identificação."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Adiantamento da reserva",
    deposit_preview: {
      now: "Adiantamento agora",
      confirms: "O vendedor confirma",
      manual: "Sem cobrança automática",
      later: "Pague após a confirmação",
      note: "O adiantamento é descontado do total. Pague o restante na página do seu pedido.",
      refunds: "Reembolso do adiantamento",
      rate: "{percent}% do seu adiantamento",
      kept: "O vendedor fica com",
    },
    service_balance: "Saldo após a confirmação do vendedor",
    service_cancel_refund: "Reembolso em caso de cancelamento",
    service_no_show_refund: "Reembolso em caso de não comparecimento",
    service_other_refund: "Todos os outros pagamentos são reembolsados integralmente.",
    service_deposit_separate: "Faça um pedido separado para os serviços que exigem adiantamento.",
    vendor_service_contact_notice: "Os vendedores que processam este pedido podem ver seu e-mail e o nome ou telefone que você informar.",
    order_summary: "Resumo do pedido",
    bill_unavailable: "Não foi possível calcular seu total.",
    retry_bill: "Tentar novamente",
    title: "Carrinho de compras",
    total_price: "Montante total",
    shipping: "Frete",
    free_shipping: "Frete grátis",
    shipping_not_pay: "Não incluso",
    total_discount: "Desconto total",
    customer_club: "Membro do Clube de Clientes",
    customer_club_discount: "Desconto para Sócios",
    final_price: "Pagamento final",
    lead_time: "Tempo de preparação",
    lead_time_unit: "Hora",
    receive_time: "Prazo de entrega preferencial",
    select_time: "Selecione o tempo de entrega",
    no_select_time: "O mais breve possível",
    transportation_type: "Tipo de envio",
    days_input: "Dias de entrega",
    days_input_label: "Dias",
    days_input_no_data: "Selecione pelo menos um dia",
    time_input: "Tempo de entrega",
    time_input_label: "Entrega em",
    time_input_label_no_data: "Selecione pelo menos um intervalo de tempo",
    support_cod: "Dinheiro na entrega",
    not_support_cod: "Não é possível pagar localmente!",
    final_confirm_action: "Confirmação final do pedido",
    pay_and_complete_action: "Pague agora",
    pre_confirm_service: "Enviar pedido",
    cross_selling_discount: "Desconto de coleção",

    errors: {
      no_address: "Selecione o endereço para o qual deseja que seu pedido seja enviado.",
      no_phone: "Insira um número de contato para coordenar o recebimento de mercadorias.",
      select_billing_country: "Selecione seu país de cobrança",
      select_billing_state: "Selecione sua região fiscal",
    },
    same_billing_address: "Informações de cobrança iguais às informações do destinatário",
    invoice_recipient: "Destinatário da fatura",
    same_billing_address_desc:
      "A morada de faturação é a mesma da morada de envio.",
    custom_billing_info: "Informações de faturamento diferentes",
    custom_billing_info_desc:
      "Você pode inserir seu número de contribuinte e definir um endereço diferente para cobrança.",
    basket_empty: "A cesta está vazia",
    browse_products: "Continuar comprando",
    extra_shipping_count: "Você receberá {count} pacotes.",
    select_location_error:
      "Encontre o local de recebimento da remessa no mapa e clique no indicador no meio do mapa para determinar o endereço exato do destinatário.",

    billing_business_desc: "É uma conta comercial com um número de imposto.",
    billing_personal_desc: "É uma conta pessoal.",
    business_vat: {
      enter_details: "Informe os dados de cobrança",
      street_address: "Rua e número",
      number_hint: "Para a verificação do IVA da UE, inclua o prefixo do país.",
      verification_details:
        "A verificação envia seu número de IVA e os dados da sua empresa ao Sistema de Intercâmbio de Informações sobre o IVA da UE (VIES).",
      verify: "Verificar número de IVA",
      complete_details: "Informe a razão social registrada e o endereço de cobrança completo para fazer a verificação.",
      verified: "Número de IVA e dados da empresa verificados. As regras fiscais padrão se aplicam a este pedido.",
      reverse_charge: "IVA verificado. A autoliquidação se aplica aos itens elegíveis deste pedido.",
      invalid: "Não foi possível validar o número de IVA. Verifique o número e o país. As regras fiscais padrão se aplicam.",
      unavailable: "A verificação do IVA está temporariamente indisponível. As regras fiscais padrão se aplicam.",
      identity_unconfirmed: "O VIES não conseguiu confirmar os dados desta empresa. Verifique a razão social e o endereço registrados. As regras fiscais padrão se aplicam.",
      not_eligible: "Este pedido não se qualifica para a verificação do IVA da UE. As regras fiscais padrão se aplicam.",
      save_failed: "Não foi possível salvar as alterações de cobrança.",
      retry_save: "Tentar salvar novamente",
    },
    removed_items: {
      title: "Não incluído neste pedido",
      hint: "Você ainda pode comprar o restante do carrinho. Se o seu local ou endereço estiver errado, corrija-o e o item voltará ao carrinho.",
    },

    no_billing_title: "sem cobrança",
    no_billing_desc: "Deixe o endereço de cobrança em branco.",

    can_pay_cod_message:"Você pode pagar este pedido em dinheiro na entrega.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Hora",
    count_input: "Contar",
    edit_add_ons: "Editar adicionais",

    price_changed: "O preço mudou. novo preço:",
    offer: "Ganhe {count}x item com {percent}% de desconto",
    offer_free: "Receba {count}x grátis",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Meus endereços",
    subtitle:"Veja seus endereços salvos aqui e adicione facilmente um novo.",
    new_action: "Novo endereço",
    receiver: "Destinatário",
    address: "Endereço",
    building_no: "placa de carro",
    building_unit: "unidade",
    postcode: "Código postal",
    tel: "Telefone",
    description: "Observação",

    map: {
      title: "Meus endereços",
      confirm: "Cadastro de endereço",
      address_type: "Endereço",
      receptor_type: "Destinatário",
    },
    add_dialog: {
      title: "Nome do novo endereço",
      message: "Insira um título para um novo endereço.",
      address_name_input: "Endereço (obrigatório)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Solicitações de devolução",
    subtitle:"Veja suas solicitações de devolução aqui. Para itens com política de devolução, você pode enviar uma solicitação de devolução na página do pedido.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Lista de Desejos",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Meus comentários",
    first_post: "Primeiro post",
    last_edit: "Última edição",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Meus cartões de presente",
    add_action: "Adicionar cartão",
    add_card_dialog: {
      title: "Adicionar cartão-presente",
      message:
        "Digite o número do cartão e o código de segurança. Um cartão-presente será adicionado à sua conta.",
      card_number_input: "Número do cartão",
      info: "Nota: Ao comprar na loja, você verá a opção de pagar com cartões-presente. Ao selecionar esta opção, o valor do seu saldo de recarga será deduzido do valor do pedido.",
      add_action: "Registro do cartão",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Comparar produto",
    action_button: "Comparar",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Nenhum produto foi adicionado à lista de comparação.",
      price: "Preço",
      type: "Tipo",
      brand: "Marca",
      warranty: "garantia",
      variants_comparison: "Comparar variantes de produtos",
      spec: "Especificações técnicas",
      pros: "Prós",
      cons: "Contras",
      user_review: "Comentários do usuário",
      rating: "Avaliação",
      rating_count: "Número de avaliações",
      info: "Você pode compartilhar esta tabela de comparação de produtos com seus amigos enviando o link a seguir ou acessá-la posteriormente salvando este link.",
      copy_action: "Copiar link de comparação",
      check_list: ["Sim", "Tem"],
      cross_list: ["Não", "Não tem"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Somente originais",
    only_has_discount: "Apenas com desconto",
    price_range: "Faixa de preço",
    brands: "Marca",
    main_shop_page: "Página principal da loja",
    home: "Casa",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Caro {user}, Você comprou este produto. O que você acha sobre este produto?",
    notification: {
      title: "Parabéns",
      message: "Seu comentário foi gravado.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blogue",
    add_new_blog: "Novo blog",
    popular: "Popular",
    topics: "Tópicos",
    suggestions: "Sugestões",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Sobre nós",
    terms: "Termos de uso",
    privacy: "Política de Privacidade",
    contact_us: "Contate-Nos",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Contacte-nos formulário",
    name: "Nome",
    email: "E-mail",
    phone: "Telefone",
    message: "Mensagem",
    notifications: {
      success: "Sua mensagem foi enviada.",
    },
    submitted_title: "Obrigado por entrar em contato conosco!",
    submitted_message:
      "Agradecemos seu tempo em nos contatar. Sua mensagem foi recebida e nossa equipe está analisando-a. Responderemos o mais rápido possível e agradecemos sua paciência durante esse período. Seu interesse e feedback são importantes para nós e temos o compromisso de fornecer o melhor suporte possível.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Fale conosco",
    close: "Fechar chat",
    write: "Escreva uma mensagem",
    photo: "Adicionar uma foto",
    photo_sign_in: "Entre para adicionar uma foto",
    photo_invalid: "Escolha uma foto PNG, JPEG ou WebP de até 5 MB.",
    photo_label: "Foto",
    remove_photo: "Remover foto",
    emoji: "Emoji",
    hello: "Oi, {name},",
    hello_guest: "Olá,",
    help: "como podemos ajudar?",
    open: "Aberto agora",
    open_until: "Aberto agora, até {time}",
    closed: "Fechado agora",
    closed_until: "Fechado, abre: {time}",
    back_at: "Voltamos: {time}",
    day_time: "{day} às {time}",
    answer_minutes: "Normalmente respondemos em poucos minutos",
    answer_hours: "Normalmente respondemos em até uma hora | Normalmente respondemos em até {count} horas",
    answer_days: "Normalmente respondemos em até um dia | Normalmente respondemos em até {count} dias",
    answer_morning: "Respondemos pela manhã",
    answer_open: "Respondemos quando abrirmos novamente",
    team: "{names} responde aqui | {names} respondem aqui",
    answered: "{name} respondeu você",
    typing: "Escrevendo…",
    from: "{name} da {shop}",
    about: "Sobre {name}",
    this_product: "Este produto",
    order: "Pedido {code}",
    quick: "Respostas rápidas",
    conversations: "Suas conversas",
    sign_in: "Entrar",
    sign_in_help: "Veja suas conversas e pedidos",
    fresh: "Nova conversa",
    start: "Iniciar uma nova conversa",
    end: "Encerrar conversa",
    ended: "Conversa encerrada: {day}",
    rate: "Como foi o atendimento?",
    rate_help: "{name} e a equipe veem sua avaliação.",
    rate_help_team: "Nossa equipe vê sua avaliação.",
    thanks: "Obrigado!",
    rate_1: "Ruim",
    rate_2: "Fraco",
    rate_3: "Razoável",
    rate_4: "Bom",
    rate_5: "Ótimo",
    where: "Onde devemos responder?",
    where_help: "Nossa resposta chega aqui e por e-mail.",
    name: "Seu nome",
    send_message: "Enviar mensagem",
    sent_title: "Mensagem enviada",
    away: "Estamos fechados agora. Nossa resposta também chega por e-mail.",
    away_until: "Estamos fechados agora e abrimos {time}. Nossa resposta também chega por e-mail.",
    sent: "Enviada",
    not_sent: "Não enviada",
    retry: "Tentar novamente",
    copy_code: "Copiar código",
    off: "OFF",
    use_in_cart: "Usar no carrinho",
    used: "Aplicado no seu carrinho",
    cart_empty: "Primeiro adicione um item ao carrinho e depois use este código.",
    from_price: "A partir de {price}",
    up_to: "Até {price}",
    until: "até {date}",
    gift_card: "Cartão presente",
    gift_added: "Adicionado à sua conta",
    gift_cards: "Ver meus cartões de presente",
    in_cart: "No seu carrinho",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Confirmação de pagamento",
      payment_success: "Pagamento completo.",
      buy_title: "Comprar",
      pay_by_giftcards: "Seu pedido foi pago com um vale-presente.",
      free_order: "Seu pedido é gratuito.",
      pay_by_cod: "Seu pedido foi adicionado como dinheiro na entrega.",
      pay_by_dir:
        "Seu pedido foi adicionado com sucesso. Agora você pode pagar por transferência direta de dinheiro e depois enviar o comprovante de pagamento na página do pedido.",
      pay_title: "Pagamento",
      qr_code_payment: "Endereço de código QR de pagamento criado.",
      connecting_to_online_gateway: "Conectando-se ao gateway de pagamento online.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Permaneceu para o início",
    title_between_start_end: "Permaneceu até o fim",
    title_after_end: "Finalizado",
    title_no_start_end: "Sem período de tempo!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Você pode receber um presente por pedido.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Escolher cupom",
    coupon_code: "Código do cupom",
    add_coupon: "Adicionar cupom",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "O formulário de abacate não está ativado!",
    last_update: "Última atualização:",
    step1:
      "1. Insira o nome e os detalhes do produto que deseja encomendar e clique no botão Adicionar.",
    title_plc: "Digite o nome do produto.",
    description_plc: "Você tem mais descrições de produtos?",
    link_plc: "Você tem o link do produto?",
    image: "Imagem do Produto",
    image_msg: "Você pode enviar a imagem do produto, se necessário.",
    add_item: "Adicionar Item",
    items_list: "Lista de produtos solicitados",
    currency_msg: "Você deve pagar o valor deste pedido com esta moeda.",
    step2:
      "2. Após adicionar todos os itens desejados, clique no botão de solicitação de revisão de pedido. Nesta fase, analisaremos o pedido e informaremos sobre o preço. Ao clicar neste link, você poderá ver o preço e o link de pagamento.",
    order_action: "Registro do pedido",
    show_all: "Mostre tudo",
    show_accepted: "Mostrar itens confirmados",
    last_orders: "Lista de seus pedidos recentes",
    pending_status: "sob revisão",
    check_now: "Verificar pedido",
    add_new_order: "Fazer novo pedido",
    pay_online: "Pague on-line",
    pricing_not_completed_message:
      "Seu pedido está sendo analisado. Seu pedido será analisado e precificado em breve e você poderá pagar o pedido.",

    select_address_message:
      "Digite seu endereço e, em seguida, você pode enviar o pedido.",

    delete_item_dialog: {
      title: "Remover item do carrinho de compras",
      message: "Deseja excluir este item do carrinho?",
      action: "Sim, excluir",
    },

    notifications: {
      order_success: "Seu pedido foi feito com sucesso.",
      delete_success: "Item excluído.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Criação de pedido",
    message:
      "Crie a lista de produtos que deseja comprar digitalizando o código do produto.",

    currency_msg: "A moeda com a qual você deseja pagar.",
    order_action: "Pagamento",
    add_new_order: "Nova ordem",
    continue_order: "Continuar pedido",

    delete_item_dialog: {
      title: "Remover item do carrinho de compras",
      message: "Deseja excluir este item do carrinho?",
      action: "Sim, excluir",
    },
    notifications: {
      order_success: "Seu pedido foi feito com sucesso.",
      delete_success: "Item excluído.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Carregar imagem do recibo de pagamento.",
    upload_payment_receipt_done:
      "✔ Você já carregou a imagem do recibo, aguarde nossa aprovação. Se você precisar alterar, poderá substituir a imagem anterior por uma nova.",
    public_form_title: "Informações da conta para transferência de dinheiro",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Lista de afazeres",
      message: "Especifique os títulos do trabalho que deseja fazer e informe ao comprador o quanto ele progrediu.",
    },
    booking: {
      title: "Reserva / Reserva",
      message: "Este pedido será processado em um horário especificado, o cliente selecionou o período desejado, caso queira fazer alguma alteração no período selecionado, avise o cliente.",

      selected_checkin: "Check-in selecionado pelo cliente",
      selected_checkout: "Check-out selecionado pelo cliente",
      change_days_question:
        "Você precisa mudar durante os dias selecionados pelo cliente?",
      show_calendar: "Mostrar calendário de pedidos",
    },
    pricing: {
      title: "Preços",
      message: "Quanto você cobra por este serviço?",
    },
    subscription: {
      title: "Inscrição",
      message:
        "Você pode escolher o período de assinatura comprando este serviço diariamente. Informe o comprador se deseja alterar os valores padrão já inseridos.",
      duration: "Período de Inscrição",
    },
    charge: {
      title: "Carregar",
      message:
        "Você especificou uma cobrança para este item. Você pode alterar o valor da cobrança do item comprado pelo cliente.",
      charge: "Carregar",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Aguardando para verificar o acesso...",
    no_access_message:
      "Infelizmente, você não tem acesso à nossa loja.<br/> Por favor, entre em contato conosco.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Compartilhar pedido",
    title: "Compartilhe este pedido com outras pessoas.",
    message:
      "É um link seguro, compartilhe apenas com quem você conhece. Todos com este link podem duplicar seu pedido e ver o endereço selecionado. Ele conterá informações sobre seu carrinho atual.",
    valid_period: "Este link expirará após 48 horas.",
    import_order_action: "Importar pedido",
    retrieve_dialog_title: "Recuperar pedido externo",
    address_included: "Compartilhar itens da cesta + Endereço",
    address_excluded: "Compartilhe apenas itens da cesta",
    shared_cart_title: "Seu carrinho compartilhado",
    shared_cart_help: "Confira estes produtos e adicione-os ao seu carrinho quando quiser.",
    shared_cart_quantity: "Quantidade: {count}",
    shared_cart_action: "Adicionar ao meu carrinho",
    shared_cart_added: "Itens adicionados ao seu carrinho",
    shared_cart_add_failed: "Não foi possível adicionar os itens. Tente novamente.",
    shared_cart_unavailable: "Este link de carrinho não está disponível. Peça à loja um novo link.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Preços",
    inventory: "Inventário",
    discount: "Desconto",
  },

  rating: {
    product_rating_message:
      "Este produto recebeu uma classificação de {rate} de 5 estrelas e avaliado por {rate_count} pessoas.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Explorar!",
      same_tags_subtitle: "Encontre itens relacionados mais notáveis.",
      same_category_subtitle: "Encontre itens mais notáveis nesta categoria.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Peça {product} com",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Ver a loja de {vendor}",
  },

  login: {
    welcome: "Bem-vindo",
  },


};
