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
    buy_in_store: "Prynu yn y siop",
    buy_handoff: "Ewch ymlaen i'r siop i gwblhau eich pryniant.",
    open_image: "Agor delwedd y cynnyrch",
    select_media: "Dewis cyfrwng {number}",
    previous_media: "Cyfrwng blaenorol",
    next_media: "Cyfrwng nesaf",
    price_unavailable: "Pris ddim ar gael",
    price_unavailable_help: "Nid yw'r pris ar gyfer y dewis hwn ar gael. Agorwch y siop i weld y pris cyfredol.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Gwael iawn", "Gwael", "Arferol", "Da", "Ardderchog"],

  /** @see SFooterSection **/
  footer: {
    map: "Map",
    email: "Ebost",
    phone: "Ffon",
    address: "Cyfeiriad",

    copyright:
      "Defnyddio cynnwys at ddibenion anfasnachol yn unig a chan gyfeirio at y ffynhonnell (dolen gyda {shop_title}). Cedwir pob hawl i {shop_title}.",
    powered_by: "Wedi ei bweru gan",
    privacy: "Polisi preifatrwydd",
    term_of_use: "Telerau defnyddio",
    shop_app_setting: "Gosodiad siop a GDPR",

    dialog_setting: {
      title: "Gosod Ceisiadau Siop",
      app_list: "Rhestr o geisiadau",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Gwerthu allan",
    review_unit: "Adolygu",
    not_original: "Ddim yn wreiddiol",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Hidlo",
    native: {
      title: "Mewngofnodi Cais",
      message:
        "Mae'r ap hwn yn gofyn am fynediad i'ch gwybodaeth cyfrif siop. Mae hyn yn cynnwys mynediad at enw, rhif cyswllt, cyfeiriad, e-bost, hanes archebu, archebu a phostio sylwadau ar y siop hon.",
      message_bold:
        "Gwnewch yn siŵr eich bod chi'n defnyddio'r app siop swyddogol i fynd i mewn i'r siop hon.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Trefnu yn ôl",
    title_small: "Trefnu yn ôl..",
    nothing: "Dim byd",
    most_views: "Y rhan fwyaf o olygfeydd",
    most_likes: "Mwyaf poblogaidd",
    most_recent: "mwyaf newydd",
    most_sell: "Gwerthfawr",
    cheapest: "rhataf",
    most_expensive: "Drudaf",
    only_available: "Ar gael",
    view_mode: {
      normal: "Arferol",
      grid: "Grid",
      list: "Rhestr",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Ffug",
    action: "Arwerthiant",
    compare_limit: "Terfyn o 10 eitem",
    compare_add: "Ychwanegu i Cymharu",
    compare_be_in_list: "Yn y rhestr gymharu",

    type: "Math",
    brand: "Brand",
    category: "Categori",
    discount: "Disgownt",
    track_price: "Trac pris",
    waiting_for_auction: "Aros am yr arwerthiant?",
    inform_auction: "Dywedwch wrthyf am arwerthiant",
    return_in_days: "{days} Dyddiau Dychwelyd Gwarant",
    support24h7: "Cefnogaeth 24 awr 7 diwrnod",
    support_normal: "Cefnogaeth oriau gwaith",
    original_guarantee: "Gwarant gwreiddiol",
    cod_payment: "Arian parod ar gymorth dosbarthu",

    pros: "Manteision",
    cons: "Anfanteision",

    external_link: "Darllen mwy",
    notifications: {
      congratulation: "Llongyfarchiadau",
      waiting_list_add_success:
        "Byddwn yn eich hysbysu pan fydd y cynnyrch hwn yn cael ei arwerthu.",
      waiting_list_delete_success: "Gadawsoch chi o restr aros yr arwerthiant.",
    },

    offer_message: "Prynu {min_quantity} Cael {percent}% i ffwrdd ar gyfer yr eitemau hyn",
    up_to: "Hyd at {per_order}x fesul archeb",
    get_free: "CAEL AM DDIM",
    get_off: "CAEL {percent}% ODDI AR",
    select_a_vendor_message: "Dewiswch werthwr.",
    product_description_header: "Yn cyflwyno {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Swm a godir · {count} {unit}",
    estimated_total: "Cyfanswm amcangyfrifedig",
    enter_area: "Rhowch y lled a'r hyd",
    enter_volume: "Rhowch y lled, yr hyd a'r uchder",
    check_dimensions: "Gwiriwch y mesuriadau a farciwyd",
    minimum_size: "Isafswm bilio · {count} {unit}",
    invalid_dimension: "Rhowch {range} {unit}",
    min_dimension: "O leiaf {min} {unit}",
    max_dimension: "Dim mwy na {max} {unit}",
    size_unavailable: "Mae'r maint hwn y tu hwnt i'r swm sydd ar gael. Gwiriwch y mesuriadau.",
    update_size: "Diweddaru'r maint yn y fasged",
    waiting_for_availability: "Aros am argaeledd",
    inform_me_when_available: "Aros am hyn?",
    pay_buy: "Talu a Phrynu",
    quantity: "Cyfri",
    quantity_in_basket: "Eitemau yn y drol",
    count_unit: "x",
    remove: "Dileu",
    add_to_basket: "Ychwanegu at y drol",
    buy: "Prynwch",
    subscribe_now: "Tanysgrifiwch Nawr",
    unsubscribe: "Dad-danysgrifio",
    select_a_subscription_plan: "Dewiswch gynllun yn gyntaf!",
    manage_subscriptions: "Rheoli tanysgrifiadau",
    notifications: {
      inform_add_success: "Byddwn yn rhoi gwybod i chi pan fydd ar gael.",
      inform_remove_success: "Rydych chi wedi cael eich tynnu oddi ar y rhestr aros.",
    },
    zip_pin_input: "Cod post / PIN",
    zip_pin_not_available_msg: "Ddim ar gael yn y lleoliad hwn!",
    zip_pin_placeholder: "Dewiswch god post/PIN...",
    sales_location: "O ble rydych chi'n prynu?",
    sales_location_country: "Gwlad",
    sales_location_state: "Talaith neu ranbarth",
    sales_location_postal: "Cod post neu god ZIP",
    sales_location_use: "Defnyddio'r lleoliad hwn",
    sales_location_saved: "Lleoliad wedi'i ddewis",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Disgrifiad",
    spec: "Manyleb",
    comments: "Adolygiadau",
    price: "Pris",
    rate: "Sgôr",
    comment: "Sylw",
    warranty: "Gwarant",
    return_policy: "Polisi Dychwelyd",
    guide: "Tywysydd",
    shipping: "Cludo",
    related_products_title: "Efallai y byddwch hefyd yn hoffi",
    related_categories_title: "Darganfod mewn casgliadau",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Hanes Archebion",
      profile: "Fy mhroffil",
      favorites: "Hoff Eitemau",
      gift_cards: "Cardiau Anrheg",
      return_requests: "Archebion a Ddychwelwyd",
      basket: "Cert Siopa",
    },
    user_menu: {
      my_shops: "Fy Storfeydd",
      go_to_admin: "Rheoli {shop_name}",
      exit_from: "Allgofnodi {shop_name}",
      logout_failed: "Methu allgofnodi. Rhowch gynnig arall arni.",
      chips: "{chips} Sglodion",
    },
    login_to_shop: "Mewngofnodi i'r Storfa",
    login_to_shop_short: "Mewngofnodi",
    item_in_basket_message: "{count} Mae'r eitem hon yn eich trol siopa.",
    search_title: "Chwilio yn y siop {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Basged",
    basket_is_empty: "Mae eich cart yn wag.",
    total_price: "Cyfanswm",
    view_basket: "Eich Cert",
    more: "Mwy...",
    accept_and_pay: "Desg dalu",
    items: "Eitemau)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Gwrthodwyd",
    table: {
      code: "Cod Gorchymyn",
      reserved: "Dyddiad",
      delivery_state: "Statws danfon",
      price: "Cyfanswm",
      status: "Statws Talu",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Cod Gorchymyn",
      items: "Eitemau",
      reserved: "Dyddiad",
      delivery_state: "Statws diweddaraf",
      price: "Cyfanswm",
      status: "Statws Talu",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Cerdyn Rhodd",
      comments: "Sylwadau",
      favorites: "Ffefrynnau",
      return_requests: "Yn dychwelyd",
      addresses: "Cyfeiriadau",
      profile: "proffil",
      orders: "Archebion",
      wallets: "Waledi",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Fy waledi",
    subtitle: "Os ydych yn gymwys ac os yw rhaglen arian yn ôl yn weithredol, bydd rhan o’ch archeb yn cael ei chredydu i’ch waled. Gallwch ddefnyddio’r arian hwn ar eich pryniant nesaf."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Balans fy waled",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Gorchymyn",

    hero: {
      placed: "Archebwyd {date}",
      items: "{count} eitem | {count} eitem",
      track: "Olrhain y pecyn",
      cancel_countdown: "Amser sy'n weddill cyn i'r archeb hon gael ei chanslo:",
      pay: { title: "Cwblhewch eich taliad", lead: "Mae eich archeb wedi'i chadw. Talwch nawr a byddwn yn ei hanfon at y gwerthwr." },
      review: { title: "Archeb wedi'i derbyn", lead: "Mae'r gwerthwr yn adolygu eich archeb a bydd yn ei chadarnhau cyn bo hir." },
      confirmed: { title: "Archeb wedi'i chadarnhau", lead: "Mae'r gwerthwr wedi cadarnhau eich archeb a bydd yn dechrau ei pharatoi." },
      preparing: { title: "Mae eich archeb yn cael ei pharatoi", lead: "Mae'r gwerthwr yn paratoi eich archeb." },
      sent: { title: "Ar ei ffordd atoch chi", lead: "Mae eich archeb wedi'i hanfon. Dilynwch hi gyda'r manylion olrhain isod." },
      pickup: { title: "Yn barod i'w chasglu", lead: "Mae eich archeb yn aros amdanoch yn y man casglu." },
      pickup_action: "Manylion casglu",
      delivered: {
        title: "Wedi'i danfon",
        lead: "Mae eich archeb wedi'i chwblhau. Diolch am eich pryniant.",
        lead_dated: "Danfonwyd eich archeb ar {date}.",
        lead_return: "Gellir dychwelyd eitemau cymwys tan {date}.",
      },
      cancelled: { title: "Archeb wedi'i chanslo", lead: "Cafodd yr archeb hon ei chanslo." },
    },

    credit_notes: {
      title: "Nodiadau credyd",
      invoice: "Anfoneb wreiddiol",
      issued: "Cyhoeddwyd {date}",
      full: "Ad-daliad llawn",
      partial: "Ad-daliad rhannol",
      preview: "Gweld y PDF",
      preview_named: "Gweld y PDF ar gyfer nodyn credyd {number}",
      download: "Lawrlwytho'r PDF",
      download_named: "Lawrlwytho'r PDF ar gyfer nodyn credyd {number}",
      unavailable: "Nid oedd modd llwytho'r nodiadau credyd.",
      denied: "Nid yw nodiadau credyd ar gael gyda'r mynediad hwn i'r archeb.",
      pdf_unavailable: "Nid oedd modd agor y PDF hwn. Rhowch gynnig arall arni.",
      retry: "Ceisio eto",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Taliad",
      payment_waiting: "Aros am daliad",
      payment_completed: "Talwyd",
      table: {
        title: "Teitl",
        amount: "Swm",
        description: "Disgrifiad",
      },
      total_payment: "Swm a dalwyd",
      discount: "Disgownt",
      discount_code: "Cod Disgownt",
      delivery_fee: "Cost cludo",
      delivery_fee_after: "Dim danfoniad wedi ei dalu",

      total_price: "Cyfanswm Pris yr Eitemau",
      total_items_discount: "Disgownt Eitemau",
      total_price_after_offers: "Cyfanswm ar ôl gwneud cais am gynigion",
      total_order_price_before_tax: "Cyfanswm Pris Cyn Treth",

      buyer_payment: "Swm taliad y prynwr",

      payment_is_in_require_capture_message:
        "Rydym wedi derbyn eich taliad, ond nid yw wedi’i ddal eto.",
      settle_the_earlier_bill_first: "Talu’r bil cynharach yn gyntaf!",
      total: "Cyfanswm",
      invoice_pdf: "Lawrlwytho'r anfoneb (PDF)",
      details: "Manylion talu",
      subscribed: "Tanysgrifiad yn weithredol",
      unsubscribed: "Tanysgrifiad wedi'i ganslo",
      not_paid_yet: "Heb ei dalu eto",
      cash_review_pending: "Mae’r taliad arian parod yn cael ei wirio",
      by_subscription: "Drwy danysgrifiad",
      portal: "Rheoli tanysgrifiad",
      portal_note: "Hanes bilio, cynlluniau cyfredol a dulliau talu wedi'u cadw.",
    },
    billing: {
      title: "Manylion bilio",
      tax_id: "Rhif treth",
    },
    chat: {
      empty: "Cwestiynau am yr archeb hon? Anfonwch neges at y gwerthwr yma.",
      placeholder: "Ysgrifennwch neges at y gwerthwr",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Ni ddaeth y cwsmer",
      your_timezone: "Eich cylchfa amser",
      provider_time: "Amser y darparwr",
      add_to_calendar: "Ychwanegu at y calendr",
      appointment_reminder: "Anfonwch e-bost ataf awr cyn yr apwyntiad",
      title: "Cynnydd y gwasanaeth",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Ceisiadau dychwelyd",
    },
    files: {
      scan_note: "Sganiwch ffeiliau a lawrlwythwyd gyda'ch meddalwedd gwrthfeirws cyn eu hagor.",
      count: "{count} ffeil | {count} ffeil",
      contact: "Cysylltu â’r siop",
      paused: "Mae lawrlwythiadau wedi’u hoedi.",
      paused_until: "Mae lawrlwythiadau wedi’u hoedi tan {date}.",
      paused_note: "Mae eich ffeil yn ddiogel ac mae eich archeb yn aros yn eich cyfrif. Cysylltwch â’r siop.",
      paused_until_note: "Mae lawrlwythiadau’r siop wedi dod i ben am y tro. Mae eich ffeil yn ddiogel ac mae eich archeb yn aros yn eich cyfrif. Cysylltwch â’r siop os oes angen ffeil arnoch yn gynt.",
      paused_list_note: "Cysylltwch â’r siop os oes angen ffeil arnoch yn gynt.",
      gone: "Nid yw’r ffeil hon ar gael mwyach.",
      gone_note: "Cysylltwch â’r siop. Mae eich archeb a’i derbynneb yn aros yn eich cyfrif.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Tynnu'r archeb yn ôl",
      withdrawn: "Mae'r archeb hon wedi'i thynnu'n ôl.",
      until: "Gallwch dynnu'r archeb hon yn ôl tan {date}.",
      expired: "Mae'r cyfnod tynnu'n ôl ar gyfer yr archeb hon wedi dod i ben.",
      expired_on: "Daeth y cyfnod tynnu'n ôl ar gyfer yr archeb hon i ben ar {date}.",
      no_auto_refund:
        "Nid yw ad-daliad awtomatig ar gael ar gyfer y dull talu hwn. Cysylltwch â'r gwerthwr.",
      action: "Tynnu'r archeb yn ôl",
      confirm_title: "Cadarnhau tynnu'r archeb yn ôl",
      confirm_message:
        "Mae'r weithred hon yn gofyn am ad-daliad awtomatig llawn o'r swm a dalwyd. Os nad yw'r archeb wedi'i hanfon, caiff ei chanslo'n awtomatig.",
      confirm_check:
        "Rwy'n cadarnhau fy mod am dynnu'r archeb hon yn ôl a gofyn am ad-daliad llawn.",
      confirm_action: "Cadarnhau tynnu'n ôl",
      submitted: "Mae'r cais i dynnu'r archeb yn ôl wedi'i gyflwyno.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Cyflwyno",
      subtitle: "Gwybodaeth prynwr",
      confirm_received_action: "Cadarnhau Derbynneb Cynnyrch",
      confirm_received_info:
        "Cliciwch ar y botwm cadarnhau os cawsoch yr archeb. Os oes angen, byddwch yn gallu cyflwyno atgyfeiriad os byddwch yn derbyn cadarnhad.",
      confirm_title: "Wedi cael eich archeb?",
      confirm_pickup_title: "Wedi casglu eich archeb?",
      confirm_auto: "Fel arall, caiff ei chwblhau'n awtomatig {when}.",
      Recipient: "Derbynnydd",
      bill: "Anfoneb",
      name: "Enw",
      tel: "Ffon",
      email: "Ebost",
      country: "Gwlad",
      state: "Cyflwr",
      city: "Dinas",
      address: "Cyfeiriad",
      building_no: "Rhif adeiladu",
      unit_no: "Rhif yr uned",
      postal_code: "Côd post",
      description: "Disgrifiad",
      order_delivered: "Mae'r gorchymyn wedi'i gyflwyno.",
      delivery_time: "Amser dosbarthu",
      tracking_code: "Cod olrhain",
      tracking_url: "URL Olrhain",
      copy: "Copïo",
      copied: "Wedi'i gopïo",
      track_carrier: "Olrhain ar wefan y cludwr",
      delivered_on: "Danfonwyd {date}.",
      picked_up_on: "Casglwyd {date}.",
      cancelled_before_ship:
        "Cafodd yr archeb hon ei chanslo cyn ei hanfon. Ni fydd dim yn cael ei ddanfon.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Diweddariadau'r llwyth",
        pickup_title: "Diweddariadau casglu",
        carrier: "Anfonwyd gyda",
        service: "Gwasanaeth cludo",
        courier: "Negesydd y siop",
        store: "Danfon gan y siop",
        call_courier: "Ffonio'r negesydd",
        waiting: "Bydd diweddariadau olrhain yn ymddangos yma unwaith y caiff yr archeb ei hanfon.",
        waiting_pickup:
          "Byddwch yn gweld yma pan fydd eich archeb yn barod i'w chasglu.",
        placed: "Archeb wedi'i gosod",
        scheduled: "Casgliad gan y cludwr wedi'i drefnu",
        sent_service: "Wedi'i drosglwyddo i {carrier}",
        sent_courier: "Wedi'i drosglwyddo i'r negesydd",
        sent_store: "Anfonwyd gan {seller}",
        ready: "Yn barod i'w chasglu",
        ready_note: "Mae eich archeb yn aros amdanoch yn y man casglu.",
        transit: "Ar y ffordd",
        transit_service:
          "Mae {carrier} yn cludo eich pecyn. Bydd sganiau newydd y cludwr yn ymddangos yma.",
        transit_courier: "Mae {carrier} ar y ffordd gyda'ch archeb.",
        transit_store:
          "Mae {seller} yn danfon yr archeb hon ei hun. Does dim olrhain byw ar gyfer y dull hwn.",
        scan: "Diweddariad gan y cludwr",
        cod_paid: "Taliad wedi'i gasglu wrth ddanfon",
        delivered: "Wedi'i danfon",
        delivered_note: "Wedi'i roi i'r derbynnydd",
        picked_up: "Wedi'i chasglu",
        picked_up_note: "Wedi'i chasglu o'r man casglu",
        returned: "Wedi'i ddychwelyd i'r gwerthwr",
        returned_note: "Anfonwyd y pecyn yn ôl ac ni chyrhaeddodd chi.",
        canceled: "Llwyth wedi'i ganslo",
        canceled_note: "Canslodd y gwerthwr neu'r cludwr y llwyth hwn.",
        next_delivery: "Danfon",
        next_pickup: "Casglu",
      },

      notifications: {
        confirm_delivery: "Mae eich archeb wedi'i gadarnhau.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Gwarant o wreiddioldeb nwyddau",
      return: "Dychwelyd",
      return_item: "Dychwelyd eitem",
      customized: "Wedi'i addasu",
      waiting_confirm: "Yn aros i'r gwerthwr gadarnhau'r eitem hon",
      returnable_until: "Gellir ei dychwelyd tan {date}",
      return_requested: "Cais dychwelyd wedi'i wneud",
      view_request: "Gweld y cais",
      table: {
        product: "Enw Cynnyrch",
        count: "Cyfri",
        unit_price: "Pris uned",
        total_price: "Cyfanswm",
        discount: "Disgownt",
        final_price: "Pris Terfynol",
        returned: "Dychwelwyd",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Dychwelyd",
    count_input: "Nifer yr eitemau a ddychwelwyd",
    count_input_message: "Faint o eitemau ydych chi'n dychwelyd?",
    reason_input: "Rheswm dros ddychwelyd",
    reason_input_message: "Dewiswch y rheswm dros ddychwelyd yr eitem hon.",
    note_input: "Disgrifiad",
    note_input_hint: "Disgrifiwch y rheswm dros ddychwelyd ..",
    note_input_message:
      "Disgrifiwch y rheswm dros ddychwelyd yr eitem hon os oes angen.",
    media_message:
      "Gallwch uwchlwytho delwedd, sain neu fideo o'r cynnyrch yma i gael gwell cefnogaeth ar gyfer gwybodaeth statws cynnyrch. Bydd dewis y ffeil yn anfon ac yn cadarnhau yn awtomatig.",
    video: "Fideo",
    voice: "Llais",
    add_action: "Anfon cais dychwelyd",
    notifications: "Mae eich cais dychwelyd wedi'i gofrestru'n llwyddiannus.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Gorchymyn",
    info: {
      title: "Cynnyrch Rhithwir wedi'i Brynu",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Fy Ngwybodaeth Bersonol",
    name: "Enw",
    email: "Ebost",
    tel: "Ffon",
    identity: "Dilysu",
    success_kyc: "KYC wedi'i ddilysu",
    no_kyc: "Dim KYC",
    club: "Lefel Defnyddiwr",
    subscription: "Tanysgrifiad newyddion",
    leave_shop: "Gadewch y siop hon a chael gwared ar lefel pob cwsmer",
    leave_shop_action: "Gadael y siop",
    edit_personal_info: "Golygu gwybodaeth bersonol",
    leave_dialog: {
      title: "Gadael y siop",
      message:
        "Ni fydd dad-danysgrifio i'r siop hon yn dileu gwybodaeth a chofnodion eich archeb.",
      action: "Gadael",
    },
    notifications: {
      leave_success: "Gadael y siop",
    },
    club_table: {
      discount: "Disgownt",
      limit: "Terfyn",
      currency: "Arian cyfred",
      free_shipping: "Cludo Rhad ac Am Ddim",
    },

    my_profile: {
      title: "Fy mhroffil",
      subtitle: "Dyma wybodaeth fy mhroffil cwsmer ar gyfer y siop.",
      edit_action: "Golygu proffil"
    },
    subscribe_status: {
      subscribed: "Rwyf wedi tanysgrifio i dderbyn y newyddion a’r hyrwyddiadau diweddaraf drwy e-bost.",
      unsubscribed: "Nid wyf wedi tanysgrifio i dderbyn unrhyw newyddion na hyrwyddiadau drwy e-bost."
    },
    my_club: {
      subtitle: "Fy lefel clwb a’i buddion."
    },
    kyc: {
      subtitle: "Dyma fy ngwybodaeth adnabod fyd-eang."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Blaendal archebu",
    deposit_preview: {
      now: "Blaendal nawr",
      confirms: "Y gwerthwr yn cadarnhau",
      manual: "Dim tâl awtomatig",
      later: "Talwch ar ôl cadarnhad",
      note: "Mae’r blaendal yn rhan o’r cyfanswm. Talwch y gweddill ar dudalen eich archeb.",
      refunds: "Ad-dalu’r blaendal",
      rate: "{percent}% o’ch blaendal",
      kept: "Y gwerthwr yn cadw",
    },
    service_balance: "Y gweddill ar ôl i’r gwerthwr gadarnhau",
    service_cancel_refund: "Ad-daliad os byddwch yn canslo",
    service_no_show_refund: "Ad-daliad os na ddewch chi",
    service_other_refund: "Ad-delir pob taliad arall yn llawn.",
    service_deposit_separate: "Archebwch wasanaethau sydd angen blaendal ar wahân.",
    vendor_service_contact_notice: "Gall y gwerthwyr sy’n delio â’r archeb hon weld eich cyfeiriad e-bost ac unrhyw enw neu rif ffôn a nodwch.",
    order_summary: "Crynodeb o'r archeb",
    bill_unavailable: "Nid oedd modd cyfrifo eich cyfanswm.",
    retry_bill: "Ceisio eto",
    title: "Cert Siopa",
    total_price: "Cyfanswm",
    shipping: "Cost cludo",
    free_shipping: "Cludo Rhad ac Am Ddim",
    shipping_not_pay: "Heb ei gynnwys",
    total_discount: "Cyfanswm y disgownt",
    customer_club: "Aelod o Glwb Cleient",
    customer_club_discount: "Gostyngiad Aelod",
    final_price: "Taliad Terfynol",
    lead_time: "Amser paratoi",
    lead_time_unit: "Awr",
    receive_time: "Yr amser dosbarthu a ffefrir",
    select_time: "Dewiswch Amser Cyflenwi",
    no_select_time: "Mor fuan â phosib",
    transportation_type: "Math cludo",
    days_input: "Dyddiau dosbarthu",
    days_input_label: "Dyddiau",
    days_input_no_data: "Dewiswch o leiaf un diwrnod",
    time_input: "Amser dosbarthu",
    time_input_label: "Cyflwyno yn",
    time_input_label_no_data: "Dewiswch o leiaf un cyfwng amser",
    support_cod: "Arian Parod wrth Gyflenwi",
    not_support_cod: "Methu talu'n lleol!",
    final_confirm_action: "Cadarnhad archeb derfynol",
    pay_and_complete_action: "Talwch nawr",
    pre_confirm_service: "Cyflwyno cais",
    cross_selling_discount: "Gostyngiad casgliad",

    errors: {
      no_address: "Dewiswch y cyfeiriad rydych chi am i'ch archeb gael ei anfon iddo.",
      no_phone: "Rhowch rif cyswllt i gydlynu derbyn nwyddau.",
      select_billing_country: "Dewiswch eich gwlad bilio",
      select_billing_state: "Dewiswch eich rhanbarth treth",
    },
    same_billing_address: "Gwybodaeth bilio yr un peth â gwybodaeth Derbynnydd",
    invoice_recipient: "Derbynnydd yr anfoneb",
    same_billing_address_desc:
      "Mae'r cyfeiriad bilio yr un fath â'r cyfeiriad cludo.",
    custom_billing_info: "Gwahanol wybodaeth bilio",
    custom_billing_info_desc:
      "Gallwch nodi eich rhif TRETH a gosod cyfeiriad gwahanol ar gyfer bilio.",
    basket_empty: "Mae'r fasged yn wag",
    browse_products: "Parhau i siopa",
    extra_shipping_count: "Byddwch yn derbyn pecynnau {count}.",
    select_location_error:
      "Darganfyddwch y man derbyn y llwyth ar y map a chliciwch ar y dangosydd yng nghanol y map i bennu union gyfeiriad y derbynnydd.",

    billing_business_desc: "Mae'n gyfrif busnes gyda rhif TRETH.",
    billing_personal_desc: "Mae'n gyfrif personol.",
    business_vat: {
      enter_details: "Rhowch fanylion bilio",
      street_address: "Cyfeiriad stryd",
      number_hint: "Ar gyfer dilysu TAW yr UE, cynhwyswch rag-ddodiad y wlad.",
      verification_details:
        "Mae dilysu'n anfon eich rhif TAW a manylion eich busnes i System Cyfnewid Gwybodaeth TAW yr UE (VIES).",
      verify: "Dilysu rhif TAW",
      complete_details: "Rhowch enw cofrestredig eich busnes a'r cyfeiriad bilio llawn i ddilysu.",
      verified: "Mae'r rhif TAW a manylion y busnes wedi'u dilysu. Mae rheolau treth safonol yn berthnasol i'r archeb hon.",
      reverse_charge: "TAW wedi'i dilysu. Mae'r tâl gwrthdro yn berthnasol i eitemau cymwys yn yr archeb hon.",
      invalid: "Nid oedd modd dilysu'r rhif TAW. Gwiriwch y rhif a'r wlad. Mae rheolau treth safonol yn berthnasol.",
      unavailable: "Nid yw dilysu TAW ar gael dros dro. Mae rheolau treth safonol yn berthnasol.",
      identity_unconfirmed: "Nid oedd VIES yn gallu cadarnhau manylion y busnes hwn. Gwiriwch eich enw a'ch cyfeiriad cofrestredig. Mae rheolau treth safonol yn berthnasol.",
      not_eligible: "Nid yw'r archeb hon yn gymwys ar gyfer dilysu TAW yr UE. Mae rheolau treth safonol yn berthnasol.",
      save_failed: "Nid oedd modd cadw eich newidiadau bilio.",
      retry_save: "Ceisio cadw eto",
    },
    removed_items: {
      title: "Heb ei gynnwys yn yr archeb hon",
      hint: "Gallwch brynu gweddill eich basged o hyd. Os yw eich lleoliad neu'ch cyfeiriad yn anghywir, cywirwch ef a bydd yr eitem yn dychwelyd i'ch basged.",
    },

    no_billing_title: "Dim bilio",
    no_billing_desc: "Gadewch y cyfeiriad bilio yn wag.",

    can_pay_cod_message:"Gallwch dalu am yr archeb hon mewn arian parod wrth ei danfon.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Awr",
    count_input: "Cyfri",
    edit_add_ons: "Golygu ychwanegion",

    price_changed: "Mae'r pris wedi newid. pris newydd:",
    offer: "Cael {count}x eitem gan {percent}% i ffwrdd",
    offer_free: "Cael {count}x am ddim",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Fy Nghyfeiriadau",
    subtitle:"Gweld eich cyfeiriadau sydd wedi’u cadw yma, ac ychwanegu un newydd yn hawdd.",
    new_action: "Anerchiad Newydd",
    receiver: "Derbynnydd",
    address: "Cyfeiriad",
    building_no: "rhif adeilad",
    building_unit: "uned",
    postcode: "Côd post",
    tel: "Ffon",
    description: "Nodyn",

    map: {
      title: "Fy Nghyfeiriadau",
      confirm: "Cofrestru cyfeiriad",
      address_type: "Cyfeiriad",
      receptor_type: "Derbynnydd",
    },
    add_dialog: {
      title: "Enw Cyfeiriad Newydd",
      message: "Rhowch deitl ar gyfer cyfeiriad newydd.",
      address_name_input: "Cyfeiriad (gofynnol)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Ceisiadau dychwelyd",
    subtitle:"Gweld eich ceisiadau dychwelyd yma. Ar gyfer eitemau sydd â pholisi dychwelyd, gallwch gyflwyno cais dychwelyd ar dudalen yr archeb.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Rhestr dymuniadau",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Fy Sylwadau",
    first_post: "Post cyntaf",
    last_edit: "Golygiad diwethaf",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Fy Nghardiau Anrheg",
    add_action: "Ychwanegu cerdyn",
    add_card_dialog: {
      title: "Ychwanegu Cerdyn Rhodd",
      message:
        "Rhowch rif y cerdyn a'r cod diogelwch. Bydd cerdyn rhodd yn cael ei ychwanegu at eich cyfrif.",
      card_number_input: "Rhif cerdyn",
      info: "Nodyn: Wrth brynu o'r siop, fe welwch yr opsiwn o dalu gyda chardiau anrheg. Trwy ddewis yr opsiwn hwn, bydd swm eich balans ad-daliad yn cael ei dynnu o swm yr archeb.",
      add_action: "Cofrestru Cerdyn",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Cymharu Cynnyrch",
    action_button: "Cymharer",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Ni ychwanegwyd unrhyw gynnyrch at y rhestr gymharu.",
      price: "Pris",
      type: "Math",
      brand: "Brand",
      warranty: "Gwarant",
      variants_comparison: "Cymharwch amrywiadau cynnyrch",
      spec: "Manylebau Technegol",
      pros: "Manteision",
      cons: "Anfanteision",
      user_review: "Sylwadau defnyddwyr",
      rating: "Graddio",
      rating_count: "Nifer o adolygiadau",
      info: "Gallwch chi rannu'r tabl cymharu cynnyrch hwn gyda'ch ffrindiau trwy anfon y ddolen ganlynol, neu ei gyrchu'n ddiweddarach trwy arbed y ddolen hon.",
      copy_action: "Copïo Dolen Cymharu",
      check_list: ["Oes", "Wedi"],
      cross_list: ["Nac ydw", "Nid yw wedi"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Dim ond rhai gwreiddiol",
    only_has_discount: "Dim ond ar ddisgownt",
    price_range: "Amrediad prisiau",
    brands: "Brand",
    main_shop_page: "Storio'r brif dudalen",
    home: "Cartref",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Annwyl {user}, Rydych chi wedi prynu'r cynnyrch hwn. Beth ydych chi'n ei feddwl am y cynnyrch hwn?",
    notification: {
      title: "Llongyfarchiadau",
      message: "Mae eich sylw wedi'i gofnodi.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blog",
    add_new_blog: "Blog Newydd",
    popular: "Poblogaidd",
    topics: "Pynciau",
    suggestions: "Awgrymiadau",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Amdanom ni",
    terms: "Telerau defnyddio",
    privacy: "Polisi preifatrwydd",
    contact_us: "Cysylltwch â ni",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Cysylltwch â ni ffurflen",
    name: "Enw",
    email: "Ebost",
    phone: "Ffon",
    message: "Neges",
    notifications: {
      success: "Mae eich neges wedi'i hanfon.",
    },
    submitted_title: "Diolch am Estyn Allan A Ni!",
    submitted_message:
      "Rydym yn gwerthfawrogi eich amser yn cysylltu â ni. Mae eich neges wedi dod i law ac mae ein tîm yn ei hadolygu ar hyn o bryd. Byddwn yn ymateb cyn gynted â phosibl, a diolchwn ichi am eich amynedd yn ystod yr amser hwn. Mae eich diddordeb a'ch adborth yn bwysig i ni, ac rydym wedi ymrwymo i ddarparu'r cymorth gorau posibl i chi.",
  },
  store_chat: {
    title: "Sgwrs",
    open_chat: "Sgwrsiwch â ni",
    close: "Cau'r sgwrs",
    write: "Ysgrifennwch neges",
    photo: "Ychwanegu llun",
    photo_sign_in: "Mewngofnodwch i ychwanegu llun",
    photo_invalid: "Dewiswch lun PNG, JPEG neu WebP hyd at 5 MB.",
    photo_label: "Llun",
    remove_photo: "Tynnu'r llun",
    emoji: "Emoji",
    hello: "Helo {name},",
    hello_guest: "Helo,",
    help: "sut gallwn ni helpu?",
    open: "Ar agor nawr",
    open_until: "Ar agor nawr, tan {time}",
    closed: "Ar gau nawr",
    closed_until: "Ar gau, yn agor: {time}",
    back_at: "Yn ôl: {time}",
    day_time: "{day} am {time}",
    answer_minutes: "Fel arfer yn ateb o fewn ychydig funudau",
    answer_hours: "Fel arfer yn ateb o fewn awr | Fel arfer yn ateb o fewn {count} awr",
    answer_days: "Fel arfer yn ateb o fewn diwrnod | Fel arfer yn ateb o fewn {count} diwrnod",
    answer_morning: "Byddwn yn ateb yn y bore",
    answer_open: "Byddwn yn ateb pan fyddwn yn agor eto",
    team: "{names} sy'n ateb yma | {names} sy'n ateb yma",
    answered: "Mae {name} wedi eich ateb",
    typing: "Yn ysgrifennu…",
    from: "{name} o {shop}",
    about: "Ynghylch {name}",
    this_product: "Y cynnyrch hwn",
    order: "Archeb {code}",
    quick: "Atebion cyflym",
    conversations: "Eich sgyrsiau",
    sign_in: "Mewngofnodi",
    sign_in_help: "Gweld eich sgyrsiau a'ch archebion",
    fresh: "Sgwrs newydd",
    start: "Dechrau sgwrs newydd",
    end: "Gorffen y sgwrs",
    ended: "Sgwrs wedi gorffen: {day}",
    rate: "Sut wnaethon ni?",
    rate_help: "Mae {name} a'r tîm yn gweld eich sgôr.",
    rate_help_team: "Mae ein tîm yn gweld eich sgôr.",
    thanks: "Diolch!",
    rate_1: "Gwael",
    rate_2: "Gwan",
    rate_3: "Iawn",
    rate_4: "Da",
    rate_5: "Gwych",
    where: "Ble dylen ni ateb?",
    where_help: "Daw ein hateb yma a thrwy ebost.",
    name: "Eich enw",
    send_message: "Anfon neges",
    sent_title: "Neges wedi'i hanfon",
    away: "Rydym ar gau nawr. Daw ein hateb drwy ebost hefyd.",
    away_until: "Rydym ar gau nawr, yn agor: {time}. Daw ein hateb drwy ebost hefyd.",
    sent: "Anfonwyd",
    not_sent: "Heb ei anfon",
    retry: "Rhoi cynnig arall",
    copy_code: "Copïo'r cod",
    off: "i ffwrdd",
    use_in_cart: "Defnyddio yn y fasged",
    used: "Wedi'i ddefnyddio yn eich basged",
    cart_empty: "Ychwanegwch eitem i'ch basged yn gyntaf, yna defnyddiwch y cod hwn.",
    from_price: "O {price}",
    up_to: "Hyd at {price}",
    until: "tan {date}",
    gift_card: "Cerdyn rhodd",
    gift_added: "Wedi'i ychwanegu i'ch cyfrif",
    gift_cards: "Gweld fy nghardiau rhodd",
    in_cart: "Yn eich basged",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Cadarnhad Taliad",
      payment_success: "Taliad wedi'i gwblhau.",
      buy_title: "Prynwch",
      pay_by_giftcards: "Talwyd eich archeb gyda cherdyn rhodd.",
      free_order: "Mae eich archeb yn rhad ac am ddim.",
      pay_by_cod: "Mae eich archeb wedi'i ychwanegu fel arian parod wrth ei ddanfon.",
      pay_by_dir:
        "Mae eich archeb wedi'i ychwanegu'n llwyddiannus. Nawr gallwch chi dalu trwy drosglwyddiad arian uniongyrchol ac yna uwchlwytho'r dderbynneb taliad ar y dudalen archeb.",
      pay_title: "Taliad",
      qr_code_payment: "Cyfeiriad cod QR talu wedi'i greu.",
      connecting_to_online_gateway: "Cysylltu â'r porth talu ar-lein.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Aros i'r dechrau",
    title_between_start_end: "Aros hyd y diwedd",
    title_after_end: "Wedi gorffen",
    title_no_start_end: "Heb gyfnod o amser!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Gallwch dderbyn un anrheg fesul archeb.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Dewis cwpon",
    coupon_code: "Cod cwpon",
    add_coupon: "Ychwanegu cwpon",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Nid yw'r ffurflen afocado wedi'i galluogi!",
    last_update: "Diweddariad diwethaf:",
    step1:
      "1. Rhowch enw a manylion y cynnyrch rydych chi am ei archebu a chliciwch ar y Ychwanegu botwm.",
    title_plc: "Rhowch enw'r cynnyrch.",
    description_plc: "Oes gennych chi fwy o ddisgrifiadau cynnyrch?",
    link_plc: "Oes gennych chi ddolen i'r cynnyrch?",
    image: "Delwedd Cynnyrch",
    image_msg: "Gallwch anfon delwedd y cynnyrch os oes angen.",
    add_item: "Ychwanegu eitem",
    items_list: "Rhestr o gynhyrchion y gofynnwyd amdanynt",
    currency_msg: "Rhaid i chi dalu swm y gorchymyn hwn gyda'r arian cyfred hwn.",
    step2:
      "2. Ar ôl ychwanegu'r holl eitemau a ddymunir, cliciwch ar y botwm cais adolygu archeb. Ar y cam hwn, byddwn yn adolygu'r archeb ac yn rhoi gwybod i chi am y pris. Trwy glicio ar y ddolen hon, byddwch yn gallu gweld y ddolen pris a thalu.",
    order_action: "Archebu cofrestru",
    show_all: "Dangos Pawb",
    show_accepted: "Dangos Eitemau Wedi'u Cadarnhau",
    last_orders: "Rhestr o'ch archebion diweddar",
    pending_status: "dan adolygiad",
    check_now: "Gwirio archeb",
    add_new_order: "Gwneud Gorchymyn Newydd",
    pay_online: "Talu ar-lein",
    pricing_not_completed_message:
      "Mae eich archeb yn cael ei adolygu. Bydd eich archeb yn cael ei adolygu a'i brisio yn fuan a byddwch yn gallu talu'r archeb.",

    select_address_message:
      "Rhowch eich cyfeiriad, ac yna gallwch gyflwyno'r archeb.",

    delete_item_dialog: {
      title: "Tynnu'r eitem o'r drol siopa",
      message: "Ydych chi am ddileu'r eitem hon o'r drol?",
      action: "Ie, dileu",
    },

    notifications: {
      order_success: "Llwyddwyd i osod eich archeb.",
      delete_success: "Eitem wedi'i dileu.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Creu archeb",
    message:
      "Crëwch y rhestr o gynhyrchion rydych chi am eu prynu trwy sganio cod y cynnyrch.",

    currency_msg: "Yr arian cyfred rydych chi am dalu ag ef.",
    order_action: "Taliad",
    add_new_order: "Gorchymyn newydd",
    continue_order: "Parhau trefn",

    delete_item_dialog: {
      title: "Tynnu'r eitem o'r drol siopa",
      message: "Ydych chi am ddileu'r eitem hon o'r drol?",
      action: "Ie, dileu",
    },
    notifications: {
      order_success: "Llwyddwyd i osod eich archeb.",
      delete_success: "Eitem wedi'i dileu.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Uwchlwythwch ddelwedd o'r dderbynneb taliad.",
    upload_payment_receipt_done:
      "✔ Rydych chi eisoes wedi uwchlwytho delwedd y dderbynneb, arhoswch am ein cymeradwyaeth. Os oes angen newid, gallwch ddisodli'r ddelwedd flaenorol gydag un newydd.",
    public_form_title: "Gwybodaeth cyfrif ar gyfer trosglwyddo arian",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Rhestr o bethau mae angen gwneud",
      message: "Nodwch deitlau'r gwaith rydych chi am ei wneud a rhowch wybod i'r prynwr pa mor bell y mae wedi symud ymlaen.",
    },
    booking: {
      title: "Archebu / Archebu",
      message: "Bydd y gorchymyn hwn yn cael ei brosesu ar amser penodol, mae'r cwsmer wedi dewis y cyfnod a ddymunir, os ydych chi am wneud unrhyw newidiadau yn y cyfnod a ddewiswyd, rhowch wybod i'r cwsmer.",

      selected_checkin: "Cofrestru wedi'i ddewis gan y cwsmer",
      selected_checkout: "Desg dalu a ddewiswyd gan y cwsmer",
      change_days_question:
        "Oes angen i chi newid yn ystod y dyddiau a ddewiswyd gan y cwsmer?",
      show_calendar: "Dangos Calendr Archebion",
    },
    pricing: {
      title: "Prisio",
      message: "Faint ydych chi'n ei godi am y gwasanaeth hwn?",
    },
    subscription: {
      title: "Tanysgrifiad",
      message:
        "Gallwch ddewis y cyfnod tanysgrifio trwy brynu'r gwasanaeth hwn yn ddyddiol. Rhowch wybod i'r prynwr os ydych am newid y gwerthoedd diofyn yr ydych eisoes wedi'u nodi.",
      duration: "Cyfnod tanysgrifio",
    },
    charge: {
      title: "Tâl",
      message:
        "Rydych wedi pennu tâl am yr eitem hon. Gallwch newid swm y tâl am yr eitem a brynwyd gan y cwsmer.",
      charge: "Tâl",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Aros i wirio mynediad...",
    no_access_message:
      "Yn anffodus, nid oes gennych fynediad i'n siop.<br/> Cysylltwch â ni.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Rhannu archeb",
    title: "Rhannwch y gorchymyn hwn ag eraill.",
    message:
      "Mae'n ddolen ddiogel, dim ond ei rannu gyda'r rhai rydych chi'n eu hadnabod. Gall pawb sydd â'r ddolen hon ddyblygu'ch archeb a gweld y cyfeiriad a ddewiswyd. Bydd yn cynnwys gwybodaeth am eich cart cyfredol.",
    valid_period: "Bydd y ddolen hon yn dod i ben ar ôl 48 awr.",
    import_order_action: "Gorchymyn mewnforio",
    retrieve_dialog_title: "Adalw trefn allanol",
    address_included: "Rhannu eitemau basged + Cyfeiriad",
    address_excluded: "Rhannwch eitemau basged yn unig",
    shared_cart_title: "Eich basged a rannwyd",
    shared_cart_help: "Adolygwch y cynhyrchion hyn a'u hychwanegu at eich basged pan fyddwch yn barod.",
    shared_cart_quantity: "Nifer: {count}",
    shared_cart_action: "Ychwanegu at fy masged",
    shared_cart_added: "Eitemau wedi'u hychwanegu at eich basged",
    shared_cart_add_failed: "Nid oedd modd ychwanegu'r eitemau. Rhowch gynnig arall arni.",
    shared_cart_unavailable: "Nid yw'r ddolen basged hon ar gael. Gofynnwch i'r siop anfon dolen newydd atoch.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Prisiau",
    inventory: "Stocrestr",
    discount: "Disgownt",
  },

  rating: {
    product_rating_message:
      "Mae'r cynnyrch hwn wedi cael sgôr o {rate} allan o 5 seren ac wedi'i raddio gan {rate_count} o bobl.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Archwiliwch!",
      same_tags_subtitle: "Dewch o hyd i eitemau cysylltiedig mwy rhyfeddol.",
      same_category_subtitle: "Dewch o hyd i eitemau mwy rhyfeddol yn y categori hwn.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Archebwch {product} gyda",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Gweld siop {vendor}",
  },

  login: {
    welcome: "Croeso",
  },


};
