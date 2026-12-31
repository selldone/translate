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
    buy_in_store: "Ka iibso dukaanka",
    buy_handoff: "U gudub dukaanka si aad u dhammaystirto iibsigaaga.",
    open_image: "Fur sawirka alaabta",
    select_media: "Dooro warbaahinta {number}",
    previous_media: "Warbaahintii hore",
    next_media: "Warbaahinta xigta",
    price_unavailable: "Qiimaha lama heli karo",
    price_unavailable_help: "Qiimaha doorashadan lama heli karo. Fur dukaanka si aad u hubiso qiimaha hadda.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Aad u liita", "Miskiin", "Caadi ah", "Wacan", "Aad u fiican"],

  /** @see SFooterSection **/
  footer: {
    map: "Maab",
    email: "iimaylka",
    phone: "Taleefanka",
    address: "Cinwaanka",

    copyright:
      "Isticmaalka nuxurka oo kaliya ujeedooyin aan ganacsi ahayn iyo iyada oo la tixraacayo isha (isku xidhka {shop_title}). Dhammaan xuquuqaha waxa loo xifdiyay {shop_title}.",
    powered_by: "Waxaa xoojiyay",
    privacy: "Qaanuunka Arrimaha Khaaska ah",
    term_of_use: "Shuruudaha isticmaalka",
    shop_app_setting: "Dejinta dukaanka & GDPR",

    dialog_setting: {
      title: "Dejinta Codsiyada Dukaan",
      app_list: "Liiska codsiyada",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Iibisay",
    review_unit: "Dib u eegis",
    not_original: "Asal ahaan maaha",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Shaandhayso",
    native: {
      title: "Gelitaanka codsiga",
      message:
        "Abkan waxa uu u baahan yahay gelitaanka macluumaadka akoonkaaga dukaanka Tan waxa ku jira gelitaanka magaca, lambarka xidhiidhka, ciwaanka, iimaylka, dalbashada taariikhda, dalbashada iyo ku dhejinta faallooyinka dukaankan.",
      message_bold:
        "Hubi inaad isticmaasho abka dukaanka rasmiga ah si aad u gasho dukaankan.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Kala saar",
    title_small: "Kala saar..",
    nothing: "waxba",
    most_views: "Inta badan aragtida",
    most_likes: "Ugu caansan",
    most_recent: "Ugu cusub",
    most_sell: "iibinta ugu badan",
    cheapest: "ugu jaban",
    most_expensive: "Ugu qaalisan",
    only_available: "La heli karo",
    view_mode: {
      normal: "Caadi ah",
      grid: "Xarig",
      list: "Liiska",
      insta: "Muuqaalka Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Been abuur",
    action: "Xaraashka",
    compare_limit: "10 shay ayaa xaddidan",
    compare_add: "Ku darso is barbar dhig",
    compare_be_in_list: "Marka la barbardhigo liiska",

    type: "Nooca",
    brand: "Summada",
    category: "Qaybta",
    discount: "Qiimo dhimis",
    track_price: "Raad raac qiimaha",
    waiting_for_auction: "sugaya xaraashka?",
    inform_auction: "Wax iiga sheeg xaraashka",
    return_in_days: "{days} maalmood oo dammaanad soo celin ah",
    support24h7: "Taageer 24 saacadood 7 maalmood",
    support_normal: "Taageerada saacadaha shaqada",
    original_guarantee: "Dammaanadda asalka ah",
    cod_payment: "Lacag caddaan ah oo ku saabsan taageerada gaarsiinta",

    pros: "Faa'iidooyinka",
    cons: "Qasaarooyinka",

    external_link: "Akhri wax dheeraad ah",
    notifications: {
      congratulation: "Hambalyo",
      waiting_list_add_success:
        "Waxaan ku ogeysiin doonaa marka alaabtan la xaraashayo.",
      waiting_list_delete_success: "Waxaad ka baxday liiska sugitaanka xaraashka.",
    },

    offer_message: "Iibso {min_quantity}, hel dhimista {percent}% alaabtan",
    up_to: "Ilaa {per_order}x dalabkiiba",
    get_free: "BILAASH hel",
    get_off: "HEL {percent}% dhimis",
    select_a_vendor_message: "Fadlan door iibiye",
    product_description_header: "Soo bandhigida {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Tirada lagu dalacayo · {count} {unit}",
    estimated_total: "Wadarta la qiyaasay",
    enter_area: "Geli ballaca iyo dhererka",
    enter_volume: "Geli ballaca, dhererka iyo joogga",
    check_dimensions: "Hubi cabbirrada la calaamadeeyay",
    minimum_size: "Ugu yaraan lagu dalacayo · {count} {unit}",
    invalid_dimension: "Geli {range} {unit}",
    min_dimension: "Ugu yaraan {min} {unit}",
    max_dimension: "Ugu badnaan {max} {unit}",
    size_unavailable: "Cabbirkan wuu ka baxsan yahay tirada la heli karo. Hubi cabbirrada.",
    update_size: "Cusboonaysii cabbirka gaariga",
    waiting_for_availability: "Sugitaanka helitaanka",
    inform_me_when_available: "Tani ma sugaysaa?",
    pay_buy: "Bixi & Iibso",
    quantity: "Tiri",
    quantity_in_basket: "Alaabta ku jirta gaadhiga",
    count_unit: "x",
    remove: "Ka saar",
    add_to_basket: "Ku dar gaariga",
    buy: "Iibso",
    subscribe_now: "Hada isdiiwaangeli",
    unsubscribe: "Is-diiwaangelinta",
    select_a_subscription_plan: "Marka hore dooro qorshe!",
    manage_subscriptions: "Maamul isdiiwaangelinta",
    notifications: {
      inform_add_success: "Waan ku ogeysiin doonaa marka la heli karo.",
      inform_remove_success: "Waxa laga saaray liiska sugitaanka",
    },
    zip_pin_input: "Koodhka ZIP / PIN",
    zip_pin_not_available_msg: "Lagama heli karo goobtan!",
    zip_pin_placeholder: "Dooro koodhka ZIP/PIN...",
    sales_location: "Xaggee wax ka iibsanaysaa?",
    sales_location_country: "Dalka",
    sales_location_state: "Gobolka ama degaanka",
    sales_location_postal: "Koodhka boostada ama ZIP",
    sales_location_use: "Isticmaal goobtan",
    sales_location_saved: "Goobta waa la doortay",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Dib u eegis",
    spec: "Faahfaahin",
    comments: "Faallo",
    price: "Qiimo",
    rate: "Qiime",
    comment: "Faallo",
    warranty: "dammaanad",
    return_policy: "Siyaasadda soo celinta",
    guide: "Hagaha",
    shipping: "Raridda",
    related_products_title: "Alaabooyinka la xidhiidha",
    related_categories_title: "Soo hel ururinta",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Dalabka Taariikhda",
      profile: "Astaantayda",
      favorites: "Alaabta la jecelyahay",
      gift_cards: "Kaararka Hadiyada",
      return_requests: "Dalabka la soo celiyay",
      basket: "Gaariga wax iibsiga",
    },
    user_menu: {
      my_shops: "Dukaamadayda",
      go_to_admin: "Maamul {shop_name}",
      exit_from: "Ka bax {shop_name}",
      logout_failed: "Lagama bixi karin. Fadlan isku day mar kale.",
      chips: "{chips} dhibco",
    },
    login_to_shop: "Soo gal bakhaarka",
    login_to_shop_short: "soo gal",
    item_in_basket_message: "{count} Shaygani waxa uu ku dhex jiraa gaadhigaaga.",
    search_title: "Ka raadi dukaanka {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Gaariga",
    basket_is_empty: "Gaarigaagu waa madhan yahay.",
    total_price: "Wadarta",
    view_basket: "Gaarigaaga",
    more: "Wax badan...",
    accept_and_pay: "Baadhid",
    items: "Shayga",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Waa la diiday",
    table: {
      code: "Koodhka Dalabka",
      reserved: "Taariikhda",
      delivery_state: "Heerka gaarsiinta",
      price: "Wadarta Qiimaha",
      status: "Heerka Lacag-bixinta",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Koodhka Dalabka",
      items: "Walxaha",
      reserved: "Taariikhda",
      delivery_state: "Xaalka ugu dambeeyay",
      price: "Wadarta Qiimaha",
      status: "Heerka Lacag-bixinta",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Kaadhka Hadiyada",
      comments: "Faallo",
      favorites: "Kuwa ugu jecel",
      return_requests: "Soo noqda",
      addresses: "Cinwaanada",
      profile: "astaanta",
      orders: "Dalabka",
      wallets: "Boorsooyinka",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Boorsooyinkayga",
    subtitle: "Haddii aad u qalanto oo barnaamij lacag-celin ahi shaqaynayo, qayb ka mid ah dalabkaaga waxaa lagu shubi doonaa boorsadaada. Lacagtan waxaad u isticmaali kartaa iibkaaga xiga."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Hadhaaga boorsadayda",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Dalbo",

    hero: {
      placed: "La dalbaday {date}",
      items: "{count} shay | {count} shay",
      track: "La soco xirmada",
      cancel_countdown: "Waqtiga ka hadhay ka hor inta aan dalabkan la baajin:",
      pay: { title: "Dhammaystir lacag-bixintaada", lead: "Dalabkaaga waa la kaydiyay. Hadda bixi, waxaanan u diri doonnaa iibiyaha." },
      review: { title: "Dalabka waa la helay", lead: "Iibiyuhu wuxuu dib u eegayaa dalabkaaga wuuna xaqiijin doonaa dhawaan." },
      confirmed: { title: "Dalabka waa la xaqiijiyay", lead: "Iibiyuhu wuu xaqiijiyay dalabkaaga wuxuuna bilaabi doonaa diyaarintiisa." },
      preparing: { title: "Dalabkaaga waa la diyaarinayaa", lead: "Iibiyuhu wuxuu diyaarinayaa dalabkaaga." },
      sent: { title: "Wuu kuu soo socdaa", lead: "Dalabkaaga waa la diray. Kula soco faahfaahinta raadraaca ee hoose." },
      pickup: { title: "Diyaar u ah in la qaato", lead: "Dalabkaagu wuxuu kugu sugayaa goobta laga qaato." },
      pickup_action: "Faahfaahinta qaadashada",
      delivered: {
        title: "Waa la gaarsiiyay",
        lead: "Dalabkaagu waa dhammaystiran yahay. Waad ku mahadsan tahay iibsigaaga.",
        lead_dated: "Dalabkaaga waxaa la gaarsiiyay {date}.",
        lead_return: "Alaabta xaqa u leh waa la soo celin karaa ilaa {date}.",
      },
      cancelled: { title: "Dalabka waa la baajiyay", lead: "Dalabkan waa la baajiyay." },
    },

    credit_notes: {
      title: "Qoraallada lacag-celinta",
      invoice: "Qaansheegta asalka ah",
      issued: "La soo saaray {date}",
      full: "Lacag-celin buuxda",
      partial: "Lacag-celin qayb ah",
      preview: "Eeg PDF",
      preview_named: "Eeg PDF-ka qoraalka lacag-celinta {number}",
      download: "Soo deji PDF",
      download_named: "Soo deji PDF-ka qoraalka lacag-celinta {number}",
      unavailable: "Qoraallada lacag-celinta lama soo rari karin.",
      denied: "Qoraallada lacag-celinta lagama heli karo helitaankan dalabka.",
      pdf_unavailable: "PDF-kan lama furi karin. Isku day mar kale.",
      retry: "Isku day mar kale",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Lacag bixinta",
      payment_waiting: "Sugitaanka lacag bixinta",
      payment_completed: "La bixiyay",
      table: {
        title: "Ciwaanka",
        amount: "Qadarka",
        description: "Sharaxaada",
      },
      total_payment: "Qadarka la bixiyay",
      discount: "Qiimo dhimis",
      discount_code: "Koodhka dhimista",
      delivery_fee: "Qiimaha dhoofinta",
      delivery_fee_after: "Wax keenis ah lama bixin",

      total_price: "Wadarta Qiimaha Alaabta",
      total_items_discount: "Qiimo dhimista Alaabta",
      total_price_after_offers: "Wadarta ka dib marka la codsado dalabyada",
      total_order_price_before_tax: "Wadarta Qiimaha Canshuurta kahor",

      buyer_payment: "Lacagta iibsadaha",

      payment_is_in_require_capture_message:
        "Waxaan helnay lacag-bixintaada, laakiin wali lama xaqiijin.",
      settle_the_earlier_bill_first: "Marka hore bixi biilka hore!",
      total: "Wadarta",
      invoice_pdf: "Soo deji qaansheegta (PDF)",
      details: "Faahfaahinta lacag-bixinta",
      subscribed: "Is-diiwaangelintu way shaqaynaysaa",
      unsubscribed: "Is-diiwaangelinta waa la baajiyay",
      not_paid_yet: "Weli lama bixin",
      cash_review_pending: "Lacagta caddaanka ah ee la bixiyay waa la hubinayaa",
      by_subscription: "Is-diiwaangelin ahaan",
      portal: "Maamul is-diiwaangelinta",
      portal_note: "Taariikhda biilasha, qorshayaasha hadda iyo hababka lacag-bixinta ee la kaydiyay.",
    },
    billing: {
      title: "Faahfaahinta biilka",
      tax_id: "Lambarka canshuurta",
    },
    chat: {
      empty: "Su'aalo ma ka qabtaa dalabkan? Halkan fariin ugu dir iibiyaha.",
      placeholder: "U qor fariin iibiyaha",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Macmiilku ma iman",
      your_timezone: "Aagga wakhtigaaga",
      provider_time: "Wakhtiga bixiyaha adeegga",
      add_to_calendar: "Ku dar jadwalka",
      appointment_reminder: "Iimayl ii soo dir saacad ka hor ballanta",
      title: "Horumarka adeegga",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Codsiyada soo celinta",
    },
    files: {
      scan_note: "Ku baadh faylasha la soo dejiyay antivirus-kaaga ka hor intaadan furin.",
      count: "{count} fayl | {count} fayl",
      contact: "La xiriir dukaanka",
      paused: "Soo dejinta waa la hakiyay.",
      paused_until: "Soo dejinta waa la hakiyay ilaa {date}.",
      paused_note: "Faylkaagu waa ammaan, dalabkaaguna wuxuu ku jirayaa akoonkaaga. La xiriir dukaanka.",
      paused_until_note: "Xadka soo dejinta ee dukaanka hadda waa dhammaaday. Faylkaagu waa ammaan, dalabkaaguna wuxuu ku jirayaa akoonkaaga. La xiriir dukaanka haddii aad fayl u baahan tahay ka hor.",
      paused_list_note: "La xiriir dukaanka haddii aad fayl u baahan tahay ka hor.",
      gone: "Faylkan lama heli karo hadda ka dib.",
      gone_note: "La xiriir dukaanka. Dalabkaaga iyo rasiidkiisu waxay ku jirayaan akoonkaaga.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Ka noqoshada dalabka",
      withdrawn: "Dalabkan waa laga noqday.",
      until: "Waad ka noqon kartaa dalabkan ilaa {date}.",
      expired: "Muddadii laga noqon karay dalabkan way dhammaatay.",
      expired_on: "Muddadii laga noqon karay dalabkan waxay dhammaatay {date}.",
      no_auto_refund:
        "Lacag-celin toos ah lagama taageero habkan lacag-bixinta. Fadlan la xiriir iibiyaha.",
      action: "Ka noqo dalabka",
      confirm_title: "Xaqiiji ka noqoshada dalabka",
      confirm_message:
        "Tallaabadani waxay codsanaysaa lacag-celin toos ah oo buuxda oo ah lacagta la bixiyay. Haddii dalabka aan weli la dirin, si toos ah ayaa loo baajin doonaa.",
      confirm_check:
        "Waxaan xaqiijinayaa inaan rabo inaan ka noqdo dalabkan oo aan codsado lacag-celin buuxda.",
      confirm_action: "Xaqiiji ka noqoshada",
      submitted: "Ka noqoshada dalabka waa la gudbiyay.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "gaarsiin",
      subtitle: "Macluumaadka iibsadaha",
      confirm_received_action: "Xaqiiji rasiidka alaabta",
      confirm_received_info:
        "Guji badhanka xaqiijinta haddii aad heshay dalabka. Haddii loo baahdo, waxaad awoodi doontaa inaad soo gudbiso tixraac haddii aad hesho xaqiijin.",
      confirm_title: "Ma heshay dalabkaaga?",
      confirm_pickup_title: "Ma qaadatay dalabkaaga?",
      confirm_auto: "Haddii kale si toos ah ayuu u dhammaystirmi doonaa {when}.",
      Recipient: "Qaataha",
      bill: "qaansheeg",
      name: "Magaca",
      tel: "Taleefanka",
      email: "iimaylka",
      country: "Dalka",
      state: "Gobolka",
      city: "Magaalada",
      address: "Cinwaanka",
      building_no: "Nambarka dhismaha",
      unit_no: "lambarka unugga",
      postal_code: "Koodhka boostada",
      description: "Sharaxaada",
      order_delivered: "Dalabka waa la keenay",
      delivery_time: "Waqtiga dirida",
      tracking_code: "Koodhka raadraaca",
      tracking_url: "Raadinta URL",
      copy: "Koobiyee",
      copied: "Waa la koobiyeeyay",
      track_carrier: "Kala soco bogga shirkadda gaadiidka",
      delivered_on: "La gaarsiiyay {date}.",
      picked_up_on: "La qaatay {date}.",
      cancelled_before_ship:
        "Dalabkan waa la baajiyay ka hor intaan la dirin. Waxba lama keeni doono.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Wararka shixnadda",
        pickup_title: "Wararka qaadashada",
        carrier: "Lagu diray",
        service: "Adeegga rarka",
        courier: "Gaarsiiyaha dukaanka",
        store: "Gaarsiinta dukaanka",
        call_courier: "Wac gaarsiiyaha",
        waiting: "Wararka raadraaca halkan ayay ka muuqan doonaan marka dalabka la diro.",
        waiting_pickup:
          "Halkan ayaad ka arki doontaa marka dalabkaagu diyaar u yahay in la qaato.",
        placed: "Dalabka waa la sameeyay",
        scheduled: "Qaadashada shirkadda gaadiidka waa la qorsheeyay",
        sent_service: "Loo dhiibay {carrier}",
        sent_courier: "Loo dhiibay gaarsiiyaha",
        sent_store: "Waxaa diray {seller}",
        ready: "Diyaar u ah in la qaato",
        ready_note: "Dalabkaagu wuxuu kugu sugayaa goobta laga qaato.",
        transit: "Jidka ayuu ku jiraa",
        transit_service:
          "{carrier} ayaa sida xirmadaada. Wararka cusub ee shirkadda gaadiidka halkan ayay ka muuqan doonaan.",
        transit_courier: "{carrier} wuxuu kuu wadaa dalabkaaga.",
        transit_store:
          "{seller} ayaa isagu keenaya dalabkan. Habkani ma laha raadraac toos ah.",
        scan: "Warka shirkadda gaadiidka",
        cod_paid: "Lacagta waa la qaaday markii la keenay",
        delivered: "Waa la gaarsiiyay",
        delivered_note: "Loo dhiibay qaataha",
        picked_up: "Waa la qaatay",
        picked_up_note: "Laga qaatay goobta laga qaato",
        returned: "Loo celiyay iibiyaha",
        returned_note: "Xirmada dib ayaa loo celiyay mana kuu soo gaadhin.",
        canceled: "Shixnadda waa la baajiyay",
        canceled_note: "Iibiyaha ama shirkadda gaadiidka ayaa baajiyay shixnaddan.",
        next_delivery: "Gaarsiin",
        next_pickup: "Qaadasho",
      },

      notifications: {
        confirm_delivery: "Dalabkaaga waa la xaqiijiyay",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Dammaanadda asalka alaabta",
      return: "Soo noqo",
      return_item: "Soo celi shayga",
      customized: "La habeeyay",
      waiting_confirm: "Waxaa la sugayaa in iibiyuhu xaqiijiyo shaygan",
      returnable_until: "Waa la soo celin karaa ilaa {date}",
      return_requested: "Soo celin ayaa la codsaday",
      view_request: "Eeg codsiga",
      table: {
        product: "Magaca Alaabta",
        count: "Tiri",
        unit_price: "Qiimaha cutubka",
        total_price: "Wadarta Qiimaha",
        discount: "Qiimo dhimis",
        final_price: "Qiimaha ugu dambeeya",
        returned: "soo noqday",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Soo noqo",
    count_input: "Tirada alaabta la soo celiyay",
    count_input_message: "Immisa shay ayaad soo celisaa?",
    reason_input: "Sababta soo noqoshada",
    reason_input_message: "Dooro sababta loo soo celinayo shaygan.",
    note_input: "Sharaxaada",
    note_input_hint: "Sharax sababta soo laabashada",
    note_input_message:
      "Sharaxaad ka bixi sababta u soo celinta shaygan haddii loo baahdo.",
    media_message:
      "Waxaad soo gelin kartaa sawirka, maqalka ama muuqaalka alaabta halkan si aad taageero fiican ugu hesho macluumaadka heerka alaabta. Doorashada faylka ayaa si toos ah u diri doonta oo xaqiijin doonta.",
    video: "Muuqaal",
    voice: "Codka",
    add_action: "Soo dir codsi celin",
    notifications: "Codsigaaga soo celinta si guul leh ayaa loo diiwaan geliyay.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Dalbo",
    info: {
      title: "Alaab dijitaal ah oo la iibsaday",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Xogteyda Gaarka ah",
    name: "Magaca",
    email: "iimaylka",
    tel: "Taleefan",
    identity: "Xaqiijinta",
    success_kyc: "KYC la xaqiijiyay",
    no_kyc: "KYC ma jiro",
    club: "Heerka Isticmaalaha",
    subscription: "Rukunka wararka",
    leave_shop: "Ka tag dukaankan oo ka saar dhammaan heerka macaamiisha",
    leave_shop_action: "Ka tag dukaanka",
    edit_personal_info: "Wax ka beddel xogta gaarka ah",
    leave_dialog: {
      title: "Ka tag dukaanka",
      message:
        "Ka-mid-noqoshada dukaankan ma tirtiri doonto macluumaadkaaga dalabka iyo diiwaanada.",
      action: "Ka tag",
    },
    notifications: {
      leave_success: "Ka tag dukaanka",
    },
    club_table: {
      discount: "Qiimo dhimis",
      limit: "Xaddid",
      currency: "Lacagta",
      free_shipping: "Rarid bilaash ah",
    },

    my_profile: {
      title: "Astaantayda",
      subtitle: "Tani waa macluumaadka astaantayda macmiil ee dukaanka.",
      edit_action: "Tafatir astaanta"
    },
    subscribe_status: {
      subscribed: "Waxaan iska diiwaangeliyey inaan iimayl ku helo wararkii ugu dambeeyay iyo xayeysiisyada.",
      unsubscribed: "Iskama diiwaangelin inaan iimayl ku helo wax warar ama xayeysiis ah."
    },
    my_club: {
      subtitle: "Heerka naadigayga iyo faa'iidooyinkiisa."
    },
    kyc: {
      subtitle: "Tani waa macluumaadkayga aqoonsiga caalamiga ah."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Hormariska boos qabsashada",
    deposit_preview: {
      now: "Hormaris hadda",
      confirms: "Iibiyaha ayaa xaqiijinaya",
      manual: "Lacag si toos ah loogama jarayo",
      later: "Bixi xaqiijinta ka dib",
      note: "Hormariska waxaa laga jarayaa wadarta. Inta kuu hadhay ka bixi bogga dalabkaaga.",
      refunds: "Soo celinta hormariska",
      rate: "{percent}% hormariskaaga",
      kept: "Iibiyaha ayaa haysanaya",
    },
    service_balance: "Haraaga marka iibiyuhu xaqiijiyo",
    service_cancel_refund: "Lacagta laguu celiyo haddii aad baajiso",
    service_no_show_refund: "Lacagta laguu celiyo haddii aadan iman",
    service_other_refund: "Dhammaan lacagaha kale waa laguu soo celinayaa si buuxda.",
    service_deposit_separate: "Si gooni ah u dalbo adeegyada u baahan hormaris.",
    vendor_service_contact_notice: "Iibiyeyaasha qaabilsan dalabkan waxay arki karaan cinwaanka iimaylkaaga iyo magaca ama lambarka taleefanka ee aad geliso.",
    order_summary: "Soo koobidda dalabka",
    bill_unavailable: "Ma xisaabin karin wadartaada.",
    retry_bill: "Isku day mar kale",
    title: "Gaariga wax iibsiga",
    total_price: "Tirada guud",
    shipping: "Qiimaha dhoofinta",
    free_shipping: "Rarid bilaash ah",
    shipping_not_pay: "Kuma jiraan",
    total_discount: "Wadarta qiimo dhimista",
    customer_club: "Xubinta Naadiga Macmiilka",
    customer_club_discount: "Dhimista xubnaha",
    final_price: "Lacag-bixinta u dambaysa",
    lead_time: "Waqtiga diyaarinta",
    lead_time_unit: "Saacada",
    receive_time: "Waqtiga dirida ee la door biday",
    select_time: "Dooro wakhtiga keenista",
    no_select_time: "Sida ugu dhaqsaha badan",
    transportation_type: "Nooca rarida",
    days_input: "Maalmaha keenista",
    days_input_label: "Maalmo",
    days_input_no_data: "Dooro ugu yaraan hal maalin",
    time_input: "Waqtiga dirida",
    time_input_label: "Ku keenida",
    time_input_label_no_data: "Dooro ugu yaraan hal wakhti",
    support_cod: "Lacag kaash ah oo la keenayo",
    not_support_cod: "Aan awoodin inaad gudaha ku bixiso!",
    final_confirm_action: "Xaqiijinta amarka kama dambaysta ah",
    pay_and_complete_action: "Hadda Bixi",
    pre_confirm_service: "Gudbi codsi",
    cross_selling_discount: "Dhimista ururinta",

    errors: {
      no_address: "Dooro ciwaanka aad rabto in dalabkaaga lagu soo dejiyo.",
      no_phone: "Geli nambarka xiriirka si aad isugu xirto rasiidka alaabta.",
      select_billing_country: "Dooro dalkaaga biilasha",
      select_billing_state: "Dooro gobolkaaga canshuurta",
    },
    same_billing_address: "Macluumaadka biilasha la mid ah macluumaadka qaataha",
    invoice_recipient: "Qaataha qaansheegta",
    same_billing_address_desc:
      "Ciwaanka biilasha waxa uu la mid yahay ciwaanka rarida",
    custom_billing_info: "Macluumaadka biilasha kala duwan",
    custom_billing_info_desc:
      "Waxaad geli kartaa lambarkaaga canshuurta oo waxaad dejin kartaa ciwaan kale oo biilasha ah.",
    basket_empty: "Danbiil waa madhan",
    browse_products: "Sii wad wax iibsiga",
    extra_shipping_count: "Waxaad heli doontaa baakado {count}",
    select_location_error:
      "Ka hel goobta rasiidka rasiidka oo ku yaal khariidada oo guji tusaha badhtanka qariirada si aad u go'aamiso ciwaanka saxda ah ee qaataha.",

    billing_business_desc: "Waa akoon ganacsi oo leh lambar canshuureed.",
    billing_personal_desc: "Waa xisaab shakhsi.",
    business_vat: {
      enter_details: "Geli faahfaahinta biilka",
      street_address: "Cinwaanka waddada",
      number_hint: "Xaqiijinta VAT-da Midowga Yurub, ku dar horgalaha dalka.",
      verification_details:
        "Xaqiijintu waxay lambarkaaga VAT iyo faahfaahinta ganacsigaaga u dirtaa Nidaamka Isweydaarsiga Macluumaadka VAT ee Midowga Yurub (VIES).",
      verify: "Xaqiiji lambarka VAT",
      complete_details: "Geli magaca ganacsigaaga ee diiwaangashan iyo cinwaanka biilka oo dhammaystiran si aad u xaqiijiso.",
      verified: "Lambarka VAT iyo faahfaahinta ganacsiga waa la xaqiijiyay. Xeerarka canshuurta caadiga ah ayaa khuseeya dalabkan.",
      reverse_charge: "VAT waa la xaqiijiyay. Dalacaadda rogan (reverse charge) ayaa khuseysa alaabta xaqa u leh ee dalabkan.",
      invalid: "Lambarka VAT lama xaqiijin karin. Hubi lambarka iyo dalka. Xeerarka canshuurta caadiga ah ayaa khuseeya.",
      unavailable: "Xaqiijinta VAT si ku meel gaar ah looma heli karo. Xeerarka canshuurta caadiga ah ayaa khuseeya.",
      identity_unconfirmed: "VIES ma xaqiijin karin faahfaahinta ganacsigan. Hubi magacaaga iyo cinwaankaaga diiwaangashan. Xeerarka canshuurta caadiga ah ayaa khuseeya.",
      not_eligible: "Dalabkani uma qalmo xaqiijinta VAT-da Midowga Yurub. Xeerarka canshuurta caadiga ah ayaa khuseeya.",
      save_failed: "Isbeddelada biilkaaga lama kaydin karin.",
      retry_save: "Isku day kaydinta mar kale",
    },
    removed_items: {
      title: "Kuma jirto dalabkan",
      hint: "Weli waad iibsan kartaa alaabta kale ee gaarigaaga ku jirta. Haddii goobtaada ama cinwaankaagu khaldan yahay, sax, alaabtuna waxay ku soo noqon doontaa gaarigaaga.",
    },

    no_billing_title: "Wax biil ah ma jiro",
    no_billing_desc: "Ciwaanka qaansheegadka ka dhig faaruq.",

    can_pay_cod_message:"Dalabkan waxaad ku bixin kartaa lacag caddaan ah marka la keeno.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Saacada",
    count_input: "Tiri",
    edit_add_ons: "Wax ka beddel waxyaabaha lagu daray",

    price_changed: "Qiimaha ayaa isbedelay. qiimo cusub:",
    offer: "Hel {count}x shay {percent}% dhimis",
    offer_free: "Hel {count}x bilaash ah",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Cinwaankayga",
    subtitle:"Halkan ka eeg cinwaannadaada kaydsan, si fududna ugu dar mid cusub.",
    new_action: "Ciwaanka Cusub",
    receiver: "Qaataha",
    address: "Cinwaanka",
    building_no: "taariko",
    building_unit: "unug",
    postcode: "Koodhka boostada",
    tel: "Taleefan",
    description: "Ogow",

    map: {
      title: "Cinwaankayga",
      confirm: "Diiwaangelinta ciwaanka",
      address_type: "Cinwaanka",
      receptor_type: "Qaataha",
    },
    add_dialog: {
      title: "Magaca Ciwaanka Cusub",
      message: "Geli cinwaan ciwaan cusub",
      address_name_input: "Cinwaanka (loo baahan yahay)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Soo celi codsiyada",
    subtitle:"Halkan ka eeg codsiyadaada soo celinta. Alaabta leh siyaasadda soo celinta, waxaad codsi soo celin ah ka gudbin kartaa bogga dalabka.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Liiska rajada",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Faallooyinkayga",
    first_post: "Boostada ugu horeysa",
    last_edit: "Tafatirkii u dambeeyay",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Kaararka Hadyadayda",
    add_action: "Ku dar kaarka",
    add_card_dialog: {
      title: "Ku dar Kadhka Hadiyada",
      message:
        "Geli lambarka kaadhka iyo lambarka amniga. Kaarka hadiyadda ayaa lagu dari doonaa akoonkaaga",
      card_number_input: "Lambarka kaadhka",
      info: "Xusuusin: Markaad wax ka iibsanayso dukaanka, waxaa lagu tusi doonaa ikhtiyaarka ah inaad ku bixiso kaararka hadiyadda. Markaad doorato doorashadan, qadarka hadhaaga dib u dallacaada ayaa laga jarayaa qadarka dalabka.",
      add_action: "Diiwaangelinta Kaadhka",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Is barbar dhig Alaabta",
    action_button: "Is barbar dhig",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Wax alaab ah laguma darin liiska isbarbardhigga.",
      price: "Qiimo",
      type: "Nooca",
      brand: "Summada",
      warranty: "dammaanad",
      variants_comparison: "Is barbar dhig noocyada alaabta",
      spec: "Tilmaamaha Farsamada",
      pros: "Faa'iidooyinka",
      cons: "Qasaarooyinka",
      user_review: "Faallooyinka isticmaalaha",
      rating: "Qiimaynta",
      rating_count: "Tirada dib u eegista",
      info: "Waxaad saaxiibadaa la wadaagi kartaa miiska isbarbardhigga alaabtan adiga oo soo diraya isku xidhka soo socda, ama gal ka dib adoo kaydinaya xidhiidhkan.",
      copy_action: "Nuqul ka mid ah isku xirka isbarbardhigga",
      check_list: ["Haa", "Ayaa"],
      cross_list: ["Maya", "Miyaysan"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Kaliya asal ahaan",
    only_has_discount: "Kaliya la dhimay",
    price_range: "Kala duwanaanshaha qiimaha",
    brands: "Summada",
    main_shop_page: "Ku kaydi bogga ugu weyn",
    home: "Guriga",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Gacaliye {user}, Waxaad iibsatay alaabtan. Maxaad u malaynaysaa alaabtan?",
    notification: {
      title: "Hambalyo",
      message: "Faalladaada waa la duubay",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Baloog",
    add_new_blog: "Baloog cusub",
    popular: "caanka ah",
    topics: "Mowduucyada",
    suggestions: "Talooyin",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Nagu saabsan",
    terms: "Shuruudaha isticmaalka",
    privacy: "Qaanuunka Arrimaha Khaaska ah",
    contact_us: "Nala soo xiriir",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "foomka nala soo xidhiidh",
    name: "Magaca",
    email: "iimaylka",
    phone: "Taleefanka",
    message: "Fariinta",
    notifications: {
      success: "Fariintaadii waa la soo diray",
    },
    submitted_title: "Waad ku mahadsan tahay inaad nala soo xiriirto!",
    submitted_message:
      "Waad ku mahadsan tahay waqtigaaga aad nala soo xiriirto. Fariintaadii waa la helay kooxdayaduna hadda dib bay u eegayaan. Waxaan kuugu jawaabi doonaa sida ugu dhaqsaha badan, waxaana kaaga mahadcelineynaa dulqaadkaaga inta lagu jiro waqtigan. Xiisahaaga iyo jawaab celintaada ayaa muhiim noo ah, waxaana naga go'an inaan ku siino taageerada ugu fiican ee suurtogalka ah.",
  },
  store_chat: {
    title: "Wada hadal",
    open_chat: "Nala sheekayso",
    close: "Xir wada hadalka",
    write: "Qor farriin",
    photo: "Ku dar sawir",
    photo_sign_in: "Soo gal si aad sawir ugu darto",
    photo_invalid: "Dooro sawir PNG, JPEG ama WebP ah oo aan ka badnayn 5 MB.",
    photo_label: "Sawir",
    remove_photo: "Ka saar sawirka",
    emoji: "Emoji",
    hello: "Salaan {name},",
    hello_guest: "Salaan,",
    help: "sideen kuu caawinnaa?",
    open: "Hadda waa furan yahay",
    open_until: "Hadda waa furan yahay, ilaa {time}",
    closed: "Hadda waa xiran yahay",
    closed_until: "Waa xiran yahay, wuxuu furmayaa {time}",
    back_at: "Waxaan soo noqonaynaa {time}",
    day_time: "{day} saacadda {time}",
    answer_minutes: "Inta badan waxaan ku jawaabnaa dhowr daqiiqo gudahood",
    answer_hours: "Inta badan waxaan ku jawaabnaa saacad gudaheed | Inta badan waxaan ku jawaabnaa {count} saacadood gudahood",
    answer_days: "Inta badan waxaan ku jawaabnaa maalin gudaheed | Inta badan waxaan ku jawaabnaa {count} maalmood gudahood",
    answer_morning: "Subaxda ayaan ka jawaabaynaa",
    answer_open: "Waan jawaabaynaa marka aan mar kale furno",
    team: "{names} ayaa halkan ka jawaaba | {names} ayaa halkan ka jawaaba",
    answered: "{name} ayaa kuu jawaabay",
    typing: "Wuu qorayaa…",
    from: "{name} oo ka socda {shop}",
    about: "Ku saabsan {name}",
    this_product: "Alaabtan",
    order: "Dalab {code}",
    quick: "Jawaabo degdeg ah",
    conversations: "Wada hadalladaada",
    sign_in: "Soo gal",
    sign_in_help: "Arag wada hadalladaada iyo dalabyadaada",
    fresh: "Wada hadal cusub",
    start: "Bilow wada hadal cusub",
    end: "Dhammee wada hadalka",
    ended: "Wada hadalku wuu dhammaaday {day}",
    rate: "Sidee ayaan u adeegnay?",
    rate_help: "{name} iyo kooxdu waxay arkayaan qiimayntaada.",
    rate_help_team: "Kooxdayadu waxay arkaysaa qiimayntaada.",
    thanks: "Mahadsanid!",
    rate_1: "Xun",
    rate_2: "Liita",
    rate_3: "Dhexdhexaad",
    rate_4: "Wanaagsan",
    rate_5: "Aad u fiican",
    where: "Xaggee ayaan kaaga soo jawaabnaa?",
    where_help: "Jawaabtayadu waxay ku imanaysaa halkan iyo iimayl.",
    name: "Magacaaga",
    send_message: "Dir farriinta",
    sent_title: "Farriinta waa la diray",
    away: "Hadda waan xiran nahay. Jawaabtayadu waxay sidoo kale ku imanaysaa iimayl.",
    away_until: "Hadda waan xiran nahay, waxaan furaynaa {time}. Jawaabtayadu waxay sidoo kale ku imanaysaa iimayl.",
    sent: "Waa la diray",
    not_sent: "Lama dirin",
    retry: "Isku day mar kale",
    copy_code: "Koobi garee koodhka",
    off: "qiimo dhimis",
    use_in_cart: "Ku isticmaal gaariga",
    used: "Waxaa lagu isticmaalay gaarigaaga",
    cart_empty: "Marka hore alaab ku dar gaarigaaga, kadibna isticmaal koodhkan.",
    from_price: "Laga bilaabo {price}",
    up_to: "Ilaa {price}",
    until: "ilaa {date}",
    gift_card: "Kaadhka Hadiyada",
    gift_added: "Waxaa lagu daray akoonkaaga",
    gift_cards: "Arag kaararkayga hadiyadda",
    in_cart: "Gaarigaaga ku jira",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Xaqiijinta Lacag-bixinta",
      payment_success: "Lacag bixintu waa dhamaatay",
      buy_title: "Iibso",
      pay_by_giftcards: "Dalabkaagii waxa lagu bixiyay kaadhka hadyada.",
      free_order: "Dalabkaagu waa bilaash",
      pay_by_cod: "Dalabkaaga waxa lagu daray lacag caddaan ah marka la keenayo.",
      pay_by_dir:
        "Dalabkaagii si guul leh ayaa loogu daray Hadda waxaad ku bixin kartaa xawaalad toos ah ka dibna waxaad ku dhejin kartaa rasiidka lacag bixinta bogga dalabka.",
      pay_title: "Lacag bixinta",
      qr_code_payment: "Ciwaanka koodka QR ee lacag bixinta waa la sameeyay",
      connecting_to_online_gateway: "Ku xidhida albaabka lacag bixinta ee onlaynka ah.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Hadhay bilowgii",
    title_between_start_end: "Hadhay ilaa dhamaadka",
    title_after_end: "Dhammaatay",
    title_no_start_end: "Muddo la'aan!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Waxaad heli kartaa hal hadyad dalabkiiba.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Dooro kuubon",
    coupon_code: "Koodhka kunka",
    add_coupon: "Ku dar kuuban",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Foomka avokadhada lama daacin!",
    last_update: "Cusbooneysii ugu dambeysay:",
    step1:
      "1. Geli magaca iyo faahfaahinta alaabta aad rabto inaad dalbato oo guji badhanka Ku dar.",
    title_plc: "Geli magaca alaabta",
    description_plc: "Ma haysaa sharraxaadaha alaabta?",
    link_plc: "Xidhiidh ma u leedahay alaabta?",
    image: "Sawirka Alaabta",
    image_msg: "Waxaad diri kartaa sawirka alaabta haddii loo baahdo.",
    add_item: "Ku dar shayga",
    items_list: "Liiska alaabta la codsaday",
    currency_msg: "Waa inaad ku bixisa lacagta dalabkan.",
    step2:
      "2. Kadib markaad ku darto dhammaan alaabta aad rabto, dhagsii badhanka codsiga dib u eegista. Marxaladdan, waxaanu dib u eegi doonaa dalabka waxaanan ku ogeysiin doonaa qiimaha. Markaad gujiso xiriirkan, waxaad awoodi doontaa inaad aragto qiimaha iyo isku xirka lacag bixinta.",
    order_action: "Dalbo diiwaangelinta",
    show_all: "Muuji Dhammaan",
    show_accepted: "Muuji walxaha la xaqiijiyay",
    last_orders: "Liiska dalabkaagii dhawaa",
    pending_status: "hoos u eegista",
    check_now: "Hubi dalabka",
    add_new_order: "Samee Dalmar Cusub",
    pay_online: "Lacag ku bixi onlayn",
    pricing_not_completed_message:
      "Dalabkaaga dib ayaa loo eegayaa Dalabkaga dib ayaa loo eegi doonaa oo waa la qiimeyn doonaa dhawaan waxaanad awoodi doontaa inaad bixiso amarka.",

    select_address_message:
      "Fadlan geli ciwaankaga,kadibna waxaad soo gudbin kartaa dalabka.",

    delete_item_dialog: {
      title: "Shayga ka saar gaariga wax iibsiga",
      message: "Ma rabtaa in aad ka tirtirto shaygan gaadhiga?",
      action: "Haa, tirtir",
    },

    notifications: {
      order_success: "Dalabkaagii si guul leh ayaa loo dhigay",
      delete_success: "Shayga waa la tirtiray",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Dalbo abuur",
    message:
      "Abuur liiska alaabta aad rabto inaad iibsato adigoo sawiraya koodka alaabta.",

    currency_msg: "Lacagta aad rabto inaad ku bixiso.",
    order_action: "Lacag bixinta",
    add_new_order: "Nidaam cusub",
    continue_order: "Sii wad dalabka",

    delete_item_dialog: {
      title: "Shayga ka saar gaariga wax iibsiga",
      message: "Ma rabtaa in aad ka tirtirto shaygan gaadhiga?",
      action: "Haa, tirtir",
    },
    notifications: {
      order_success: "Dalabkaagii si guul leh ayaa loo dhigay",
      delete_success: "Shayga waa la tirtiray",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Soo rar sawirka rasiidka lacag bixinta",
    upload_payment_receipt_done:
      "✔ Waxaad horay u soo galisay sawirka rasiidka, sug ogolaanshahayada. Haddii aad u baahan tahay inaad beddesho, waxaad ku beddeli kartaa sawirkii hore mid cusub.",
    public_form_title: "Macluumaadka xisaabta ee xawaaladda",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Liiska la qabanayo",
      message: "Qeex cinwaannada shaqada aad rabto inaad qabato oo u sheeg iibsadaha ilaa inta ay horumartay.",
    },
    booking: {
      title: "Boos sii qabsi / Boos sii qabsi",
      message: "Dalabkan waxaa lagu baari doonaa waqti go'an, macaamilka ayaa doortay xilliga la rabo, haddii aad rabto inaad wax ka beddesho muddada la doortay, u sheeg macaamilka.",

      selected_checkin: "Jeedin uu doortay macmiilka",
      selected_checkout: "Jeegaynta uu doortay macmiilka",
      change_days_question:
        "Ma u baahan tahay inaad beddesho maalmaha la doortay macmiilka?",
      show_calendar: "Muuji jadwalka amarada",
    },
    pricing: {
      title: "Qiimaha",
      message: "Imisa ayaad ku dalacaysaa adeegan?",
    },
    subscription: {
      title: "Isdiiwaangelinta",
      message:
        "Waxaad dooran kartaa wakhtiga is-diiwaangelinta adoo iibsanaya adeeggan maalin kasta. U sheeg iibsadaha haddii aad rabto inaad bedesho qiyamka caadiga ah ee aad mar hore soo gashay.",
      duration: "Muddada is-diiwaangelinta",
    },
    charge: {
      title: "Lacag",
      message:
        "Waxaad cayimay lacag shaygan. Waxaad bedeli kartaa qadarka kharashka shayga uu iibsaday macmiilku.",
      charge: "Lacag",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Sugaya si loo hubiyo gelitaanka...",
    no_access_message:
      "Nasiib darro, ma heli kartid dukaankayaga.<br/> Fadlan nala soo xidhiidh",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "La wadaag dalabka",
    title: "La wadaag dalabkan dadka kale.",
    message:
      "Waa iskuxir sugan, la wadaag kaliya kuwa aad taqaan. Qof kasta oo leh xiriirkan ayaa nuqul ka sameysan kara dalabkaaga oo arki kara ciwaanka la doortay. Waxay ka koobnaan doontaa macluumaadka ku saabsan gaadhigaaga hadda.",
    valid_period: "Xiriirintani waxay dhacaysaa 48 saacadood ka dib.",
    import_order_action: "Dalabka soo dejinta",
    retrieve_dialog_title: "Soo celi amarka dibadda",
    address_included: "La wadaag alaabta dambiisha + Cinwaanka",
    address_excluded: "Wadaag kaliya alaabta dambiisha",
    shared_cart_title: "Gaariga laguula wadaagay",
    shared_cart_help: "Dib u eeg alaabtan oo ku dar gaarigaaga markaad diyaar tahay.",
    shared_cart_quantity: "Tirada: {count}",
    shared_cart_action: "Ku dar gaarigayga",
    shared_cart_added: "Alaabta waa lagu daray gaarigaaga",
    shared_cart_add_failed: "Alaabta lama dari karin. Fadlan isku day mar kale.",
    shared_cart_unavailable: "Xiriirka gaarigan lama heli karo. Weydii dukaanka inuu kuu soo diro xiriir cusub.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Qiimaha",
    inventory: "Alaabada",
    discount: "Qiimo dhimis",
  },

  rating: {
    product_rating_message:
      "Alaabtani waxa ay heshay qiimaynta {rate} ee 5 xidigood oo ay ku qiimeeyeen {rate_count} dadka",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Baadh!",
      same_tags_subtitle: "Soo hel waxyaabo kale oo cajiib ah oo laxiriira.",
      same_category_subtitle: "Ka hel waxyaabo badan oo cajiib ah qaybtan.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Ku dalbo {product} la socda",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Eeg dukaanka {vendor}",
  },

  login: {
    welcome: "Soo dhawoow",
  },


};
