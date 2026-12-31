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
    buy_in_store: "Gulani m'sitolo",
    buy_handoff: "Pitirizani ku sitolo kuti mumalize kugula kwanu.",
    open_image: "Tsegulani chithunzi cha katundu",
    select_media: "Sankhani media {number}",
    previous_media: "Media yapitayi",
    next_media: "Media yotsatira",
    price_unavailable: "Mtengo sukupezeka",
    price_unavailable_help: "Mtengo wa chosankhachi sukupezeka. Tsegulani sitolo kuti muwone mtengo wapano.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Osauka kwambiri", "Osauka", "Wamba", "Zabwino", "Zabwino kwambiri"],

  /** @see SFooterSection **/
  footer: {
    map: "Mapu",
    email: "Imelo",
    phone: "Foni",
    address: "Adilesi",

    copyright:
      "Kugwiritsa ntchito zinthu pazinthu zomwe si zamalonda komanso zokhudzana ndi gwero (ulalo ndi {shop_title}). Ufulu wonse ndi {shop_title}.",
    powered_by: "Mothandizidwa ndi",
    privacy: "Mfundo zazinsinsi",
    term_of_use: "Mgwirizano pazakagwiritsidwe",
    shop_app_setting: "Zogulitsa ndi GDPR",

    dialog_setting: {
      title: "Zokonda pa mapulogalamu a sitolo",
      app_list: "Mndandanda wamapulogalamu",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Zatha",
    review_unit: "Ndemanga",
    not_original: "Osati choyambirira",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Sefa",
    native: {
      title: "Kulowa Ntchito",
      message:
        "Pulogalamuyi ikufuna kupeza zambiri za akaunti yanu yasitolo. Izi zikuphatikiza mwayi wopeza dzina, nambala yolumikizirana, adilesi, imelo, mbiri yamaoda, kuyitanitsa ndi kutumiza ndemanga pasitolo iyi.",
      message_bold:
        "Onetsetsani kuti mukugwiritsa ntchito pulogalamu yovomerezeka ya sitolo kulowa musitoloyi.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Sanjani potengera",
    title_small: "Sanjani potengera..",
    nothing: "Palibe",
    most_views: "Malingaliro ambiri",
    most_likes: "Zotchuka Kwambiri",
    most_recent: "Zatsopano",
    most_sell: "Kugulitsa kwambiri",
    cheapest: "Zotsika mtengo",
    most_expensive: "Zokwera mtengo kwambiri",
    only_available: "Likupezeka",
    view_mode: {
      normal: "Wamba",
      grid: "Gridi",
      list: "Mndandanda",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Zabodza",
    action: "Kugulitsa",
    compare_limit: "10 zinthu malire",
    compare_add: "Onjezani ku Fananizani",
    compare_be_in_list: "Mu kufananiza mndandanda",

    type: "Mtundu",
    brand: "Mtundu",
    category: "Gulu",
    discount: "Kuchotsera",
    track_price: "Tsatani mtengo",
    waiting_for_auction: "Mukuyembekezera malonda?",
    inform_auction: "Ndiuzeni za malonda",
    return_in_days: "{days} Kubwerera kwa Chitsimikizo cha Masiku",
    support24h7: "Thandizani maola 24 masiku 7",
    support_normal: "Thandizo la maola ogwira ntchito",
    original_guarantee: "Chitsimikizo choyambirira",
    cod_payment: "Thandizo la ndalama popereka",

    pros: "Ubwino",
    cons: "kuipa",

    external_link: "Werengani zambiri",
    notifications: {
      congratulation: "Zabwino zonse",
      waiting_list_add_success:
        "Tikudziwitsani malondawa akagulitsidwa.",
      waiting_list_delete_success: "Mwatuluka pamndandanda woyembekezera.",
    },

    offer_message: "Gulani {min_quantity} Pezani kuchotsera {percent}% pa zinthuzi",
    up_to: "Mpaka {per_order}x pa kuyitanitsa",
    get_free: "KHALANI UFULU",
    get_off: "CHOZANI {percent} %.",
    select_a_vendor_message: "Chonde sankhani wogulitsa.",
    product_description_header: "Tikuyambitsa {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Kuchuluka kolipiritsidwa · {count} {unit}",
    estimated_total: "Ndalama zonse zoyerekeza",
    enter_area: "Lowetsani m'lifupi ndi m'litali",
    enter_volume: "Lowetsani m'lifupi, m'litali ndi kutalika",
    check_dimensions: "Onani miyeso yolembedwa",
    minimum_size: "Chochepa cholipiritsa · {count} {unit}",
    invalid_dimension: "Lowetsani {range} {unit}",
    min_dimension: "Osachepera {min} {unit}",
    max_dimension: "Osapitirira {max} {unit}",
    size_unavailable: "Kukula kumeneku kukupitirira kuchuluka komwe kulipo. Onani miyeso.",
    update_size: "Sinthani kukula mu ngolo",
    waiting_for_availability: "Kuyembekezera kupezeka",
    inform_me_when_available: "Mukuyembekezera izi?",
    pay_buy: "Lipirani & Gulani",
    quantity: "Werengani",
    quantity_in_basket: "Zinthu mu ngolo",
    count_unit: "x",
    remove: "Chotsani",
    add_to_basket: "Onjezani kungolo yogulira",
    buy: "Gulani",
    subscribe_now: "Lembetsani Tsopano",
    unsubscribe: "Chotsani kulembetsa",
    select_a_subscription_plan: "Sankhani pulani kaye!",
    manage_subscriptions: "Konzani zolembetsa",
    notifications: {
      inform_add_success: "Tikudziwitsani ikapezeka.",
      inform_remove_success: "Mwachotsedwa pamndandanda wodikirira.",
    },
    zip_pin_input: "ZIP / PIN",
    zip_pin_not_available_msg: "Sikupezeka m’dera lino!",
    zip_pin_placeholder: "Sankhani khodi ya ZIP/PIN...",
    sales_location: "Mukugula kuchokera kuti?",
    sales_location_country: "Dziko",
    sales_location_state: "Chigawo kapena dera",
    sales_location_postal: "Positi kodi kapena ZIP",
    sales_location_use: "Gwiritsani ntchito malo awa",
    sales_location_saved: "Malo asankhidwa",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Ndemanga",
    spec: "Mafotokozedwe",
    comments: "Ndemanga",
    price: "Mtengo",
    rate: "Mtengo",
    comment: "Ndemanga",
    warranty: "Chitsimikizo",
    return_policy: "Mfundo PAZAKABWEZEDWE",
    guide: "Wotsogolera",
    shipping: "Manyamulidwe",
    related_products_title: "Zogwirizana nazo",
    related_categories_title: "Dziwani m'zosonkhanitsa",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Mbiri Yamaoda",
      profile: "Mbiri yanga",
      favorites: "Zinthu zomwe mumakonda",
      gift_cards: "Makhadi Amphatso",
      return_requests: "Adabweza Maoda",
      basket: "Ngolo yogulira",
    },
    user_menu: {
      my_shops: "Masitolo Anga",
      go_to_admin: "Sinthani {shop_name}",
      exit_from: "Tulukani {shop_name}",
      logout_failed: "Sitinathe kutuluka. Chonde yesaninso.",
      chips: "{chips} tchipisi",
    },
    login_to_shop: "Lowani ku sitolo",
    login_to_shop_short: "Lowani muakaunti",
    item_in_basket_message: "{count} Chinthuchi chili m'ngolo yanu.",
    search_title: "Sakani m'sitolo {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Ngolo",
    basket_is_empty: "Ngolo yanu ilibe kanthu.",
    total_price: "Zonse",
    view_basket: "Ngolo Yanu",
    more: "Zambiri ...",
    accept_and_pay: "Onani",
    items: "Zinthu",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Wakanidwa",
    table: {
      code: "Khodi ya oda",
      reserved: "Tsiku",
      delivery_state: "Mkhalidwe wotumizira",
      price: "Mtengo wonse",
      status: "Malipiro Status",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Khodi ya oda",
      items: "Zinthu",
      reserved: "Tsiku",
      delivery_state: "Posachedwapa",
      price: "Mtengo wonse",
      status: "Malipiro Status",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Khadi la Mphatso",
      comments: "Ndemanga",
      favorites: "Zokondedwa",
      return_requests: "Kubwerera",
      addresses: "Maadiresi",
      profile: "mbiri",
      orders: "Malamulo",
      wallets: "Zikwama",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Zikwama zanga",
    subtitle: "Ngati ndinu oyenera ndipo pulogalamu yobweza ndalama ikugwira ntchito, gawo la oda yanu lidzayikidwa mu chikwama chanu. Mutha kugwiritsa ntchito ndalamazi pa kugula kwanu kotsatira."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Ndalama zotsala mu chikwama changa",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Oda",

    hero: {
      placed: "Inaitanitsidwa {date}",
      items: "Chinthu {count} | Zinthu {count}",
      track: "Tsatirani phukusi",
      cancel_countdown: "Nthawi yotsala oda iyi isanathetsedwe:",
      pay: { title: "Malizitsani kulipira kwanu", lead: "Oda yanu yasungidwa. Lipirani tsopano ndipo tidzaitumiza kwa wogulitsa." },
      review: { title: "Oda yalandiridwa", lead: "Wogulitsa akuwunika oda yanu ndipo aitsimikiza posachedwa." },
      confirmed: { title: "Oda yatsimikizika", lead: "Wogulitsa watsimikiza oda yanu ndipo ayamba kuikonza." },
      preparing: { title: "Oda yanu ikukonzedwa", lead: "Wogulitsa akukonzekera oda yanu." },
      sent: { title: "Ili m'njira kubwera kwa inu", lead: "Oda yanu yatumizidwa. Itsatireni ndi zambiri zotsatirira zili pansipa." },
      pickup: { title: "Yakonzeka kutengedwa", lead: "Oda yanu ikukuyembekezerani pa malo otengera." },
      pickup_action: "Zambiri zotengera",
      delivered: {
        title: "Yafika",
        lead: "Oda yanu yatha. Zikomo pogula.",
        lead_dated: "Oda yanu inafika pa {date}.",
        lead_return: "Zinthu zoyenerera zitha kubwezedwa mpaka {date}.",
      },
      cancelled: { title: "Oda yathetsedwa", lead: "Oda iyi inathetsedwa." },
    },

    credit_notes: {
      title: "Zikalata zobweza ndalama",
      invoice: "Invoyisi yoyambirira",
      issued: "Inaperekedwa {date}",
      full: "Kubweza ndalama zonse",
      partial: "Kubweza gawo la ndalama",
      preview: "Onani PDF",
      preview_named: "Onani PDF ya chikalata chobweza ndalama {number}",
      download: "Tsitsani PDF",
      download_named: "Tsitsani PDF ya chikalata chobweza ndalama {number}",
      unavailable: "Sitinathe kutsegula zikalata zobweza ndalama.",
      denied: "Zikalata zobweza ndalama sizikupezeka ndi mwayi uwu wolowa mu oda.",
      pdf_unavailable: "PDF iyi sinathe kutsegulidwa. Yesaninso.",
      retry: "Yesaninso",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Malipiro",
      payment_waiting: "Kuyembekezera malipiro",
      payment_completed: "Kulipira",
      table: {
        title: "Mutu",
        amount: "Ndalama",
        description: "Kufotokozera",
      },
      total_payment: "Ndalama zomwe zaperekedwa",
      discount: "Kuchotsera",
      discount_code: "Kodi Kuchotsera",
      delivery_fee: "Mtengo wotumizira",
      delivery_fee_after: "Palibe zotumizira zomwe zalipidwa",

      total_price: "Mtengo Wonse wa Zinthu",
      total_items_discount: "Zinthu Kuchotsera",
      total_price_after_offers: "Zonse pambuyo pofunsira zotsatsa",
      total_order_price_before_tax: "Mtengo Wonse Wopereka msonkho",

      buyer_payment: "Ndalama zolipirira wogula",

      payment_is_in_require_capture_message:
        "Talandira malipiro anu, koma sanatsimikizidwebe.",
      settle_the_earlier_bill_first: "Lilipirani kaye bilu yakale!",
      total: "Zonse",
      invoice_pdf: "Tsitsani invoyisi (PDF)",
      details: "Zambiri za malipiro",
      subscribed: "Kulembetsa kukugwira ntchito",
      unsubscribed: "Kulembetsa kwathetsedwa",
      not_paid_yet: "Sizinalipidwebe",
      cash_review_pending: "Malipiro a ndalama za m’manja akufufuzidwa",
      by_subscription: "Kudzera mu kulembetsa",
      portal: "Yang'anirani kulembetsa",
      portal_note: "Mbiri ya malipiro, mapulani apano ndi njira zolipirira zosungidwa.",
    },
    billing: {
      title: "Zambiri zolipirira",
      tax_id: "Nambala ya msonkho",
    },
    chat: {
      empty: "Muli ndi mafunso okhudza oda iyi? Tumizani uthenga kwa wogulitsa apa.",
      placeholder: "Lembani uthenga kwa wogulitsa",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Kasitomala sanabwere",
      your_timezone: "Dera lanu la nthawi",
      provider_time: "Nthawi ya wopereka chithandizo",
      add_to_calendar: "Onjezani ku kalendala",
      appointment_reminder: "Nditumizireni imelo ola limodzi nthawi yokumana isanafike",
      title: "Momwe ntchito ikuyendera",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Zopempha zobweza",
    },
    files: {
      scan_note: "Fufuzani mafayilo omwe mwatsitsa ndi antivayirasi yanu musanawatsegule.",
      count: "Fayilo {count} | Mafayilo {count}",
      contact: "Lumikizanani ndi sitolo",
      paused: "Kutsitsa kwayimitsidwa.",
      paused_until: "Kutsitsa kwayimitsidwa mpaka {date}.",
      paused_note: "Fayilo yanu ndi yotetezeka ndipo oda yanu ikhalabe mu akaunti yanu. Lumikizanani ndi sitolo.",
      paused_until_note: "Malire otsitsa a sitolo atha pakadali pano. Fayilo yanu ndi yotetezeka ndipo oda yanu ikhalabe mu akaunti yanu. Lumikizanani ndi sitolo ngati mukufuna fayilo mwachangu.",
      paused_list_note: "Lumikizanani ndi sitolo ngati mukufuna fayilo mwachangu.",
      gone: "Fayiloyi sikupezekanso.",
      gone_note: "Lumikizanani ndi sitolo. Oda yanu ndi chiphaso chake zikhalabe mu akaunti yanu.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Kuchotsa oda",
      withdrawn: "Oda iyi yachotsedwa.",
      until: "Mutha kuchotsa oda iyi mpaka {date}.",
      expired: "Nthawi yochotsera oda iyi yatha.",
      expired_on: "Nthawi yochotsera oda iyi inatha pa {date}.",
      no_auto_refund:
        "Kubweza ndalama zokha sikuthandizidwa pa njira yolipirira iyi. Chonde lumikizanani ndi wogulitsa.",
      action: "Chotsani oda",
      confirm_title: "Tsimikizirani kuchotsa oda",
      confirm_message:
        "Izi zipempha kuti ndalama zonse zolipidwa zibwezedwe zokha. Ngati oda sinatumizidwe, idzathetsedwa yokha.",
      confirm_check:
        "Ndikutsimikiza kuti ndikufuna kuchotsa oda iyi ndi kupempha kubwezeredwa ndalama zonse.",
      confirm_action: "Tsimikizirani kuchotsa",
      submitted: "Pempho lochotsa oda latumizidwa.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Kutumiza",
      subtitle: "Zambiri za ogula",
      confirm_received_action: "Tsimikizirani Chiphaso Chogulitsa",
      confirm_received_info:
        "Dinani batani lotsimikizira ngati mwalandira dongosolo. Ngati pakufunika, mudzatha kutumiza zotumizira ngati mutalandira chitsimikiziro.",
      confirm_title: "Mwalandira oda yanu?",
      confirm_pickup_title: "Mwatenga oda yanu?",
      confirm_auto: "Apo ayi, imalizidwa yokha {when}.",
      Recipient: "Wolandira",
      bill: "Inivoyisi",
      name: "Dzina",
      tel: "Foni",
      email: "Imelo",
      country: "Dziko",
      state: "Boma",
      city: "Mzinda",
      address: "Adilesi",
      building_no: "Nambala yomanga",
      unit_no: "Nambala ya unit",
      postal_code: "Positi kodi",
      description: "Kufotokozera",
      order_delivered: "Dongosolo laperekedwa.",
      delivery_time: "Nthawi yoperekera",
      tracking_code: "Kodi kutsatira",
      tracking_url: "Ulalo wotsatira",
      copy: "Koperani",
      copied: "Yakopedwa",
      track_carrier: "Tsatirani pa webusayiti ya wonyamula katundu",
      delivered_on: "Yafika {date}.",
      picked_up_on: "Yatengedwa {date}.",
      cancelled_before_ship:
        "Oda iyi inathetsedwa isanatumizidwe. Palibe chomwe chidzaperekedwa.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Nkhani za kutumiza",
        pickup_title: "Nkhani za kutenga",
        carrier: "Yatumizidwa ndi",
        service: "Ntchito yotumiza",
        courier: "Mthenga wa sitolo",
        store: "Kutumiza kwa sitolo",
        call_courier: "Imbirani mthenga",
        waiting: "Nkhani zotsatirira zidzaonekera apa oda ikatumizidwa.",
        waiting_pickup:
          "Mudzaona apa oda yanu ikakonzeka kutengedwa.",
        placed: "Oda yaitanitsidwa",
        scheduled: "Kutenga kwa wonyamula katundu kwakonzedwa",
        sent_service: "Yaperekedwa kwa {carrier}",
        sent_courier: "Yaperekedwa kwa mthenga",
        sent_store: "Yatumizidwa ndi {seller}",
        ready: "Yakonzeka kutengedwa",
        ready_note: "Oda yanu ikukuyembekezerani pa malo otengera.",
        transit: "Ili m'njira",
        transit_service:
          "{carrier} akunyamula phukusi lanu. Nkhani zatsopano za wonyamula katundu zidzaonekera apa.",
        transit_courier: "{carrier} ali m'njira ndi oda yanu.",
        transit_store:
          "{seller} amatumiza oda iyi yekha. Njira iyi ilibe kutsatira kwa nthawi yomweyo.",
        scan: "Nkhani ya wonyamula katundu",
        cod_paid: "Malipiro alandiridwa pofika",
        delivered: "Yafika",
        delivered_note: "Yaperekedwa kwa wolandira",
        picked_up: "Yatengedwa",
        picked_up_note: "Yatengedwa pa malo otengera",
        returned: "Yabwezedwa kwa wogulitsa",
        returned_note: "Phukusi linabwezedwa ndipo silinafike kwa inu.",
        canceled: "Kutumiza kwathetsedwa",
        canceled_note: "Wogulitsa kapena wonyamula katundu wathetsa kutumiza uku.",
        next_delivery: "Kutumiza",
        next_pickup: "Kutenga",
      },

      notifications: {
        confirm_delivery: "Kulamula kwanu kwatsimikizika.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Chitsimikizo cha chiyambi cha katundu",
      return: "Bwererani",
      return_item: "Bwezani chinthu",
      customized: "Chosinthidwa mwamakonda",
      waiting_confirm: "Kuyembekezera wogulitsa kuti atsimikize chinthuchi",
      returnable_until: "Chitha kubwezedwa mpaka {date}",
      return_requested: "Kubweza kwapemphedwa",
      view_request: "Onani pempho",
      table: {
        product: "Dzina lazogulitsa",
        count: "Werengani",
        unit_price: "Mtengo wagawo",
        total_price: "Mtengo wonse",
        discount: "Kuchotsera",
        final_price: "Mtengo Womaliza",
        returned: "Wabwerera",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Bwererani",
    count_input: "Nambala ya zinthu zomwe zabwezedwa",
    count_input_message: "Mubweza zinthu zingati?",
    reason_input: "Chifukwa chobwerera",
    reason_input_message: "Sankhani chifukwa chobwezera chinthuchi.",
    note_input: "Kufotokozera",
    note_input_hint: "Fotokozani chifukwa chobwerera..",
    note_input_message:
      "Longosolani chifukwa chobwezera chinthuchi ngati chikufunika.",
    media_message:
      "Mutha kukweza chithunzi, zomvera kapena kanema wazogulitsa pano kuti muthandizidwe bwino pazambiri zamalonda. Kusankha wapamwamba adzatumiza basi ndi kutsimikizira.",
    video: "Kanema",
    voice: "Mawu",
    add_action: "Tumizani pempho lobwezera",
    notifications: "Pempho lanu lobweza lalembetsedwa bwino.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Oda",
    info: {
      title: "Chinthu cha digito chogulidwa",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Zambiri Zanga Payekha",
    name: "Dzina",
    email: "Imelo",
    tel: "Foni",
    identity: "Kutsimikizira",
    success_kyc: "KYC yotsimikizika",
    no_kyc: "Palibe KYC",
    club: "Mulingo Wogwiritsa",
    subscription: "Kulembetsa nkhani",
    leave_shop: "Chotsani sitoloyi ndikuchotsa makasitomala onse",
    leave_shop_action: "Chokani shopu",
    edit_personal_info: "Sinthani zambiri zanu",
    leave_dialog: {
      title: "Chokani shopu",
      message:
        "Kusiya kulembetsa ku sitoloyi sikuchotsa zomwe mwaitanitsa komanso zolemba zanu.",
      action: "Chokani",
    },
    notifications: {
      leave_success: "Chokani shopu",
    },
    club_table: {
      discount: "Kuchotsera",
      limit: "Malire",
      currency: "Ndalama",
      free_shipping: "Kutumiza kwaulere",
    },

    my_profile: {
      title: "Mbiri yanga",
      subtitle: "Izi ndi zambiri za mbiri yanga ya kasitomala ya sitolo.",
      edit_action: "Sinthani mbiri"
    },
    subscribe_status: {
      subscribed: "Ndalembetsa kuti ndilandire nkhani zaposachedwa ndi zotsatsa kudzera pa imelo.",
      unsubscribed: "Sindinalembetse kuti ndilandire nkhani kapena zotsatsa kudzera pa imelo."
    },
    my_club: {
      subtitle: "Mulingo wa kalabu yanga ndi maubwino ake."
    },
    kyc: {
      subtitle: "Izi ndi zambiri za chizindikiritso changa chapadziko lonse."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Ndalama zosungitsira malo",
    deposit_preview: {
      now: "Sungitsani malo tsopano",
      confirms: "Wogulitsa atsimikiza",
      manual: "Ndalama sizichotsedwa zokha",
      later: "Lipirani akatsimikiza",
      note: "Ndalama zosungitsira malo zimachotsedwa pa mtengo wonse. Lipirani zotsala patsamba la oda yanu.",
      refunds: "Kubwezeredwa kwa ndalama zosungitsira malo",
      rate: "{percent}% ya ndalama zanu zosungitsira malo",
      kept: "Wogulitsa amasunga",
    },
    service_balance: "Ndalama zotsala wogulitsa akatsimikizira",
    service_cancel_refund: "Ndalama zobwezedwa mukaletsa",
    service_no_show_refund: "Ndalama zobwezedwa mukapanda kubwera",
    service_other_refund: "Ndalama zina zonse zimabwezedwa zonse.",
    service_deposit_separate: "Itanitsani padera ntchito zomwe zimafuna kulipiriratu.",
    vendor_service_contact_notice: "Ogulitsa amene akusamalira odalayi angathe kuona adiresi yanu ya imelo komanso dzina kapena nambala ya foni imene mwalemba.",
    order_summary: "Chidule cha oda",
    bill_unavailable: "Sitinathe kuwerengera ndalama zanu zonse.",
    retry_bill: "Yesaninso",
    title: "Ngolo yogulira",
    total_price: "Kuchuluka kwake pamodzi",
    shipping: "Mtengo wotumizira",
    free_shipping: "Kutumiza kwaulere",
    shipping_not_pay: "Osaphatikizidwa",
    total_discount: "Kuchotsera kwathunthu",
    customer_club: "Membala wa kalabu ya makasitomala",
    customer_club_discount: "Kuchotsera kwa Membala",
    final_price: "Malipiro Omaliza",
    lead_time: "Nthawi yokonzekera",
    lead_time_unit: "Ola",
    receive_time: "Nthawi yotumizira yomwe mumakonda",
    select_time: "Sankhani Nthawi Yotumizira",
    no_select_time: "Posachedwa pomwe pangathekele",
    transportation_type: "Mtundu wotumizira",
    days_input: "Masiku otumizira",
    days_input_label: "Masiku",
    days_input_no_data: "Sankhani tsiku limodzi",
    time_input: "Nthawi yoperekera",
    time_input_label: "Kutumiza pa",
    time_input_label_no_data: "Sankhani osachepera nthawi imodzi",
    support_cod: "Ndalama potumiza",
    not_support_cod: "Simungathe kulipira kwanuko!",
    final_confirm_action: "Kutsimikizira komaliza",
    pay_and_complete_action: "Lipirani Tsopano",
    pre_confirm_service: "Tumizani pempho",
    cross_selling_discount: "Kuchotsera",

    errors: {
      no_address: "Sankhani adilesi yomwe mukufuna kuti oda yanu atumizidweko.",
      no_phone: "Lowetsani nambala yolumikizirana kuti mugwirizane ndi kulandila katundu.",
      select_billing_country: "Sankhani dziko limene mumalipiritsa",
      select_billing_state: "Sankhani dera lanu lamisonkho",
    },
    same_billing_address: "Zolipiritsa ndizofanana ndi za Wolandira",
    invoice_recipient: "Wolandira invoyisi",
    same_billing_address_desc:
      "Adilesi yolipirira ndiyofanana ndi adilesi yotumizira.",
    custom_billing_info: "Zambiri zolipirira",
    custom_billing_info_desc:
      "Mutha kuyika nambala yanu ya TAX ndikukhazikitsa adilesi ina yolipira.",
    basket_empty: "Basket alibe kanthu",
    browse_products: "Pitirizani kugula",
    extra_shipping_count: "Mudzalandira {count} phukusi.",
    select_location_error:
      "Pezani malo olandirira katundu pamapu ndikudina chizindikiro chomwe chili pakati pa mapu kuti mudziwe adilesi yeniyeni ya wolandila.",

    billing_business_desc: "Ndi akaunti yabizinesi yokhala ndi nambala ya TAX.",
    billing_personal_desc: "Ndi akaunti yanu.",
    business_vat: {
      enter_details: "Lowetsani zambiri zolipirira",
      street_address: "Adilesi ya msewu",
      number_hint: "Kuti VAT ya EU itsimikizidwe, phatikizani chiyambi cha dziko.",
      verification_details:
        "Kutsimikizira kumatumiza nambala yanu ya VAT ndi zambiri za bizinesi yanu ku Njira Yogawana Zambiri za VAT ya EU (VIES).",
      verify: "Tsimikizirani nambala ya VAT",
      complete_details: "Lowetsani dzina lolembetsedwa la bizinesi yanu ndi adilesi yonse yolipirira kuti mutsimikizire.",
      verified: "Nambala ya VAT ndi zambiri za bizinesi zatsimikizika. Malamulo a msonkho wamba akugwira ntchito pa oda iyi.",
      reverse_charge: "VAT yatsimikizika. Msonkho wolipidwa ndi wogula (reverse charge) ukugwira ntchito pa zinthu zoyenerera mu oda iyi.",
      invalid: "Nambala ya VAT sinatsimikizike. Onani nambala ndi dziko. Malamulo a msonkho wamba akugwira ntchito.",
      unavailable: "Kutsimikizira VAT sikukupezeka pakadali pano. Malamulo a msonkho wamba akugwira ntchito.",
      identity_unconfirmed: "VIES sinathe kutsimikizira zambiri za bizinesi izi. Onani dzina ndi adilesi yanu yolembetsedwa. Malamulo a msonkho wamba akugwira ntchito.",
      not_eligible: "Oda iyi siyenerera kutsimikizira VAT ya EU. Malamulo a msonkho wamba akugwira ntchito.",
      save_failed: "Zosintha zanu zolipirira sizinasungidwe.",
      retry_save: "Yesaninso kusunga",
    },
    removed_items: {
      title: "Sizinaphatikizidwe mu oda iyi",
      hint: "Mutha kugulabe zinthu zina zomwe zili mu ngolo yanu. Ngati malo anu kapena adilesi yanu ndi yolakwika, konzani ndipo chinthucho chidzabwerera mu ngolo yanu.",
    },

    no_billing_title: "Palibe malipiro",
    no_billing_desc: "Siyani adilesi yolipirira yopanda kanthu.",

    can_pay_cod_message:"Mutha kulipira oda iyi ndi ndalama mukalandira katundu.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Ola",
    count_input: "Werengani",
    edit_add_ons: "Sinthani zowonjezera",

    price_changed: "Mtengo wasintha. mtengo watsopano:",
    offer: "Pezani {count}x katundu ndi {percent}%.",
    offer_free: "Pezani {count}x kwaulere",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Maadiresi Anga",
    subtitle:"Onani ma adilesi anu osungidwa pano, ndipo onjezani yatsopano mosavuta.",
    new_action: "Adilesi Yatsopano",
    receiver: "Wolandira",
    address: "Adilesi",
    building_no: "pepala lalayisensi",
    building_unit: "Yuniti",
    postcode: "Positi kodi",
    tel: "Foni",
    description: "Zindikirani",

    map: {
      title: "Maadiresi Anga",
      confirm: "Kulembetsa adilesi",
      address_type: "Adilesi",
      receptor_type: "Wolandira",
    },
    add_dialog: {
      title: "Dzina Latsopano Adilesi",
      message: "Lowetsani mutu wa adilesi yatsopano.",
      address_name_input: "Adilesi (yofunikira)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Bweretsani zopempha",
    subtitle:"Onani zopempha zanu zobweza pano. Kwa zinthu zomwe zili ndi ndondomeko yobweza, mutha kutumiza pempho lobweza patsamba la oda.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Zofuna",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Ndemanga Zanga",
    first_post: "Cholemba choyamba",
    last_edit: "Kusintha komaliza",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Makadi Anga Amphatso",
    add_action: "Onjezani khadi",
    add_card_dialog: {
      title: "Onjezani Khadi la Mphatso",
      message:
        "Lowetsani nambala yakhadi ndi nambala yachitetezo. Khadi lamphatso liwonjezedwa ku akaunti yanu.",
      card_number_input: "Nambala yakhadi",
      info: "Chidziwitso: Mukamagula m'sitolo, mudzawonetsedwa mwayi wolipira ndi makadi amphatso. Posankha njira iyi, ndalama za recharge yanu zidzachotsedwa pamtengo woyitanitsa.",
      add_action: "Kulembetsa Makhadi",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Fananizani Zogulitsa",
    action_button: "Yerekezerani",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Palibe zogulitsa zomwe zidawonjezedwa pamndandanda wofananiza.",
      price: "Mtengo",
      type: "Mtundu",
      brand: "Mtundu",
      warranty: "Chitsimikizo",
      variants_comparison: "Fananizani mitundu yazinthu",
      spec: "Mfundo Zaukadaulo",
      pros: "Ubwino",
      cons: "kuipa",
      user_review: "Ndemanga za ogwiritsa ntchito",
      rating: "Muyezo",
      rating_count: "Chiwerengero cha ndemanga",
      info: "Mutha kugawana nawo tebulo lofananizira ndi anzanu potumiza ulalo wotsatirawu, kapena mudzaupeze pambuyo pake posunga ulalowu.",
      copy_action: "Koperani ulalo woyerekezera",
      check_list: ["Inde", "Wachita"],
      cross_list: ["Ayi", "Sanatero"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Zoyambirira zokha",
    only_has_discount: "Kuchotsera",
    price_range: "Mitengo yamitengo",
    brands: "Mtundu",
    main_shop_page: "Sungani tsamba lalikulu",
    home: "Kunyumba",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Wokondedwa {user}, Mwagula izi. Mukuganiza bwanji za mankhwalawa?",
    notification: {
      title: "Zabwino zonse",
      message: "Ndemanga yanu yajambulidwa.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Bulogu",
    add_new_blog: "Bulogu yatsopano",
    popular: "Zotchuka",
    topics: "Mitu",
    suggestions: "Malingaliro",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Zambiri zaife",
    terms: "Mgwirizano pazakagwiritsidwe",
    privacy: "Mfundo zazinsinsi",
    contact_us: "Lumikizanani nafe",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Lumikizanani nafe fomu",
    name: "Dzina",
    email: "Imelo",
    phone: "Foni",
    message: "Uthenga",
    notifications: {
      success: "Uthenga wanu watumizidwa.",
    },
    submitted_title: "Zikomo Potifikira!",
    submitted_message:
      "Timayamikira nthawi yanu yolumikizana nafe. Uthenga wanu walandiridwa ndipo gulu lathu likuwunikanso. Tiyankha posachedwa, ndipo tikukuthokozani chifukwa cha kudekha kwanu panthawiyi. Chidwi chanu ndi ndemanga zanu ndizofunikira kwa ife, ndipo tadzipereka kukupatsani chithandizo chabwino kwambiri.",
  },
  store_chat: {
    title: "Macheza",
    open_chat: "Chezani nafe",
    close: "Tsekani macheza",
    write: "Lembani uthenga",
    photo: "Onjezani chithunzi",
    photo_sign_in: "Lowani kuti muonjezere chithunzi",
    photo_invalid: "Sankhani chithunzi cha PNG, JPEG kapena WebP chosapitirira 5 MB.",
    photo_label: "Chithunzi",
    remove_photo: "Chotsani chithunzi",
    emoji: "Emoji",
    hello: "Moni {name},",
    hello_guest: "Moni,",
    help: "tingakuthandizeni bwanji?",
    open: "Tatsegula pano",
    open_until: "Tatsegula pano, mpaka {time}",
    closed: "Tatseka pano",
    closed_until: "Tatseka, tidzatsegula {time}",
    back_at: "Tidzabweranso {time}",
    day_time: "{day} nthawi ya {time}",
    answer_minutes: "Nthawi zambiri timayankha m'mphindi zochepa",
    answer_hours: "Nthawi zambiri timayankha pasanathe ola limodzi | Nthawi zambiri timayankha pasanathe maola {count}",
    answer_days: "Nthawi zambiri timayankha pasanathe tsiku limodzi | Nthawi zambiri timayankha pasanathe masiku {count}",
    answer_morning: "Tidzayankha m'mawa",
    answer_open: "Tidzayankha tikadzatsegulanso",
    team: "{names} amayankha pano | {names} amayankha pano",
    answered: "{name} wakuyankhani",
    typing: "Akulemba…",
    from: "{name} wa ku {shop}",
    about: "Za {name}",
    this_product: "Katundu uyu",
    order: "Oda {code}",
    quick: "Mayankho achangu",
    conversations: "Macheza anu",
    sign_in: "Lowani",
    sign_in_help: "Onani macheza ndi maoda anu",
    fresh: "Macheza atsopano",
    start: "Yambani macheza atsopano",
    end: "Malizani macheza",
    ended: "Macheza anatha {day}",
    rate: "Tachita bwanji?",
    rate_help: "{name} ndi gulu lathu adzaona muyeso wanu.",
    rate_help_team: "Gulu lathu lidzaona muyeso wanu.",
    thanks: "Zikomo!",
    rate_1: "Zoipa",
    rate_2: "Sizabwino",
    rate_3: "Zili bwino",
    rate_4: "Zabwino",
    rate_5: "Zabwino kwambiri",
    where: "Tikuyankheni kuti?",
    where_help: "Yankho lathu lidzafika pano komanso pa imelo.",
    name: "Dzina lanu",
    send_message: "Tumizani uthenga",
    sent_title: "Uthenga watumizidwa",
    away: "Tatseka pano. Yankho lathu lidzafikanso pa imelo.",
    away_until: "Tatseka pano, tidzatsegula {time}. Yankho lathu lidzafikanso pa imelo.",
    sent: "Zatumizidwa",
    not_sent: "Sizinatumizidwe",
    retry: "Yesaninso",
    copy_code: "Koperani khodi",
    off: "kuchotsera",
    use_in_cart: "Gwiritsani mu ngolo",
    used: "Yagwiritsidwa mu ngolo yanu",
    cart_empty: "Choyamba onjezani chinthu mu ngolo yanu, kenako gwiritsani khodi iyi.",
    from_price: "Kuyambira {price}",
    up_to: "Mpaka {price}",
    until: "mpaka {date}",
    gift_card: "Khadi la Mphatso",
    gift_added: "Yaonjezedwa ku akaunti yanu",
    gift_cards: "Onani makhadi anga amphatso",
    in_cart: "Mu ngolo yanu",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Kutsimikizira Malipiro",
      payment_success: "Malipiro amalizidwa.",
      buy_title: "Gulani",
      pay_by_giftcards: "Oda yanu idalipidwa ndi khadi lamphatso.",
      free_order: "Oda yanu ndi yaulere.",
      pay_by_cod: "Oda yanu yawonjezedwa ngati ndalama mukabweretsa.",
      pay_by_dir:
        "Oda yanu yawonjezedwa bwino. Tsopano mutha kulipira mwachindunji kutengerapo ndalama ndikukweza chiphaso chamalipiro patsamba la dongosolo.",
      pay_title: "Malipiro",
      qr_code_payment: "Adilesi ya QR yolipira yapangidwa.",
      connecting_to_online_gateway: "Kulumikizana ndi njira yolipira pa intaneti.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Anatsalira kuyambira pachiyambi",
    title_between_start_end: "Anakhalabe mpaka mapeto",
    title_after_end: "Zatha",
    title_no_start_end: "Popanda nthawi!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Mutha kulandira mphatso imodzi pa oda.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Sankhani kuponi",
    coupon_code: "Kupon kodi",
    add_coupon: "Onjezani kuponi",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Fomu ya avocado siwololedwa!",
    last_update: "Kusintha komaliza:",
    step1:
      "1. Lowetsani dzina ndi tsatanetsatane wa chinthu chomwe mukufuna kuyitanitsa, kenako dinani batani lowonjezera.",
    title_plc: "Lowetsani dzina la malonda.",
    description_plc: "Kodi muli ndi kufotokozera zambiri zamalonda?",
    link_plc: "Kodi muli ndi ulalo wazinthu?",
    image: "Zithunzi Zamalonda",
    image_msg: "Mukhoza kutumiza chithunzi cha mankhwala ngati pakufunika.",
    add_item: "Onjezani chinthu",
    items_list: "Mndandanda wazinthu zomwe mwapemphedwa",
    currency_msg: "Muyenera kulipira kuchuluka kwa odayi ndi ndalamayi.",
    step2:
      "2. Mukawonjezera zinthu zonse zomwe mukufuna, dinani batani la pempho la oda. Pakadali pano, tiwonanso dongosolo ndikudziwitsani za mtengo wake. Podina ulalo uwu, mudzatha kuwona mtengo ndi ulalo wolipira.",
    order_action: "Kulembetsa kuyitanitsa",
    show_all: "Onetsani Zonse",
    show_accepted: "Onetsani Zinthu Zotsimikizika",
    last_orders: "Mndandanda wamaoda anu aposachedwa",
    pending_status: "tikuwunikidwa",
    check_now: "Onani dongosolo",
    add_new_order: "Pangani Dongosolo Latsopano",
    pay_online: "Lipirani pa intaneti",
    pricing_not_completed_message:
      "Zogula zanu zikuwunikidwa. Oda yanu idzawunikidwanso ndikuyika mtengo posachedwa ndipo mudzatha kulipira.",

    select_address_message:
      "Chonde lowetsani adilesi yanu, ndiyeno mutha kutumiza oda.",

    delete_item_dialog: {
      title: "Chotsani chinthucho pangolo yogulira",
      message: "Kodi mukufuna kuchotsa chinthuchi m'ngolo?",
      action: "Inde, chotsani",
    },

    notifications: {
      order_success: "Oda yanu idapangidwa bwino.",
      delete_success: "Chinthu chafufutidwa.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Kuyitanitsa kupanga",
    message:
      "Pangani mndandanda wazinthu zomwe mukufuna kugula posanthula kachidindo.",

    currency_msg: "Ndalama yomwe mukufuna kulipira nayo.",
    order_action: "Malipiro",
    add_new_order: "Dongosolo latsopano",
    continue_order: "Pitirizani kuyitanitsa",

    delete_item_dialog: {
      title: "Chotsani chinthucho pangolo yogulira",
      message: "Kodi mukufuna kuchotsa chinthuchi m'ngolo?",
      action: "Inde, chotsani",
    },
    notifications: {
      order_success: "Oda yanu idapangidwa bwino.",
      delete_success: "Chinthu chafufutidwa.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Kwezani chithunzi cha risiti yolipira.",
    upload_payment_receipt_done:
      "✔ Mwakweza kale chithunzi cha risiti, dikirani kuti tivomereze. Ngati mukufuna kusintha, mutha kusintha chithunzi choyambirira ndi chatsopano.",
    public_form_title: "Zambiri zamaakaunti zotengera ndalama",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Mndandanda wa zochita",
      message: "Tchulani mitu ya ntchito yomwe mukufuna kugwira ndikudziwitsa wogula momwe yapitira patsogolo.",
    },
    booking: {
      title: "Kusungitsa / Kusungitsa",
      message: "Lamuloli lidzakonzedwa panthawi yodziwika, kasitomala wasankha nthawi yomwe akufuna, ngati mukufuna kusintha nthawi yomwe mwasankha, mudziwitse kasitomala.",

      selected_checkin: "Kulowa kosankhidwa ndi kasitomala",
      selected_checkout: "Kutuluka kosankhidwa ndi kasitomala",
      change_days_question:
        "Kodi muyenera kusintha pamasiku omwe kasitomala asankha?",
      show_calendar: "Onetsani Kalendala Yamaoda",
    },
    pricing: {
      title: "Mitengo",
      message: "Kodi mumalipira ndalama zingati pantchitoyi?",
    },
    subscription: {
      title: "Kulembetsa",
      message:
        "Mukhoza kusankha nthawi yolembetsa pogula ntchitoyi tsiku ndi tsiku. Mudziwitse wogula ngati mukufuna kusintha zikhalidwe zomwe mwalowa kale.",
      duration: "Nthawi yolembetsa",
    },
    charge: {
      title: "Kulipiritsa",
      message:
        "Mwatchula mtengo wa chinthuchi. Mutha kusintha kuchuluka kwa mtengo wazinthu zomwe zagulidwa ndi kasitomala.",
      charge: "Kulipiritsa",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Tikudikirira kuwona mwayi wofikira...",
    no_access_message:
      "Tsoka ilo, mulibe mwayi wopita kusitolo yathu.<br/> Chonde titumizireni.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Gawani dongosolo",
    title: "Gawani izi ndi ena.",
    message:
      "Ndi ulalo wotetezedwa, gawanani ndi omwe mumawadziwa okha. Aliyense amene ali ndi ulalowu akhoza kutengera zomwe mwaitanitsa ndikuwona adilesi yomwe mwasankha. Zikhala ndi zambiri zangolo yanu yamakono.",
    valid_period: "Ulalo uwu utha pakatha maola 48.",
    import_order_action: "Kuitanitsa kunja",
    retrieve_dialog_title: "Pezani dongosolo lakunja",
    address_included: "Gawani zinthu za basket + Adilesi",
    address_excluded: "Gawani zinthu zamabasiketi okha",
    shared_cart_title: "Ngolo yogawidwa kwa inu",
    shared_cart_help: "Onani katundu uyu ndipo muwonjezere ku ngolo yanu mukakonzeka.",
    shared_cart_quantity: "Kuchuluka: {count}",
    shared_cart_action: "Onjezerani ku ngolo yanga",
    shared_cart_added: "Zinthu zawonjezeredwa ku ngolo yanu",
    shared_cart_add_failed: "Zinthu sizinathe kuwonjezeredwa. Chonde yesaninso.",
    shared_cart_unavailable: "Ulalo wa ngolo uwu sukupezeka. Pemphani sitolo kuti ikutumizireni ulalo watsopano.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Mitengo",
    inventory: "Katundu",
    discount: "Kuchotsera",
  },

  rating: {
    product_rating_message:
      "Chogulitsachi chalandila {rate} mwa nyenyezi 5 ndikuvoteledwa ndi anthu {rate_count}.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Onani!",
      same_tags_subtitle: "Pezani zinthu zambiri zofananira.",
      same_category_subtitle: "Pezani zinthu zochititsa chidwi kwambiri m'gululi.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Yitanitsani {product} ndi",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Onani sitolo ya {vendor}",
  },

  login: {
    welcome: "Takulandirani",
  },


};
