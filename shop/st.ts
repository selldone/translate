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
    buy_in_store: "Reka lebenkeleng",
    buy_handoff: "Tsoela pele lebenkeleng ho phethela theko ea hau.",
    open_image: "Bula setšoantšo sa sehlahisoa",
    select_media: "Khetha media {number}",
    previous_media: "Media e fetileng",
    next_media: "Media e latelang",
    price_unavailable: "Theko ha e fumanehe",
    price_unavailable_help: "Theko ea khetho ena ha e fumanehe. Bula lebenkele ho sheba theko ea hajoale.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["E futsanehileng haholo", "Mafutsana", "Tloaelehileng", "E ntle", "E kgabane"],

  /** @see SFooterSection **/
  footer: {
    map: "'Mapa",
    email: "Imeile",
    phone: "Mohala",
    address: "Aterese",

    copyright:
      "Ts'ebeliso ea litaba e lumelloa feela bakeng sa merero e seng ea khoebo le ka ho supa mohloli (sehokelo le {shop_title}). Litokelo tsohle li boloketsoe {shop_title}.",
    powered_by: "E tsamaisoa ke",
    privacy: "Leano la lekunutu",
    term_of_use: "Lipehelo tsa tšebeliso",
    shop_app_setting: "Litlhophiso tsa mabenkele le GDPR",

    dialog_setting: {
      title: "Reka Litlhophiso tsa Likopo",
      app_list: "Lenane la likopo",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Litekete li felile",
    review_unit: "Hlahloba",
    not_original: "Eseng ea mantlha",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Sefe",
    native: {
      title: "Keno ea Kopo",
      message:
        "Sesebelisoa sena se hloka ho fihlella lintlha tsa akhaonto ea hau ea lebenkele. Sena se kenyelletsa ho fumana lebitso, nomoro ea mohala, aterese, lengolo-tsoibila, nalane ea odara, ho odara le ho beha maikutlo lebenkeleng lena.",
      message_bold:
        "Netefatsa hore o sebelisa sesebelisoa sa semmuso sa lebenkele ho kena lebenkeleng lena.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Hlophisa ka",
    title_small: "Hlophisa ka..",
    nothing: "Ha ho letho",
    most_views: "Maikutlo a mangata",
    most_likes: "Ka ho Fetisisa",
    most_recent: "E ncha ka ho fetisisa",
    most_sell: "Ho rekisa ka ho fetisisa",
    cheapest: "Theko e tlaase ka ho fetisisa",
    most_expensive: "Ka ho fetisisa turu",
    only_available: "E fumaneha",
    view_mode: {
      normal: "Tloaelehileng",
      grid: "Keriti",
      list: "Lenane",
      insta: "Pono ea Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Ea maiketsetso",
    action: "Fantisi",
    compare_limit: "10 lintlha moeli",
    compare_add: "Eketsa ho Bapisa",
    compare_be_in_list: "Lethathamong la ho bapisa",

    type: "Mofuta",
    brand: "Letšoao",
    category: "Sehlopha",
    discount: "Theolelo",
    track_price: "Latela theko",
    waiting_for_auction: "Na o emetse fantisi?",
    inform_auction: "Mpolelle ka fantisi",
    return_in_days: "{days} Ho Khutlisa Tiisetso ea Matsatsi",
    support24h7: "Tšehetsa lihora tse 24 matsatsi a 7",
    support_normal: "Tšehetso ea lihora tsa ho sebetsa",
    original_guarantee: "Tiisetso ea pele",
    cod_payment: "Chelete ea tšehetso ea ho pepa",

    pros: "Melemo",
    cons: "Mebe",

    external_link: "Bala haholoanyane",
    notifications: {
      congratulation: "Mahlohonolo",
      waiting_list_add_success:
        "Re tla u tsebisa ha sehlahisoa sena se fantisoa.",
      waiting_list_delete_success: "U tsoile lethathamong la ba emetseng fantisi.",
    },

    offer_message: "Reka {min_quantity} Fumana phokoletso ea {percent}% bakeng sa thepa ena",
    up_to: "Ho fihla ho {per_order}x ka otara e 'ngoe",
    get_free: "HLOKOMELA",
    get_off: "FUMANA {percent}%.",
    select_a_vendor_message: "Ka kopo, khetha morekisi.",
    product_description_header: "Re hlahisa {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Bongata bo lefisoang · {count} {unit}",
    estimated_total: "Kakaretso e hakanyetsoang",
    enter_area: "Kenya bophara le bolelele",
    enter_volume: "Kenya bophara, bolelele le bophahamo",
    check_dimensions: "Hlahloba litekanyo tse tšoailoeng",
    minimum_size: "Bonyane bo lefisoang · {count} {unit}",
    invalid_dimension: "Kenya {range} {unit}",
    min_dimension: "Bonyane {min} {unit}",
    max_dimension: "Ho se fete {max} {unit}",
    size_unavailable: "Boholo bona bo kantle ho bongata bo fumanehang. Hlahloba litekanyo.",
    update_size: "Nchafatsa boholo kariking",
    waiting_for_availability: "E emetse ho fumaneha",
    inform_me_when_available: "U emetse see?",
    pay_buy: "Lefa & Reka",
    quantity: "Bala",
    quantity_in_basket: "Lintho tse ka kariking",
    count_unit: "x",
    remove: "Tlosa",
    add_to_basket: "Kenya lenaneng",
    buy: "Reka",
    subscribe_now: "Ngolisa Hona Joale",
    unsubscribe: "Tlosa boingodiso",
    select_a_subscription_plan: "Khetha moralo pele!",
    manage_subscriptions: "Laola lipeeletso",
    notifications: {
      inform_add_success: "Re tla u tsebisa ha e fumaneha.",
      inform_remove_success: "U tlositsoe lethathamong la ba emetseng.",
    },
    zip_pin_input: "Khoutu ea ZIP / PIN",
    zip_pin_not_available_msg: "Ha e fumanehe sebakeng sena!",
    zip_pin_placeholder: "Khetha khoutu ea ZIP/PIN...",
    sales_location: "U reka u le kae?",
    sales_location_country: "Naha",
    sales_location_state: "Profinse kapa setereke",
    sales_location_postal: "Khoutu ea poso kapa ZIP",
    sales_location_use: "Sebelisa sebaka sena",
    sales_location_saved: "Sebaka se khethiloe",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Hlahloba",
    spec: "Litlhaloso",
    comments: "Maikutlo",
    price: "Theko",
    rate: "Sekhahla",
    comment: "Maikutlo",
    warranty: "Tiisetso",
    return_policy: "LEANO LA THEPA E KHUTLISOANG",
    guide: "Tataiso",
    shipping: "Ho tsamaisa ka sekepe",
    related_products_title: "Lihlahisoa tse amanang",
    related_categories_title: "Fumana ka likoleke",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Litaelo Histori",
      profile: "Boemo ba ka",
      favorites: "Lintho Tse Ratoang",
      gift_cards: "Likarete tsa Limpho",
      return_requests: "Litaelo tse Khutsitsoeng",
      basket: "Koloana ea ho reka",
    },
    user_menu: {
      my_shops: "Mabenkele a Ka",
      go_to_admin: "Laola {shop_name}",
      exit_from: "Tsoha {shop_name}",
      logout_failed: "Ha rea ka ra khona ho u ntša. Ka kopo leka hape.",
      chips: "{chips} Li-chips",
    },
    login_to_shop: "Kena lebenkeleng",
    login_to_shop_short: "kena",
    item_in_basket_message: "{count} Ntho ena e ka kariking ea hau.",
    search_title: "Batla lebenkeleng {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Kariki",
    basket_is_empty: "Kariki ea hau ha e na letho.",
    total_price: "Kakaretso",
    view_basket: "Koloi ea Hao",
    more: "Hape ...",
    accept_and_pay: "Sheba",
    items: "Ntho(li)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Hanoa",
    table: {
      code: "Khoutu ea Odara",
      reserved: "Letsatsi",
      delivery_state: "Boemo ba thomello",
      price: "Kakaretso ea Theko",
      status: "Boemo ba Tefo",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Khoutu ea Odara",
      items: "Lintho",
      reserved: "Letsatsi",
      delivery_state: "Boemo ba moraorao",
      price: "Kakaretso ea Theko",
      status: "Boemo ba Tefo",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Karete ea Mpho",
      comments: "Maikutlo",
      favorites: "Tse ratwang",
      return_requests: "E khutla",
      addresses: "Liaterese",
      profile: "boemo",
      orders: "Litaelo",
      wallets: "Liwalete",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Liwalete tsa ka",
    subtitle: "Haeba u tšoaneleha 'me lenaneo la puseletso ea chelete le sebetsa, karolo ea odara ea hau e tla kenngoa waleteng ea hau. U ka sebelisa chelete ena thekong ea hau e latelang."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Balense ea walete ea ka",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Taelo",

    hero: {
      placed: "E entsoe {date}",
      items: "{count} ntho | {count} lintho",
      track: "Latela sephutheloana",
      cancel_countdown: "Nako e setseng pele odara ena e hlakoloa:",
      pay: { title: "Phethela tefo ea hau", lead: "Odara ea hau e bolokiloe. Lefa hona joale 'me re tla e romela ho morekisi." },
      review: { title: "Odara e amohetsoe", lead: "Morekisi o hlahloba odara ea hau 'me o tla e netefatsa haufinyane." },
      confirmed: { title: "Odara e netefalitsoe", lead: "Morekisi o netefalitse odara ea hau 'me o tla qala ho e lokisa." },
      preparing: { title: "Odara ea hau ea lokisoa", lead: "Morekisi o lokisa odara ea hau." },
      sent: { title: "E tseleng e tla ho uena", lead: "Odara ea hau e rometsoe. E latele ka lintlha tsa ho latela tse ka tlase." },
      pickup: { title: "E loketse ho latoa", lead: "Odara ea hau e u emetse sebakeng sa ho lata." },
      pickup_action: "Lintlha tsa ho lata",
      delivered: {
        title: "E fihlile",
        lead: "Odara ea hau e phethehile. Re leboha theko ea hau.",
        lead_dated: "Odara ea hau e fihlile ka {date}.",
        lead_return: "Lintho tse tšoanelehang li ka khutlisoa ho fihlela {date}.",
      },
      cancelled: { title: "Odara e hlakotsoe", lead: "Odara ena e hlakotsoe." },
    },

    credit_notes: {
      title: "Lingolo tsa puseletso",
      invoice: "Inivoisi ea mantlha",
      issued: "E fanoe ka {date}",
      full: "Puseletso e feletseng",
      partial: "Puseletso e sa fellang",
      preview: "Sheba PDF",
      preview_named: "Sheba PDF ea lengolo la puseletso {number}",
      download: "Jarolla PDF",
      download_named: "Jarolla PDF ea lengolo la puseletso {number}",
      unavailable: "Lingolo tsa puseletso ha lia ka tsa khona ho bontšoa.",
      denied: "Lingolo tsa puseletso ha li fumanehe ka phihlello ena ea odara.",
      pdf_unavailable: "PDF ena ha ea ka ea khona ho buloa. Leka hape.",
      retry: "Leka hape",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Tefo",
      payment_waiting: "E emetse tefo",
      payment_completed: "E lefelletsoe",
      table: {
        title: "Sehlooho",
        amount: "Chelete",
        description: "Tlhaloso",
      },
      total_payment: "Chelete e lefshoang",
      discount: "Theolelo",
      discount_code: "Khoutu ea theolelo",
      delivery_fee: "Litšenyehelo tsa ho romella",
      delivery_fee_after: "Ha ho delibari e lefuoang",

      total_price: "Kakaretso ea Theko ea Lintho",
      total_items_discount: "Thepa Theolelo",
      total_price_after_offers: "Kakaretso ka mor'a ho kenya kopo",
      total_order_price_before_tax: "Pele ho lekhetho Kakaretso ea Theko",

      buyer_payment: "Chelete ea tefo ea moreki",

      payment_is_in_require_capture_message:
        "Re amohetse tefo ea hau, empa ha e so tšoaroe.",
      settle_the_earlier_bill_first: "Lefa sekoloto sa pele pele!",
      total: "Kakaretso",
      invoice_pdf: "Jarolla inivoisi (PDF)",
      details: "Lintlha tsa tefo",
      subscribed: "Peeletso e sebetsa",
      unsubscribed: "Peeletso e hlakotsoe",
      not_paid_yet: "Ha e so lefshoe",
      cash_review_pending: "Tefo ea chelete e letsohong e ntse e hlahlojoa",
      by_subscription: "Ka peeletso",
      portal: "Laola peeletso",
      portal_note: "Histori ea litefiso, merero ea hajoale le mekhoa ea tefo e bolokiloeng.",
    },
    billing: {
      title: "Lintlha tsa tefiso",
      tax_id: "Nomoro ea lekhetho",
    },
    chat: {
      empty: "U na le lipotso ka odara ena? Romela morekisi molaetsa mona.",
      placeholder: "Ngolla morekisi molaetsa",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Moreki ha a ka a tla",
      your_timezone: "Sebaka sa hao sa nako",
      provider_time: "Nako ea mofani oa tšebeletso",
      add_to_calendar: "Kenya khalendareng",
      appointment_reminder: "Nthomelle imeile hora pele ho kopano",
      title: "Tsoelo-pele ea tšebeletso",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Likopo tsa ho khutlisa",
    },
    files: {
      scan_note: "Hlahloba lifaele tse jarollotsoeng ka antivirus ea hau pele u li bula.",
      count: "faele e {count} | lifaele tse {count}",
      contact: "Ikopanye le lebenkele",
      paused: "Ho khoasolla ho emisitsoe.",
      paused_until: "Ho khoasolla ho emisitsoe ho fihlela {date}.",
      paused_note: "Faele ea hau e bolokehile ’me odara ea hau e lula akhaonteng ea hau. Ikopanye le lebenkele.",
      paused_until_note: "Moeli oa lebenkele oa ho khoasolla o felile hajoale. Faele ea hau e bolokehile ’me odara ea hau e lula akhaonteng ea hau. Ikopanye le lebenkele haeba u hloka faele kapele.",
      paused_list_note: "Ikopanye le lebenkele haeba u hloka faele kapele.",
      gone: "Faele ena ha e sa fumaneha.",
      gone_note: "Ikopanye le lebenkele. Odara ea hau le rasiti ea eona li lula akhaonteng ea hau.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Ho hula odara",
      withdrawn: "Odara ena e huliloe.",
      until: "U ka hula odara ena ho fihlela {date}.",
      expired: "Nako ea ho hula odara ena e fetile.",
      expired_on: "Nako ea ho hula odara ena e felile ka {date}.",
      no_auto_refund:
        "Puseletso ea boiketsetso ha e tšehetsoe bakeng sa mokhoa ona oa tefo. Ka kopo ikopanye le morekisi.",
      action: "Hula odara",
      confirm_title: "Netefatsa ho hula odara",
      confirm_message:
        "Ketso ena e kopa puseletso e feletseng ea boiketsetso ea chelete e lefshoeng. Haeba odara e so romeloe, e tla hlakoloa ka boiketsetso.",
      confirm_check:
        "Ke netefatsa hore ke batla ho hula odara ena le ho kopa puseletso e feletseng.",
      confirm_action: "Netefatsa ho hula",
      submitted: "Kopo ea ho hula odara e rometsoe.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Phano",
      subtitle: "Lintlha tsa moreki",
      confirm_received_action: "Netefatsa kamohelo ea sehlahisoa",
      confirm_received_info:
        "Tobetsa konopo ea tiiso haeba u fumane taelo. Haeba ho hlokahala, o tla khona ho fana ka lengolo-tsoibila haeba o fumana netefatso.",
      confirm_title: "Na u fumane odara ea hau?",
      confirm_pickup_title: "Na u latile odara ea hau?",
      confirm_auto: "Ho seng joalo e tla phethoa ka boiketsetso {when}.",
      Recipient: "Moamohedi",
      bill: "Faktura",
      name: "Lebitso",
      tel: "Mohala",
      email: "Imeile",
      country: "Naha",
      state: "Naha",
      city: "Motse",
      address: "Aterese",
      building_no: "Nomoro ea mohaho",
      unit_no: "Nomoro ea yuniti",
      postal_code: "Khoutu ea poso",
      description: "Tlhaloso",
      order_delivered: "Odara e fihlile.",
      delivery_time: "Nako ea thomello",
      tracking_code: "Khoutu ea ho sala morao",
      tracking_url: "Ho latela URL",
      copy: "Kopitsa",
      copied: "E kopitsitsoe",
      track_carrier: "Latela websaeteng ea k'hamphani ea thomello",
      delivered_on: "E fihlile ka {date}.",
      picked_up_on: "E latiloe ka {date}.",
      cancelled_before_ship:
        "Odara ena e hlakotsoe pele e romeloa. Ha ho letho le tla tlisoa.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Lintlha tse ncha tsa thomello",
        pickup_title: "Lintlha tse ncha tsa ho lata",
        carrier: "E rometsoe ka",
        service: "Tšebeletso ea thomello",
        courier: "Moromuoa oa lebenkele",
        store: "Thomello ea lebenkele",
        call_courier: "Letsetsa moromuoa",
        waiting: "Lintlha tsa ho latela li tla hlaha mona hang ha odara e romeloa.",
        waiting_pickup:
          "U tla bona mona ha odara ea hau e loketse ho latoa.",
        placed: "Odara e entsoe",
        scheduled: "Ho lata ha k'hamphani ea thomello ho hlophisitsoe",
        sent_service: "E fuoe {carrier}",
        sent_courier: "E fuoe moromuoa",
        sent_store: "E rometsoe ke {seller}",
        ready: "E loketse ho latoa",
        ready_note: "Odara ea hau e u emetse sebakeng sa ho lata.",
        transit: "E tseleng",
        transit_service:
          "{carrier} e jere sephutheloana sa hau. Lintlha tse ncha tsa k'hamphani ea thomello li tla hlaha mona.",
        transit_courier: "{carrier} o tseleng le odara ea hau.",
        transit_store:
          "{seller} o tlisa odara ena ka boeena. Mokhoa ona ha o na ho latela ka nako ea 'nete.",
        scan: "Ntlafatso ea k'hamphani ea thomello",
        cod_paid: "Tefo e nkuoe ha ho tlisoa",
        delivered: "E fihlile",
        delivered_note: "E fuoe moamohedi",
        picked_up: "E latiloe",
        picked_up_note: "E latiloe sebakeng sa ho lata",
        returned: "E khutlisetsoe ho morekisi",
        returned_note: "Sephutheloana se khutlisitsoe 'me ha sea ka sa fihla ho uena.",
        canceled: "Thomello e hlakotsoe",
        canceled_note: "Thomello ena e hlakotsoe ke morekisi kapa k'hamphani ea thomello.",
        next_delivery: "Thomello",
        next_pickup: "Ho lata",
      },

      notifications: {
        confirm_delivery: "Odara ea hau e netefalitsoe.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Tiisetso ea hore thepa ke ea mantlha",
      return: "Kgutla",
      return_item: "Khutlisa ntho",
      customized: "E fetotsoe ka tlhoko",
      waiting_confirm: "E emetse hore morekisi a netefatse ntho ena",
      returnable_until: "E ka khutlisoa ho fihlela {date}",
      return_requested: "Ho khutlisa ho kopiloe",
      view_request: "Sheba kopo",
      table: {
        product: "Lebitso la Sehlahiswa",
        count: "Bala",
        unit_price: "Theko ea thepa ka 'ngoe",
        total_price: "Kakaretso ea Theko",
        discount: "Theolelo",
        final_price: "Theko ea ho qetela",
        returned: "Khutsitsoe",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Kgutla",
    count_input: "Nomoro ea lintho tse khutlisitsoeng",
    count_input_message: "U khutlisetsa lintho tse kae?",
    reason_input: "Lebaka la ho khutla",
    reason_input_message: "Khetha lebaka la ho khutlisa ntho ena.",
    note_input: "Tlhaloso",
    note_input_hint: "Hlalosa lebaka la ho khutla ..",
    note_input_message:
      "Hlalosa lebaka la ho khutlisa ntho ena haeba ho hlokahala.",
    media_message:
      "U ka kenya setšoantšo, molumo kapa video ea sehlahisoa mona ho fumana tšehetso e betere bakeng sa tlhaiso-leseling ea boemo ba sehlahisoa. Ho khetha faele ho tla romella le ho netefatsa ka bo eona.",
    video: "Video-khoutu",
    voice: "Lentsoe",
    add_action: "Romela kopo ea ho khutlisa",
    notifications: "Kopo ea hau ea ho khutlisa e ngolisitsoe ka katleho.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Taelo",
    info: {
      title: "Sehlahisoa sa dijithale se rekiloeng",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Lintlha tsa ka tsa Botho",
    name: "Lebitso",
    email: "Imeile",
    tel: "Mohala",
    identity: "Netefatso",
    success_kyc: "KYC e netefalitsoeng",
    no_kyc: "Ha ho KYC",
    club: "Boemo ba mosebelisi",
    subscription: "Ngoliso ea litaba",
    leave_shop: "Tloha lebenkeleng lena 'me u tlose boemo bohle ba bareki",
    leave_shop_action: "Tloha lebenkeleng",
    edit_personal_info: "Fetola lintlha tsa hau",
    leave_dialog: {
      title: "Tloha lebenkeleng",
      message:
        "Ho tlohela ho ingolisa lebenkeleng lena ho ke ke ha hlakola lintlha tsa odara le lirekoto.",
      action: "Tloha",
    },
    notifications: {
      leave_success: "Tloha lebenkeleng",
    },
    club_table: {
      discount: "Theolelo",
      limit: "Moeli",
      currency: "Chelete",
      free_shipping: "Thomello ea mahala",
    },

    my_profile: {
      title: "Profaele ea ka",
      subtitle: "Ena ke tlhahisoleseling ea profaele ea ka ea moreki bakeng sa lebenkele.",
      edit_action: "Fetola profaele"
    },
    subscribe_status: {
      subscribed: "Ke ngoliselitsoe ho fumana litaba tsa morao-rao le lipapatso ka imeile.",
      unsubscribed: "Ha kea ngolisoa ho fumana litaba kapa lipapatso ka imeile."
    },
    my_club: {
      subtitle: "Boemo ba ka ba klabo le melemo ea bona."
    },
    kyc: {
      subtitle: "Ena ke tlhahisoleseling ea ka ea boitsebiso ba lefats'e."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Tefo ea pele ea peheletso",
    deposit_preview: {
      now: "Tefo ea pele hona joale",
      confirms: "Morekisi oa netefatsa",
      manual: "Chelete e ke ke ea huloa ka bo eona",
      later: "Lefa ka mor’a netefatso",
      note: "Tefo ea pele e tlosoa palong eohle. Lefa e setseng leqepheng la odara ea hao.",
      refunds: "Puseletso ea tefo ea pele",
      rate: "{percent}% ea tefo ea hao ea pele",
      kept: "Morekisi o boloka",
    },
    service_balance: "Chelete e setseng ka mor’a tiiso ea morekisi",
    service_cancel_refund: "Puseletso ha o hlakola",
    service_no_show_refund: "Puseletso ha o sa fihle",
    service_other_refund: "Litefo tse ling kaofela li khutlisoa ka botlalo.",
    service_deposit_separate: "Odara litšebeletso tse hlokang tefo ea pele ka thoko.",
    vendor_service_contact_notice: "Barekisi ba sebetsanang le odara ena ba ka bona aterese ea hau ea imeile le lebitso kapa nomoro ea mohala eo u e kenyang.",
    order_summary: "Kakaretso ea odara",
    bill_unavailable: "Ha rea ka ra khona ho bala kakaretso ea hau.",
    retry_bill: "Leka hape",
    title: "Koloana ea ho reka",
    total_price: "Kakaretso",
    shipping: "Litšenyehelo tsa ho romella",
    free_shipping: "Thomello ea mahala",
    shipping_not_pay: "Ha e kenyelelitsoe",
    total_discount: "Kakaretso ea theolelo",
    customer_club: "Setho sa klabo ea bareki",
    customer_club_discount: "Setho Setheolelo",
    final_price: "Tefo ea ho Qetela",
    lead_time: "Nako ea ho itokisa",
    lead_time_unit: "Hora",
    receive_time: "Nako e khethiloeng ea ho fihla",
    select_time: "Kgetha Nako ya Phepelo",
    no_select_time: "Ka pele ka potlako",
    transportation_type: "Mofuta oa ho romella",
    days_input: "Matsatsi a thomello",
    days_input_label: "Matsatsi",
    days_input_no_data: "Khetha bonyane letsatsi le le leng",
    time_input: "Nako ea thomello",
    time_input_label: "Ho tlisoa ka",
    time_input_label_no_data: "Khetha bonyane nako e le 'ngoe",
    support_cod: "Chelete ha ho tlisoa",
    not_support_cod: "Ha e khone ho lefa sebakeng sa heno!",
    final_confirm_action: "Netefatso ea taelo ea ho qetela",
    pay_and_complete_action: "Lefa Hona Joale",
    pre_confirm_service: "Kenya kopo",
    cross_selling_discount: "Theko ea pokello",

    errors: {
      no_address: "Khetha aterese eo u batlang hore odara ea hau e romelloe ho eona.",
      no_phone: "Kenya nomoro ea mohala ho hokahanya ho amoheloa ha thepa.",
      select_billing_country: "Khetha naha ea hau ea tefiso",
      select_billing_state: "Khetha sebaka sa hau sa lekhetho",
    },
    same_billing_address: "Litaba tsa tefiso li tšoana le tsa Moamoheli",
    invoice_recipient: "Moamohedi oa inivoisi",
    same_billing_address_desc:
      "Aterese ea tefiso e tšoana le aterese ea thomello.",
    custom_billing_info: "Lintlha tse fapaneng tsa litefiso",
    custom_billing_info_desc:
      "U ka kenya nomoro ea hau ea lekhetho 'me ua seta aterese e fapaneng bakeng sa tefo.",
    basket_empty: "Kariki ha e na letho",
    browse_products: "Tsoela pele ho reka",
    extra_shipping_count: "U tla fumana liphutheloana tse {count}.",
    select_location_error:
      "Fumana sebaka seo thomello e romelloang ho sona 'mapeng, 'me u tobetse sesupo se bohareng ba 'mapa ho fumana aterese e nepahetseng ea moamoheli.",

    billing_business_desc: "Ke ak'haonte ea khoebo e nang le nomoro ea lekhetho.",
    billing_personal_desc: "Ke ak'haonte ea hau.",
    business_vat: {
      enter_details: "Kenya lintlha tsa tefiso",
      street_address: "Aterese ea seterata",
      number_hint: "Bakeng sa netefatso ea VAT ea EU, kenyelletsa khoutu ea naha ka pele.",
      verification_details:
        "Ho netefatsa ho romela nomoro ea hau ea VAT le lintlha tsa khoebo ho Sistimi ea EU ea Phapanyetsano ea Tlhahisoleseling ea VAT (VIES).",
      verify: "Netefatsa nomoro ea VAT",
      complete_details: "Kenya lebitso la khoebo le ngolisitsoeng le aterese e feletseng ea tefiso ho netefatsa.",
      verified: "Nomoro ea VAT le lintlha tsa khoebo li netefalitsoe. Melao e tloaelehileng ea lekhetho e sebetsa odareng ena.",
      reverse_charge: "VAT e netefalitsoe. Tefiso e khutlisetsoang ho moreki (reverse charge) e sebetsa linthong tse tšoanelehang odareng ena.",
      invalid: "Nomoro ea VAT ha ea ka ea khona ho netefatsoa. Hlahloba nomoro le naha. Melao e tloaelehileng ea lekhetho ea sebetsa.",
      unavailable: "Netefatso ea VAT ha e fumanehe ka nakoana. Melao e tloaelehileng ea lekhetho ea sebetsa.",
      identity_unconfirmed: "VIES ha ea ka ea khona ho netefatsa lintlha tsena tsa khoebo. Hlahloba lebitso le aterese ea hau e ngolisitsoeng. Melao e tloaelehileng ea lekhetho ea sebetsa.",
      not_eligible: "Odara ena ha e tšoanelehe bakeng sa netefatso ea VAT ea EU. Melao e tloaelehileng ea lekhetho ea sebetsa.",
      save_failed: "Liphetoho tsa hau tsa tefiso ha lia ka tsa bolokoa.",
      retry_save: "Leka ho boloka hape",
    },
    removed_items: {
      title: "Ha e kenyelelitsoe odareng ena",
      hint: "U ntse u ka reka lintho tse ling tse karikeng ea hau. Haeba sebaka kapa aterese ea hau e fosahetse, e lokise 'me ntho eo e tla khutlela karikeng ea hau.",
    },

    no_billing_title: "Ha ho tefiso",
    no_billing_desc: "Tlohela aterese ea tefiso e se na letho.",

    can_pay_cod_message:"U ka lefella odara ena ka chelete ha e tlisoa.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Hora",
    count_input: "Bala",
    edit_add_ons: "Fetola lintho tse ekelitsoeng",

    price_changed: "Theko e fetohile. theko e ncha:",
    offer: "Fumana phokoletso ea {count}x ka {percent}%.",
    offer_free: "Fumana {count}x mahala",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Liaterese Tsaka",
    subtitle:"Sheba liaterese tsa hau tse bolokiloeng mona, 'me u kenye e ncha habonolo.",
    new_action: "Aterese e Ncha",
    receiver: "Moamoheli",
    address: "Aterese",
    building_no: "nomoro ea mohaho",
    building_unit: "yuniti",
    postcode: "Khoutu ea poso",
    tel: "Mohala",
    description: "Hlokomela",

    map: {
      title: "Liaterese Tsaka",
      confirm: "Ngoliso ea aterese",
      address_type: "Aterese",
      receptor_type: "Moamohedi",
    },
    add_dialog: {
      title: "Lebitso le Lecha la Aterese",
      message: "Kenya sehlooho bakeng sa aterese e ncha.",
      address_name_input: "Aterese (ea hlokahala)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Khutlisa likopo",
    subtitle:"Sheba likopo tsa hau tsa ho khutlisa mona. Bakeng sa lintho tse nang le leano la ho khutlisa, u ka kenya kopo ea ho khutlisa leqepheng la odara.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Lenane la litakatso",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Maikutlo a ka",
    first_post: "Poso ea pele",
    last_edit: "Phetoho ea ho qetela",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Likarete Tsa Limpho Tsa Ka",
    add_action: "Kenya karete",
    add_card_dialog: {
      title: "Kenya Karete ea Limpho",
      message:
        "Kenya nomoro ea karete le khoutu ea ts'ireletso. Karete ea limpho e tla kenngoa akhaonteng ea hau.",
      card_number_input: "Nomoro ea karete",
      info: "Tlhokomeliso: Ha u reka lebenkeleng, u tla bontšoa khetho ea ho lefa ka likarete tsa limpho. Ka ho khetha khetho ena, chelete eo u e rekang e tla ntšoa ho chelete ea odara.",
      add_action: "Ngoliso ea Karete",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Bapisa Sehlahisoa",
    action_button: "Bapisa",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Ha ho lihlahisoa tse kentsoeng lenaneng la papiso.",
      price: "Theko",
      type: "Mofuta",
      brand: "Letšoao",
      warranty: "Tiisetso",
      variants_comparison: "Bapisa mefuta e fapaneng ea lihlahisoa",
      spec: "Litlhaloso tsa Tekheniki",
      pros: "Melemo",
      cons: "Mebe",
      user_review: "Maikutlo a basebelisi",
      rating: "Lintlha",
      rating_count: "Palo ea maikutlo",
      info: "U ka arolelana tafole ena ea papiso ea sehlahisoa le metsoalle ea hau ka ho romella sehokelo se latelang, kapa ho se fumana hamorao ka ho boloka sehokelo sena.",
      copy_action: "Kopitsa Sehokelo sa Papiso",
      check_list: ["Ee", "E na le"],
      cross_list: ["Che", "Ha e so e etse"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Ke tsa mantlha feela",
    only_has_discount: "E theotsoe feela",
    price_range: "Theko e fapaneng",
    brands: "Letšoao",
    main_shop_page: "Boloka leqephe la sehlooho",
    home: "Lehae",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Ratehang {user}, U rekile sehlahisoa sena. U nahana'ng ka sehlahisoa see?",
    notification: {
      title: "Bokang",
      message: "Maikutlo a hau a tlalehiloe.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blogo",
    add_new_blog: "Blogo e ncha",
    popular: "Tse tumileng",
    topics: "Lihlooho",
    suggestions: "Litlhahiso",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Mabapi le rona",
    terms: "Lipehelo tsa tšebeliso",
    privacy: "Leano la lekunutu",
    contact_us: "Iteanye le rona",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Ikopanye le rona ka foromo",
    name: "Lebitso",
    email: "Imeile",
    phone: "Mohala",
    message: "Molaetsa",
    notifications: {
      success: "Molaetsa oa hau o rometsoe.",
    },
    submitted_title: "Kea Le leboha ka ho Re Phetlela!",
    submitted_message:
      "Re ananela nako ea hau ea ho iteanya le rona. Molaetsa oa hau o amohetsoe 'me sehlopha sa rona se ntse se o hlahloba. Re tla arabela kapele kamoo ho ka khonehang, 'me re leboha mamello ea hau nakong ena. Thahasello ea hau le maikutlo a hau ke tsa bohlokoa ho rona, 'me re ikemiselitse ho u fa tšehetso e molemo ka ho fetisisa.",
  },
  store_chat: {
    title: "Puisano",
    open_chat: "Buisana le rona",
    close: "Koala puisano",
    write: "Ngola molaetsa",
    photo: "Kenya senepe",
    photo_sign_in: "Kena ho kenya senepe",
    photo_invalid: "Khetha senepe sa PNG, JPEG kapa WebP se sa feteng 5 MB.",
    photo_label: "Senepe",
    remove_photo: "Tlosa senepe",
    emoji: "Emoji",
    hello: "Lumela {name},",
    hello_guest: "Lumela,",
    help: "re ka u thusa joang?",
    open: "Ho butsoe hona joale",
    open_until: "Ho butsoe hona joale, ho fihlela {time}",
    closed: "Ho koetsoe hona joale",
    closed_until: "Ho koetsoe, ho buloa {time}",
    back_at: "Re tla khutla {time}",
    day_time: "{day} ka {time}",
    answer_minutes: "Hangata re araba ka metsotso e seng mekae",
    answer_hours: "Hangata re araba nakong ea hora | Hangata re araba nakong ea lihora tse {count}",
    answer_days: "Hangata re araba nakong ea letsatsi | Hangata re araba nakong ea matsatsi a {count}",
    answer_morning: "Re tla araba hoseng",
    answer_open: "Re tla araba ha re bula hape",
    team: "{names} o araba mona | {names} ba araba mona",
    answered: "{name} o u arabile",
    typing: "E ntse e ngola…",
    from: "{name} oa {shop}",
    about: "Mabapi le {name}",
    this_product: "Sehlahisoa sena",
    order: "Odara {code}",
    quick: "Likarabo tse potlakileng",
    conversations: "Lipuisano tsa hau",
    sign_in: "Kena",
    sign_in_help: "Bona lipuisano le liodara tsa hau",
    fresh: "Puisano e ncha",
    start: "Qala puisano e ncha",
    end: "Qetella puisano",
    ended: "Puisano e felile {day}",
    rate: "Re sebelitse joang?",
    rate_help: "{name} le sehlopha ba tla bona tekanyetso ea hau.",
    rate_help_team: "Sehlopha sa rona se tla bona tekanyetso ea hau.",
    thanks: "Rea leboha!",
    rate_1: "Hampe",
    rate_2: "Ha ho khotsofatse",
    rate_3: "Ho lokile",
    rate_4: "Hantle",
    rate_5: "Hantle haholo",
    where: "Re u arabe hokae?",
    where_help: "Karabo ea rona e tla mona le ka imeile.",
    name: "Lebitso la hau",
    send_message: "Romela molaetsa",
    sent_title: "Molaetsa o rometsoe",
    away: "Re koetse hona joale. Karabo ea rona e tla tla le ka imeile.",
    away_until: "Re koetse hona joale, re bula {time}. Karabo ea rona e tla tla le ka imeile.",
    sent: "E rometsoe",
    not_sent: "Ha ea romeloa",
    retry: "Leka hape",
    copy_code: "Kopitsa khoutu",
    off: "theolelo",
    use_in_cart: "Sebelisa karikeng",
    used: "E sebelisitsoe karikeng ea hau",
    cart_empty: "Qala ka ho kenya ntho karikeng ea hau, ebe u sebelisa khoutu ena.",
    from_price: "Ho tloha ho {price}",
    up_to: "Ho fihlela ho {price}",
    until: "ho fihlela {date}",
    gift_card: "Karete ea Mpho",
    gift_added: "E kentsoe akhaonteng ea hau",
    gift_cards: "Bona likarete tsa ka tsa limpho",
    in_cart: "Karikeng ea hau",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Netefatso ya Tefo",
      payment_success: "Tefo e phethiloe.",
      buy_title: "Reka",
      pay_by_giftcards: "Odara ea hau e lefiloe ka karete ea mpho.",
      free_order: "Odara ea hau ke mahala.",
      pay_by_cod: "Odara ea hau e kentsoe joalo ka chelete ha o fihla.",
      pay_by_dir:
        "Odara ea hau e kentsoe ka katleho. Hona joale o ka lefa ka ho fetisetsa chelete ka kotloloho ebe o kenya rasiti ea tefo leqepheng la odara.",
      pay_title: "Tefo",
      qr_code_payment: "Aterese ea khoutu ea QR ea tefo e entsoe.",
      connecting_to_online_gateway: "E hokahana le tsela ea ho lefa ea inthaneteng.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "E sala ho tloha qalong",
    title_between_start_end: "E sala ho fihlela qetellong",
    title_after_end: "E felile",
    title_no_start_end: "Ntle le nako!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "U ka fumana mpho e le 'ngoe ka odara.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Khetha kupone",
    coupon_code: "Setlankane khoutu",
    add_coupon: "Kenya setlankane",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Sebopeho sa avocado ha se sebetse!",
    last_update: "Nchafatso ea ho qetela:",
    step1:
      "1. Kenya lebitso le lintlha tsa sehlahisoa seo u batlang ho se odara ebe u tobetsa konopo ea Kenya.",
    title_plc: "Kenya lebitso la sehlahisoa.",
    description_plc: "O na le litlhaloso tse ling tsa sehlahisoa?",
    link_plc: "O na le sehokelo sa sehlahisoa?",
    image: "Setšoantšo sa Sehlahisoa",
    image_msg: "U ka romela setšoantšo sa sehlahisoa haeba ho hlokahala.",
    add_item: "Kenya ntho",
    items_list: "Lethathamo la lihlahisoa tse kopiloeng",
    currency_msg: "U tlameha ho lefa chelete ea odara ena ka chelete ena.",
    step2:
      "2. Kamora ho kenyelletsa lintho tsohle tse lakatsehang, tobetsa konopo ea kopo ea tlhahlobo ea odara. Mothating ona, re tla hlahloba odara mme re u tsebise ka theko. Ka ho tobetsa sehokelo sena, u tla khona ho bona sehokelo sa theko le tefo.",
    order_action: "Ngoliso ea taelo",
    show_all: "Bontša Tsohle",
    show_accepted: "Hlahisa Lintho Tse Tiisitsoeng",
    last_orders: "Lenane la liodara tsa hau tsa morao-rao",
    pending_status: "e hlahlojoang",
    check_now: "Sheba taelo",
    add_new_order: "Etsa Tlhophiso e Ncha",
    pay_online: "Lefa inthaneteng",
    pricing_not_completed_message:
      "Odara ea hau e ntse e hlahlojoa. Odara ea hau e tla hlahlojoa le ho rekoa theko haufinyane 'me u tla khona ho lefa odara.",

    select_address_message:
      "Ka kopo, kenya aterese ea hau, 'me u ka fana ka odara.",

    delete_item_dialog: {
      title: "Tlosa ntho kariking ea ho reka",
      message: "O batla ho hlakola ntho ee kariking?",
      action: "E, hlakola",
    },

    notifications: {
      order_success: "Odara ea hau e entsoe ka katleho.",
      delete_success: "Ntho e hlakotsoe.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Tlhophiso ea taelo",
    message:
      "Etsa lethathamo la lihlahisoa tseo u batlang ho li reka ka ho hlahloba khoutu ea sehlahisoa.",

    currency_msg: "Chelete eo u batlang ho lefa ka eona.",
    order_action: "Tefo",
    add_new_order: "Taelo e ncha",
    continue_order: "Tsoela pele ka taelo",

    delete_item_dialog: {
      title: "Tlosa ntho kariking ea ho reka",
      message: "O batla ho hlakola ntho ee kariking?",
      action: "E, hlakola",
    },
    notifications: {
      order_success: "Odara ea hau e entsoe ka katleho.",
      delete_success: "Ntho e hlakotsoe.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Kenya setšoantšo sa rasiti ea tefo.",
    upload_payment_receipt_done:
      "✔ U se u kentse setšoantšo sa rasiti, emela tumello ea rona. Haeba o hloka ho fetola, o ka nkela setšoantšo se fetileng sebaka ka se secha.",
    public_form_title: "Lintlha tsa akhaonto bakeng sa phetiso ea chelete",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Lenane la lintho tse lokelang ho etsoa",
      message: "Hlalosa litlotla tsa mosebetsi oo u batlang ho o etsa 'me u tsebise moreki hore na o tsoetse pele hakae.",
    },
    booking: {
      title: "Peeletso / Ho behella",
      message: "Taelo ena e tla sebetsoa ka nako e behiloeng, moreki o khethile nako e lakatsehang, haeba u batla ho etsa liphetoho leha e le life nakong e khethiloeng, tsebisa moreki.",

      selected_checkin: "Khetho ea ho kena ke moreki",
      selected_checkout: "Ho tsoa ho tsoa ho moreki",
      change_days_question:
        "Na u hloka ho fetoha matsatsing a khethiloeng ke moreki?",
      show_calendar: "Bontša Khalendara ea Litaelo",
    },
    pricing: {
      title: "Theko",
      message: "O lefisa bokae bakeng sa tshebeletso ee?",
    },
    subscription: {
      title: "Ngoliso",
      message:
        "U ka khetha nako ea ho ngolisa ka ho reka tšebeletso ena letsatsi le leng le le leng. Tsebisa moreki haeba o batla ho fetola boleng ba kamehla boo o seng o bo kentse.",
      duration: "Nako ea ho ngolisa",
    },
    charge: {
      title: "Tefiso",
      message:
        "U boletse tefiso ea ntho ena. U ka fetola chelete ea tefiso bakeng sa ntho e rekiloeng ke moreki.",
      charge: "Tefiso",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "E emetse ho hlahloba phihlello...",
    no_access_message:
      "Ka bomalimabe, ha u khone ho kena lebenkeleng la rona.<br/> Ka kopo ikopanye le rona.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Arolelana odara",
    title: "Arolelana odara ena le ba bang.",
    message:
      "Ke sehokelo se sireletsehileng, se arolelane feela le bao u ba tsebang. Motho e mong le e mong ea nang le sehokelo sena a ka kopitsa odara ea hau mme a bona aterese e khethiloeng. E tla ba le lintlha mabapi le kariki ea hau ea hajoale.",
    valid_period: "Sehokelo sena se tla felloa ke nako ka mor'a lihora tse 48.",
    import_order_action: "Odara kantle",
    retrieve_dialog_title: "Fumana odara ea kantle",
    address_included: "Arolelana lintho tsa baskete + Aterese",
    address_excluded: "Arolelana feela lintho tsa baskete",
    shared_cart_title: "Kariki e arolelanoeng le uena",
    shared_cart_help: "Hlahloba lihlahisoa tsena 'me u li kenye karikeng ea hau ha u se u loketse.",
    shared_cart_quantity: "Bongata: {count}",
    shared_cart_action: "Kenya karikeng ea ka",
    shared_cart_added: "Lintho li kentsoe karikeng ea hau",
    shared_cart_add_failed: "Lintho ha lia ka tsa khona ho kenngoa. Ka kopo leka hape.",
    shared_cart_unavailable: "Sehokelo sena sa kariki ha se fumanehe. Kopa lebenkele hore le u romele sehokelo se secha.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Litheko",
    inventory: "Setoko",
    discount: "Theolelo",
  },

  rating: {
    product_rating_message:
      "Sehlahisoa sena se fumane lintlha tse {rate} ho linaleli tse 5 'me li fuoe batho ba {rate_count}.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Tseba!",
      same_tags_subtitle: "Fumana lintlha tse eketsehileng tse amanang le tsona.",
      same_category_subtitle: "Fumana lintho tse ling tse ikhethang sehlopheng sena.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Odara {product} le",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Sheba lebenkele la {vendor}",
  },

  login: {
    welcome: "Rea u amohela",
  },


};
