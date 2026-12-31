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
    buy_in_store: "Thenga esitolo",
    buy_handoff: "Qhubekela esitolo ukuze uqedele ukuthenga kwakho.",
    open_image: "Vula isithombe somkhiqizo",
    select_media: "Khetha imidiya {number}",
    previous_media: "Imidiya edlule",
    next_media: "Imidiya elandelayo",
    price_unavailable: "Intengo ayitholakali",
    price_unavailable_help: "Intengo yalokhu okukhethile ayitholakali. Vula isitolo ukuze ubheke intengo yamanje.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Kubi kakhulu", "Kubi", "Kujwayelekile", "Kuhle", "Kuhle kakhulu"],

  /** @see SFooterSection **/
  footer: {
    map: "Imephu",
    email: "I-imeyili",
    phone: "Ucingo",
    address: "Ikheli",

    copyright:
      "Ukusetshenziswa kokuqukethwe ngezinjongo ezingezona ezokuthengisa kuphela futhi kubhekiselwa kumthombo (isixhumanisi esithi {shop_title}). Wonke amalungelo agodliwe kokuthi {shop_title}.",
    powered_by: "Inikezwe amandla yi",
    privacy: "Inqubomgomo yobumfihlo",
    term_of_use: "Imigomo Yokusebenzisa",
    shop_app_setting: "Izilungiselelo zesitolo kanye ne-GDPR",

    dialog_setting: {
      title: "Thenga Izilungiselelo Zezinhlelo Zokusebenza",
      app_list: "Uhlu lwezinhlelo zokusebenza",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Kuthengisiwe",
    review_unit: "Buyekeza",
    not_original: "Hhayi okwangempela",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Hlunga",
    native: {
      title: "Ukungena Kwesicelo",
      message:
        "Lolu hlelo lokusebenza ludinga ukufinyelela kulwazi lwe-akhawunti yakho yesitolo. Lokhu kuhlanganisa ukufinyelela igama, inombolo yokuxhumana, ikheli, i-imeyili, umlando woku-oda, uku-oda nokuthumela amazwana kulesi sitolo.",
      message_bold:
        "Qiniseka ukuthi usebenzisa uhlelo lokusebenza lwesitolo olusemthethweni ukuze ungene kulesi sitolo.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Hlunga nge",
    title_small: "Hlunga nge..",
    nothing: "Lutho",
    most_views: "Ukubuka okuningi",
    most_likes: "Okudume kakhulu",
    most_recent: "Okusha kakhulu",
    most_sell: "Ukudayisa kakhulu",
    cheapest: "Kushibhe kakhulu",
    most_expensive: "Okubiza kakhulu",
    only_available: "Iyatholakala",
    view_mode: {
      normal: "Okuvamile",
      grid: "Igridi",
      list: "Uhlu",
      insta: "Ukubuka kwe-Instagram",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Umgunyathi",
    action: "Indali",
    compare_limit: "10 izinto ezilinganiselwe",
    compare_add: "Engeza ukuze Qhathanisa",
    compare_be_in_list: "Ohlwini lokuqhathanisa",

    type: "Uhlobo",
    brand: "Ibhrendi",
    category: "Isigaba",
    discount: "Isaphulelo",
    track_price: "Landela intengo",
    waiting_for_auction: "Ulinde indali?",
    inform_auction: "Ngitshele ngendali",
    return_in_days: "{days} Ukubuya Kwesiqinisekiso Sezinsuku",
    support24h7: "Sekela amahora angama-24 nezinsuku eziyi-7",
    support_normal: "Ukwesekwa kwamahora okusebenza",
    original_guarantee: "Isiqinisekiso sangempela",
    cod_payment: "Imali yokusekelwa kokulethwa",

    pros: "Izinzuzo",
    cons: "Ububi",

    external_link: "Funda kabanzi",
    notifications: {
      congratulation: "Siyakuhalalisela",
      waiting_list_add_success:
        "Sizokwazisa uma lo mkhiqizo uthengiswa endalini.",
      waiting_list_delete_success: "Uphumile ohlwini lokulinda endalini.",
    },

    offer_message: "Thenga u-{min_quantity} Thola isaphulelo sika-{percent}% salezi zinto",
    up_to: "Kufika ku-{per_order}x nge-oda ngalinye",
    get_free: "THOLA MAHHALA",
    get_off: "THOLA UKWEPHULWA okungu-{percent}%.",
    select_a_vendor_message: "Sicela ukhethe umthengisi.",
    product_description_header: "Sethula i-{product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Inani elikhokhiswayo · {count} {unit}",
    estimated_total: "Isamba esilinganisiwe",
    enter_area: "Faka ububanzi nobude",
    enter_volume: "Faka ububanzi, ubude nokuphakama",
    check_dimensions: "Hlola izilinganiso ezimakiwe",
    minimum_size: "Okuncane okukhokhiswayo · {count} {unit}",
    invalid_dimension: "Faka {range} {unit}",
    min_dimension: "Okungenani {min} {unit}",
    max_dimension: "Hhayi ngaphezu kuka-{max} {unit}",
    size_unavailable: "Lobu bukhulu bungaphandle kwenani elitholakalayo. Hlola izilinganiso.",
    update_size: "Buyekeza ubukhulu enqoleni",
    waiting_for_availability: "Ilinde ukutholakala",
    inform_me_when_available: "Ulinde lokhu?",
    pay_buy: "Khokha & Thenga",
    quantity: "Bala",
    quantity_in_basket: "Izinto ezisekalishini",
    count_unit: "into",
    remove: "Susa",
    add_to_basket: "Engeza ekalishini",
    buy: "Thenga",
    subscribe_now: "Bhalisa Manje",
    unsubscribe: "Zikhiphe ohlwini",
    select_a_subscription_plan: "Khetha uhlelo kuqala!",
    manage_subscriptions: "Phatha okubhaliselwe",
    notifications: {
      inform_add_success: "Sizokwazisa uma isitholakala.",
      inform_remove_success: "Ususiwe ohlwini lokulinda.",
    },
    zip_pin_input: "Ikhodi yeposi / PIN",
    zip_pin_not_available_msg: "Akutholakali kule ndawo!",
    zip_pin_placeholder: "Khetha ikhodi yeposi/PIN...",
    sales_location: "Uthenga usuka kuphi?",
    sales_location_country: "Izwe",
    sales_location_state: "Isifundazwe noma isifunda",
    sales_location_postal: "Ikhodi yeposi noma i-ZIP",
    sales_location_use: "Sebenzisa le ndawo",
    sales_location_saved: "Indawo ikhethiwe",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Buyekeza",
    spec: "Ukucaciswa",
    comments: "Amazwana",
    price: "Inani",
    rate: "Linganisa",
    comment: "Phawula",
    warranty: "Iwaranti",
    return_policy: "Inqubomgomo Yokubuyisela",
    guide: "Umhlahlandlela",
    shipping: "Ukuthumela ngomkhumbi",
    related_products_title: "Imikhiqizo ehlobene",
    related_categories_title: "Zitholele emaqoqweni",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Ama-oda Umlando",
      profile: "Iphrofayela Yami",
      favorites: "Izinto Eziyintandokazi",
      gift_cards: "Amakhadi Esipho",
      return_requests: "Ama-oda abuyiselwe",
      basket: "Inqola yokuthenga",
    },
    user_menu: {
      my_shops: "Izitolo Zami",
      go_to_admin: "Phatha i-{shop_name}",
      exit_from: "Phuma {shop_name}",
      logout_failed: "Akukwazekanga ukuphuma. Sicela uzame futhi.",
      chips: "{chips} Ama-chips",
    },
    login_to_shop: "Ngena ngemvume Esitolo",
    login_to_shop_short: "Ngena ngemvume",
    item_in_basket_message: "{count} Le nto isekalishini yakho.",
    search_title: "Sesha esitolo {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Inqola",
    basket_is_empty: "Inqola yakho ayinalutho.",
    total_price: "Isamba",
    view_basket: "Inqola Yakho",
    more: "Okuningi ...",
    accept_and_pay: "Hlola",
    items: "I(izi)nto",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Kwaliwe",
    table: {
      code: "Ikhodi ye-oda",
      reserved: "Usuku",
      delivery_state: "Isimo sokudiliva",
      price: "Isamba senani",
      status: "Isimo Sokukhokha",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Ikhodi ye-oda",
      items: "Izinto",
      reserved: "Usuku",
      delivery_state: "Isimo sakamuva",
      price: "Isamba senani",
      status: "Isimo Sokukhokha",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Ikhadi Lesipho",
      comments: "Amazwana",
      favorites: "Izintandokazi",
      return_requests: "Iyabuya",
      addresses: "Amakheli",
      profile: "iphrofayili",
      orders: "Ama-oda",
      wallets: "Amawalethi",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Amawalethi ami",
    subtitle: "Uma ufaneleka futhi uhlelo lokubuyiselwa kwemali lusebenza, ingxenye ye-oda lakho izofakwa kuwalethi yakho. Ungayisebenzisa le mali ekuthengeni kwakho okulandelayo."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Ibhalansi yewalethi yami",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Oda",

    hero: {
      placed: "Lifakwe ngo-{date}",
      items: "{count} into | {count} izinto",
      track: "Landelela iphasela",
      cancel_countdown: "Isikhathi esisele ngaphambi kokuthi leli oda likhanselwe:",
      pay: { title: "Qedela inkokhelo yakho", lead: "I-oda lakho lilondoloziwe. Khokha manje bese silithumela kumthengisi." },
      review: { title: "I-oda litholiwe", lead: "Umthengisi ubuyekeza i-oda lakho futhi uzoliqinisekisa maduze." },
      confirmed: { title: "I-oda liqinisekisiwe", lead: "Umthengisi uliqinisekisile i-oda lakho futhi uzoqala ukulilungisa." },
      preparing: { title: "I-oda lakho liyalungiswa", lead: "Umthengisi ulungisa i-oda lakho." },
      sent: { title: "Lisendleleni eza kuwe", lead: "I-oda lakho selithunyelwe. Lilandelele ngemininingwane yokulandelela engezansi." },
      pickup: { title: "Selilungele ukulandwa", lead: "I-oda lakho likulindile endaweni yokulanda." },
      pickup_action: "Imininingwane yokulanda",
      delivered: {
        title: "Lilethiwe",
        lead: "I-oda lakho liphothuliwe. Siyabonga ngokuthenga kwakho.",
        lead_dated: "I-oda lakho lilethwe ngo-{date}.",
        lead_return: "Izinto ezifanelekayo zingabuyiselwa kuze kube ngu-{date}.",
      },
      cancelled: { title: "I-oda likhanseliwe", lead: "Leli oda likhanseliwe." },
    },

    credit_notes: {
      title: "Amanothi ekhredithi",
      invoice: "I-invoyisi yokuqala",
      issued: "Ikhishwe ngo-{date}",
      full: "Imbuyiselo yemali ephelele",
      partial: "Imbuyiselo yemali eyingxenye",
      preview: "Buka i-PDF",
      preview_named: "Buka i-PDF yenothi yekhredithi {number}",
      download: "Landa i-PDF",
      download_named: "Landa i-PDF yenothi yekhredithi {number}",
      unavailable: "Amanothi ekhredithi akwazanga ukulayishwa.",
      denied: "Amanothi ekhredithi awatholakali ngalokhu kufinyelela kwe-oda.",
      pdf_unavailable: "Le PDF ayikwazanga ukuvulwa. Zama futhi.",
      retry: "Zama futhi",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Inkokhelo",
      payment_waiting: "Ilinde inkokhelo",
      payment_completed: "Ikhokhiwe",
      table: {
        title: "Isihloko",
        amount: "Inani",
        description: "Incazelo",
      },
      total_payment: "Inani elikhokhiwe",
      discount: "Isaphulelo",
      discount_code: "Ikhodi yesaphulelo",
      delivery_fee: "Indleko yokuhambisa",
      delivery_fee_after: "Akukho ukulethwa okukhokhelwe",

      total_price: "Isamba Sentengo Yezinto",
      total_items_discount: "Isaphulelo Sezinto",
      total_price_after_offers: "Isamba ngemva kokufaka iminikelo",
      total_order_price_before_tax: "Isamba Sentengo Yangaphambi Kwentela",

      buyer_payment: "Inani lenkokhelo yomthengi",

      payment_is_in_require_capture_message:
        "Siyitholile inkokhelo yakho, kodwa ayikabanjwa okwamanje.",
      settle_the_earlier_bill_first: "Qala ukhokhe ibhili yangaphambilini!",
      total: "Isamba",
      invoice_pdf: "Landa i-invoyisi (PDF)",
      details: "Imininingwane yenkokhelo",
      subscribed: "Okubhaliselwe kuyasebenza",
      unsubscribed: "Okubhaliselwe kukhanseliwe",
      not_paid_yet: "Akukakhokhwa",
      cash_review_pending: "Inkokhelo yemali engukheshi iyahlolwa",
      by_subscription: "Ngokubhalisa",
      portal: "Phatha okubhaliselwe",
      portal_note: "Umlando wezinkokhelo, izinhlelo zamanje, nezindlela zokukhokha ezilondoloziwe.",
    },
    billing: {
      title: "Imininingwane yokukhokhisa",
      tax_id: "Inombolo yentela",
    },
    chat: {
      empty: "Unemibuzo ngaleli oda? Thumela umlayezo kumthengisi lapha.",
      placeholder: "Bhalela umthengisi umlayezo",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Ikhasimende alifikanga",
      your_timezone: "Izoni yakho yesikhathi",
      provider_time: "Isikhathi somhlinzeki wesevisi",
      add_to_calendar: "Engeza ekhalendeni",
      appointment_reminder: "Ngithumelele i-imeyili kusasele ihora ngaphambi kwesikhathi esimisiwe",
      title: "Inqubekelaphambili yesevisi",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Izicelo zokubuyisela",
    },
    files: {
      scan_note: "Skena amafayela alandiwe nge-antivirus yakho ngaphambi kokuwavula.",
      count: "ifayela elingu-{count} | amafayela angu-{count}",
      contact: "Xhumana nesitolo",
      paused: "Ukulanda kumisiwe okwesikhashana.",
      paused_until: "Ukulanda kumisiwe kuze kube ngu-{date}.",
      paused_note: "Ifayela lakho liphephile futhi i-oda lakho lihlala ku-akhawunti yakho. Xhumana nesitolo.",
      paused_until_note: "Umkhawulo wokulanda wesitolo uphelile okwamanje. Ifayela lakho liphephile futhi i-oda lakho lihlala ku-akhawunti yakho. Xhumana nesitolo uma udinga ifayela ngaphambi kwalokho.",
      paused_list_note: "Xhumana nesitolo uma udinga ifayela ngaphambi kwalokho.",
      gone: "Leli fayela alisatholakali.",
      gone_note: "Xhumana nesitolo. I-oda lakho nerisidi yalo kuhlala ku-akhawunti yakho.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Ukuhoxiswa kwe-oda",
      withdrawn: "Leli oda lihoxisiwe.",
      until: "Ungalihoxisa leli oda kuze kube ngu-{date}.",
      expired: "Isikhathi sokuhoxisa leli oda siphelile.",
      expired_on: "Isikhathi sokuhoxisa leli oda siphele ngo-{date}.",
      no_auto_refund:
        "Imbuyiselo yemali ezenzakalelayo ayisekelwa yile ndlela yokukhokha. Sicela uxhumane nomthengisi.",
      action: "Hoxisa i-oda",
      confirm_title: "Qinisekisa ukuhoxiswa kwe-oda",
      confirm_message:
        "Lesi senzo sicela imbuyiselo ephelele ezenzakalelayo yemali ekhokhiwe. Uma i-oda lingakathunyelwa, lizokhanselwa ngokuzenzakalelayo.",
      confirm_check:
        "Ngiyaqinisekisa ukuthi ngifuna ukuhoxisa leli oda futhi ngicela imbuyiselo yemali ephelele.",
      confirm_action: "Qinisekisa ukuhoxisa",
      submitted: "Ukuhoxiswa kwe-oda kuthunyelwe.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Ukulethwa",
      subtitle: "Ulwazi lomthengi",
      confirm_received_action: "Qinisekisa Isiliphu Somkhiqizo",
      confirm_received_info:
        "Chofoza inkinobho yokuqinisekisa uma uthole i-oda. Uma kudingeka, uzokwazi ukuhambisa isicelo uma uthola isiqinisekiso.",
      confirm_title: "Ulitholile i-oda lakho?",
      confirm_pickup_title: "Ulilandile i-oda lakho?",
      confirm_auto: "Uma kungenjalo lizophothulwa ngokuzenzakalelayo {when}.",
      Recipient: "Umamukeli",
      bill: "I-invoyisi",
      name: "Igama",
      tel: "Ucingo",
      email: "I-imeyili",
      country: "Izwe",
      state: "Izwe",
      city: "Idolobha",
      address: "Ikheli",
      building_no: "Inombolo yesakhiwo",
      unit_no: "Inombolo yeyunithi",
      postal_code: "Ikhodi yeposi",
      description: "Incazelo",
      order_delivered: "I-oda lilethiwe.",
      delivery_time: "Isikhathi sokuthumela",
      tracking_code: "Ikhodi yokulandelela",
      tracking_url: "URL yokulandelela",
      copy: "Kopisha",
      copied: "Kukopishiwe",
      track_carrier: "Landelela kuwebhusayithi yenkampani yokuthutha",
      delivered_on: "Lilethwe ngo-{date}.",
      picked_up_on: "Lilandwe ngo-{date}.",
      cancelled_before_ship:
        "Leli oda likhanselwe ngaphambi kokuthunyelwa. Akukho okuzolethwa.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Izibuyekezo zokuthunyelwa",
        pickup_title: "Izibuyekezo zokulanda",
        carrier: "Inkampani yokuthutha",
        service: "Isevisi yokuthumela",
        courier: "Isithunywa sesitolo",
        store: "Ukulethwa yisitolo",
        call_courier: "Shayela isithunywa",
        waiting: "Izibuyekezo zokulandelela zizovela lapha uma i-oda selithunyelwe.",
        waiting_pickup:
          "Uzobona lapha uma i-oda lakho selilungele ukulandwa.",
        placed: "I-oda lifakiwe",
        scheduled: "Ukulanda kwenkampani yokuthutha kuhleliwe",
        sent_service: "Linikezwe ku-{carrier}",
        sent_courier: "Linikezwe isithunywa",
        sent_store: "Lithunyelwe ngu-{seller}",
        ready: "Selilungele ukulandwa",
        ready_note: "I-oda lakho likulindile endaweni yokulanda.",
        transit: "Lisendleleni",
        transit_service:
          "Iphasela lakho liphethwe ngu-{carrier}. Izibuyekezo ezintsha zenkampani yokuthutha zizovela lapha.",
        transit_courier: "U-{carrier} usendleleni ne-oda lakho.",
        transit_store:
          "Leli oda lilethwa ngu-{seller} uqobo. Le ndlela ayinakho ukulandelela okubukhoma.",
        scan: "Isibuyekezo senkampani yokuthutha",
        cod_paid: "Inkokhelo iqoqwe lapho kulethwa",
        delivered: "Lilethiwe",
        delivered_note: "Linikezwe umamukeli",
        picked_up: "Lilandiwe",
        picked_up_note: "Lilandwe endaweni yokulanda",
        returned: "Libuyiselwe kumthengisi",
        returned_note: "Iphasela labuyiselwa futhi alizange lifike kuwe.",
        canceled: "Ukuthunyelwa kukhanseliwe",
        canceled_note: "Lokhu kuthunyelwa kukhanselwe ngumthengisi noma yinkampani yokuthutha.",
        next_delivery: "Ukulethwa",
        next_pickup: "Ukulanda",
      },

      notifications: {
        confirm_delivery: "I-oda lakho liqinisekisiwe.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Isiqinisekiso sokwangempela kwempahla",
      return: "Buyela",
      return_item: "Buyisela into",
      customized: "Kwenziwe ngokwezifiso",
      waiting_confirm: "Kulindwe ukuthi umthengisi aqinisekise le nto",
      returnable_until: "Ingabuyiselwa kuze kube ngu-{date}",
      return_requested: "Ukubuyisela kuceliwe",
      view_request: "Buka isicelo",
      table: {
        product: "Igama Lomkhiqizo",
        count: "Bala",
        unit_price: "Intengo yokukodwa",
        total_price: "Isamba senani",
        discount: "Isaphulelo",
        final_price: "Inani lokugcina",
        returned: "Ibuyile",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Buyela",
    count_input: "Inombolo yezinto ezibuyisiwe",
    count_input_message: "Zingaki izinto ozibuyiselayo?",
    reason_input: "Isizathu sokubuya",
    reason_input_message: "Khetha isizathu sokubuyisela le nto.",
    note_input: "Incazelo",
    note_input_hint: "Chaza isizathu sokubuyisela ..",
    note_input_message:
      "Chaza isizathu sokubuyisela le nto uma kudingeka.",
    media_message:
      "Ungalayisha isithombe, umsindo noma ividiyo yomkhiqizo lapha ukuze uthole ukwesekwa okungcono ngolwazi lwesimo somkhiqizo. Ukukhetha ifayela kuzothumela futhi kuqinisekise ngokuzenzakalelayo.",
    video: "Ividiyo",
    voice: "Izwi",
    add_action: "Thumela isicelo sokubuyisela",
    notifications: "Isicelo sakho sokubuyisela sibhaliswe ngempumelelo.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Oda",
    info: {
      title: "Umkhiqizo Ongokoqobo Othengiwe",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Ulwazi Lwami Lomuntu Siqu",
    name: "Igama",
    email: "I-imeyili",
    tel: "Ucingo",
    identity: "Ukuqinisekisa",
    success_kyc: "I-KYC eqinisekisiwe",
    no_kyc: "Ayikho i-KYC",
    club: "Izinga lomsebenzisi",
    subscription: "Ukubhaliswa kwezindaba",
    leave_shop: "Shiya lesi sitolo futhi ususe wonke amaleveli amakhasimende",
    leave_shop_action: "Shiya esitolo",
    edit_personal_info: "Hlela ulwazi lomuntu siqu",
    leave_dialog: {
      title: "Shiya esitolo",
      message:
        "Ukuzikhipha ohlwini lwalesi sitolo ngeke kususe ulwazi lwe-oda lakho namarekhodi.",
      action: "Hamba",
    },
    notifications: {
      leave_success: "Shiya esitolo",
    },
    club_table: {
      discount: "Isaphulelo",
      limit: "Umkhawulo",
      currency: "Imali",
      free_shipping: "Ukuthumela kwamahhala",
    },

    my_profile: {
      title: "Iphrofayela yami",
      subtitle: "Lolu ulwazi lwephrofayela yami yekhasimende esitolo.",
      edit_action: "Hlela iphrofayela"
    },
    subscribe_status: {
      subscribed: "Ngibhalisele ukuthola izindaba zakamuva namaphromoshini nge-imeyili.",
      unsubscribed: "Angibhaliselanga ukuthola izindaba noma amaphromoshini nge-imeyili."
    },
    my_club: {
      subtitle: "Izinga lami leklabhu nezinzuzo zalo."
    },
    kyc: {
      subtitle: "Lolu ulwazi lwami lokuhlonza emhlabeni wonke."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Idiphozithi yokubhukha",
    deposit_preview: {
      now: "Idiphozithi manje",
      confirms: "Umthengisi uyaqinisekisa",
      manual: "Imali ngeke idonswe ngokuzenzakalela",
      later: "Khokha ngemva kokuqinisekiswa",
      note: "Idiphozithi idonswa enanini eliphelele. Khokha esele ekhasini le-oda lakho.",
      refunds: "Ukubuyiselwa kwediphozithi",
      rate: "{percent}% wediphozithi yakho",
      kept: "Umthengisi ugcina",
    },
    service_balance: "Imali esele ngemuva kokuqinisekiswa umthengisi",
    service_cancel_refund: "Imbuyiselo uma ukhansela",
    service_no_show_refund: "Imbuyiselo uma ungafiki",
    service_other_refund: "Zonke ezinye izinkokhelo zibuyiswa ngokugcwele.",
    service_deposit_separate: "Faka i-oda elihlukile lezinsizakalo ezidinga idiphozithi.",
    vendor_service_contact_notice: "Abathengisi abasingatha leli oda bangabona ikheli lakho le-imeyili negama noma inombolo yocingo oyifakayo.",
    order_summary: "Isifinyezo se-oda",
    bill_unavailable: "Asikwazanga ukubala isamba sakho.",
    retry_bill: "Zama futhi",
    title: "Inqola yokuthenga",
    total_price: "Ingqikithi yemali",
    shipping: "Indleko yokuhambisa",
    free_shipping: "Ukuthumela kwamahhala",
    shipping_not_pay: "Akufakiwe",
    total_discount: "Isaphulelo esiphelele",
    customer_club: "Ilungu leklabhu yamakhasimende",
    customer_club_discount: "Isaphulelo Selungu",
    final_price: "Inkokhelo yokugcina",
    lead_time: "Isikhathi sokulungiselela",
    lead_time_unit: "Ihora",
    receive_time: "Isikhathi sokulethwa esincanyelwayo",
    select_time: "Khetha Isikhathi Sokulethwa",
    no_select_time: "Ngokushesha ngangokunokwenzeka",
    transportation_type: "Uhlobo lokuthumela",
    days_input: "Izinsuku zokulethwa",
    days_input_label: "Izinsuku",
    days_input_no_data: "Khetha okungenani usuku olulodwa",
    time_input: "Isikhathi sokuthumela",
    time_input_label: "Ukulethwa ngo",
    time_input_label_no_data: "Khetha okungenani isikhawu sesikhathi esisodwa",
    support_cod: "Imali ekulethweni",
    not_support_cod: "Ayikwazi ukukhokha endaweni!",
    final_confirm_action: "Ukuqinisekiswa kwe-oda lokugcina",
    pay_and_complete_action: "Khokha manje",
    pre_confirm_service: "Thumela isicelo",
    cross_selling_discount: "Isaphulelo seqoqo",

    errors: {
      no_address: "Khetha ikheli ofuna ukuthi i-oda lakho lithunyelwe kulo.",
      no_phone: "Faka inombolo yokuxhumana ukuze uhlanganise ukwamukelwa kwezimpahla.",
      select_billing_country: "Khetha izwe lakho lokukhokha",
      select_billing_state: "Khetha isifunda sakho sentela",
    },
    same_billing_address: "Ulwazi lokukhokha lufana nolwazi lomamukeli",
    invoice_recipient: "Umamukeli we-invoyisi",
    same_billing_address_desc:
      "Ikheli lokukhokha liyafana nekheli lokuthumela.",
    custom_billing_info: "Ulwazi oluhlukile lokukhokha",
    custom_billing_info_desc:
      "Ungafaka inombolo yakho yentela bese usetha ikheli elihlukile lokukhokha.",
    basket_empty: "Ubhasikidi awunalutho",
    browse_products: "Qhubeka uthenga",
    extra_shipping_count: "Uzothola amaphakheji angu-{count}.",
    select_location_error:
      "Thola indawo yokwamukela ukuthunyelwa kumephu bese uchofoza inkomba phakathi nemephu ukuze unqume ikheli eliqondile lomamukeli.",

    billing_business_desc: "I-akhawunti yebhizinisi enenombolo yentela.",
    billing_personal_desc: "I-akhawunti yomuntu siqu.",
    business_vat: {
      enter_details: "Faka imininingwane yokukhokhisa",
      street_address: "Ikheli lomgwaqo",
      number_hint: "Ukuze kuqinisekiswe i-VAT ye-EU, faka isiqalo sezwe.",
      verification_details:
        "Ukuqinisekisa kuthumela inombolo yakho ye-VAT nemininingwane yebhizinisi ohlelweni lwe-EU lokwabelana ngolwazi lwe-VAT (VIES).",
      verify: "Qinisekisa inombolo ye-VAT",
      complete_details: "Faka igama lebhizinisi elibhalisiwe nekheli eliphelele lokukhokhisa ukuze uqinisekise.",
      verified: "Inombolo ye-VAT nemininingwane yebhizinisi kuqinisekisiwe. Imithetho evamile yentela iyasebenza kuleli oda.",
      reverse_charge: "I-VAT iqinisekisiwe. Ukukhokhiswa okuphendukezelwe (reverse charge) kusebenza ezintweni ezifanelekayo kuleli oda.",
      invalid: "Inombolo ye-VAT ayikwazanga ukuqinisekiswa. Hlola inombolo nezwe. Imithetho evamile yentela iyasebenza.",
      unavailable: "Ukuqinisekiswa kwe-VAT akutholakali okwesikhashana. Imithetho evamile yentela iyasebenza.",
      identity_unconfirmed: "I-VIES ayikwazanga ukuqinisekisa le mininingwane yebhizinisi. Hlola igama nekheli lakho elibhalisiwe. Imithetho evamile yentela iyasebenza.",
      not_eligible: "Leli oda alifaneleki ukuqinisekiswa kwe-VAT ye-EU. Imithetho evamile yentela iyasebenza.",
      save_failed: "Izinguquko zakho zokukhokhisa azikwazanga ukulondolozwa.",
      retry_save: "Zama ukulondoloza futhi",
    },
    removed_items: {
      title: "Akufakiwe kuleli oda",
      hint: "Usengakwazi ukuthenga okunye okusenqoleni yakho. Uma indawo yakho noma ikheli lakho kungalungile, kulungise bese into ibuyela enqoleni yakho.",
    },

    no_billing_title: "Akukho nkokhelo",
    no_billing_desc: "Shiya ikheli lokukhokha lingenalutho.",

    can_pay_cod_message:"Ungakhokhela leli oda ngokheshi lapho lilethwa.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "into",
    lead_unit: "Ihora",
    count_input: "Bala",
    edit_add_ons: "Hlela okwengeziwe",

    price_changed: "Intengo isishintshile. intengo entsha:",
    offer: "Thola isaphulelo esingu-{count}x ngo-{percent}%.",
    offer_free: "Thola okungu-{count}x mahhala",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Amakheli Ami",
    subtitle:"Buka amakheli akho agciniwe lapha, bese wengeza elisha kalula.",
    new_action: "Ikheli Elisha",
    receiver: "Umamukeli",
    address: "Ikheli",
    building_no: "ipuleti lelayisense",
    building_unit: "iyunithi",
    postcode: "Ikhodi yeposi",
    tel: "Ucingo",
    description: "Qaphela",

    map: {
      title: "Amakheli Ami",
      confirm: "Ukubhaliswa kwekheli",
      address_type: "Ikheli",
      receptor_type: "Umamukeli",
    },
    add_dialog: {
      title: "Igama Lekheli Elisha",
      message: "Faka isihloko sekheli elisha.",
      address_name_input: "Ikheli (liyadingeka)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Buyisa izicelo",
    subtitle:"Buka izicelo zakho zokubuyisa lapha. Ezintweni ezinenqubomgomo yokubuyisa, ungathumela isicelo sokubuyisa ekhasini le-oda.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Uhlu lwezifiso",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Amazwana Ami",
    first_post: "Iposi lokuqala",
    last_edit: "Ukuhlela kokugcina",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Amakhadi Esipho Sami",
    add_action: "Engeza ikhadi",
    add_card_dialog: {
      title: "Engeza Ikhadi Lesipho",
      message:
        "Faka inombolo yekhadi nekhodi yokuphepha. Ikhadi lesipho lizongezwa ku-akhawunti yakho.",
      card_number_input: "Inombolo yekhadi",
      info: "Qaphela: Uma uthenga esitolo, uzoboniswa inketho yokukhokha ngamakhadi esipho. Ngokukhetha le nketho, inani lebhalansi yakho yokushajwa kabusha lizodonswa enanini le-oda.",
      add_action: "Ukubhaliswa Kwekhadi",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Qhathanisa uMkhiqizo",
    action_button: "Qhathanisa",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Ayikho imikhiqizo engeziwe kuhlu lokuqhathanisa.",
      price: "Inani",
      type: "Uhlobo",
      brand: "Ibhrendi",
      warranty: "Iwaranti",
      variants_comparison: "Qhathanisa ukwahluka komkhiqizo",
      spec: "Imininingwane Yezobuchwepheshe",
      pros: "Izinzuzo",
      cons: "Ububi",
      user_review: "Amazwana abasebenzisi",
      rating: "Isilinganiso",
      rating_count: "Inombolo yezibuyekezo",
      info: "Ungakwazi ukwabelana ngaleli thebula lokuqhathanisa lomkhiqizo nabangani bakho ngokuthumela isixhumanisi esilandelayo, noma ufinyelele kuso kamuva ngokulondoloza lesi sixhumanisi.",
      copy_action: "Kopisha Isixhumanisi Sokuqhathanisa",
      check_list: ["Yebo", "Uyenzile"],
      cross_list: ["Cha", "Akazange"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Okwangempela kuphela",
    only_has_discount: "Kwehlisiwe kuphela",
    price_range: "Ibanga lentengo",
    brands: "Ibhrendi",
    main_shop_page: "Gcina ikhasi eliyinhloko",
    home: "Ikhaya",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Sawubona {user}, uthenge lo mkhiqizo. Ucabangani ngalo mkhiqizo?",
    notification: {
      title: "Halala",
      message: "Amazwana akho aqoshiwe.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Ibhulogi",
    add_new_blog: "Ibhulogi Entsha",
    popular: "Okudumile",
    topics: "Izihloko",
    suggestions: "Iziphakamiso",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Mayelana NATHI",
    terms: "Imigomo Yokusebenzisa",
    privacy: "Inqubomgomo yobumfihlo",
    contact_us: "Xhumana nathi",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Xhumana nathi ngefomu",
    name: "Igama",
    email: "I-imeyili",
    phone: "Ucingo",
    message: "Umlayezo",
    notifications: {
      success: "Umyalezo wakho uthunyelwe.",
    },
    submitted_title: "Siyabonga Ngokufinyelela Kithi!",
    submitted_message:
      "Sithokozela isikhathi sakho sokuxhumana nathi. Umlayezo wakho wamukelwe futhi ithimba lethu liyawubuyekeza okwamanje. Sizophendula ngokushesha ngangokunokwenzeka, futhi siyabonga ngokubekezela kwakho phakathi nalesi sikhathi. Intshisekelo yakho kanye nempendulo kubalulekile kithi, futhi sizibophezele ekukunikezeni ukwesekwa okungcono kakhulu ngangokunokwenzeka.",
  },
  store_chat: {
    title: "Ingxoxo",
    open_chat: "Xoxa nathi",
    close: "Vala ingxoxo",
    write: "Bhala umlayezo",
    photo: "Engeza isithombe",
    photo_sign_in: "Ngena ngemvume ukuze wengeze isithombe",
    photo_invalid: "Khetha isithombe se-PNG, JPEG noma WebP esingeqi ku-5 MB.",
    photo_label: "Isithombe",
    remove_photo: "Susa isithombe",
    emoji: "I-emoji",
    hello: "Sawubona {name},",
    hello_guest: "Sawubona,",
    help: "singakusiza kanjani?",
    open: "Kuvuliwe manje",
    open_until: "Kuvuliwe manje, kuze kube {time}",
    closed: "Kuvaliwe manje",
    closed_until: "Kuvaliwe, kuvulwa {time}",
    back_at: "Sizobuya {time}",
    day_time: "{day} ngo-{time}",
    answer_minutes: "Ngokuvamile siphendula emizuzwini embalwa",
    answer_hours: "Ngokuvamile siphendula phakathi nehora | Ngokuvamile siphendula phakathi namahora angu-{count}",
    answer_days: "Ngokuvamile siphendula phakathi nosuku | Ngokuvamile siphendula phakathi nezinsuku ezingu-{count}",
    answer_morning: "Sizophendula ekuseni",
    answer_open: "Sizophendula uma sesivulile futhi",
    team: "{names} uphendula lapha | {names} baphendula lapha",
    answered: "{name} ukuphendulile",
    typing: "Uyabhala…",
    from: "{name} wase-{shop}",
    about: "Mayelana: {name}",
    this_product: "Lo mkhiqizo",
    order: "I-oda {code}",
    quick: "Izimpendulo ezisheshayo",
    conversations: "Izingxoxo zakho",
    sign_in: "Ngena ngemvume",
    sign_in_help: "Bona izingxoxo nama-oda akho",
    fresh: "Ingxoxo entsha",
    start: "Qala ingxoxo entsha",
    end: "Qeda ingxoxo",
    ended: "Ingxoxo iphele {day}",
    rate: "Besinjani?",
    rate_help: "{name} neqembu bazosibona isilinganiso sakho.",
    rate_help_team: "Iqembu lethu lizosibona isilinganiso sakho.",
    thanks: "Siyabonga!",
    rate_1: "Kubi",
    rate_2: "Akugculisi",
    rate_3: "Kulungile",
    rate_4: "Kuhle",
    rate_5: "Kuhle kakhulu",
    where: "Sikuphendule kuphi?",
    where_help: "Impendulo yethu ifika lapha nange-imeyili.",
    name: "Igama lakho",
    send_message: "Thumela umlayezo",
    sent_title: "Umlayezo uthunyelwe",
    away: "Sivaliwe manje. Impendulo yethu izofika nange-imeyili.",
    away_until: "Sivaliwe manje, sivula {time}. Impendulo yethu izofika nange-imeyili.",
    sent: "Kuthunyelwe",
    not_sent: "Akuthunyelwanga",
    retry: "Zama futhi",
    copy_code: "Kopisha ikhodi",
    off: "isaphulelo",
    use_in_cart: "Sebenzisa enqoleni",
    used: "Isetshenzisiwe enqoleni yakho",
    cart_empty: "Qala wengeze into enqoleni yakho, bese usebenzisa le khodi.",
    from_price: "Kusukela ku-{price}",
    up_to: "Kufika ku-{price}",
    until: "kuze kube {date}",
    gift_card: "Ikhadi Lesipho",
    gift_added: "Kwengezwe ku-akhawunti yakho",
    gift_cards: "Bona amakhadi ami esipho",
    in_cart: "Enqoleni yakho",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Ukuqinisekisa Inkokhelo",
      payment_success: "Inkokhelo iqediwe.",
      buy_title: "Thenga",
      pay_by_giftcards: "I-oda lakho likhokhwe ngekhadi lesipho.",
      free_order: "I-oda lakho limahhala.",
      pay_by_cod: "I-oda lakho lengeziwe njengemali ekulethweni.",
      pay_by_dir:
        "I-oda lakho lengezwe ngempumelelo. Manje ungakhokha ngokudlulisela imali ngokuqondile bese ulayisha irisidi yokukhokha ekhasini le-oda.",
      pay_title: "Inkokhelo",
      qr_code_payment: "Ikheli lekhodi ye-QR yokukhokha lakhiwe.",
      connecting_to_online_gateway: "Ixhumeka kusango lokukhokha ku-inthanethi.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Kwasala kwasekuqaleni",
    title_between_start_end: "Ihlale kwaze kwaba sekupheleni",
    title_after_end: "Kuqediwe",
    title_no_start_end: "Ngaphandle kwesikhathi!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Ungathola isipho esisodwa nge-oda ngalinye.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Khetha ikhuphoni",
    coupon_code: "Ikhodi yekhuphoni",
    add_coupon: "Engeza isigqebhezana",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Ifomu likakotapheya alivunyelwe!",
    last_update: "Isibuyekezo sokugcina:",
    step1:
      "1. Faka igama nemininingwane yomkhiqizo ofuna ukuwu-oda bese uchofoza inkinobho ethi Engeza.",
    title_plc: "Faka igama lomkhiqizo.",
    description_plc: "Ingabe unezinye izincazelo zomkhiqizo?",
    link_plc: "Ingabe unaso isixhumanisi somkhiqizo?",
    image: "Isithombe somkhiqizo",
    image_msg: "Ungathumela isithombe somkhiqizo uma kudingeka.",
    add_item: "Engeza into",
    items_list: "Uhlu lwemikhiqizo eceliwe",
    currency_msg: "Kufanele ukhokhe inani laleli oda ngalolu hlobo lwemali.",
    step2:
      "2. Ngemva kokungeza zonke izinto ozifunayo, chofoza inkinobho yokucela ukubuyekezwa kwe-oda. Kulesi sigaba, sizobuyekeza i-oda futhi sikwazise ngentengo. Ngokuchofoza lesi sixhumanisi, uzokwazi ukubona intengo nesixhumanisi sokukhokha.",
    order_action: "Ukubhaliswa kwe-oda",
    show_all: "Veza konke",
    show_accepted: "Bonisa Izinto Eziqinisekisiwe",
    last_orders: "Uhlu lwama-oda akho akamuva",
    pending_status: "ngaphansi kokubuyekezwa",
    check_now: "Hlola i-oda",
    add_new_order: "Yenza I-oda Elisha",
    pay_online: "Khokha ku-inthanethi",
    pricing_not_completed_message:
      "I-oda lakho liyabuyekezwa. I-oda lakho lizobuyekezwa futhi libe nentengo maduze futhi uzokwazi ukukhokha i-oda.",

    select_address_message:
      "Sicela ufake ikheli lakho, bese ungathumela i-oda.",

    delete_item_dialog: {
      title: "Susa into enqoleni yokuthenga",
      message: "Uyafuna ukususa le nto ekalishini?",
      action: "Yebo, susa",
    },

    notifications: {
      order_success: "I-oda lakho lifakwe ngempumelelo.",
      delete_success: "Into isusiwe.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Ukudalwa kwe-oda",
    message:
      "Dala uhlu lwemikhiqizo ofuna ukuyithenga ngokuskena ikhodi yomkhiqizo.",

    currency_msg: "Imali ofuna ukukhokha ngayo.",
    order_action: "Inkokhelo",
    add_new_order: "I-oda elisha",
    continue_order: "Qhubeka noku-oda",

    delete_item_dialog: {
      title: "Susa into enqoleni yokuthenga",
      message: "Uyafuna ukususa le nto ekalishini?",
      action: "Yebo, susa",
    },
    notifications: {
      order_success: "I-oda lakho lifakwe ngempumelelo.",
      delete_success: "Into isusiwe.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Layisha isithombe serisidi yenkokhelo.",
    upload_payment_receipt_done:
      "✔ Usuvele usilayishile isithombe serisidi, linda ukugunyazwa kwethu. Uma udinga ukushintsha, ungashintsha isithombe sangaphambilini ufake esisha.",
    public_form_title: "Imininingwane ye-akhawunti yokudlulisa imali",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Uhlu lwezinto okufanele zenziwe",
      message: "Cacisa izihloko zomsebenzi ofuna ukuwenza futhi wazise umthengi ukuthi usuhambe ibanga elingakanani.",
    },
    booking: {
      title: "Ukubhuka / Ukubhuka",
      message: "Leli oda lizocutshungulwa ngesikhathi esinqunyiwe, ikhasimende likhethe isikhathi esifunekayo, uma ufuna ukwenza izinguquko esikhathini esikhethiwe, yazisa ikhasimende.",

      selected_checkin: "Ukungena okukhethiwe yikhasimende",
      selected_checkout: "Ukuphuma okukhethiwe yikhasimende",
      change_days_question:
        "Ingabe udinga ukushintsha phakathi nezinsuku ezikhethiwe zekhasimende?",
      show_calendar: "Bonisa Ikhalenda lama-oda",
    },
    pricing: {
      title: "Amanani",
      message: "Ubiza malini ngale sevisi?",
    },
    subscription: {
      title: "Ukubhalisa",
      message:
        "Ungakhetha isikhathi sokubhalisa ngokuthenga le sevisi nsuku zonke. Yazisa umthengi uma ufuna ukushintsha amanani azenzakalelayo osuvele uwafakile.",
      duration: "Isikhathi sokubhalisa",
    },
    charge: {
      title: "Shaja",
      message:
        "Uyicacisile inkokhiso yale nto. Ungashintsha inani lenkokhiso yento ethengwe ikhasimende.",
      charge: "Shaja",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Ilinde ukuhlola ukufinyelela...",
    no_access_message:
      "Ngeshwa, awukwazi ukufinyelela esitolo sethu.<br/> Sicela uxhumane nathi.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Yabelana nge-oda",
    title: "Yabelana nabanye ngaleli oda.",
    message:
      "Isixhumanisi esivikelekile, yabelana ngaso nalabo obaziyo kuphela. Wonke umuntu onalesi sixhumanisi angakwazi ukuphinda i-oda lakho futhi abone ikheli elikhethiwe. Izoqukatha ulwazi mayelana nekalishi lakho lamanje.",
    valid_period: "Lesi sixhumanisi sizophelelwa yisikhathi ngemva kwamahora angu-48.",
    import_order_action: "Ngenisa i-oda",
    retrieve_dialog_title: "Buyisa i-oda langaphandle",
    address_included: "Yabelana ngezinto zikabhasikidi + Ikheli",
    address_excluded: "Yabelana ngezinto zikabhasikidi kuphela",
    shared_cart_title: "Inqola eyabelwe wena",
    shared_cart_help: "Buyekeza le mikhiqizo bese uyengeza enqoleni yakho uma usulungile.",
    shared_cart_quantity: "Inani: {count}",
    shared_cart_action: "Engeza enqoleni yami",
    shared_cart_added: "Izinto zengeziwe enqoleni yakho",
    shared_cart_add_failed: "Izinto azikwazanga ukwengezwa. Sicela uzame futhi.",
    shared_cart_unavailable: "Lesi sixhumanisi senqola asitholakali. Cela isitolo sikuthumelele isixhumanisi esisha.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Amanani",
    inventory: "Impahla esitokweni",
    discount: "Isaphulelo",
  },

  rating: {
    product_rating_message:
      "Lo mkhiqizo uthole isilinganiso esingu-{rate} ezinkanyezini ezingu-5 futhi ukalwe ngabantu abangu-{rate_count}.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Hlola!",
      same_tags_subtitle: "Thola izinto ezihlobene eziphawuleka kakhulu.",
      same_category_subtitle: "Thola izinto eziphawuleka kakhulu kulesi sigaba.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Oda {product} kanye ne",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Buka isitolo sika-{vendor}",
  },

  login: {
    welcome: "Siyakwamukela",
  },


};
