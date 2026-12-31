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
    buy_in_store: "Ji firoşgehê bikirin",
    buy_handoff: "Ji bo temamkirina kirîna xwe biçin firoşgehê.",
    open_image: "Wêneyê hilberê vekin",
    select_media: "Medyaya {number} hilbijêrin",
    previous_media: "Medyaya berê",
    next_media: "Medyaya din",
    price_unavailable: "Biha ne berdest e",
    price_unavailable_help: "Bihayê vê hilbijartinê ne berdest e. Ji bo dîtina bihayê niha firoşgehê vekin.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Pirr feqîr e", "Belengaz", "Asayî", "Baş", "Pirrbidilî"],

  /** @see SFooterSection **/
  footer: {
    map: "Qert",
    email: "E-name",
    phone: "Telefon",
    address: "Navnîşan",

    copyright:
      "Bikaranîna naverokê tenê ji bo mebestên ne-bazirganî û bi referansa çavkaniyê (girêdana bi {shop_title} re). Hemû maf parastî ne ji bo {shop_title}.",
    powered_by: "Ji hêla ve tê xebitandin",
    privacy: "Siyaseta taybetîtiyê",
    term_of_use: "Mercên bikaranînê",
    shop_app_setting: "Sazkirina firotanê & GDPR",

    dialog_setting: {
      title: "Sazkirina sepanên firotgehê",
      app_list: "Lîsteya sepanan",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Hate firotin",
    review_unit: "Axaftin",
    not_original: "Ne orîjînal",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Parzûn",
    native: {
      title: "Têketina Serlêdanê",
      message:
        "Vê sepanê bigihîje agahdariya hesabê dikana we hewce dike. Ev tê de gihîştina nav, jimareya têkiliyê, navnîşan, e-name, dîroka fermanê, fermankirin û şandina şîroveyên li ser vê dikanê heye.",
      message_bold:
        "Bawer bikin ku hûn sepana firotgeha fermî bikar bînin da ku têkevin vê firotgehê.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Bi rêzkirin",
    title_small: "Li gorî..",
    nothing: "Netişt",
    most_views: "Herî dîtin",
    most_likes: "Herî hezkirî",
    most_recent: "Herî nû",
    most_sell: "Herî firotin",
    cheapest: "Herî erzan",
    most_expensive: "Herî biha",
    only_available: "Berdeste",
    view_mode: {
      normal: "Asayî",
      grid: "Tor",
      list: "Rêzok",
      insta: "Şêwaza Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Qelp",
    action: "Mazat",
    compare_limit: "10 hêmanên sînor",
    compare_add: "Zêde bike ji bo berhevkirinê",
    compare_be_in_list: "Di navnîşa berhevdanê de",

    type: "Awa",
    brand: "Şanika şewatê",
    category: "Liq",
    discount: "Kêmkirinî",
    track_price: "Bihayê bişopîne",
    waiting_for_auction: "Li benda mezadê ne?",
    inform_auction: "Ji min re behsa mezadê bike",
    return_in_days: "{days} Roj Vegera Garantî",
    support24h7: "Piştgiriya 24 saetan 7 rojan",
    support_normal: "Piştgiriya demjimêrên xebatê",
    original_guarantee: "Garantiya eslî",
    cod_payment: "Piştgiriya dravê li ser radestkirinê",

    pros: "Erênî",
    cons: "Neyînî",

    external_link: "Girêdana Derve",
    notifications: {
      congratulation: "Pîrozbahî",
      waiting_list_add_success:
        "Dema ku ev hilber were mezad kirin em ê we agahdar bikin.",
      waiting_list_delete_success: "Tu ji lîsteya benda mezadê derketî.",
    },

    offer_message: "Ji bo van tiştan {min_quantity} bikire {percent}% erzaniyê bistînin",
    up_to: "Ji her fermanê heya {per_order}x",
    get_free: "BERSÎVÊ BIBIN",
    get_off: "BIBIN {percent}% JIN",
    select_a_vendor_message: "Ji kerema xwe firoşkarek hilbijêre.",
    product_description_header: "Naskirina {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Hejmara ku tê hesabkirin · {count} {unit}",
    estimated_total: "Giştiya texmînî",
    enter_area: "Firehî û dirêjiyê binivîsin",
    enter_volume: "Firehî, dirêjî û bilindiyê binivîsin",
    check_dimensions: "Pîvanên nîşankirî kontrol bikin",
    minimum_size: "Kêmtirîn ji bo hesabkirinê · {count} {unit}",
    invalid_dimension: "{range} {unit} binivîsin",
    min_dimension: "Herî kêm {min} {unit}",
    max_dimension: "Herî zêde {max} {unit}",
    size_unavailable: "Ev mezinahî ji hejmara berdest derdikeve. Pîvanan kontrol bikin.",
    update_size: "Mezinahiyê di selikê de nû bikin",
    waiting_for_availability: "Li benda hebûna",
    inform_me_when_available: "Li benda vê yekê ne?",
    pay_buy: "Bidin & Bikirin",
    quantity: "Jimartin",
    quantity_in_basket: "Tiştên di selikê de",
    count_unit: "x",
    remove: "Dûrxistin",
    add_to_basket: "Têxe selikê",
    buy: "Kirrîn",
    subscribe_now: "Niha abone bibe",
    unsubscribe: "Abonetiyê nekirin",
    select_a_subscription_plan: "Pêşî planek hilbijêrin!",
    manage_subscriptions: "Birêvebirina abonetiyê",
    notifications: {
      inform_add_success: "Dema ku hebe em ê we agahdar bikin.",
      inform_remove_success: "Tu ji lîsteya bendewariyê hatin derxistin.",
    },
    zip_pin_input: "Kodeya postê / PIN",
    zip_pin_not_available_msg: "Li vê cihê berdest nîne!",
    zip_pin_placeholder: "Kodeya postê/PIN hilbijêre...",
    sales_location: "Hûn ji ku dikirin?",
    sales_location_country: "Welat",
    sales_location_state: "Herêm an parêzgeh",
    sales_location_postal: "Koda postê",
    sales_location_use: "Vî cihî bikar bînin",
    sales_location_saved: "Cih hate hilbijartin",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Axaftin",
    spec: "Taybetmendî",
    comments: "Şîroveyên",
    price: "Biha",
    rate: "Qûrs",
    comment: "Agahkişî",
    warranty: "Libersekînîn",
    return_policy: "Siyaseta Vegerê",
    guide: "Birêvebir",
    shipping: "Şandin",
    related_products_title: "Sernavê hilberên têkildar",
    related_categories_title: "Di berhevokan de kifş bikin",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Dîroka fermanan",
      profile: "Profîla min",
      favorites: "Tiştên bijare",
      gift_cards: "Kartên diyariyê",
      return_requests: "Fermanên vegerandî",
      basket: "Selika Kirînê",
    },
    user_menu: {
      my_shops: "Dikanan min",
      go_to_admin: "Birêvebirina {shop_name}",
      exit_from: "Derketin {shop_name}",
      logout_failed: "Derketin pêk nehat. Ji kerema xwe dîsa biceribînin.",
      chips: "{chips} Çîp",
    },
    login_to_shop: "Têkeve Dikanê",
    login_to_shop_short: "têkeve",
    item_in_basket_message: "{count} Ev tişt di selika te de ye.",
    search_title: "Li firotgeha {shop_name} bigerin",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Ereboka destan",
    basket_is_empty: "Selika we vala ye.",
    total_price: "Hemî",
    view_basket: "Selika we",
    more: "Zêdetir ...",
    accept_and_pay: "Lêkolîn",
    items: "Babet(ên)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Redkirin",
    table: {
      code: "Kodê Fermanê",
      reserved: "Rojek",
      delivery_state: "Rewşa radestkirinê",
      price: "Bihayê tevahî",
      status: "Rewşa dravdanê",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Kodê Fermanê",
      items: "Tişt",
      reserved: "Rojek",
      delivery_state: "Rewşa herî dawî",
      price: "Bihayê tevahî",
      status: "Rewşa dravdanê",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Karta diyariyê",
      comments: "Şîroveyên",
      favorites: "Bijare",
      return_requests: "Vedigere",
      addresses: "Navnîşan",
      profile: "tengal",
      orders: "Ferman",
      wallets: "Cîdan",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Cîdanên min",
    subtitle: "Ger hûn guncaw bin û bernameya vegerandina pereyan çalak be, beşek ji fermana we dê bikeve cîdana we. Hûn dikarin van pereyan di kirîna din de bikar bînin."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Baqiyeya cîdana min',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Emir",

    hero: {
      placed: "Siparîş hate dayîn: {date}",
      items: "{count} tişt | {count} tişt",
      track: "Pakêtê bişopînin",
      cancel_countdown: "Dema mayî heta betalkirina vê siparîşê:",
      pay: { title: "Dayîna xwe temam bikin", lead: "Siparîşa we hate tomarkirin. Niha bidin û em ê wê ji firotkar re bişînin." },
      review: { title: "Siparîş hate wergirtin", lead: "Firotkar siparîşa we dinirxîne û dê di demek nêz de piştrast bike." },
      confirmed: { title: "Siparîş hate piştrastkirin", lead: "Firotkar siparîşa we piştrast kir û dê dest bi amadekirina wê bike." },
      preparing: { title: "Siparîşa we tê amadekirin", lead: "Firotkar siparîşa we amade dike." },
      sent: { title: "Ber bi we ve di rê de ye", lead: "Siparîşa we hate şandin. Bi agahiyên şopandinê yên li jêr wê bişopînin." },
      pickup: { title: "Ji bo wergirtinê amade ye", lead: "Siparîşa we li xala wergirtinê li benda we ye." },
      pickup_action: "Agahiyên wergirtinê",
      delivered: {
        title: "Hate radestkirin",
        lead: "Siparîşa we temam bû. Spas ji bo kirîna we.",
        lead_dated: "Siparîşa we di {date} de hate radestkirin.",
        lead_return: "Tiştên guncav heta {date} dikarin werin vegerandin.",
      },
      cancelled: { title: "Siparîş hate betalkirin", lead: "Ev siparîş hate betalkirin." },
    },

    credit_notes: {
      title: "Notên krediyê",
      invoice: "Fatûreya orîjînal",
      issued: "Hate derxistin: {date}",
      full: "Vegerandina tevahî ya pereyan",
      partial: "Vegerandina beşî ya pereyan",
      preview: "PDF-ê bibînin",
      preview_named: "PDF-a nota krediyê {number} bibînin",
      download: "PDF-ê daxin",
      download_named: "PDF-a nota krediyê {number} daxin",
      unavailable: "Notên krediyê nehatin barkirin.",
      denied: "Bi vê gihîştina siparîşê notên krediyê ne berdest in.",
      pdf_unavailable: "Ev PDF nehate vekirin. Dîsa biceribînin.",
      retry: "Dîsa biceribînin",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Diravdanî",
      payment_waiting: "Li benda tezmînatê ne",
      payment_completed: "Pere kirin",
      table: {
        title: "Nav",
        amount: "Biha",
        description: "Terîf",
      },
      total_payment: "Heqê hatî dayîn",
      discount: "Kêmkirinî",
      discount_code: "Koda kêmaniyê",
      delivery_fee: "Nirxê barkirinê",
      delivery_fee_after: "No teslîmkirina pere",

      total_price: "Tevahiya Tiştên Biha",
      total_items_discount: "Kêmaniya tiştan",
      total_price_after_offers: "Bi tevahî piştî serlêdana pêşniyaran",
      total_order_price_before_tax: "Berî bacê Bihayê Giştî",

      buyer_payment: "Mîqdara dravdana xerîdar",

      payment_is_in_require_capture_message:
        "Me dayîna we wergirt, lê hîn nehatiye girtin.",
      settle_the_earlier_bill_first: "Pêşî fatûreya berê bidin!",
      total: "Giştî",
      invoice_pdf: "Fatûreyê daxin (PDF)",
      details: "Agahiyên dayînê",
      subscribed: "Abonetî çalak e",
      unsubscribed: "Abonetî hate betalkirin",
      not_paid_yet: "Hîn nehatiye dayîn",
      cash_review_pending: "Dayîna bi pereyê naqîd tê kontrolkirin",
      by_subscription: "Bi abonetiyê",
      portal: "Abonetiyê birêve bibin",
      portal_note: "Dîroka fatûreyan, planên niha û rêbazên dayînê yên tomarkirî.",
    },
    billing: {
      title: "Agahiyên fatûreyê",
      tax_id: "Nasnameya bacê",
    },
    chat: {
      empty: "Pirsên we li ser vê siparîşê hene? Li vir ji firotkar re peyamê bişînin.",
      placeholder: "Ji firotkar re peyamekê binivîsin",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Mişterî nehat",
      your_timezone: "Qada dema we",
      provider_time: "Dema pêşkêşkerê xizmetê",
      add_to_calendar: "Li salnameyê zêde bike",
      appointment_reminder: "Saetek berî hevdîtinê e-nameyekê ji min re bişîne",
      title: "Pêşketina xizmetê",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Daxwazên vegerandinê",
    },
    files: {
      scan_note: "Pelên daxistî berî vekirinê bi antîvîrûsa xwe kontrol bikin.",
      count: "{count} pel | {count} pel",
      contact: "Bi dikanê re têkilî daynin",
      paused: "Daxistin hatine rawestandin.",
      paused_until: "Daxistin heta {date} hatine rawestandin.",
      paused_note: "Pela we ewle ye û siparîşa we di hesabê we de dimîne. Bi dikanê re têkilî daynin.",
      paused_until_note: "Mafê daxistinê yê dikanê ji bo niha qediyaye. Pela we ewle ye û siparîşa we di hesabê we de dimîne. Heke pel ji we re zûtir lazim be, bi dikanê re têkilî daynin.",
      paused_list_note: "Heke pel ji we re zûtir lazim be, bi dikanê re têkilî daynin.",
      gone: "Ev pel êdî ne berdest e.",
      gone_note: "Bi dikanê re têkilî daynin. Siparîş û meqbûza wê di hesabê we de dimînin.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Vekişîna ji siparîşê",
      withdrawn: "Ji vê siparîşê hate vekişîn.",
      until: "Hûn dikarin heta {date} ji vê siparîşê vekişin.",
      expired: "Dema vekişînê ya vê siparîşê qediya.",
      expired_on: "Dema vekişînê ya vê siparîşê di {date} de qediya.",
      no_auto_refund:
        "Ji bo vê rêbaza dayînê vegerandina otomatîk a pereyan nayê piştgirîkirin. Ji kerema xwe bi firotkar re têkilî daynin.",
      action: "Ji siparîşê vekişin",
      confirm_title: "Vekişîna ji siparîşê piştrast bikin",
      confirm_message:
        "Ev çalakî ji bo mîqdara hatî dayîn daxwaza vegerandina tevahî û otomatîk a pereyan dike. Heke siparîş hîn nehatibe şandin, ew ê bixweber were betalkirin.",
      confirm_check:
        "Ez piştrast dikim ku ez dixwazim ji vê siparîşê vekişim û daxwaza vegerandina tevahî ya pereyan bikim.",
      confirm_action: "Vekişînê piştrast bikin",
      submitted: "Daxwaza vekişîna ji siparîşê hate şandin.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Şandinî",
      subtitle: "Agahdariya kiriyar",
      confirm_received_action: "Pejirandina Hilberê piştrast bikin",
      confirm_received_info:
        "Ger we ferman wergirt, bişkoja pejirandinê bikirtînin. Ger hewce be, heke hûn pejirandinê bistînin hûn ê bikarin referansek bişînin.",
      confirm_title: "Siparîşa we gihîşt?",
      confirm_pickup_title: "We siparîşa xwe wergirt?",
      confirm_auto: "Wekî din ew ê {when} bixweber temam bibe.",
      Recipient: "Girtevan",
      bill: "Biha",
      name: "Nav",
      tel: "Telefon",
      email: "E-name",
      country: "Welat",
      state: "Rewş",
      city: "Bajar",
      address: "Navnîşan",
      building_no: "Hejmara avahiyê",
      unit_no: "Hejmara yekîneyê",
      postal_code: "Koda postê",
      description: "Terîf",
      order_delivered: "Ferman hatiye dayîn.",
      delivery_time: "Dema teslîmkirinê",
      tracking_code: "Koda şopandinê",
      tracking_url: "Şopandina URL",
      copy: "Kopî bikin",
      copied: "Hate kopîkirin",
      track_carrier: "Li ser malpera kargoyê bişopînin",
      delivered_on: "Di {date} de hate radestkirin.",
      picked_up_on: "Di {date} de hate wergirtin.",
      cancelled_before_ship:
        "Ev siparîş berî şandinê hate betalkirin. Tiştek nayê radestkirin.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Nûkirinên şandinê",
        pickup_title: "Nûkirinên wergirtinê",
        carrier: "Hate şandin bi",
        service: "Xizmeta şandinê",
        courier: "Kuryeyê firoşgehê",
        store: "Radestkirina firoşgehê",
        call_courier: "Telefonî kuryeyê bikin",
        waiting: "Dema ku siparîş were şandin, nûkirinên şopandinê dê li vir xuya bibin.",
        waiting_pickup:
          "Dema ku siparîşa we ji bo wergirtinê amade be, hûn ê li vir bibînin.",
        placed: "Siparîş hate dayîn",
        scheduled: "Wergirtina ji aliyê kargoyê ve hate plankirin",
        sent_service: "Radestî {carrier} hate kirin",
        sent_courier: "Radestî kuryeyê hate kirin",
        sent_store: "Ji aliyê {seller} ve hate şandin",
        ready: "Ji bo wergirtinê amade ye",
        ready_note: "Siparîşa we li xala wergirtinê li benda we ye.",
        transit: "Di rê de",
        transit_service:
          "{carrier} pakêta we dibe. Skenên nû yên kargoyê li vir xuya dibin.",
        transit_courier: "{carrier} bi siparîşa we re di rê de ye.",
        transit_store:
          "{seller} vê siparîşê bi xwe radest dike. Ji bo vê rêbazê şopandina zindî tune ye.",
        scan: "Nûkirina kargoyê",
        cod_paid: "Pere di radestkirinê de hate berhevkirin",
        delivered: "Hate radestkirin",
        delivered_note: "Radestî wergir hate kirin",
        picked_up: "Hate wergirtin",
        picked_up_note: "Ji xala wergirtinê hate standin",
        returned: "Ji firotkar re hate vegerandin",
        returned_note: "Pakêt paş ve hate şandin û negihîşt we.",
        canceled: "Şandin hate betalkirin",
        canceled_note: "Firotkar an kargo ev şandin betal kir.",
        next_delivery: "Radestkirin",
        next_pickup: "Wergirtin",
      },

      notifications: {
        confirm_delivery: "Fermana we tê pejirandin.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garantiya orîjînaliya tiştan",
      return: "Vegerr",
      return_item: "Tiştî vegerînin",
      customized: "Taybetkirî",
      waiting_confirm: "Li benda piştrastkirina firotkar ji bo vî tiştî ye",
      returnable_until: "Heta {date} dikare were vegerandin",
      return_requested: "Daxwaza vegerandinê hate kirin",
      view_request: "Daxwazê bibînin",
      table: {
        product: "Navê hilberê",
        count: "Jimartin",
        unit_price: "Buhayê yekîneyê",
        total_price: "Bihayê tevahî",
        discount: "Kêmkirinî",
        final_price: "Bihaya Dawî",
        returned: "Vegerandin",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Vegerr",
    count_input: "Hejmara tiştên vegerandin",
    count_input_message: "Hûn çend tiştan vedigerînin?",
    reason_input: "Sedema vegerê",
    reason_input_message: "Sedema vegerandina vê babetê hilbijêrin.",
    note_input: "Terîf",
    note_input_hint: "Sedema vegerê diyar bike..",
    note_input_message:
      "Ger hewce be sedema vegerandina vî babetî rave bike.",
    media_message:
      "Hûn dikarin wêne, deng an vîdyoya hilberê li vir bar bikin da ku ji bo agahdariya rewşa hilberê piştgirî çêtir bistînin. Hilbijartina pelê dê bixweber bişîne û piştrast bike.",
    video: "Vîdyo",
    voice: "Deng",
    add_action: "Daxwaza vegerê bişînin",
    notifications: "Daxwaza weya vegerê bi serkeftî hate tomar kirin.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Emir",
    info: {
      title: "Hilbera Virtualê Kirîn",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Agahdariya Kesane ya Min",
    name: "Nav",
    email: "E-name",
    tel: "Telefon",
    identity: "Authentication",
    success_kyc: "KYC verastkirî",
    no_kyc: "KYC tune",
    club: "Asta Bikarhêner",
    subscription: "Abonetiya nûçeyan",
    leave_shop: "Vê firotgehê bihêlin û asta hemî xerîdar jêbirin",
    leave_shop_action: "Ji dikanê derkevin",
    edit_personal_info: "Agahiyên kesane biguherînin",
    leave_dialog: {
      title: "Ji dikanê derkevin",
      message:
        "Ne abonetiya vê firotgehê dê agahdarî û tomarên fermana we jê neke.",
      action: "Terikandin",
    },
    notifications: {
      leave_success: "Ji dikanê derkevin",
    },
    club_table: {
      discount: "Kêmkirinî",
      limit: "Sînorkirin",
      currency: "Diravcins",
      free_shipping: "Şandina belaş",
    },

    my_profile: {
      title: "Profîla min",
      subtitle: "Ev agahiyên profîla xerîdar a min ji bo dikanê ne.",
      edit_action: "Profîlê biguherîne"
    },
    subscribe_status: {
      subscribed: "Ez ji bo wergirtina nûçe û pêşniyarên dawî bi e-nameyê abone bûme.",
      unsubscribed: "Ez ji bo wergirtina nûçe an pêşniyaran bi e-nameyê abone nebûme."
    },
    my_club: {
      subtitle: "Asta klûba min û sûdên wê."
    },
    kyc: {
      subtitle: "Ev agahiyên nasnameya cîhanî ya min in."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Pêşdana rezervasyonê",
    deposit_preview: {
      now: "Pêşdan niha",
      confirms: "Firoşkar piştrast dike",
      manual: "Pere bixweber nayên kişandin",
      later: "Piştî piştrastkirinê bidin",
      note: "Pêşdan ji tevahiyê tê kêmkirin. Mayî li ser rûpela fermana xwe bidin.",
      refunds: "Vegera pêşdanê",
      rate: "{percent}% ji pêşdana we",
      kept: "Firoşkar digire",
    },
    service_balance: "Mayî piştî pejirandina firoşkar",
    service_cancel_refund: "Vegerandina pereyan di dema betalkirinê de",
    service_no_show_refund: "Vegerandina pereyan heke hûn neyên",
    service_other_refund: "Hemû pereyên din bi tevahî tên vegerandin.",
    service_deposit_separate: "Xizmetên ku pêşdan dixwazin cuda siparîş bikin.",
    vendor_service_contact_notice: "Firoşkarên ku vê siparişê pêk tînin dikarin navnîşana e-nameya we û her nav an jimareya telefonê ya ku hûn têdixin bibînin.",
    order_summary: "Kurteya siparîşê",
    bill_unavailable: "Me nikarî giştiya we hesab bike.",
    retry_bill: "Dîsa biceribînin",
    title: "Selika kirînê",
    total_price: "Hejmara tevahî",
    shipping: "Nirxê barkirinê",
    free_shipping: "Şandina belaş",
    shipping_not_pay: "Ne tê de",
    total_discount: "Tevahiya daxistinê",
    customer_club: "Endamê Club Client",
    customer_club_discount: "Kêmaniya endam",
    final_price: "Tezmînata dawî",
    lead_time: "Dema amadekirinê",
    lead_time_unit: "Seet",
    receive_time: "Dema radestkirina tercîhkirî",
    select_time: "Dema şandinê hilbijêre",
    no_select_time: "Hindî ku zû dibe",
    transportation_type: "Cureya şandinê",
    days_input: "rojên radestkirinê",
    days_input_label: "Roj",
    days_input_no_data: "Bi kêmanî rojek hilbijêrin",
    time_input: "Dema teslîmkirinê",
    time_input_label: "Şandin di",
    time_input_label_no_data: "Bi kêmanî yek navberek dem hilbijêrin",
    support_cod: "Drav li ser radestkirinê",
    not_support_cod: "Nikarin li herêmê bidin!",
    final_confirm_action: "Piştrastkirina fermana dawî",
    pay_and_complete_action: "Niha bidin",
    pre_confirm_service: "Daxwazê bişînin",
    cross_selling_discount: "Tenzîlat berhevkirin",

    errors: {
      no_address: "Navnîşana ku hûn dixwazin fermana we jê re were şandin hilbijêrin.",
      no_phone: "Ji bo koordînekirina wergirtina kelûpelan jimareyek pêwendiyê binivîsin.",
      select_billing_country: "Welatê fatûreya xwe hilbijêrin",
      select_billing_state: "Herêma baca xwe hilbijêrin",
    },
    same_billing_address: "Agahdariya fatûreyê wekî agahdariya wergir",
    invoice_recipient: "Wergirê fatûreyê",
    same_billing_address_desc:
      "Navnîşana fatureyê heman navnîşana şandinê ye.",
    custom_billing_info: "Agahiyên cuda yên fatureyê",
    custom_billing_info_desc:
      "Hûn dikarin jimara TAX-a xwe têkevin û navnîşek cûda ji bo fatûreyê destnîşan bikin.",
    basket_empty: "Basket vala ye",
    browse_products: "Kirînê berdewam bikin",
    extra_shipping_count: "Hûn dê {count} pakêtan bistînin.",
    select_location_error:
      "Li ser nexşeyê cîhê wergirtina barkirinê bibînin û li ser nîşana li nîvê nexşeyê bikirtînin da ku navnîşana rastîn a wergir diyar bikin.",

    billing_business_desc: "Ew hesabek karsaziyek bi jimareyek TAX-ê ye.",
    billing_personal_desc: "Ew hesabek kesane ye.",
    business_vat: {
      enter_details: "Agahiyên fatûreyê binivîsin",
      street_address: "Navnîşana kolanê",
      number_hint: "Ji bo piştrastkirina VAT ya YE, pêşgira welêt jî binivîsin.",
      verification_details:
        "Piştrastkirin hejmara VAT û agahiyên karsaziya we dişîne Pergala Pevguhertina Agahiyên VAT ya Yekîtiya Ewropayê (VIES).",
      verify: "Hejmara VAT piştrast bikin",
      complete_details: "Ji bo piştrastkirinê navê tomarkirî yê karsaziya xwe û navnîşana fatûreyê ya tevahî binivîsin.",
      verified: "Hejmara VAT û agahiyên karsaziyê hatin piştrastkirin. Qaîdeyên bacê yên standard li ser vê siparîşê derbas dibin.",
      reverse_charge: "VAT hate piştrastkirin. Mekanîzmaya baca berevajî li ser tiştên guncav ên vê siparîşê derbas dibe.",
      invalid: "Hejmara VAT nehate piştrastkirin. Hejmar û welêt kontrol bikin. Qaîdeyên bacê yên standard derbas dibin.",
      unavailable: "Piştrastkirina VAT demkî ne berdest e. Qaîdeyên bacê yên standard derbas dibin.",
      identity_unconfirmed: "VIES nikarî van agahiyên karsaziyê piştrast bike. Nav û navnîşana xwe ya tomarkirî kontrol bikin. Qaîdeyên bacê yên standard derbas dibin.",
      not_eligible: "Ev siparîş ji bo piştrastkirina VAT ya YE ne guncav e. Qaîdeyên bacê yên standard derbas dibin.",
      save_failed: "Guhertinên we yên fatûreyê nehatin tomarkirin.",
      retry_save: "Dîsa tomar bikin",
    },
    removed_items: {
      title: "Di vê siparîşê de nîne",
      hint: "Hûn hîn jî dikarin tiştên din ên di selika xwe de bikirin. Heke cih an navnîşana we şaş be, wê rast bikin û ew tişt dê vegere selikê.",
    },

    no_billing_title: "Bê faktûre",
    no_billing_desc: "Navnîşana fatûreyê vala bihêle.",

    can_pay_cod_message:"Hûn dikarin vê fermanê dema radestkirinê bi pereyê zindî bidin.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Seet",
    count_input: "Jimartin",
    edit_add_ons: "Pêvekan biguherînin",

    price_changed: "Biha hatiye guhertin. bihayê nû:",
    offer: "{count}x tişt bi kêmaniya {percent}% bistînin",
    offer_free: "{count}x belaş bistînin",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Navnîşanên min",
    subtitle:"Navnîşanên xwe yên tomarkirî li vir bibînin û yeke nû bi hêsanî zêde bikin.",
    new_action: "Navnîşana Nû",
    receiver: "Wergir",
    address: "Navnîşan",
    building_no: "plakaya lîsansê",
    building_unit: "yekbûn",
    postcode: "Koda posteyê",
    tel: "Telefon",
    description: "Not",

    map: {
      title: "Navnîşanên min",
      confirm: "Qeydkirina navnîşan",
      address_type: "Navnîşan",
      receptor_type: "Girtevan",
    },
    add_dialog: {
      title: "Navnîşana Nû",
      message: "Sernavek ji bo navnîşana nû binivîse.",
      address_name_input: "Navnîşan (pêdivî)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Daxwazên vegerê",
    subtitle:"Daxwazên vegerandina xwe li vir bibînin. Ji bo tiştên xwedî siyaseta vegerandinê, hûn dikarin daxwazê li ser rûpela fermanê bişînin.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Lîsteya xwestekan",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Şîroveyên min",
    first_post: "Post yekem",
    last_edit: "Guhertina dawîn",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Kartên Diyariya Min",
    add_action: "Kartê zêde bikin",
    add_card_dialog: {
      title: "Karta diyariyê lê zêde bikin",
      message:
        "Hejmara kartê û koda ewlehiyê binivîse. Dê karta diyariyê li hesabê we were zêdekirin.",
      card_number_input: "Hejmara kartê",
      info: "Nîşe: Dema ku ji firotgehê bikirin, dê vebijarka dayîna bi qertên diyariyê nîşanî we bidin. Bi bijartina vê vebijarkê, mîqdara balansa barkirina we dê ji mîqdara fermanê were derxistin.",
      add_action: "Qeydkirina Kartê",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Berberî Berhem",
    action_button: "Mûqayesekirin",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Ti hilber li lîsteya berhevdanê nehat zêdekirin.",
      price: "Biha",
      type: "Awa",
      brand: "Şanika şewatê",
      warranty: "Libersekînîn",
      variants_comparison: "Guhertoyên hilberê berhev bikin",
      spec: "Taybetmendiyên Teknîkî",
      pros: "Erênî",
      cons: "Neyînî",
      user_review: "Şîroveyên bikarhêner",
      rating: "Nirxandin",
      rating_count: "Hejmara nirxandinan",
      info: "Hûn dikarin vê tabloya berhevdana hilberan bi şandina lînka jêrîn bi hevalên xwe re parve bikin, an jî bi tomarkirina vê lînkê paşê bigihîjin wê.",
      copy_action: "Girêdana Berhevkirinê Kopî Bikin",
      check_list: ["Erê", "Heye"],
      cross_list: ["Na", "Nekiriye"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Tenê orîjînal",
    only_has_discount: "Tenê daxistin",
    price_range: "Rêza Bihayê",
    brands: "Şanika şewatê",
    main_shop_page: "Rûpelê sereke yê firotanê",
    home: "Xane",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "{user}ê hêja, te ev hilber kirî. Hûn li ser vê hilberê çi difikirin?",
    notification: {
      title: "Pîrozbahî",
      message: "Şîroveya te hatiye tomarkirin.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Nivîsar",
    add_new_blog: "Nivîsara nû",
    popular: "Demane",
    topics: "Mijar",
    suggestions: "Pêşniyarên",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Çûna nava",
    terms: "Mercên bikaranînê",
    privacy: "Siyaseta taybetîtiyê",
    contact_us: "Paqij bûn",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Forma bi me re têkilî daynin",
    name: "Nav",
    email: "E-name",
    phone: "Telefon",
    message: "Agah",
    notifications: {
      success: "Peyama we hat şandin.",
    },
    submitted_title: "Spas ji bo Ragihandina Me!",
    submitted_message:
      "Em spasiya dema we dikin ku hûn bi me re têkilî daynin. Peyama we hat wergirtin û tîmê me niha wê dinirxîne. Em ê di demek zû de bersivê bidin, û em spasiya we dikin ji bo sebra we di vê demê de. Berjewendî û nerînên we ji me re girîng in, û em pêbawer in ku ji we re piştgirîya çêtirîn gengaz peyda bikin.",
  },
  store_chat: {
    title: "Sohbet",
    open_chat: "Bi me re biaxivin",
    close: "Sohbetê bigire",
    write: "Peyamekê binivîsin",
    photo: "Wêne lê zêde bike",
    photo_sign_in: "Ji bo lêzêdekirina wêneyekî têkevin",
    photo_invalid: "Wêneyekî PNG, JPEG an WebP heta 5 MB hilbijêrin.",
    photo_label: "Wêne",
    remove_photo: "Wêneyê rake",
    emoji: "Emojî",
    hello: "Silav {name},",
    hello_guest: "Silav,",
    help: "em çawa dikarin alîkariyê bikin?",
    open: "Niha vekirî ye",
    open_until: "Niha vekirî ye, heta {time}",
    closed: "Niha girtî ye",
    closed_until: "Girtî ye, {time} vedibe",
    back_at: "Em {time} vedigerin",
    day_time: "{day} saet {time}",
    answer_minutes: "Bi gelemperî di çend deqeyan de bersiv tê dayîn",
    answer_hours: "Bi gelemperî di saetekê de bersiv tê dayîn | Bi gelemperî di {count} saetan de bersiv tê dayîn",
    answer_days: "Bi gelemperî di rojekê de bersiv tê dayîn | Bi gelemperî di {count} rojan de bersiv tê dayîn",
    answer_morning: "Em ê sibehê bersiv bidin",
    answer_open: "Dema em dîsa vebin em ê bersiv bidin",
    team: "Li vir bersivê dide: {names} | Li vir bersivê didin: {names}",
    answered: "Bersiv ji {name} hat",
    typing: "Dinivîse…",
    from: "{name} ji {shop}",
    about: "Derbarê {name}",
    this_product: "Ev berhem",
    order: "Siparîş {code}",
    quick: "Bersivên bilez",
    conversations: "Sohbetên we",
    sign_in: "Têkeve",
    sign_in_help: "Sohbet û siparîşên xwe bibînin",
    fresh: "Sohbeta nû",
    start: "Sohbeteke nû dest pê bike",
    end: "Sohbetê biqedîne",
    ended: "Sohbet qediya: {day}",
    rate: "Xizmeta me çawa bû?",
    rate_help: "{name} û tîm nirxandina we dibînin.",
    rate_help_team: "Tîma me nirxandina we dibîne.",
    thanks: "Spas!",
    rate_1: "Xirab",
    rate_2: "Qels",
    rate_3: "Navîn",
    rate_4: "Baş",
    rate_5: "Pir baş",
    where: "Em bersivê bişînin ku?",
    where_help: "Bersiva me li vir û bi e-nameyê tê.",
    name: "Navê we",
    send_message: "Peyamê bişîne",
    sent_title: "Peyam hat şandin",
    away: "Em niha girtî ne. Bersiva me bi e-nameyê jî tê.",
    away_until: "Em niha girtî ne û {time} vedibin. Bersiva me bi e-nameyê jî tê.",
    sent: "Hat şandin",
    not_sent: "Nehat şandin",
    retry: "Dîsa biceribîne",
    copy_code: "Kodê kopî bike",
    off: "erzanî",
    use_in_cart: "Di selikê de bi kar bîne",
    used: "Di selika we de tê bikaranîn",
    cart_empty: "Pêşî tiştekî têxin selika xwe, paşê vê kodê bi kar bînin.",
    from_price: "Ji {price}",
    up_to: "Heta {price}",
    until: "heta {date}",
    gift_card: "Karta diyariyê",
    gift_added: "Li hesabê we hat zêdekirin",
    gift_cards: "Kartên min ên diyariyê bibîne",
    in_cart: "Di selika we de",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Pejirandina Tezmînatê",
      payment_success: "Tezmînat qediya.",
      buy_title: "Kirrîn",
      pay_by_giftcards: "Siparîşa we bi karta diyariyê hat dayîn.",
      free_order: "Fermana we belaş e.",
      pay_by_cod: "Siparîşa we wekî dravê li ser radestkirinê hate zêdekirin.",
      pay_by_dir:
        "Fermana we bi serkeftî hate zêdekirin. Naha hûn dikarin bi veguheztina dravê rasterast bidin û dûv re jî meqbûza dravdanê li ser rûpelê fermanê bar bikin.",
      pay_title: "Diravdanî",
      qr_code_payment: "Navnîşana koda QR ya dravdanê hate afirandin.",
      connecting_to_online_gateway: "Girêdana bi dergehê dravê serhêl.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Di destpêkê de ma",
    title_between_start_end: "Heta dawiyê man",
    title_after_end: "Qediya",
    title_no_start_end: "Bê dem!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Hûn dikarin her fermanê yek diyariyek bistînin.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Kuponê hilbijêrin",
    coupon_code: "Koda kuponê",
    add_coupon: "Kuponê zêde bikin",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Forma avokadoyê ne çalak e!",
    last_update: "Nûvekirina dawî:",
    step1:
      "1. Nav û hûrguliyên hilbera ku hûn dixwazin siparîş bikin binivîse û pêl bişkoka lê zêde bike.",
    title_plc: "Navê hilberê binivîse.",
    description_plc: "Ma we bêtir danasînên hilberê hene?",
    link_plc: "Girêdana we bi hilberê re heye?",
    image: "Wêne Hilber",
    image_msg: "Ger hewce be hûn dikarin wêneya hilberê bişînin.",
    add_item: "Tiştê zêde bikin",
    items_list: "Lîsteya hilberên daxwazkirî",
    currency_msg: "Divê hûn mîqdara vê fermanê bi vî diravî bidin.",
    step2:
      "2. Piştî lê zêdekirina hemî tiştên ku tê xwestin, li ser bişkoka daxwaza lêkolandina fermanê bikirtînin. Di vê qonaxê de, em ê fermanê binirxînin û we di derheqê bihayê de agahdar bikin. Bi tikandina li ser vê lînkê, hûn ê karibin lînka bihayê û dravdanê bibînin.",
    order_action: "Siparîşa qeydkirinê",
    show_all: "Hemî nîşan bide",
    show_accepted: "Tiştên pejirandî nîşan bide",
    last_orders: "Lîsteya fermanên weya dawî",
    pending_status: "di bin çavan de",
    check_now: "Fermana kontrol bikin",
    add_new_order: "Fermana Nû bikin",
    pay_online: "Serhêl bidin",
    pricing_not_completed_message:
      "Fermana we tê vekolîn kirin. Dê fermana we di demek nêzîk de were vekolîn û bihakirin û hûn ê karibin fermanê bidin.",

    select_address_message:
      "Ji kerema xwe navnîşana xwe binivîse, û paşê hûn dikarin fermanê bişînin.",

    delete_item_dialog: {
      title: "Tiştê ji selika kirînê derxînin",
      message: "Ma tu dixwazî vê babetê ji selikê jêbikî?",
      action: "Erê, jêbirin",
    },

    notifications: {
      order_success: "Fermana te bi serketî hate danîn.",
      delete_success: "Babetê jêbirin.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Ferman biafirîne",
    message:
      "Bi şopandina koda hilberê navnîşa hilberên ku hûn dixwazin bikirin biafirînin.",

    currency_msg: "Pereyê ku hûn dixwazin pê bidin.",
    order_action: "Diravdanî",
    add_new_order: "Emrê nû",
    continue_order: "Emrê xwe bidomînin",

    delete_item_dialog: {
      title: "Tiştê ji selika kirînê derxînin",
      message: "Ma tu dixwazî vê babetê ji selikê jêbikî?",
      action: "Erê, jêbirin",
    },
    notifications: {
      order_success: "Fermana te bi serketî hate danîn.",
      delete_success: "Babetê jêbirin.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Wêneyê wergirtina dravê barkirin.",
    upload_payment_receipt_done:
      "✔ We berê wêneyê meqbûzê bar kiriye, li benda pejirandina me bin. Heke hûn hewce ne ku biguherînin, hûn dikarin wêneyê berê bi yekî nû veguherînin.",
    public_form_title: "Agahdariya hesabê ji bo veguhestina pereyan",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "lîsteya To-do",
      message: "Sernavên xebata ku hûn dixwazin bikin diyar bikin û bikira bihêlin ka ew çiqas pêş ketiye.",
    },
    booking: {
      title: "Veqetandin / Veqetandin",
      message: "Ev ferman dê di demek diyarkirî de were pêvajo kirin, xerîdar heyama xwestî hilbijartiye, heke hûn dixwazin di heyama hilbijartî de guhartinan bikin, xerîdar agahdar bikin.",

      selected_checkin: "Hilbijartina check-in ji hêla xerîdar ve",
      selected_checkout: "Derketina hilbijartî ji hêla xerîdar ve",
      change_days_question:
        "Ma hûn hewce ne ku di rojên hilbijartî yên xerîdar de biguhezînin?",
      show_calendar: "Salnameya Fermanan nîşan bide",
    },
    pricing: {
      title: "Buhayê",
      message: "Hûn ji bo vê xizmetê çiqas heq dikin?",
    },
    subscription: {
      title: "Abonetî",
      message:
        "Hûn dikarin heyama abonetiyê bi kirîna vê karûbarê rojane hilbijêrin. Bila kiryar bizane ka hûn dixwazin nirxên xwerû yên ku we berê dane biguherînin.",
      duration: "Dema abonetiyê",
    },
    charge: {
      title: "Biha",
      message:
        "Te ji bo vê babetê xercek diyar kiriye. Hûn dikarin mîqdara xercê ji bo tiştê ku ji hêla xerîdar ve hatî kirîn biguhezînin.",
      charge: "Biha",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Li benda kontrolkirina gihîştinê ye...",
    no_access_message:
      "Mixabin, tu gihîştina dikana me tune.<br/> Ji kerema xwe bi me re têkilî daynin.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Parvekirina fermanê",
    title: "Vê fermanê bi yên din re parve bikin.",
    message:
      "Ew girêdanek ewledar e, tenê wê bi yên ku hûn dizanin re parve bikin. Her kes bi vê girêdanê dikare fermana we dubare bike û navnîşana hilbijartî bibîne. Ew ê di derheqê selika weya heyî de agahdarî hebe.",
    valid_period: "Ev girêdan dê piştî 48 demjimêran biqede.",
    import_order_action: "Fermanê bîne hundir",
    retrieve_dialog_title: "Fermana derveyî bistînin",
    address_included: "Tiştên selikê + Navnîşan parve bikin",
    address_excluded: "Tenê tiştên selikê parve bikin",
    shared_cart_title: "Selika we ya parvekirî",
    shared_cart_help: "Van hilberan binirxînin û dema ku hûn amade bin wan têxin selika xwe.",
    shared_cart_quantity: "Hejmar: {count}",
    shared_cart_action: "Têxe selika min",
    shared_cart_added: "Tişt li selika we hatin zêdekirin",
    shared_cart_add_failed: "Tişt nehatin zêdekirin. Ji kerema xwe dîsa biceribînin.",
    shared_cart_unavailable: "Ev girêdana selikê ne berdest e. Ji firoşgehê bixwazin ku girêdaneke nû ji we re bişîne.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Biha",
    inventory: "Embar",
    discount: "Kêmkirinî",
  },

  rating: {
    product_rating_message:
      "Vê hilberê ji 5 stêran {rate} nirxandiye û ji hêla {rate_count} kesan ve hatiye nirxand.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Lêkolîn!",
      same_tags_subtitle: "Tiştên têkildar ên balkêştir bibînin.",
      same_category_subtitle: "Di vê kategoriyê de bêtir tiştên balkêş bibînin.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Bi {product} re ferman bike",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Dikana {vendor} bibîne",
  },

  login: {
    welcome: "Bi xêr hatî",
  },


};
