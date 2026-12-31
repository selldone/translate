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
    buy_in_store: "Thenga evenkileni",
    buy_handoff: "Qhubekela evenkileni ukuze ugqibezele ukuthenga kwakho.",
    open_image: "Vula umfanekiso wemveliso",
    select_media: "Khetha imidiya {number}",
    previous_media: "Imidiya yangaphambili",
    next_media: "Imidiya elandelayo",
    price_unavailable: "Ixabiso alifumaneki",
    price_unavailable_help: "Ixabiso lolu khetho alifumaneki. Vula ivenkile ukuze ujonge ixabiso langoku.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Kubi kakhulu", "Kubi", "Kuqhelekile", "Kuhle", "Kugqwesile"],

  /** @see SFooterSection **/
  footer: {
    map: "Imephu",
    email: "I-imeyile",
    phone: "Ifowuni",
    address: "Idilesi",

    copyright:
      "Ukusetyenziswa komxholo kuphela ngeenjongo ezingezo zentengiso kunye nokubhekiselele kumthombo (ikhonkco kunye {shop_title}). Onke amalungelo agciniwe kwi- {shop_title}.",
    powered_by: "Ixhaswa ngu",
    privacy: "Umthetho wabucala",
    term_of_use: "Imimmiselo yokusebenzisa",
    shop_app_setting: "Ukuseta ivenkile kunye neGDPR",

    dialog_setting: {
      title: "Isetingi yezicelo zevenkile",
      app_list: "Uluhlu lwezicelo",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Ithengisiwe",
    review_unit: "Uphononongo",
    not_original: "Ayiyonto yoqobo",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Hluza",
    native: {
      title: "Ukungena kwesicelo",
      message:
        "Olu setyenziso lufuna ukufikelela kulwazi lweakhawunti yakho yevenkile. Oku kuquka ukufikelela kwigama, inombolo yoqhagamshelwano, idilesi, i-imeyile, imbali yee-odolo, ukwenza ii-odolo nokuposa izimvo kule venkile.",
      message_bold:
        "Qinisekisa ukusebenzisa usetyenziso olusemthethweni lwevenkile ukuze ungene kule venkile.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Misa nge",
    title_small: "Misa nge..",
    nothing: "Akukho nto",
    most_views: "Iimbono ezininzi",
    most_likes: "Okudume kakhulu",
    most_recent: "Entsha",
    most_sell: "Ethengisa ngokugqibelele",
    cheapest: "Ngexabiso eliphantsi",
    most_expensive: "Ibiza kakhulu",
    only_available: "Iyafumaneka",
    view_mode: {
      normal: "Okuqhelekileyo",
      grid: "Igridi",
      list: "Uluhlu",
      insta: "Imboniselo ye-Instagram",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Umgunyathi",
    action: "Ifandesi",
    compare_limit: "Izinto ezili-10 umda",
    compare_add: "Yongeza kuThelekisa",
    compare_be_in_list: "Kuluhlu lokuthelekisa",

    type: "Uhlobo",
    brand: "Uphawu",
    category: "Udidi",
    discount: "Isaphulelo",
    track_price: "Landela ixabiso",
    waiting_for_auction: "Ulinde ifandesi?",
    inform_auction: "Ndixelele ngefandesi",
    return_in_days: "{days} IiNtsuku zeWaranti yokuBuyisa",
    support24h7: "Ukuxhasa iiyure ezingama-24 iintsuku ezi-7",
    support_normal: "Inkxaso yeeyure zokusebenza",
    original_guarantee: "Isiqinisekiso sokuqala",
    cod_payment: "Imali ekunikezelweni kwenkxaso",

    pros: "Izinto eziluncedo",
    cons: "Ububi",

    external_link: "Funda ngokugqithisileyo",
    notifications: {
      congratulation: "Sivuyisana nawe",
      waiting_list_add_success:
        "Siza kukwazisa xa le mveliso ithengiswa.",
      waiting_list_delete_success: "Uphumile kuluhlu lokulinda kwifandesi.",
    },

    offer_message: "Thenga {min_quantity} Fumana {percent}% isaphulelo kwezi zinto",
    up_to: "Ukuya kuthi ga kwi- {per_order}x nge-odolo nganye",
    get_free: "PHUMELA",
    get_off: "Fumana isaphulelo se-{percent}%",
    select_a_vendor_message: "Nceda ukhethe umthengisi.",
    product_description_header: "Ukwazisa {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Isixa esihlawuliswayo · {count} {unit}",
    estimated_total: "Iyonke eqikelelweyo",
    enter_area: "Faka ububanzi nobude",
    enter_volume: "Faka ububanzi, ubude nokuphakama",
    check_dimensions: "Jonga imilinganiselo ephawuliweyo",
    minimum_size: "Ubuncinane obuhlawuliswayo · {count} {unit}",
    invalid_dimension: "Faka {range} {unit}",
    min_dimension: "Ubuncinane {min} {unit}",
    max_dimension: "Ubuninzi {max} {unit}",
    size_unavailable: "Obu bukhulu bungaphandle kwesixa esifumanekayo. Jonga imilinganiselo.",
    update_size: "Hlaziya ubukhulu kwinqwelo",
    waiting_for_availability: "Ilinde ukufumaneka",
    inform_me_when_available: "Ulinde oku?",
    pay_buy: "Hlawula & Thenga",
    quantity: "Bala",
    quantity_in_basket: "Izinto kwinqwelo",
    count_unit: "into",
    remove: "Susa",
    add_to_basket: "Ngeza kwitshathi",
    buy: "Thenga",
    subscribe_now: "Bhalisa Ngoku",
    unsubscribe: "Yeka ukubhalisa",
    select_a_subscription_plan: "Khetha isicwangciso kuqala!",
    manage_subscriptions: "Lawula imirhumo",
    notifications: {
      inform_add_success: "Siza kukwazisa xa sele ikhona.",
      inform_remove_success: "Ususiwe kuluhlu lokulinda.",
    },
    zip_pin_input: "Ikhowudi yeposi / PIN",
    zip_pin_not_available_msg: "Ayifumaneki kule ndawo!",
    zip_pin_placeholder: "Khetha ikhowudi yeposi/PIN...",
    sales_location: "Uthenga usuka phi?",
    sales_location_country: "Ilizwe",
    sales_location_state: "Iphondo okanye ingingqi",
    sales_location_postal: "Ikhowudi yeposi okanye i-ZIP",
    sales_location_use: "Sebenzisa le ndawo",
    sales_location_saved: "Indawo ikhethiwe",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Uphononongo",
    spec: "Iinkcukacha",
    comments: "Amagqabantshintshi",
    price: "Ixabiso",
    rate: "Ixabiso",
    comment: "Izimvo",
    warranty: "Iwaranti",
    return_policy: "Umthetho WOKUBUYISA",
    guide: "Isikhokelo",
    shipping: "Ukuhambisa ngenqanawe",
    related_products_title: "Iimveliso ezinxulumeneyo",
    related_categories_title: "Fumana kwingqokelela",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Imbali yeeodolo",
      profile: "Iprofayile yam",
      favorites: "Izinto eziziThandayo",
      gift_cards: "Amakhadi esipho",
      return_requests: "Iiodolo ezibuyisiweyo",
      basket: "Isikhoji sokuthenga",
    },
    user_menu: {
      my_shops: "Iivenkile Zam",
      go_to_admin: "Lawula {shop_name}",
      exit_from: "Phuma {shop_name}",
      logout_failed: "Akukwazekanga ukuphuma. Nceda uzame kwakhona.",
      chips: "{chips} Iitshiphusi",
    },
    login_to_shop: "Ngena kwiVenkile",
    login_to_shop_short: "Ngema",
    item_in_basket_message: "{count} Le nto ikwinqwelo yakho.",
    search_title: "Khangela evenkileni {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Inqwelo",
    basket_is_empty: "Inqwelo yakho ayinanto.",
    total_price: "Iyonke",
    view_basket: "Inqwelo Yakho",
    more: "Kaninzi ...",
    accept_and_pay: "Phuma",
    items: "Izinto",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Yaliwe",
    table: {
      code: "Ikhowudi yeodolo",
      reserved: "Umhla",
      delivery_state: "Ubume bokuhanjiswa",
      price: "Ixabiso lilonke",
      status: "Ubume bentlawulo",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Ikhowudi yeodolo",
      items: "Izinto",
      reserved: "Umhla",
      delivery_state: "Ubume bangoku",
      price: "Ixabiso lilonke",
      status: "Ubume bentlawulo",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Ikhadi lesipho",
      comments: "Amagqabantshintshi",
      favorites: "Ezizithandayo",
      return_requests: "Ukubuyisela",
      addresses: "Iidilesi",
      profile: "iprofayile",
      orders: "Iiodolo",
      wallets: "Izipaji",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Izipaji zam",
    subtitle: "Ukuba ufanelekile kwaye inkqubo yokubuyiselwa kwemali iyasebenza, inxalenye yeodolo yakho iya kufakwa kwisipaji sakho. Ungayisebenzisa le mali kuthengo lwakho olulandelayo."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Ibhalansi yesipaji sam",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Umyalelo",

    hero: {
      placed: "Wenziwe ngo-{date}",
      items: "{count} into | {count} izinto",
      track: "Landela ipasile",
      cancel_countdown: "Ixesha eliseleyo phambi kokuba lo myalelo urhoxiswe:",
      pay: { title: "Gqibezela intlawulo yakho", lead: "Umyalelo wakho ugciniwe. Hlawula ngoku size siwuthumele kumthengisi." },
      review: { title: "Umyalelo ufunyenwe", lead: "Umthengisi uphonononga umyalelo wakho kwaye uza kuwuqinisekisa kungekudala." },
      confirmed: { title: "Umyalelo uqinisekisiwe", lead: "Umthengisi uqinisekisile umyalelo wakho kwaye uza kuqalisa ukuwulungiselela." },
      preparing: { title: "Umyalelo wakho uyalungiselelwa", lead: "Umthengisi ulungiselela umyalelo wakho." },
      sent: { title: "Usendleleni uza kuwe", lead: "Umyalelo wakho uthunyelwe. Wulandele ngeenkcukacha zokulandela ezingezantsi." },
      pickup: { title: "Ulungele ukulandwa", lead: "Umyalelo wakho ukulindile kwindawo yokulanda." },
      pickup_action: "Iinkcukacha zokulanda",
      delivered: {
        title: "Uhanjisiwe",
        lead: "Umyalelo wakho ugqityiwe. Enkosi ngokuthenga kwakho.",
        lead_dated: "Umyalelo wakho uhanjiswe ngo-{date}.",
        lead_return: "Izinto ezifanelekileyo zingabuyiswa de kube ngu-{date}.",
      },
      cancelled: { title: "Umyalelo urhoxisiwe", lead: "Lo myalelo urhoxisiwe." },
    },

    credit_notes: {
      title: "Iinowuthi zekhredithi",
      invoice: "I-invoyisi yokuqala",
      issued: "Ikhutshwe ngo-{date}",
      full: "Imbuyekezo epheleleyo",
      partial: "Imbuyekezo eyinxalenye",
      preview: "Jonga i-PDF",
      preview_named: "Jonga i-PDF yenowuthi yekhredithi {number}",
      download: "Khuphela i-PDF",
      download_named: "Khuphela i-PDF yenowuthi yekhredithi {number}",
      unavailable: "Iinowuthi zekhredithi azikwazanga ukulayishwa.",
      denied: "Iinowuthi zekhredithi azifumaneki ngolu fikelelo lomyalelo.",
      pdf_unavailable: "Le PDF ayikwazanga ukuvulwa. Zama kwakhona.",
      retry: "Zama kwakhona",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Intlawulo",
      payment_waiting: "Ilinde intlawulo",
      payment_completed: "Ihlawulwe",
      table: {
        title: "Isihloko",
        amount: "Isixa",
        description: "Inkcazo",
      },
      total_payment: "Imali ehlawulweyo",
      discount: "Isaphulelo",
      discount_code: "Ikhowudi yesaphulelo",
      delivery_fee: "Imali yohambisa ngenqanawe",
      delivery_fee_after: "Akukho kuhanjiswa kuhlawulweyo",

      total_price: "Ixabiso lezinto ezipheleleyo",
      total_items_discount: "Izinto Isaphulelo",
      total_price_after_offers: "Iyonke emva kokufaka izicelo",
      total_order_price_before_tax: "Ixabiso elipheleleyo lerhafu",

      buyer_payment: "Imali yentlawulo yomthengi",

      payment_is_in_require_capture_message:
        "Siyifumene intlawulo yakho, kodwa ayikabanjwa okwangoku.",
      settle_the_earlier_bill_first: "Hlawula ityala langaphambili kuqala!",
      total: "Iyonke",
      invoice_pdf: "Khuphela i-invoyisi (PDF)",
      details: "Iinkcukacha zentlawulo",
      subscribed: "Umrhumo uyasebenza",
      unsubscribed: "Umrhumo urhoxisiwe",
      not_paid_yet: "Akukahlawulwa",
      cash_review_pending: "Intlawulo yemali eziinkozo iyajongwa",
      by_subscription: "Ngomrhumo",
      portal: "Lawula umrhumo",
      portal_note: "Imbali yeentlawulo, izicwangciso zangoku neendlela zokuhlawula ezigciniweyo.",
    },
    billing: {
      title: "Iinkcukacha zokuhlawulisa",
      tax_id: "Inombolo yerhafu",
    },
    chat: {
      empty: "Unemibuzo ngalo myalelo? Thumela umyalezo kumthengisi apha.",
      placeholder: "Bhalela umthengisi umyalezo",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Umthengi akafikanga",
      your_timezone: "Ummandla wakho wexesha",
      provider_time: "Ixesha lomboneleli wenkonzo",
      add_to_calendar: "Yongeza kwikhalenda",
      appointment_reminder: "Ndithumelele i-imeyile kwiyure enye phambi kwedinga",
      title: "Inkqubela yenkonzo",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Izicelo zokubuyisa",
    },
    files: {
      scan_note: "Skena iifayile ozikhuphelileyo nge-antivirus yakho phambi kokuba uzivule.",
      count: "ifayile e-{count} | iifayile ezi-{count}",
      contact: "Qhagamshelana nevenkile",
      paused: "Ukukhuphela kumisiwe okwethutyana.",
      paused_until: "Ukukhuphela kumisiwe de kube ngu-{date}.",
      paused_note: "Ifayile yakho ikhuselekile kwaye umyalelo wakho uhlala kwiakhawunti yakho. Qhagamshelana nevenkile.",
      paused_until_note: "Umda wokukhuphela wevenkile uphelile okwangoku. Ifayile yakho ikhuselekile kwaye umyalelo wakho uhlala kwiakhawunti yakho. Qhagamshelana nevenkile ukuba udinga ifayile kwangethuba.",
      paused_list_note: "Qhagamshelana nevenkile ukuba udinga ifayile kwangethuba.",
      gone: "Le fayile ayisafumaneki.",
      gone_note: "Qhagamshelana nevenkile. Umyalelo wakho nerisithi yawo zihlala kwiakhawunti yakho.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Ukurhoxa kumyalelo",
      withdrawn: "Urhoxile kulo myalelo.",
      until: "Ungarhoxa kulo myalelo de kube ngu-{date}.",
      expired: "Ixesha lokurhoxa kulo myalelo liphelile.",
      expired_on: "Ixesha lokurhoxa kulo myalelo liphele ngo-{date}.",
      no_auto_refund:
        "Imbuyekezo ezenzekelayo ayixhaswa kule ndlela yokuhlawula. Nceda uqhagamshelane nomthengisi.",
      action: "Rhoxa kumyalelo",
      confirm_title: "Qinisekisa ukurhoxa kumyalelo",
      confirm_message:
        "Eli nyathelo licela imbuyekezo epheleleyo ezenzekelayo yemali ehlawulweyo. Ukuba umyalelo awukathunyelwa, uza kurhoxiswa ngokuzenzekelayo.",
      confirm_check:
        "Ndiyaqinisekisa ukuba ndifuna ukurhoxa kulo myalelo kwaye ndicela imbuyekezo epheleleyo.",
      confirm_action: "Qinisekisa ukurhoxa",
      submitted: "Isicelo sokurhoxa kumyalelo singenisiwe.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Ukuhanjiswa",
      subtitle: "Ulwazi lomthengi",
      confirm_received_action: "Qinisekisa isiPhumo seMveliso",
      confirm_received_info:
        "Cofa iqhosha lokuqinisekisa ukuba ufumene umyalelo. Ukuba kuyimfuneko, uya kukwazi ukuhambisa ukuthunyelwa ukuba ufumana isiqinisekiso.",
      confirm_title: "Uwufumene umyalelo wakho?",
      confirm_pickup_title: "Uwulandile umyalelo wakho?",
      confirm_auto: "Kungenjalo uza kugqitywa ngokuzenzekelayo {when}.",
      Recipient: "Umamkeli",
      bill: "I-invoyisi",
      name: "Igama",
      tel: "Ifowuni",
      email: "I-imeyile",
      country: "Ilizwe",
      state: "Umbuso",
      city: "Isixeko",
      address: "Idilesi",
      building_no: "Inombolo yesakhiwo",
      unit_no: "Inombolo yeyunithi",
      postal_code: "Ikhowudi yeposi",
      description: "Inkcazo",
      order_delivered: "Umyalelo uhanjisiwe.",
      delivery_time: "Ixesha lokuzisa",
      tracking_code: "Ikhowudi yokulandelela",
      tracking_url: "URL yokulandela",
      copy: "Kopa",
      copied: "Ikopiwe",
      track_carrier: "Landela kwiwebhusayithi yenkampani yothutho",
      delivered_on: "Uhanjiswe ngo-{date}.",
      picked_up_on: "Ulandwe ngo-{date}.",
      cancelled_before_ship:
        "Lo myalelo urhoxiswe phambi kokuba uthunyelwe. Akukho nto iza kuhanjiswa.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Uhlaziyo lokuthunyelwa",
        pickup_title: "Uhlaziyo lokulanda",
        carrier: "Inkampani yothutho",
        service: "Inkonzo yokuthumela",
        courier: "Umthunywa wevenkile",
        store: "Ukuhanjiswa yivenkile",
        call_courier: "Tsalela umthunywa",
        waiting: "Uhlaziyo lokulandela luya kuvela apha xa umyalelo uthunyelwe.",
        waiting_pickup:
          "Uya kubona apha xa umyalelo wakho ulungele ukulandwa.",
        placed: "Umyalelo wenziwe",
        scheduled: "Ukulandwa yinkampani yothutho kucwangcisiwe",
        sent_service: "Unikezelwe ku-{carrier}",
        sent_courier: "Unikezelwe kumthunywa",
        sent_store: "Uthunyelwe ngu-{seller}",
        ready: "Ulungele ukulandwa",
        ready_note: "Umyalelo wakho ukulindile kwindawo yokulanda.",
        transit: "Usendleleni",
        transit_service:
          "Ipasile yakho ithwelwe ngu-{carrier}. Uhlaziyo olutsha lwenkampani yothutho luya kuvela apha.",
        transit_courier: "U-{carrier} usendleleni nomyalelo wakho.",
        transit_store:
          "Lo myalelo uhanjiswa ngu-{seller} ngokwakhe. Le ndlela ayinako ukulandela ngqo.",
        scan: "Uhlaziyo lwenkampani yothutho",
        cod_paid: "Intlawulo iqokelelwe xa kuhanjiswa",
        delivered: "Uhanjisiwe",
        delivered_note: "Unikezelwe kumamkeli",
        picked_up: "Ulandiwe",
        picked_up_note: "Ulandwe kwindawo yokulanda",
        returned: "Ubuyiselwe kumthengisi",
        returned_note: "Ipasile ibuyiselwe umva kwaye ayizange ifike kuwe.",
        canceled: "Ukuthunyelwa kurhoxisiwe",
        canceled_note: "Olu thumelo lurhoxiswe ngumthengisi okanye yinkampani yothutho.",
        next_delivery: "Ukuhanjiswa",
        next_pickup: "Ukulanda",
      },

      notifications: {
        confirm_delivery: "Iodolo yakho iqinisekisiwe.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Isiqinisekiso sokuvela kwempahla",
      return: "Buyela",
      return_item: "Buyisa into",
      customized: "Yenziwe ngokwezifiso",
      waiting_confirm: "Ilinde ukuba umthengisi ayiqinisekise le nto",
      returnable_until: "Ingabuyiswa de kube ngu-{date}",
      return_requested: "Ukubuyisa kuceliwe",
      view_request: "Jonga isicelo",
      table: {
        product: "Igama lemveliso",
        count: "Bala",
        unit_price: "Ixabiso lento",
        total_price: "Ixabiso lilonke",
        discount: "Isaphulelo",
        final_price: "Ixabiso lokugqibela",
        returned: "Ijikisiwe",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Buyela",
    count_input: "Inani lezinto ezibuyisiweyo",
    count_input_message: "Zingaphi izinto ozibuyiselayo?",
    reason_input: "Isizathu sokubuya",
    reason_input_message: "Khetha isizathu sokubuyisela le nto.",
    note_input: "Inkcazo",
    note_input_hint: "Chaza isizathu sokubuya ..",
    note_input_message:
      "Chaza isizathu sokubuyisela le nto ukuba iyimfuneko.",
    media_message:
      "Ungalayisha umfanekiso, iaudio okanye ividiyo yemveliso apha ukuze ufumane inkxaso engcono yolwazi lobume bemveliso. Ukukhetha ifayile kuya kuthumela kwaye kuqinisekise ngokuzenzekelayo.",
    video: "Ividiyo",
    voice: "Ilizwi",
    add_action: "Thumela isicelo sokubuyisela",
    notifications: "Isicelo sakho sokubuya sibhaliswe ngempumelelo.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Umyalelo",
    info: {
      title: "IMveliso ethengiweyo ebonakalayo",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Ulwazi lwam lomntu siqu",
    name: "Igama",
    email: "I-imeyile",
    tel: "Umnxeba",
    identity: "Uqinisekiso",
    success_kyc: "I-KYC eqinisekisiweyo",
    no_kyc: "Akukho KYC",
    club: "Inqanaba lomsebenzisi",
    subscription: "Umrhumo weendaba",
    leave_shop: "Shiya le venkile kwaye ususe onke amanqanaba abathengi",
    leave_shop_action: "Shiya ivenkile",
    edit_personal_info: "Hlela ulwazi lomntu",
    leave_dialog: {
      title: "Shiya ivenkile",
      message:
        "Ukungazibandakanyi kule venkile akusayi kucima ulwazi lweodolo yakho kunye neerekhodi.",
      action: "Hamba",
    },
    notifications: {
      leave_success: "Shiya ivenkile",
    },
    club_table: {
      discount: "Isaphulelo",
      limit: "Umda",
      currency: "Imali",
      free_shipping: "Ukuhanjiselwa ngenqanawe mahala",
    },

    my_profile: {
      title: "Iprofayile yam",
      subtitle: "Le yinkcukacha zeprofayile yam yomthengi yale venkile.",
      edit_action: "Hlela iprofayile"
    },
    subscribe_status: {
      subscribed: "Ndibhalisele ukufumana iindaba zamva nje kunye nezonyuso nge-imeyile.",
      unsubscribed: "Andibhaliselanga ukufumana iindaba okanye izonyuso nge-imeyile."
    },
    my_club: {
      subtitle: "Inqanaba lam leklabhu kunye nezibonelelo zalo."
    },
    kyc: {
      subtitle: "Le yinkcukacha zam zokuchongwa zehlabathi."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Idiphozithi yokubhukisha",
    deposit_preview: {
      now: "Idiphozithi ngoku",
      confirms: "Umthengisi uyaqinisekisa",
      manual: "Imali ayizukutsalwa ngokuzenzekelayo",
      later: "Hlawula emva kokuqinisekiswa",
      note: "Idiphozithi itsalwa kwisixa esipheleleyo. Hlawula eseleyo kwiphepha leodolo yakho.",
      refunds: "Ukubuyiselwa kwediphozithi",
      rate: "{percent}% yediphozithi yakho",
      kept: "Umthengisi ugcina",
    },
    service_balance: "Imali eseleyo emva kokuqinisekiswa ngumthengisi",
    service_cancel_refund: "Imbuyiselo xa urhoxisa",
    service_no_show_refund: "Imbuyiselo xa ungafikanga",
    service_other_refund: "Zonke ezinye iintlawulo zibuyiselwa ngokupheleleyo.",
    service_deposit_separate: "Faka iodolo eyahlukileyo yeenkonzo ezifuna idiphozithi.",
    vendor_service_contact_notice: "Abathengisi abasingatha le odolo banokubona idilesi yeimeyile yakho kunye negama okanye inombolo yefowuni oyifakayo.",
    order_summary: "Isishwankathelo somyalelo",
    bill_unavailable: "Asikwazanga ukubala iyonke yakho.",
    retry_bill: "Zama kwakhona",
    title: "Isikhoji sokuthenga",
    total_price: "Imali iyonke",
    shipping: "Imali yohambisa ngenqanawe",
    free_shipping: "Ukuhanjiselwa ngenqanawe mahala",
    shipping_not_pay: "Ayiqukwanga",
    total_discount: "Isaphulelo sisonke",
    customer_club: "ILungu leKlabhu yoMthengi",
    customer_club_discount: "Isaphulelo seLungu",
    final_price: "Intlawulo yokugqibela",
    lead_time: "Ixesha lokulungiselela",
    lead_time_unit: "Yure",
    receive_time: "Ixesha lokuhambisa elikhethiweyo",
    select_time: "Khetha Ixesha loThunyelo",
    no_select_time: "Ngokukhawuleza okukhulu",
    transportation_type: "Uhlobo lokuthumela ngenqanawa",
    days_input: "Iintsuku zokuhanjiswa",
    days_input_label: "Iintsuku",
    days_input_no_data: "Khetha ubuncinane usuku olunye",
    time_input: "Ixesha lokuzisa",
    time_input_label: "Ukuhanjiswa nge",
    time_input_label_no_data: "Khetha nokuba linye ixesha lokuphumla",
    support_cod: "Imali xa kuziswa",
    not_support_cod: "Awukwazi ukuhlawula ekuhlaleni!",
    final_confirm_action: "Ukuqinisekiswa komyalelo wokugqibela",
    pay_and_complete_action: "Bhatala ngoku",
    pre_confirm_service: "Ngenisa isicelo",
    cross_selling_discount: "Isaphulelo seNgqokelela",

    errors: {
      no_address: "Khetha idilesi ofuna iodolo yakho ithunyelwe kuyo.",
      no_phone: "Faka inombolo yoqhagamshelwano ukulungelelanisa ukwamkelwa kwempahla.",
      select_billing_country: "Khetha ilizwe ohlawula ngalo",
      select_billing_state: "Khetha ummandla wakho werhafu",
    },
    same_billing_address: "Ulwazi lwentlawulo luyafana nolwazi lwaMamkeli",
    invoice_recipient: "Umamkeli we-invoyisi",
    same_billing_address_desc:
      "Idilesi yokuhlawula iyafana nedilesi yokuthumela.",
    custom_billing_info: "Ulwazi olwahlukileyo lokuhlawula",
    custom_billing_info_desc:
      "Ungafaka inombolo yakho yerhafu kwaye usete idilesi eyahlukileyo yokuhlawula.",
    basket_empty: "Ingobozi ayinanto",
    browse_products: "Qhubeka uthenga",
    extra_shipping_count: "Uya kufumana {count} iipakethe.",
    select_location_error:
      "Fumana indawo yokufumana ukuthunyelwa kwimephu kwaye nqakraza kwisalathisi esiphakathi kwimephu ukumisela idilesi echanekileyo yommkeli.",

    billing_business_desc: "Yiakhawunti yeshishini enenombolo yerhafu.",
    billing_personal_desc: "Yiakhawunti yakho.",
    business_vat: {
      enter_details: "Faka iinkcukacha zokuhlawulisa",
      street_address: "Idilesi yesitrato",
      number_hint: "Ukuqinisekisa i-VAT ye-EU, faka isimaphambili selizwe.",
      verification_details:
        "Ukuqinisekisa kuthumela inombolo yakho ye-VAT neenkcukacha zeshishini kwiNkqubo ye-EU yoTshintshiselwano ngoLwazi lwe-VAT (VIES).",
      verify: "Qinisekisa inombolo ye-VAT",
      complete_details: "Faka igama leshishini elibhalisiweyo nedilesi epheleleyo yokuhlawulisa ukuze uqinisekise.",
      verified: "Inombolo ye-VAT neenkcukacha zeshishini ziqinisekisiwe. Imithetho eqhelekileyo yerhafu iyasebenza kulo myalelo.",
      reverse_charge: "I-VAT iqinisekisiwe. Ukuhlawuliswa okujikisiweyo (reverse charge) kuyasebenza kwizinto ezifanelekileyo kulo myalelo.",
      invalid: "Inombolo ye-VAT ayikwazanga ukuqinisekiswa. Jonga inombolo nelizwe. Imithetho eqhelekileyo yerhafu iyasebenza.",
      unavailable: "Ukuqinisekiswa kwe-VAT akufumaneki okwexeshana. Imithetho eqhelekileyo yerhafu iyasebenza.",
      identity_unconfirmed: "I-VIES ayikwazanga ukuqinisekisa ezi nkcukacha zeshishini. Jonga igama nedilesi yakho ebhalisiweyo. Imithetho eqhelekileyo yerhafu iyasebenza.",
      not_eligible: "Lo myalelo awufanelekanga ukuqinisekiswa kwe-VAT ye-EU. Imithetho eqhelekileyo yerhafu iyasebenza.",
      save_failed: "Utshintsho lwakho lokuhlawulisa alukwazanga ukugcinwa.",
      retry_save: "Zama ukugcina kwakhona",
    },
    removed_items: {
      title: "Ayiqukwanga kulo myalelo",
      hint: "Usengakwazi ukuthenga ezinye izinto ezikwinqwelo yakho. Ukuba indawo okanye idilesi yakho ayichanekanga, yilungise yaye loo nto iya kubuyela kwinqwelo yakho.",
    },

    no_billing_title: "Akukho ntlawulo",
    no_billing_desc: "Shiya idilesi yamatyala ingenanto.",

    can_pay_cod_message:"Ungahlawula le odolo ngemali xa ihanjiswa.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "into",
    lead_unit: "Yure",
    count_input: "Bala",
    edit_add_ons: "Hlela izongezo",

    price_changed: "Ixabiso litshintshile. ixabiso elitsha:",
    offer: "Fumana {count}x into nge {percent}% isaphulelo",
    offer_free: "Fumana {count}x mahala",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Iidilesi Zam",
    subtitle:"Jonga iidilesi zakho ezigciniweyo apha, uze wongeze entsha ngokulula.",
    new_action: "Idilesi Entsha",
    receiver: "Umamkeli",
    address: "Idilesi",
    building_no: "ipayiti yelayisensi",
    building_unit: "iyunithi",
    postcode: "Ikhowudi yeposi",
    tel: "Umnxeba",
    description: "Phawula",

    map: {
      title: "Iidilesi Zam",
      confirm: "Ukubhaliswa kwedilesi",
      address_type: "Idilesi",
      receptor_type: "Umamkeli",
    },
    add_dialog: {
      title: "Igama Ledilesi Entsha",
      message: "Ngenisa isihloko sedilesi entsha.",
      address_name_input: "Idilesi (iyafuneka)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Buyisa izicelo",
    subtitle:"Jonga izicelo zakho zokubuyisa apha. Kwizinto ezinomgaqo wokubuyisa, ungafaka isicelo sokubuyisa kwiphepha leodolo.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Uluhlu lweminqweno",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Izimvo zam",
    first_post: "Isithuba sokuqala",
    last_edit: "Ukuhlelwa kokugqibela",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Amakhadi esipho sam",
    add_action: "Yongeza ikhadi",
    add_card_dialog: {
      title: "Yongeza ikhadi lesipho",
      message:
        "Faka inombolo yekhadi kunye nekhowudi yokhuseleko. Ikhadi lesipho liya kongezwa kwiakhawunti yakho.",
      card_number_input: "Inombolo yekhadi",
      info: "Qaphela: Xa uthenga evenkileni, uya kuboniswa ukhetho lokuhlawula ngamakhadi esipho. Ngokukhetha olu khetho, isixa semali eseleyo yokutshaja kwakhona iya kutsalwa kwisixa se-odolo.",
      add_action: "Ukubhaliswa kweKhadi",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Thelekisa iMveliso",
    action_button: "Thelekisa",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Akukho mveliso zongezwa kuluhlu lokuthelekisa.",
      price: "Ixabiso",
      type: "Uhlobo",
      brand: "Uphawu",
      warranty: "Iwaranti",
      variants_comparison: "Thelekisa iintlobo ngeentlobo zemveliso",
      spec: "Iinkcukacha zobuGcisa",
      pros: "Izinto eziluncedo",
      cons: "Ububi",
      user_review: "Izimvo zabasebenzisi",
      rating: "Ukukala",
      rating_count: "Inani lophononongo",
      info: "Ungabelana ngale theyibhile yokuthelekisa imveliso kunye nabahlobo bakho ngokuthumela ikhonkco elilandelayo, okanye ufikelele kuyo kamva ngokugcina eli khonkco.",
      copy_action: "Khuphela ikhonkco lokuthelekisa",
      check_list: ["Ewe", "Uyenzile"],
      cross_list: ["Hayi", "Akakhange"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Ezoqobo kuphela",
    only_has_discount: "Kuphela isaphulelo",
    price_range: "Uluhlu lwexabiso",
    brands: "Uphawu",
    main_shop_page: "Gcina iphepha eliphambili",
    home: "Ekhaya",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Othandekayo {user}, uthenge le mveliso. Ucinga ntoni ngale mveliso?",
    notification: {
      title: "Siyavuyisana nawe",
      message: "Izimvo zakho zishicilelwe.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Ibhlog",
    add_new_blog: "Ibhlog entsha",
    popular: "Edumileyo",
    topics: "Izihloko",
    suggestions: "Iingcebiso",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Ngathi",
    terms: "Imimmiselo yokusebenzisa",
    privacy: "Umthetho wabucala",
    contact_us: "Qhagamshelana nathi",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Qhagamshelana nathi ifomu",
    name: "Igama",
    email: "I-imeyile",
    phone: "Ifowuni",
    message: "Umyalezo",
    notifications: {
      success: "Umyalezo wakho uthunyelwe.",
    },
    submitted_title: "Enkosi ngokufikelela kuthi!",
    submitted_message:
      "Siyalixabisa ixesha lakho lokuqhagamshelana nathi. Umyalezo wakho ufunyenwe kwaye iqela lethu liyawuphonononga ngoku. Siza kuphendula ngokukhawuleza, kwaye siyabulela ngomonde wakho ngeli xesha. Umdla wakho kunye nempendulo zibalulekile kuthi, kwaye sizimisele ukukunika eyona nkxaso ibalaseleyo.",
  },
  store_chat: {
    title: "Incoko",
    open_chat: "Ncokola nathi",
    close: "Vala incoko",
    write: "Bhala umyalezo",
    photo: "Yongeza ifoto",
    photo_sign_in: "Ngena ukuze wongeze ifoto",
    photo_invalid: "Khetha ifoto ye-PNG, JPEG okanye WebP engadluliyo kwi-5 MB.",
    photo_label: "Ifoto",
    remove_photo: "Susa ifoto",
    emoji: "I-emoji",
    hello: "Molo {name},",
    hello_guest: "Molo,",
    help: "singakunceda njani?",
    open: "Kuvuliwe ngoku",
    open_until: "Kuvuliwe ngoku, kude kube {time}",
    closed: "Kuvaliwe ngoku",
    closed_until: "Kuvaliwe, kuvulwa {time}",
    back_at: "Siza kubuya {time}",
    day_time: "{day} ngo-{time}",
    answer_minutes: "Ngokuqhelekileyo siphendula kwimizuzu embalwa",
    answer_hours: "Ngokuqhelekileyo siphendula kwiyure enye | Ngokuqhelekileyo siphendula kwiiyure ezi-{count}",
    answer_days: "Ngokuqhelekileyo siphendula ngosuku olunye | Ngokuqhelekileyo siphendula kwiintsuku ezi-{count}",
    answer_morning: "Siza kuphendula kusasa",
    answer_open: "Siza kuphendula xa sivula kwakhona",
    team: "{names} uphendula apha | {names} baphendula apha",
    answered: "{name} ukuphendulile",
    typing: "Uyabhala…",
    from: "{name} wase-{shop}",
    about: "Malunga: {name}",
    this_product: "Le mveliso",
    order: "Iodolo {code}",
    quick: "Iimpendulo ezikhawulezayo",
    conversations: "Iincoko zakho",
    sign_in: "Ngena",
    sign_in_help: "Bona iincoko neeodolo zakho",
    fresh: "Incoko entsha",
    start: "Qalisa incoko entsha",
    end: "Phelisa incoko",
    ended: "Incoko iphele {day}",
    rate: "Besinjani?",
    rate_help: "{name} neqela baza kulubona uvavanyo lwakho.",
    rate_help_team: "Iqela lethu liza kulubona uvavanyo lwakho.",
    thanks: "Enkosi!",
    rate_1: "Kubi",
    rate_2: "Akwanelisi",
    rate_3: "Kulungile",
    rate_4: "Kuhle",
    rate_5: "Kuhle kakhulu",
    where: "Sikuphendule phi?",
    where_help: "Impendulo yethu ifika apha nange-imeyile.",
    name: "Igama lakho",
    send_message: "Thumela umyalezo",
    sent_title: "Umyalezo uthunyelwe",
    away: "Sivaliwe ngoku. Impendulo yethu iza kufika nange-imeyile.",
    away_until: "Sivaliwe ngoku, sivula {time}. Impendulo yethu iza kufika nange-imeyile.",
    sent: "Ithunyelwe",
    not_sent: "Ayithunyelwanga",
    retry: "Zama kwakhona",
    copy_code: "Kopa ikhowudi",
    off: "isaphulelo",
    use_in_cart: "Sebenzisa enqweleni",
    used: "Isetyenzisiwe kwinqwelo yakho",
    cart_empty: "Qala ufake into kwinqwelo yakho, uze usebenzise le khowudi.",
    from_price: "Ukususela ku-{price}",
    up_to: "Ukuya kutsho ku-{price}",
    until: "kude kube {date}",
    gift_card: "Ikhadi lesipho",
    gift_added: "Yongezwe kwiakhawunti yakho",
    gift_cards: "Bona amakhadi am esipho",
    in_cart: "Kwinqwelo yakho",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Isiqinisekiso seNtlawulo",
      payment_success: "Intlawulo igqityiwe.",
      buy_title: "Thenga",
      pay_by_giftcards: "Iodolo yakho ihlawulwe ngekhadi lesipho.",
      free_order: "Iodolo yakho isimahla.",
      pay_by_cod: "Iodolo yakho yongezwe njengemali xa uziswa.",
      pay_by_dir:
        "Iodolo yakho yongezwe ngempumelelo. Ngoku unokuhlawula ngokugqithiselwa kwemali ngokuthe ngqo kwaye emva koko ulayishe irisithi yentlawulo kwiphepha le-odolo.",
      pay_title: "Intlawulo",
      qr_code_payment: "Intlawulo yedilesi yekhowudi yeQR yenziwe.",
      connecting_to_online_gateway: "Ukuqhagamshela kwisango lentlawulo ye-intanethi.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Kwahlala kwasekuqaleni",
    title_between_start_end: "Wahlala kwada kwasekupheleni",
    title_after_end: "Igqitywe tu",
    title_no_start_end: "Ngaphandle kwexesha!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Ungafumana isipho esinye ngeodolo nganye.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Khetha ikhuphoni",
    coupon_code: "Ikhowudi yekhuphoni",
    add_coupon: "Yongeza ikhuphoni",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Ifom yeeavokhado ayenziwanga isebenze!",
    last_update: "Uhlaziyo lokugqibela:",
    step1:
      "1. Faka igama kunye neenkcukacha zemveliso ofuna ukuyiodola kwaye ucofe iqhosha elithi Yongeza.",
    title_plc: "Ngenisa igama lemveliso.",
    description_plc: "Ngaba uneenkcazo ezininzi zemveliso?",
    link_plc: "Ngaba unayo ikhonkco kwimveliso?",
    image: "Umfanekiso weMveliso",
    image_msg: "Ungathumela umfanekiso wemveliso ukuba kuyimfuneko.",
    add_item: "Yongeza into",
    items_list: "Uluhlu lweemveliso eziceliweyo",
    currency_msg: "Kufuneka uhlawule isixa salo myalelo ngale mali.",
    step2:
      "2. Emva kokufaka zonke izinto ezifunwayo, cofa kwiqhosha lesicelo sokuphonononga iodolo. Kweli nqanaba, siya kuphonononga iodolo kwaye sikwazise ngexabiso. Ngokucofa eli khonkco, uya kukwazi ukubona ixabiso kunye nekhonkco lokuhlawula.",
    order_action: "Ukubhaliswa kweodolo",
    show_all: "Bonisa zonke",
    show_accepted: "Bonisa izinto eziqinisekisiweyo",
    last_orders: "Uluhlu lweeodolo zakho zakutsha nje",
    pending_status: "ingantsi kojongisiswa",
    check_now: "Jonga iodolo",
    add_new_order: "Yenza Iodolo Entsha",
    pay_online: "Hlawula kwi-intanethi",
    pricing_not_completed_message:
      "Iodolo yakho iyajongwa. Iodolo yakho iya kuhlolwa kwaye inikwe amaxabiso kungekudala kwaye uya kuba nakho ukuhlawula iodolo.",

    select_address_message:
      "Nceda ufake idilesi yakho, uze emva koko ungenise iodolo.",

    delete_item_dialog: {
      title: "Susa into kwinqwelo yokuthenga",
      message: "Ngaba ufuna ukucima le nto kwinqwelo?",
      action: "Ewe, cima",
    },

    notifications: {
      order_success: "Iodolo yakho yenziwe ngempumelelo.",
      delete_success: "Into icinyiwe.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Ukwenza iodolo",
    message:
      "Yenza uluhlu lweemveliso ofuna ukuzithenga ngokuskena ikhowudi yemveliso.",

    currency_msg: "Imali ofuna ukuhlawula ngayo.",
    order_action: "Intlawulo",
    add_new_order: "I-odolo entsha",
    continue_order: "Qhubeka nomyalelo",

    delete_item_dialog: {
      title: "Susa into kwinqwelo yokuthenga",
      message: "Ngaba ufuna ukucima le nto kwinqwelo?",
      action: "Ewe, cima",
    },
    notifications: {
      order_success: "Iodolo yakho yenziwe ngempumelelo.",
      delete_success: "Into icinyiwe.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Layisha umfanekiso werisithi yentlawulo.",
    upload_payment_receipt_done:
      "✔ Sele uwufakile umfanekiso werisithi, linda imvume yethu. Ukuba ufuna ukutshintsha, unokutshintsha umfanekiso wangaphambili ngomtsha.",
    public_form_title: "Ulwazi lwe-akhawunti yokudluliselwa kwemali",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Uluhlu lokwenza",
      message: "Chaza izihloko zomsebenzi ofuna ukuwenza kwaye uvumele umthengi azi ukuba uqhubele phambili kangakanani na.",
    },
    booking: {
      title: "Ukubhukisha / Ugcino",
      message: "Lo myalelo uya kucutshungulwa ngexesha elithile, umthengi ukhethe ixesha elifunekayo, ukuba ufuna ukwenza naluphi na utshintsho kwixesha elikhethiweyo, vumela umthengi azi.",

      selected_checkin: "Ukungena okukhethiweyo ngumthengi",
      selected_checkout: "Ukuphuma okukhethiweyo ngumthengi",
      change_days_question:
        "Ngaba kufuneka utshintshe ngexesha leentsuku ezikhethiweyo zomthengi?",
      show_calendar: "Bonisa iKhalenda yeeOdolo",
    },
    pricing: {
      title: "Amaxabiso",
      message: "Ubiza malini ngale nkonzo?",
    },
    subscription: {
      title: "Umrhumo",
      message:
        "Unokukhetha ixesha lokubhalisa ngokuthenga le nkonzo yonke imihla. Yazisa umthengi ukuba ufuna ukutshintsha amaxabiso angagqibekanga osele uwafakile.",
      duration: "Ixesha lokubhalisa",
    },
    charge: {
      title: "Ukuhlawulisa",
      message:
        "Uyichazile intlawulo yale nto. Ungatshintsha isixa sentlawulo yento ethengwe ngumthengi.",
      charge: "Ukuhlawulisa",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Ilinde ukujonga ukufikelela...",
    no_access_message:
      "Ngelishwa, awukwazi ukufikelela kwivenkile yethu.<br/> Nceda uqhagamshelane nathi.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Yabelana ngeodolo",
    title: "Yabelana nabanye ngale oda.",
    message:
      "Likhonkco elikhuselekileyo, yabelana ngalo kuphela nabo ubaziyo. Wonke umntu onale linki unokuphinda-phinda iodolo yakho kwaye abone idilesi ekhethiweyo. Iza kuba nolwazi malunga nenqwelo yakho yangoku.",
    valid_period: "Eli khonkco lizakuphelelwa emva kweeyure ezingama-48.",
    import_order_action: "Iodolo evela ngaphandle",
    retrieve_dialog_title: "Fumana iodolo yangaphandle",
    address_included: "Yabelana ngezinto zebhaskithi + Idilesi",
    address_excluded: "Yabelana kuphela ngezinto zebhaskithi",
    shared_cart_title: "Inqwelo ekwabelwe yona",
    shared_cart_help: "Phonononga ezi mveliso uze uzongeze kwinqwelo yakho xa ulungile.",
    shared_cart_quantity: "Isixa: {count}",
    shared_cart_action: "Yongeza kwinqwelo yam",
    shared_cart_added: "Izinto zongeziwe kwinqwelo yakho",
    shared_cart_add_failed: "Izinto azikwazanga ukongezwa. Nceda uzame kwakhona.",
    shared_cart_unavailable: "Eli khonkco lenqwelo alifumaneki. Cela ivenkile ikuthumelele ikhonkco elitsha.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Amaxabiso",
    inventory: "Uluhlu lwempahla",
    discount: "Isaphulelo",
  },

  rating: {
    product_rating_message:
      "Le mveliso ifumene ukalo lwe- {rate} kwiinkwenkwezi ezi-5 kwaye ikalwa ngabantu abangu- {rate_count}.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Phonononga!",
      same_tags_subtitle: "Fumana izinto eziyelelene ngakumbi.",
      same_category_subtitle: "Fumana izinto eziphawuleka ngakumbi kolu didi.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Odola {product} kunye ne",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Jonga ivenkile ka-{vendor}",
  },

  login: {
    welcome: "Wamkelekile",
  },


};
