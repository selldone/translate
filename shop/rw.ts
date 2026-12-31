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
    buy_in_store: "Gura mu iduka",
    buy_handoff: "Komeza ujye mu iduka urangize kugura.",
    open_image: "Fungura ifoto y'igicuruzwa",
    select_media: "Hitamo ifoto/videwo {number}",
    previous_media: "Ifoto/videwo ibanza",
    next_media: "Ifoto/videwo ikurikira",
    price_unavailable: "Igiciro ntikiboneka",
    price_unavailable_help: "Igiciro cy'ibyo wahisemo ntikiboneka. Fungura iduka urebe igiciro kiriho ubu.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Abakene cyane", "Abakene", "Bisanzwe", "Nibyiza", "Neza"],

  /** @see SFooterSection **/
  footer: {
    map: "Ikarita",
    email: "Imeri",
    phone: "Terefone",
    address: "Aderesi",

    copyright:
      "Gukoresha ibirimo gusa kubitari ubucuruzi kandi bijyanye ninkomoko (ihuza na {shop_title}). Uburenganzira bwose bwihariwe {shop_title}.",
    powered_by: "Byakozwe na",
    privacy: "Politiki y’ibanga",
    term_of_use: "Amategeko yo gukoresha",
    shop_app_setting: "Igenamiterere ryamaduka & GDPR",

    dialog_setting: {
      title: "Gura Porogaramu",
      app_list: "Urutonde rwa porogaramu",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Igurishwa",
    review_unit: "Isubiramo",
    not_original: "Ntabwo ari umwimerere",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Akayunguruzo",
    native: {
      title: "Kwinjira",
      message:
        "Iyi porogaramu isaba kubona amakuru yububiko bwa konte yawe. Ibi birimo kubona izina, nomero y'itumanaho, aderesi, imeri, amateka yo gutumiza, gutumiza no kohereza ibitekerezo kuriyi mangazini.",
      message_bold:
        "Witondere gukoresha porogaramu yububiko kugirango winjire mububiko.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Gutondekanya na",
    title_small: "Gutondekanya na ..",
    nothing: "Ntacyo",
    most_views: "Ibitekerezo byinshi",
    most_likes: "Bikunzwe cyane",
    most_recent: "Agashya",
    most_sell: "Kugurisha",
    cheapest: "Guhendutse",
    most_expensive: "Birahenze cyane",
    only_available: "Birashoboka",
    view_mode: {
      normal: "Bisanzwe",
      grid: "Urusobe",
      list: "Urutonde",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Impimbano",
    action: "Cyamunara",
    compare_limit: "Ibintu 10 bigarukira",
    compare_add: "Ongeraho Kugereranya",
    compare_be_in_list: "Mugereranije urutonde",

    type: "Ubwoko",
    brand: "Ikirango",
    category: "Icyiciro",
    discount: "Kugabanuka",
    track_price: "Kurikirana igiciro",
    waiting_for_auction: "Gutegereza cyamunara?",
    inform_auction: "Mbwira ibya cyamunara",
    return_in_days: "Garanti yo gusubiza mu minsi {days}",
    support24h7: "Shyigikira amasaha 24 iminsi 7",
    support_normal: "Inkunga y'amasaha y'akazi",
    original_guarantee: "Ingwate y'umwimerere",
    cod_payment: "Amafaranga yo kugoboka",

    pros: "Ibyiza",
    cons: "Ibibi",

    external_link: "Soma Ibikurikira",
    notifications: {
      congratulation: "Twishimiye",
      waiting_list_add_success:
        "Tuzakumenyesha mugihe iki gicuruzwa cyamunara.",
      waiting_list_delete_success: "Wasohotse kurutonde rwa cyamunara.",
    },

    offer_message: "Gura {min_quantity} Kubona {percent}% kubintu",
    up_to: "Kugeza kuri {per_order} x kuri buri cyegeranyo",
    get_free: "SHAKA KUBUNTU",
    get_off: "BONA IGABANYIRIZWA RYA {percent}%",
    select_a_vendor_message: "Nyamuneka hitamo umucuruzi.",
    product_description_header: "Kumenyekanisha {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Ingano izishyurwa · {count} {unit}",
    estimated_total: "Igiteranyo kigereranyijwe",
    enter_area: "Andika ubugari n'uburebure",
    enter_volume: "Andika ubugari, uburebure n'ubuhagarike",
    check_dimensions: "Reba ibipimo byaranzwe",
    minimum_size: "Ingano ntoya yishyurwa · {count} {unit}",
    invalid_dimension: "Andika {range} {unit}",
    min_dimension: "Nibura {min} {unit}",
    max_dimension: "Ntibirenze {max} {unit}",
    size_unavailable: "Iyi ngano irenze umubare uboneka. Reba ibipimo.",
    update_size: "Vugurura ingano mu igare",
    waiting_for_availability: "Gutegereza kuboneka",
    inform_me_when_available: "Kurindira ibi?",
    pay_buy: "Kwishura & Kugura",
    quantity: "Kubara",
    quantity_in_basket: "Ibintu biri mumagare",
    count_unit: "x",
    remove: "Kuraho",
    add_to_basket: "Ongera ku gare",
    buy: "Gura",
    subscribe_now: "Iyandikishe nonaha",
    unsubscribe: "Kwiyandikisha",
    select_a_subscription_plan: "Hitamo gahunda mbere!",
    manage_subscriptions: "Gucunga abiyandikishije",
    notifications: {
      inform_add_success: "Tuzakumenyesha igihe biboneka.",
      inform_remove_success: "Wakuwe kurutonde rwo gutegereza.",
    },
    zip_pin_input: "ZIP / PIN",
    zip_pin_not_available_msg: "Ntibiboneka muri aha hantu!",
    zip_pin_placeholder: "Hitamo kode ya ZIP/PIN...",
    sales_location: "Uragurira he?",
    sales_location_country: "Igihugu",
    sales_location_state: "Intara cyangwa akarere",
    sales_location_postal: "Kode ya ZIP cyangwa iy'iposita",
    sales_location_use: "Koresha aha hantu",
    sales_location_saved: "Ahantu hatoranyijwe",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Isubiramo",
    spec: "Kugaragara",
    comments: "Ibitekerezo",
    price: "Igiciro",
    rate: "Igipimo",
    comment: "Igitekerezo",
    warranty: "Garanti",
    return_policy: "Politiki yo kugaruka",
    guide: "Ubuyobozi",
    shipping: "Kohereza",
    related_products_title: "Ibicuruzwa bifitanye isano",
    related_categories_title: "Menya mu byegeranyo",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Tegeka Amateka",
      profile: "Umwirondoro wanjye",
      favorites: "Ibintu Ukunda",
      gift_cards: "Ikarita y'impano",
      return_requests: "Amabwiriza yasubijwe",
      basket: "Ikarita yo Guhaha",
    },
    user_menu: {
      my_shops: "Amaduka yanjye",
      go_to_admin: "Gucunga {shop_name}",
      exit_from: "Sohoka muri {shop_name}",
      logout_failed: "Ntibyashobotse gusohoka. Ongera ugerageze.",
      chips: "{chips} chip",
    },
    login_to_shop: "Injira mububiko",
    login_to_shop_short: "injira",
    item_in_basket_message: "{count} Iki kintu kiri mumagare yawe.",
    search_title: "Shakisha mububiko {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Igare",
    basket_is_empty: "Igare ryawe ririmo ubusa.",
    total_price: "Igiteranyo",
    view_basket: "Igare ryawe",
    more: "Ibindi ...",
    accept_and_pay: "Kugenzura",
    items: "Ingingo (s)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Yanze",
    table: {
      code: "Kode y'itegeko",
      reserved: "Itariki",
      delivery_state: "Imiterere yo gutanga",
      price: "Igiciro cyose",
      status: "Imiterere yo Kwishura",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Kode y'itegeko",
      items: "Ibintu",
      reserved: "Itariki",
      delivery_state: "Imiterere iheruka",
      price: "Igiciro cyose",
      status: "Imiterere yo Kwishura",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Ikarita y'Impano",
      comments: "Ibitekerezo",
      favorites: "Bikunzwe",
      return_requests: "Garuka",
      addresses: "Aderesi",
      profile: "umwirondoro",
      orders: "Amabwiriza",
      wallets: "Udufuka tw’amafaranga",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Udufuka twanjye tw’amafaranga",
    subtitle: "Niba wemerewe kandi porogaramu yo gusubizwa amafaranga ikaba ikora, igice cy’itegeko ryawe kizashyirwa mu gafuka kawe k’amafaranga. Ushobora gukoresha ayo mafaranga mu kugura ubutaha."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Amafaranga asigaye mu gafuka kanjye",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Tegeka",

    hero: {
      placed: "Ryakozwe {date}",
      items: "ikintu {count} | ibintu {count}",
      track: "Kurikirana ipaki",
      cancel_countdown: "Igihe gisigaye mbere y'uko iri tumiza rihagarikwa:",
      pay: { title: "Rangiza kwishyura", lead: "Itumiza ryawe ryabitswe. Ishyura ubu turyoherereze umugurisha." },
      review: { title: "Itumiza ryakiriwe", lead: "Umugurisha arimo gusuzuma itumiza ryawe kandi araryemeza vuba." },
      confirmed: { title: "Itumiza ryemejwe", lead: "Umugurisha yemeje itumiza ryawe kandi agiye gutangira kuritegura." },
      preparing: { title: "Itumiza ryawe riri gutegurwa", lead: "Umugurisha arimo gutegura itumiza ryawe." },
      sent: { title: "Riri mu nzira rikugana", lead: "Itumiza ryawe ryoherejwe. Rikurikirane ukoresheje amakuru yo gukurikirana ari hepfo." },
      pickup: { title: "Riteguye ko urifata", lead: "Itumiza ryawe rigutegereje aho gufatira." },
      pickup_action: "Amakuru y'aho gufatira",
      delivered: {
        title: "Ryakugejejweho",
        lead: "Itumiza ryawe ryarangiye. Urakoze kugura.",
        lead_dated: "Itumiza ryawe ryakugejejweho ku {date}.",
        lead_return: "Ibintu byemerewe gusubizwa bishobora gusubizwa kugeza ku {date}.",
      },
      cancelled: { title: "Itumiza ryahagaritswe", lead: "Iri tumiza ryahagaritswe." },
    },

    credit_notes: {
      title: "Inyandiko zo gusubizwa amafaranga",
      invoice: "Inyemezabuguzi y'umwimerere",
      issued: "Yatanzwe {date}",
      full: "Gusubizwa amafaranga yose",
      partial: "Gusubizwa igice cy'amafaranga",
      preview: "Reba PDF",
      preview_named: "Reba PDF y'inyandiko yo gusubizwa amafaranga {number}",
      download: "Kuramo PDF",
      download_named: "Kuramo PDF y'inyandiko yo gusubizwa amafaranga {number}",
      unavailable: "Inyandiko zo gusubizwa amafaranga ntizashoboye gufunguka.",
      denied: "Inyandiko zo gusubizwa amafaranga ntiziboneka ukoresheje ubu buryo bwo kugera kuri iri tumiza.",
      pdf_unavailable: "Iyi PDF ntiyashoboye gufunguka. Ongera ugerageze.",
      retry: "Ongera ugerageze",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Kwishura",
      payment_waiting: "Gutegereza ubwishyu",
      payment_completed: "Yishyuwe",
      table: {
        title: "Umutwe",
        amount: "Umubare",
        description: "Ibisobanuro",
      },
      total_payment: "Amafaranga yishyuwe",
      discount: "Kugabanuka",
      discount_code: "Kode yo kugabanya",
      delivery_fee: "Igiciro cyo kohereza",
      delivery_fee_after: "Nta bicuruzwa byatanzwe",

      total_price: "Igiciro cyose",
      total_items_discount: "Ibintu Kugabanuka",
      total_price_after_offers: "Igiteranyo nyuma yo gusaba ibyifuzo",
      total_order_price_before_tax: "Imbere yumusoro Igiciro cyose",

      buyer_payment: "Amafaranga yo kugura",

      payment_is_in_require_capture_message:
        "Twakiriye ubwishyu bwawe, ariko ntiburaremezwa burundu.",
      settle_the_earlier_bill_first: "Banza wishyure fagitire ya mbere!",
      total: "Igiteranyo",
      invoice_pdf: "Kuramo inyemezabuguzi (PDF)",
      details: "Amakuru y'ubwishyu",
      subscribed: "Ifatabuguzi rirakora",
      unsubscribed: "Ifatabuguzi ryahagaritswe",
      not_paid_yet: "Ntibirishyurwa",
      cash_review_pending: "Ubwishyu bw’amafaranga mu ntoki burimo kugenzurwa",
      by_subscription: "Binyuze mu ifatabuguzi",
      portal: "Cunga ifatabuguzi",
      portal_note: "Amateka y'ubwishyu, amafatabuguzi ariho n'uburyo bwo kwishyura bwabitswe.",
    },
    billing: {
      title: "Amakuru yo kwishyuza",
      tax_id: "Nomero y'umusoro",
    },
    chat: {
      empty: "Ufite ikibazo kuri iri tumiza? Andikira umugurisha hano.",
      placeholder: "Andikira umugurisha ubutumwa",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Umukiriya ntiyaje",
      your_timezone: "Akarere k’igihe kawe",
      provider_time: "Isaha y’utanga serivisi",
      add_to_calendar: "Ongera kuri kalendari",
      appointment_reminder: "Nyoherereza imeri isaha imwe mbere y’igihe cyagenwe",
      title: "Aho serivisi igeze",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Ibisabwa byo gusubiza",
    },
    files: {
      scan_note: "Suzuma dosiye wakuyemo ukoresheje antivirusi mbere yo kuzifungura.",
      count: "dosiye {count} | dosiye {count}",
      contact: "Vugana n’iduka",
      paused: "Gukuramo dosiye byahagaritswe.",
      paused_until: "Gukuramo dosiye byahagaritswe kugeza ku {date}.",
      paused_note: "Dosiye yawe irabitswe neza kandi itumiza ryawe riguma muri konti yawe. Vugana n’iduka.",
      paused_until_note: "Umubare wo gukuramo dosiye w’iduka warangiye ubu. Dosiye yawe irabitswe neza kandi itumiza ryawe riguma muri konti yawe. Vugana n’iduka niba ukeneye dosiye mbere yaho.",
      paused_list_note: "Vugana n’iduka niba ukeneye dosiye mbere yaho.",
      gone: "Iyi dosiye ntikiboneka.",
      gone_note: "Vugana n’iduka. Itumiza ryawe n’inyemezabwishyu yaryo biguma muri konti yawe.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Kwisubiraho ku itumiza",
      withdrawn: "Wisubiyeho kuri iri tumiza.",
      until: "Ushobora kwisubiraho kuri iri tumiza kugeza ku {date}.",
      expired: "Igihe cyo kwisubiraho kuri iri tumiza cyarangiye.",
      expired_on: "Igihe cyo kwisubiraho kuri iri tumiza cyarangiye ku {date}.",
      no_auto_refund:
        "Gusubizwa amafaranga mu buryo bwikora ntibikorwa kuri ubu buryo bwo kwishyura. Vugana n'umugurisha.",
      action: "Isubireho ku itumiza",
      confirm_title: "Emeza kwisubiraho ku itumiza",
      confirm_message:
        "Iki gikorwa gisaba ko usubizwa amafaranga yose wishyuye mu buryo bwikora. Niba itumiza ritaroherezwa, rizahagarikwa mu buryo bwikora.",
      confirm_check:
        "Ndemeza ko nshaka kwisubiraho kuri iri tumiza no gusaba gusubizwa amafaranga yose.",
      confirm_action: "Emeza kwisubiraho",
      submitted: "Icyifuzo cyo kwisubiraho ku itumiza cyoherejwe.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Gutanga",
      subtitle: "Ibisobanuro byabaguzi",
      confirm_received_action: "Emeza ibicuruzwa byakiriwe",
      confirm_received_info:
        "Kanda buto yo kwemeza niba wakiriye itegeko. Nibikenewe, uzashobora kohereza niba wakiriye ibyemezo.",
      confirm_title: "Itumiza ryawe ryakugezeho?",
      confirm_pickup_title: "Wafashe itumiza ryawe?",
      confirm_auto: "Bitabaye ibyo, rizarangira ubwaryo {when}.",
      Recipient: "Uwakiriye",
      bill: "Inyemezabuguzi",
      name: "Izina",
      tel: "Terefone",
      email: "Imeri",
      country: "Igihugu",
      state: "Leta",
      city: "Umujyi",
      address: "Aderesi",
      building_no: "Inomero yo kubaka",
      unit_no: "Inomero yumubare",
      postal_code: "Inyandiko y'iposita",
      description: "Ibisobanuro",
      order_delivered: "Icyemezo cyatanzwe.",
      delivery_time: "Igihe cyo gutanga",
      tracking_code: "Kode yo gukurikirana",
      tracking_url: "Gukurikirana URL",
      copy: "Koporora",
      copied: "Byakoporowe",
      track_carrier: "Kurikirana ku rubuga rw'ikigo cy'ubwikorezi",
      delivered_on: "Ryakugejejweho {date}.",
      picked_up_on: "Ryafashwe {date}.",
      cancelled_before_ship:
        "Iri tumiza ryahagaritswe mbere y'uko ryoherezwa. Nta kintu kizakugezwaho.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Amakuru y'ibyoherejwe",
        pickup_title: "Amakuru yo gufata",
        carrier: "Ryoherejwe na",
        service: "Serivisi yo kohereza",
        courier: "Intumwa y'iduka",
        store: "Kugezwaho n'iduka",
        call_courier: "Hamagara intumwa",
        waiting: "Amakuru yo gukurikirana azagaragara hano itumiza nirimara koherezwa.",
        waiting_pickup:
          "Uzabona hano igihe itumiza ryawe riteguye ko urifata.",
        placed: "Itumiza ryakozwe",
        scheduled: "Igihe ikigo cy'ubwikorezi kizafatira ipaki cyateganyijwe",
        sent_service: "Ryashyikirijwe {carrier}",
        sent_courier: "Ryashyikirijwe intumwa",
        sent_store: "Ryoherejwe na {seller}",
        ready: "Riteguye gufatwa",
        ready_note: "Itumiza ryawe rigutegereje aho gufatira.",
        transit: "Riri mu nzira",
        transit_service:
          "Ipaki yawe itwawe na {carrier}. Amakuru mashya y'ikigo cy'ubwikorezi azagaragara hano.",
        transit_courier: "Itumiza ryawe riri mu nzira rizanwa na {carrier}.",
        transit_store:
          "Iri tumiza rikugezwaho na {seller} ubwaryo. Ubu buryo ntibushobora gukurikiranwa ako kanya.",
        scan: "Amakuru y'ikigo cy'ubwikorezi",
        cod_paid: "Amafaranga yakiriwe igihe ryagezwaga",
        delivered: "Ryagejejwe",
        delivered_note: "Ryashyikirijwe uwakira",
        picked_up: "Ryafashwe",
        picked_up_note: "Ryafatiwe aho gufatira",
        returned: "Ryasubijwe umugurisha",
        returned_note: "Ipaki yasubijwe inyuma ntiyakugeraho.",
        canceled: "Kohereza byahagaritswe",
        canceled_note: "Umugurisha cyangwa ikigo cy'ubwikorezi yahagaritse kohereza iyi paki.",
        next_delivery: "Kugezwaho",
        next_pickup: "Gufata",
      },

      notifications: {
        confirm_delivery: "Ibicuruzwa byawe byemejwe.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Ingwate yumwimerere wibicuruzwa",
      return: "Garuka",
      return_item: "Subiza igicuruzwa",
      customized: "Cyatunganyijwe ku bwawe",
      waiting_confirm: "Dutegereje ko umugurisha yemeza iki gicuruzwa",
      returnable_until: "Gishobora gusubizwa kugeza ku {date}",
      return_requested: "Gusubiza byasabwe",
      view_request: "Reba icyifuzo",
      table: {
        product: "izina RY'IGICURUZWA",
        count: "Kubara",
        unit_price: "Igiciro",
        total_price: "Igiciro cyose",
        discount: "Kugabanuka",
        final_price: "Igiciro cyanyuma",
        returned: "Yagarutse",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Garuka",
    count_input: "Umubare wibintu byagarutsweho",
    count_input_message: "Urasubiza ibintu bingahe?",
    reason_input: "Impamvu yo kugaruka",
    reason_input_message: "Hitamo impamvu yo gusubiza iki kintu.",
    note_input: "Ibisobanuro",
    note_input_hint: "Sobanura impamvu yo kugaruka ..",
    note_input_message:
      "Sobanura impamvu yo gusubiza iki kintu niba bikenewe.",
    media_message:
      "Urashobora kohereza amashusho, amajwi cyangwa videwo yibicuruzwa hano kugirango ubone inkunga nziza kubicuruzwa byamakuru. Guhitamo dosiye bizahita byohereza kandi byemeze.",
    video: "Videwo",
    voice: "Ijwi",
    add_action: "Kohereza icyifuzo cyo kugaruka",
    notifications: "Icyifuzo cyawe cyo kugaruka cyanditswe neza.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Tegeka",
    info: {
      title: "Kugura ibicuruzwa bifatika",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Amakuru Yanjye bwite",
    name: "Izina",
    email: "Imeri",
    tel: "Telefoni",
    identity: "Kwemeza",
    success_kyc: "KYC",
    no_kyc: "Nta KYC",
    club: "Urwego rwabakoresha",
    subscription: "Kwiyandikisha Amakuru",
    leave_shop: "Kureka ububiko hanyuma ukureho urwego rwabakiriya bose",
    leave_shop_action: "Kureka iduka",
    edit_personal_info: "Hindura amakuru yihariye",
    leave_dialog: {
      title: "Kureka iduka",
      message:
        "Kutiyandikisha kuriyi mangazini ntibisiba amakuru yawe hamwe nibisobanuro.",
      action: "Genda",
    },
    notifications: {
      leave_success: "Kureka iduka",
    },
    club_table: {
      discount: "Kugabanuka",
      limit: "Imipaka",
      currency: "Ifaranga",
      free_shipping: "Kohereza kubuntu",
    },

    my_profile: {
      title: "Umwirondoro wanjye",
      subtitle: "Aya ni amakuru y’umwirondoro wanjye nk’umukiriya w’iduka.",
      edit_action: "Hindura umwirondoro"
    },
    subscribe_status: {
      subscribed: "Niyandikishije kwakira amakuru mashya n’amatangazo yo kwamamaza kuri imeli.",
      unsubscribed: "Ntiyandikishije kwakira amakuru cyangwa amatangazo yo kwamamaza kuri imeli."
    },
    my_club: {
      subtitle: "Urwego rwanjye rwa klabu n’inyungu zarwo."
    },
    kyc: {
      subtitle: "Aya ni amakuru yanjye y’irangamimerere mpuzamahanga."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Amafaranga y’ibanze yo kubika umwanya",
    deposit_preview: {
      now: "Ishyura mbere ubu",
      confirms: "Umugurisha aremeza",
      manual: "Amafaranga ntakurwaho ku buryo bwikora",
      later: "Ishyura bimaze kwemezwa",
      note: "Amafaranga wishyuye mbere avanwa ku giciro cyose. Ishyura asigaye ku rupapuro rw’ibyo watumije.",
      refunds: "Gusubizwa amafaranga wishyuye mbere",
      rate: "{percent}% by’amafaranga wishyuye mbere",
      kept: "Umugurisha asigarana",
    },
    service_balance: "Asigaye nyuma y’uko umucuruzi abyemeje",
    service_cancel_refund: "Amafaranga usubizwa iyo uhagaritse",
    service_no_show_refund: "Amafaranga usubizwa iyo utaje",
    service_other_refund: "Andi mafaranga yose wishyuye arasubizwa uko yakabaye.",
    service_deposit_separate: "Saba serivisi zisaba kwishyura mbere mu cyiciro cyazo.",
    vendor_service_contact_notice: "Abacuruzi bashinzwe iri tumiza bashobora kubona aderesi ya imeri yawe n’izina cyangwa nimero ya telefoni wanditse.",
    order_summary: "Incamake y'itumiza",
    bill_unavailable: "Ntitwashoboye kubara igiteranyo cyawe.",
    retry_bill: "Ongera ugerageze",
    title: "Ikarita yo Guhaha",
    total_price: "Umubare wose",
    shipping: "Igiciro cyo kohereza",
    free_shipping: "Kohereza kubuntu",
    shipping_not_pay: "Ntabwo arimo",
    total_discount: "Igabanywa ryose",
    customer_club: "Umunyamuryango wa Club",
    customer_club_discount: "Kugabanuka kw'abanyamuryango",
    final_price: "Ubwishyu bwa nyuma",
    lead_time: "Igihe cyo kwitegura",
    lead_time_unit: "Isaha",
    receive_time: "Igihe cyo gutanga",
    select_time: "Hitamo Igihe cyo Gutanga",
    no_select_time: "Vuba bishoboka",
    transportation_type: "Ubwoko bwo kohereza",
    days_input: "Iminsi yo gutanga",
    days_input_label: "Iminsi",
    days_input_no_data: "Hitamo byibuze umunsi umwe",
    time_input: "Igihe cyo gutanga",
    time_input_label: "Gutanga kuri",
    time_input_label_no_data: "Hitamo byibuze umwanya umwe",
    support_cod: "Amafaranga yatanzwe",
    not_support_cod: "Ntushobora kwishyura mu karere!",
    final_confirm_action: "Icyemezo cya nyuma",
    pay_and_complete_action: "Iyishyure nonaha",
    pre_confirm_service: "Tanga icyifuzo",
    cross_selling_discount: "Igabanywa ry'ikusanyamakuru",

    errors: {
      no_address: "Hitamo adresse ushaka ko itegeko ryawe ryoherezwa.",
      no_phone: "Injiza numero yo guhuza kugirango uhuze kwakira ibicuruzwa.",
      select_billing_country: "Hitamo igihugu cyishyuriraho",
      select_billing_state: "Hitamo akarere ka misoro",
    },
    same_billing_address: "Amakuru yo kwishyuza kimwe namakuru yakiriye",
    invoice_recipient: "Uhabwa inyemezabuguzi",
    same_billing_address_desc:
      "Aderesi yo kwishyuza ni kimwe na aderesi yoherejwe.",
    custom_billing_info: "Amakuru atandukanye yo kwishyuza",
    custom_billing_info_desc:
      "Urashobora kwinjiza numero yawe ya TAX hanyuma ugashyiraho aderesi itandukanye yo kwishyuza.",
    basket_empty: "Igitebo kirimo ubusa",
    browse_products: "Komeza guhaha",
    extra_shipping_count: "Uzakira {count} paki.",
    select_location_error:
      "Shakisha aho wakiriye ibyoherejwe ku ikarita hanyuma ukande ku kimenyetso kiri hagati yikarita kugirango umenye aderesi nyayo yuwahawe.",

    billing_business_desc: "Ni konti yubucuruzi ifite nimero ya TAX.",
    billing_personal_desc: "Ni konte yawe.",
    business_vat: {
      enter_details: "Andika amakuru yo kwishyuza",
      street_address: "Aderesi y'umuhanda",
      number_hint: "Kugira ngo TVA y'Ubumwe bw'u Burayi igenzurwe, tangiza nomero inyuguti z'igihugu.",
      verification_details:
        "Kugenzura byohereza nomero yawe ya TVA n'amakuru y'ubucuruzi bwawe kuri Sisitemu yo Guhanahana Amakuru ya TVA y'Ubumwe bw'u Burayi (VIES).",
      verify: "Genzura nomero ya TVA",
      complete_details: "Andika izina ry'ubucuruzi bwawe ryanditswe n'aderesi yuzuye yo kwishyuza kugira ngo ugenzure.",
      verified: "Nomero ya TVA n'amakuru y'ubucuruzi byagenzuwe. Amategeko asanzwe y'umusoro akurikizwa kuri iri tumiza.",
      reverse_charge: "TVA yagenzuwe. Ku bintu byemerewe muri iri tumiza, umuguzi ni we wiyishyurira TVA (reverse charge).",
      invalid: "Nomero ya TVA ntiyashoboye kwemezwa. Reba nomero n'igihugu. Amategeko asanzwe y'umusoro arakurikizwa.",
      unavailable: "Kugenzura TVA ntibiboneka by'agateganyo. Amategeko asanzwe y'umusoro arakurikizwa.",
      identity_unconfirmed: "VIES ntiyashoboye kwemeza aya makuru y'ubucuruzi. Reba izina n'aderesi wanditse. Amategeko asanzwe y'umusoro arakurikizwa.",
      not_eligible: "Iri tumiza ntiryemerewe kugenzurwa TVA y'Ubumwe bw'u Burayi. Amategeko asanzwe y'umusoro arakurikizwa.",
      save_failed: "Impinduka z'amakuru yo kwishyuza ntizashoboye kubikwa.",
      retry_save: "Ongera ugerageze kubika",
    },
    removed_items: {
      title: "Ntibiri muri iri tumiza",
      hint: "Uracyashobora kugura ibindi bisigaye mu igare ryawe. Niba aho uherereye cyangwa aderesi yawe atari byo, bikosore maze icyo kintu kigaruke mu igare.",
    },

    no_billing_title: "Nta fagitire",
    no_billing_desc: "Kureka aderesi yubusa.",

    can_pay_cod_message:"Ushobora kwishyura iri tegeko mu mafaranga igihe rigeze.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Isaha",
    count_input: "Kubara",
    edit_add_ons: "Hindura inyongera",

    price_changed: "Igiciro cyarahindutse. igiciro gishya:",
    offer: "Kubona {count} x ikintu kuri {percent}%",
    offer_free: "Kubona {count} x kubuntu",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Aderesi zanjye",
    subtitle:"Reba aderesi wabitse hano, kandi wongere nshya mu buryo bworoshye.",
    new_action: "Aderesi nshya",
    receiver: "Uwakiriye",
    address: "Aderesi",
    building_no: "icyapa",
    building_unit: "igice",
    postcode: "Inyandiko y'iposita",
    tel: "Telefoni",
    description: "Icyitonderwa",

    map: {
      title: "Aderesi zanjye",
      confirm: "Kwiyandikisha",
      address_type: "Aderesi",
      receptor_type: "Uwakiriye",
    },
    add_dialog: {
      title: "Izina Rishya rya Aderesi",
      message: "Injira umutwe wa aderesi nshya.",
      address_name_input: "Aderesi (bisabwa)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Garuka ibyifuzo",
    subtitle:"Reba ibyifuzo byawe byo gusubiza hano. Ku bicuruzwa bifite politiki yo gusubiza, ushobora gutanga icyifuzo cyo gusubiza ku rupapuro rw’itegeko.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Urutonde",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Ibitekerezo byanjye",
    first_post: "Inyandiko ya mbere",
    last_edit: "Guhindura bwa nyuma",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Ikarita Yimpano",
    add_action: "Ongeraho ikarita",
    add_card_dialog: {
      title: "Ongeraho Ikarita Yimpano",
      message:
        "Injiza nimero yikarita na kode yumutekano. Ikarita yimpano izongerwa kuri konte yawe.",
      card_number_input: "Inomero y'amakarita",
      info: "Icyitonderwa: Mugihe ugura mububiko, uzerekwa uburyo bwo kwishyura hamwe namakarita yimpano. Muguhitamo ubu buryo, ingano yimishahara yawe izakurwa kumafaranga yatumijwe.",
      add_action: "Kwiyandikisha Ikarita",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Gereranya Ibicuruzwa",
    action_button: "Gereranya",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Nta bicuruzwa byongewe kurutonde rwo kugereranya.",
      price: "Igiciro",
      type: "Ubwoko",
      brand: "Ikirango",
      warranty: "Garanti",
      variants_comparison: "Gereranya ibicuruzwa",
      spec: "Ibisobanuro bya tekiniki",
      pros: "Ibyiza",
      cons: "Ibibi",
      user_review: "Abakoresha ibitekerezo",
      rating: "Urutonde",
      rating_count: "Umubare w'isubiramo",
      info: "Urashobora gusangira imbonerahamwe yo kugereranya ibicuruzwa ninshuti zawe wohereje umurongo ukurikira, cyangwa ukabigeraho nyuma ubitse iyi link.",
      copy_action: "Gukoporora Ihuza",
      check_list: ["Yego", "Ifite"],
      cross_list: ["Oya", "Ntabwo"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Gusa umwimerere",
    only_has_discount: "Gusa yagabanijwe",
    price_range: "Urutonde rwibiciro",
    brands: "Ikirango",
    main_shop_page: "Bika urupapuro nyamukuru",
    home: "Murugo",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Nshuti {user}, Waguze iki gicuruzwa. Utekereza iki kuri iki gicuruzwa?",
    notification: {
      title: "Twishimiye",
      message: "Igitekerezo cyawe cyaranditswe.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blogu",
    add_new_blog: "Blogu nshya",
    popular: "Bikunzwe",
    topics: "Ingingo",
    suggestions: "Ibyifuzo",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Ibyerekeye twe",
    terms: "Amategeko yo gukoresha",
    privacy: "Politiki y’ibanga",
    contact_us: "Twandikire",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Twandikire",
    name: "Izina",
    email: "Imeri",
    phone: "Terefone",
    message: "Ubutumwa",
    notifications: {
      success: "Ubutumwa bwawe bwoherejwe.",
    },
    submitted_title: "Urakoze kutugeraho!",
    submitted_message:
      "Twishimiye umwanya wawe wo kutwandikira. Ubutumwa bwawe bwakiriwe kandi itsinda ryacu ririmo kubisuzuma. Tuzasubiza vuba bishoboka, kandi turabashimira kwihangana muri iki gihe. Inyungu zawe n'ibitekerezo byawe ni ingenzi kuri twe, kandi twiyemeje kuguha inkunga nziza ishoboka.",
  },
  store_chat: {
    title: "Ikiganiro",
    open_chat: "Tuganire",
    close: "Funga ikiganiro",
    write: "Andika ubutumwa",
    photo: "Ongeraho ifoto",
    photo_sign_in: "Injira kugira ngo wongereho ifoto",
    photo_invalid: "Hitamo ifoto ya PNG, JPEG cyangwa WebP itarengeje 5 MB.",
    photo_label: "Ifoto",
    remove_photo: "Kuraho ifoto",
    emoji: "Emoji",
    hello: "Muraho {name},",
    hello_guest: "Muraho,",
    help: "twagufasha dute?",
    open: "Ubu harafunguye",
    open_until: "Ubu harafunguye, kugeza {time}",
    closed: "Ubu harafunze",
    closed_until: "Harafunze, hazafungurwa {time}",
    back_at: "Tuzagaruka {time}",
    day_time: "{day} saa {time}",
    answer_minutes: "Akenshi dusubiza mu minota mike",
    answer_hours: "Akenshi dusubiza mu isaha imwe | Akenshi dusubiza mu masaha {count}",
    answer_days: "Akenshi dusubiza mu munsi umwe | Akenshi dusubiza mu minsi {count}",
    answer_morning: "Tuzasubiza mu gitondo",
    answer_open: "Tuzasubiza nitwongera gufungura",
    team: "{names} ni we usubiza hano | {names} ni bo basubiza hano",
    answered: "{name} yagusubije",
    typing: "Arimo kwandika…",
    from: "{name} wo muri {shop}",
    about: "Ibyerekeye {name}",
    this_product: "Iki gicuruzwa",
    order: "Itumiza {code}",
    quick: "Ibisubizo byihuse",
    conversations: "Ibiganiro byawe",
    sign_in: "Injira",
    sign_in_help: "Reba ibiganiro byawe n'ibyo watumije",
    fresh: "Ikiganiro gishya",
    start: "Tangira ikiganiro gishya",
    end: "Soza ikiganiro",
    ended: "Ikiganiro cyarangiye {day}",
    rate: "Twitwaye dute?",
    rate_help: "{name} n'itsinda bazabona amanota utanze.",
    rate_help_team: "Itsinda ryacu rizabona amanota utanze.",
    thanks: "Murakoze!",
    rate_1: "Bibi",
    rate_2: "Ntibihagije",
    rate_3: "Biraringaniye",
    rate_4: "Byiza",
    rate_5: "Byiza cyane",
    where: "Twagusubiza he?",
    where_help: "Igisubizo cyacu kiza hano no kuri imeyili.",
    name: "Izina ryawe",
    send_message: "Ohereza ubutumwa",
    sent_title: "Ubutumwa bwoherejwe",
    away: "Ubu twafunze. Igisubizo cyacu kizaza no kuri imeyili.",
    away_until: "Ubu twafunze, tuzafungura {time}. Igisubizo cyacu kizaza no kuri imeyili.",
    sent: "Byoherejwe",
    not_sent: "Ntibyoherejwe",
    retry: "Ongera ugerageze",
    copy_code: "Koporora kode",
    off: "igabanyirizwa",
    use_in_cart: "Koresha mu igare",
    used: "Yakoreshejwe mu igare ryawe",
    cart_empty: "Banza wongere ikintu mu igare ryawe, hanyuma ukoreshe iyi kode.",
    from_price: "Uhereye kuri {price}",
    up_to: "Kugeza kuri {price}",
    until: "kugeza {date}",
    gift_card: "Ikarita y'Impano",
    gift_added: "Byongewe kuri konti yawe",
    gift_cards: "Reba amakarita yanjye y'impano",
    in_cart: "Mu igare ryawe",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Kwemeza Kwishura",
      payment_success: "Kwishura birarangiye.",
      buy_title: "Gura",
      pay_by_giftcards: "Ibicuruzwa byawe byishyuwe ikarita yimpano.",
      free_order: "Ibicuruzwa byawe ni ubuntu.",
      pay_by_cod: "Ibicuruzwa byawe byongeweho nkamafaranga kubitangwa.",
      pay_by_dir:
        "Ibicuruzwa byawe byongeweho neza. Noneho urashobora kwishyura ukoresheje amafaranga yoherejwe hanyuma ugashyiraho inyemezabwishyu kurupapuro.",
      pay_title: "Kwishura",
      qr_code_payment: "Kwishura QR code ya aderesi yashizweho.",
      connecting_to_online_gateway: "Kwihuza kumurongo wo kwishyura.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Igumye ku ntangiriro",
    title_between_start_end: "Yagumye ku mperuka",
    title_after_end: "Byarangiye",
    title_no_start_end: "Nta gihe cyagenwe!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Urashobora kwakira impano imwe kuri buri cyegeranyo.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Hitamo kuponi",
    coupon_code: "Kode ya kuponi",
    add_coupon: "Ongeraho kuponi",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Ifishi ya avoka ntabwo ishoboye!",
    last_update: "Amakuru agezweho:",
    step1:
      "1. Andika izina nibisobanuro byibicuruzwa ushaka gutumiza hanyuma ukande buto.",
    title_plc: "Injiza izina ryibicuruzwa.",
    description_plc: "Ufite ibisobanuro byinshi byibicuruzwa?",
    link_plc: "Ufite aho uhurira nibicuruzwa?",
    image: "Ishusho y'ibicuruzwa",
    image_msg: "Urashobora kohereza ibicuruzwa kubishusho nibikenewe.",
    add_item: "Ongeraho ikintu",
    items_list: "Urutonde rwibicuruzwa byasabwe",
    currency_msg: "Ugomba kwishyura umubare w'iri teka hamwe n'ifaranga.",
    step2:
      "2. Nyuma yo kongeramo ibintu byose wifuza, kanda kuri bouton isubiramo. Kuri iki cyiciro, tuzasubiramo ibyateganijwe hanyuma tubamenyeshe igiciro. Ukanze kuriyi link, uzashobora kubona igiciro no kwishyura.",
    order_action: "Tegeka kwiyandikisha",
    show_all: "Erekana Byose",
    show_accepted: "Erekana Ibintu Byemejwe",
    last_orders: "Urutonde rwibintu uherutse",
    pending_status: "kiri gusubirwamo",
    check_now: "Reba gahunda",
    add_new_order: "Kora gahunda nshya",
    pay_online: "Kwishura kumurongo",
    pricing_not_completed_message:
      "Ibicuruzwa byawe birasubirwamo. Ibicuruzwa byawe bizasubirwamo kandi bishyirwe vuba kandi uzashobora kwishyura ibicuruzwa.",

    select_address_message:
      "Nyamuneka andika aderesi yawe, hanyuma urashobora gutanga itegeko.",

    delete_item_dialog: {
      title: "Kuraho ikintu mumagare",
      message: "Urashaka gusiba iki kintu mumagare?",
      action: "Yego, gusiba",
    },

    notifications: {
      order_success: "Ibicuruzwa byawe byashyizwe neza.",
      delete_success: "Ikintu cyasibwe.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Gutegeka kurema",
    message:
      "Kora urutonde rwibicuruzwa ushaka kugura ukoresheje skaneri yibicuruzwa.",

    currency_msg: "Ifaranga ushaka kwishyura hamwe.",
    order_action: "Kwishura",
    add_new_order: "Urutonde rushya",
    continue_order: "Komeza gahunda",

    delete_item_dialog: {
      title: "Kuraho ikintu mumagare",
      message: "Urashaka gusiba iki kintu mumagare?",
      action: "Yego, gusiba",
    },
    notifications: {
      order_success: "Ibicuruzwa byawe byashyizwe neza.",
      delete_success: "Ikintu cyasibwe.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Kuramo ishusho yinyemezabwishyu.",
    upload_payment_receipt_done:
      "Already Mumaze kohereza ishusho yinyemezabwishyu, tegereza ibyemezo byacu. Niba ukeneye guhindura, urashobora gusimbuza ishusho yabanjirije iyindi nshya.",
    public_form_title: "Amakuru ya konte yo kohereza amafaranga",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Urutonde rwo gukora",
      message: "Kugaragaza imitwe yumurimo ushaka gukora hanyuma umenyeshe umuguzi aho igeze.",
    },
    booking: {
      title: "Kwiyandikisha / Kubika",
      message: "Iri teka rizatunganywa mugihe cyagenwe, umukiriya yahisemo igihe cyifuzwa, niba ushaka kugira icyo uhindura mugihe cyatoranijwe, menyesha abakiriya.",

      selected_checkin: "Byahiswemo-by-umukiriya",
      selected_checkout: "Guhitamo kugenzura kubakiriya",
      change_days_question:
        "Ukeneye guhinduka mugihe cyumukiriya watoranijwe?",
      show_calendar: "Erekana Kalendari y'Amabwiriza",
    },
    pricing: {
      title: "Igiciro",
      message: "Ni bangahe wishyura kuriyi serivisi?",
    },
    subscription: {
      title: "Kwiyandikisha",
      message:
        "Urashobora guhitamo igihe cyo kwiyandikisha mugura iyi serivisi burimunsi. Menyesha umuguzi niba ushaka guhindura indangagaciro usanzwe winjiyemo.",
      duration: "Igihe cyo kwiyandikisha",
    },
    charge: {
      title: "Kwishyuza",
      message:
        "Werekanye amafaranga kuri iki kintu. Urashobora guhindura amafaranga yishyurwa kubintu byaguzwe nabakiriya.",
      charge: "Kwishyuza",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Gutegereza kugenzura kwinjira ...",
    no_access_message:
      "Kubwamahirwe, ntabwo ushobora kubona ububiko bwacu.<br/> Nyamuneka twandikire.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Kugabana gahunda",
    title: "Sangira n'abandi gahunda.",
    message:
      "Numuhuza wizewe, gusa ubisangire nabari uzi. Umuntu wese ufite iyi link arashobora kwigana ibyo wateguye akareba adresse yatoranijwe. Bizaba bikubiyemo amakuru yerekeye igare ryawe.",
    valid_period: "Ihuza rizarangira nyuma yamasaha 48.",
    import_order_action: "Gutumiza mu mahanga",
    retrieve_dialog_title: "Kuramo gahunda yo hanze",
    address_included: "Sangira ibintu by'agaseke + Aderesi",
    address_excluded: "Sangira gusa ibitebo",
    shared_cart_title: "Igare wasangijwe",
    shared_cart_help: "Suzuma ibi bicuruzwa maze ubyongere mu igare ryawe igihe witeguye.",
    shared_cart_quantity: "Umubare: {count}",
    shared_cart_action: "Ongera mu igare ryanjye",
    shared_cart_added: "Ibintu byongewe mu igare ryawe",
    shared_cart_add_failed: "Ibintu ntibyashoboye kongerwamo. Ongera ugerageze.",
    shared_cart_unavailable: "Iri huza ry'igare ntiriboneka. Saba iduka rikoherereze irindi huza rishya.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Ibiciro",
    inventory: "Ibarura",
    discount: "Kugabanuka",
  },

  rating: {
    product_rating_message:
      "Iki gicuruzwa cyakiriye igipimo cya {rate} ku nyenyeri 5 kandi cyagenwe n {rate_count} abantu.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Shakisha!",
      same_tags_subtitle: "Shakisha ibintu bitangaje bijyanye.",
      same_category_subtitle: "Shakisha ibintu bitangaje muri iki cyiciro.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Tegeka {product} hamwe na",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Reba iduka rya {vendor}",
  },

  login: {
    welcome: "Murakaza neza",
  },


};
