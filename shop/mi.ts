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
    buy_in_store: "Hokona i te toa",
    buy_handoff: "Haere tonu ki te toa kia oti ai tō hokonga.",
    open_image: "Whakatuwherahia te whakaahua o te hua",
    select_media: "Tīpakohia te pāpāho {number}",
    previous_media: "Pāpāho o mua",
    next_media: "Pāpāho e whai ake nei",
    price_unavailable: "Kāore te utu e wātea ana",
    price_unavailable_help: "Kāore e wātea ana te utu mō tēnei kōwhiringa. Whakatuwherahia te toa kia kite i te utu o nāianei.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Tino rawakore", "Pohara", "Pūnoa", "Pai", "Tino pai"],

  /** @see SFooterSection **/
  footer: {
    map: "Mapi",
    email: "Īmēra",
    phone: "Waea",
    address: "Wāhitau",

    copyright:
      "Ko te whakamahi i nga ihirangi mo nga kaupapa kore-arumoni me te tohutoro ki te puna (hono ki {shop_title}). Ko nga mana katoa ki {shop_title}.",
    powered_by: "Whakahaerehia e",
    privacy: "Kaupapahere tūmataiti",
    term_of_use: "Nga tikanga whakamahi",
    shop_app_setting: "Tautuhinga toa & GDPR",

    dialog_setting: {
      title: "Tautuhinga Taupānga Toa",
      app_list: "Rarangi tono",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Kua hokona atu",
    review_unit: "Arotake",
    not_original: "Ehara i te taketake",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Tātari",
    native: {
      title: "Takiuru Tono",
      message:
        "Me uru tenei taupānga ki nga korero mo to putea toa. Kei roto i tenei ko te uru ki te ingoa, te nama whakapā, te wahitau, te imeera, te hitori ota, te ota me te tuku korero mo tenei toa.",
      message_bold:
        "Kia mohio koe ki te whakamahi i te taupānga toa mana ki te uru ki tenei toa.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Kōmaka mā",
    title_small: "Kōmaka mā..",
    nothing: "Kaore he mea",
    most_views: "Te nuinga o nga tirohanga",
    most_likes: "Tino rongonui",
    most_recent: "Hou",
    most_sell: "Te hokonga pai",
    cheapest: "Te iti rawa",
    most_expensive: "Te utu nui",
    only_available: "Kei te waatea",
    view_mode: {
      normal: "Pūnoa",
      grid: "Mātiti",
      list: "Rarangi",
      insta: "Kāhua Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "rūpahu",
    action: "Mākete",
    compare_limit: "10 nga mea teiti",
    compare_add: "Tāpirihia ki te Whakataurite",
    compare_be_in_list: "I te rarangi whakatairite",

    type: "Momo",
    brand: "Waitohu",
    category: "Kāwai",
    discount: "Te utu",
    track_price: "Utu ara",
    waiting_for_auction: "Kei te tatari mo te hokohoko?",
    inform_auction: "Korerohia mai ki ahau mo te hokohoko",
    return_in_days: "{days} Nga Ra Whakahoki Whakahoki",
    support24h7: "Tautoko 24 haora 7 ra",
    support_normal: "Tautoko haora mahi",
    original_guarantee: "Taurangi taketake",
    cod_payment: "Te putea mo te tautoko tuku",

    pros: "AtAKi",
    cons: "Ngoikoretanga",

    external_link: "Pānuitia atu",
    notifications: {
      congratulation: "Tena koe",
      waiting_list_add_success:
        "Ka whakamohio atu matou ki a koe ina peekehia tenei hua.",
      waiting_list_delete_success: "I puta koe i te rarangi tatari hokohoko.",
    },

    offer_message: "Hokona {min_quantity} ka whiwhi {percent}% hekenga mō ēnei mea",
    up_to: "Tae atu ki te {per_order}x mo ia ota",
    get_free: "HAERE KOREUTU",
    get_off: "Tīkina he hekenga {percent}%",
    select_a_vendor_message: "Tīpakohia koa he kaihoko.",
    product_description_header: "Te whakauru {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Te rahinga ka nama · {count} {unit}",
    estimated_total: "Tapeke whakatau tata",
    enter_area: "Whakaurua te whānui me te roa",
    enter_volume: "Whakaurua te whānui, te roa me te teitei",
    check_dimensions: "Tirohia ngā inenga kua tohua",
    minimum_size: "Te iti rawa ka nama · {count} {unit}",
    invalid_dimension: "Whakaurua he {range} {unit}",
    min_dimension: "Te iti rawa {min} {unit}",
    max_dimension: "Te nui rawa {max} {unit}",
    size_unavailable: "Kei tua atu tēnei rahi i te rahinga e wātea ana. Tirohia ngā inenga.",
    update_size: "Whakahoutia te rahi i te kaata",
    waiting_for_availability: "E tatari ana mo te waatea",
    inform_me_when_available: "Kei te tatari mo tenei?",
    pay_buy: "Utu & Hokona",
    quantity: "Tatau",
    quantity_in_basket: "Nga taonga kei te kaata",
    count_unit: "x",
    remove: "Tango",
    add_to_basket: "Tāpiri ki te kaata",
    buy: "Hoko",
    subscribe_now: "Ohauru Inaianei",
    unsubscribe: "Wete haina",
    select_a_subscription_plan: "Tīpakohia he mahere tuatahi!",
    manage_subscriptions: "Whakahaere ohaurunga",
    notifications: {
      inform_add_success: "Ka whakamohio atu koe ina watea ana.",
      inform_remove_success: "Kua tangohia koe i te rarangi tatari.",
    },
    zip_pin_input: "Waehere poutāpeta / PIN",
    zip_pin_not_available_msg: "Kāore e wātea ana ki tēnei wāhi!",
    zip_pin_placeholder: "Kōwhiria te waehere poutāpeta/PIN...",
    sales_location: "Kei hea koe e hoko ana?",
    sales_location_country: "Whenua",
    sales_location_state: "Rohe, kāwanatanga rānei",
    sales_location_postal: "Waehere poutāpeta, ZIP rānei",
    sales_location_use: "Whakamahia tēnei wāhi",
    sales_location_saved: "Kua tīpakohia te wāhi",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Arotake",
    spec: "Whakatakotoranga",
    comments: "Nga korero",
    price: "Utu",
    rate: "Reiti",
    comment: "Kōrero",
    warranty: "Pūtāhui",
    return_policy: "Kaupapa Whakahoki",
    guide: "Arataki",
    shipping: "Te tuku",
    related_products_title: "Hua e pa ana",
    related_categories_title: "Tirohia i roto i nga kohinga",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Nga Ota History",
      profile: "Taku Kōtaha",
      favorites: "Tuemi Makau",
      gift_cards: "Kaari Koha",
      return_requests: "Nga Ota Whakahoki",
      basket: "Kete Hoko",
    },
    user_menu: {
      my_shops: "Aku Toa",
      go_to_admin: "Whakahaere {shop_name}",
      exit_from: "Takiputa {shop_name}",
      logout_failed: "Kāore i taea te takiputa. Me ngana anō.",
      chips: "{chips} Tipi",
    },
    login_to_shop: "Takiuru ki te Toa",
    login_to_shop_short: "takiuru",
    item_in_basket_message: "{count} Kei to kaata tenei mea.",
    search_title: "Rapua i roto i te toa {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Kaata",
    basket_is_empty: "Kei te putua to kaata.",
    total_price: "Tapeke",
    view_basket: "To Kaata",
    more: "Ētahi atu...",
    accept_and_pay: "Takitaki",
    items: "Tūemi(ng)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Kua whakakorehia",
    table: {
      code: "Waehere Whakatau",
      reserved: "Rā",
      delivery_state: "Te mana tuku",
      price: "Utu Tapeke",
      status: "Tūnga Utu",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Waehere Whakatau",
      items: "Nga taonga",
      reserved: "Rā",
      delivery_state: "Te mana hou",
      price: "Utu Tapeke",
      status: "Tūnga Utu",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Kaari Koha",
      comments: "Nga korero",
      favorites: "Makau",
      return_requests: "Ka hoki mai",
      addresses: "Wāhitau",
      profile: "kōtaha",
      orders: "Nga ota",
      wallets: "Pūkoro",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Aku pūkoro",
    subtitle: "Mēnā e āhei ana koe, ā, e hohe ana tētahi hōtaka cashback, ka tukuna tētahi wāhanga o tō tono ki tō pūkoro. Ka taea e koe ēnei pūtea te whakamahi mō tō hoko ka whai ake."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Te toenga o taku pūkoro',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Ota",

    hero: {
      placed: "I tukuna {date}",
      items: "{count} tūemi | {count} tūemi",
      track: "Aroturukihia te pākete",
      cancel_countdown: "Te wā e toe ana i mua i te whakakorenga o tēnei ota:",
      pay: { title: "Whakaotihia tō utu", lead: "Kua tiakina tō ota. Utua ināianei, ā, ka tukuna e mātou ki te kaihoko." },
      review: { title: "Kua riro mai te ota", lead: "Kei te arotake te kaihoko i tō ota, ā, ka whakaū wawe ia." },
      confirmed: { title: "Kua whakaūngia te ota", lead: "Kua whakaū te kaihoko i tō ota, ā, ka tīmata ia ki te whakarite." },
      preparing: { title: "Kei te whakaritea tō ota", lead: "Kei te whakarite te kaihoko i tō ota." },
      sent: { title: "Kei te haere mai ki a koe", lead: "Kua tukuna tō ota. Aroturukihia mā ngā taipitopito aroturuki i raro nei." },
      pickup: { title: "Kua rite mō te tiki", lead: "Kei te tatari tō ota ki a koe i te wāhi tiki." },
      pickup_action: "Ngā taipitopito tiki",
      delivered: {
        title: "Kua tae",
        lead: "Kua oti tō ota. Ngā mihi mō tō hokonga.",
        lead_dated: "I tae tō ota i te {date}.",
        lead_return: "Ka taea te whakahoki i ngā tūemi e āhei ana tae noa ki te {date}.",
      },
      cancelled: { title: "Kua whakakorea te ota", lead: "I whakakorea tēnei ota." },
    },

    credit_notes: {
      title: "Ngā pire whakahoki moni",
      invoice: "Nama taketake",
      issued: "I tukuna {date}",
      full: "Whakahoki moni katoa",
      partial: "Whakahoki moni wāhanga",
      preview: "Tirohia te PDF",
      preview_named: "Tirohia te PDF mō te pire whakahoki moni {number}",
      download: "Tikiake te PDF",
      download_named: "Tikiake te PDF mō te pire whakahoki moni {number}",
      unavailable: "Kāore i taea te uta i ngā pire whakahoki moni.",
      denied: "Kāore e wātea ana ngā pire whakahoki moni i tēnei urunga ota.",
      pdf_unavailable: "Kāore i taea te whakatuwhera i tēnei PDF. Me ngana anō.",
      retry: "Ngana anō",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Utu",
      payment_waiting: "E tatari ana mo te utu",
      payment_completed: "Ka utua",
      table: {
        title: "Taitara",
        amount: "Te nui",
        description: "Whakaahuatanga",
      },
      total_payment: "Te moni i utua",
      discount: "Te utu",
      discount_code: "Waehere hekenga",
      delivery_fee: "Utu kaipuke",
      delivery_fee_after: "Karekau he tuku utu",

      total_price: "Utu Tapeke Utu",
      total_items_discount: "Hekenga Tuemi",
      total_price_after_offers: "Tapeke i muri i te tono tuku",
      total_order_price_before_tax: "Utu Tapeke i mua i te taake",

      buyer_payment: "Te utu utu a te kaihoko",

      payment_is_in_require_capture_message:
        "Kua riro mai tō utu, engari kāore anō kia whakaūngia.",
      settle_the_earlier_bill_first: "Whakatauria te nama o mua i te tuatahi!",
      total: "Tapeke",
      invoice_pdf: "Tikiake te nama (PDF)",
      details: "Ngā taipitopito utu",
      subscribed: "Kei te hohe te ohaurunga",
      unsubscribed: "Kua whakakorea te ohaurunga",
      not_paid_yet: "Kāore anō kia utua",
      cash_review_pending: "Kei te arotakengia te utu ā-moni ukauka",
      by_subscription: "Mā te ohaurunga",
      portal: "Whakahaere ohaurunga",
      portal_note: "Te hītori nama, ngā mahere o nāianei me ngā tikanga utu kua tiakina.",
    },
    billing: {
      title: "Ngā taipitopito nama",
      tax_id: "Nama tāke",
    },
    chat: {
      empty: "He pātai mō tēnei ota? Tukuna he karere ki te kaihoko i konei.",
      placeholder: "Tuhia he karere ki te kaihoko",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Kāore te kiritaki i tae mai",
      your_timezone: "Tō rohe wā",
      provider_time: "Te wā o te kaiwhakarato",
      add_to_calendar: "Tāpiri ki te maramataka",
      appointment_reminder: "Tukuna he īmēra ki ahau kotahi haora i mua i te wā whakarite",
      title: "Te ahu whakamua o te ratonga",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Ngā tono whakahoki",
    },
    files: {
      scan_note: "Matawaitia ngā kōnae kua tikiake mā tō pūmanawa ārai huaketo i mua i te whakatuwhera.",
      count: "{count} kōnae | {count} kōnae",
      contact: "Whakapā atu ki te toa",
      paused: "Kua tārewa ngā tikiake.",
      paused_until: "Kua tārewa ngā tikiake tae noa ki te {date}.",
      paused_note: "Kei te haumaru tō kōnae, ā, ka noho tonu tō ota ki tō pūkete. Whakapā atu ki te toa.",
      paused_until_note: "Kua pau ngā tikiake a te toa mō tēnei wā. Kei te haumaru tō kōnae, ā, ka noho tonu tō ota ki tō pūkete. Whakapā atu ki te toa mēnā e hiahia ana koe ki tētahi kōnae i mua atu.",
      paused_list_note: "Whakapā atu ki te toa mēnā e hiahia ana koe ki tētahi kōnae i mua atu.",
      gone: "Kāore tēnei kōnae e wātea ana ināianei.",
      gone_note: "Whakapā atu ki te toa. Ka noho tonu tō ota me tōna rihiti ki tō pūkete.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Te unu i te ota",
      withdrawn: "Kua unuhia tēnei ota.",
      until: "Ka taea e koe te unu i tēnei ota tae noa ki te {date}.",
      expired: "Kua pau te wā unu mō tēnei ota.",
      expired_on: "I mutu te wā unu mō tēnei ota i te {date}.",
      no_auto_refund:
        "Kāore e tautokona te whakahoki moni aunoa mō tēnei tikanga utu. Whakapā atu ki te kaihoko.",
      action: "Unuhia te ota",
      confirm_title: "Whakaūngia te unu i te ota",
      confirm_message:
        "Ka tono tēnei mahi kia whakahokia aunoatia te katoa o te moni kua utua. Ki te kore anō te ota kia tukuna, ka whakakorea aunoatia.",
      confirm_check:
        "E whakaū ana ahau e hiahia ana ahau ki te unu i tēnei ota me te tono kia whakahokia katoatia te moni.",
      confirm_action: "Whakaū te unu",
      submitted: "Kua tukuna te unu i te ota.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Tukunga",
      subtitle: "Nga korero a te kaihoko",
      confirm_received_action: "Whakaūhia te Rihiti Hua",
      confirm_received_info:
        "Patohia te paatene whakamana mena kua riro mai i a koe te ota. Mena e hiahiatia ana, ka taea e koe te tuku korero mena ka whiwhi koe i te whakau.",
      confirm_title: "Kua riro mai tō ota?",
      confirm_pickup_title: "Kua tikina e koe tō ota?",
      confirm_auto: "Ki te kore, ka oti aunoa {when}.",
      Recipient: "Kaiwhiwhi",
      bill: "nama",
      name: "Ingoa",
      tel: "Waea",
      email: "Īmēra",
      country: "Whenua",
      state: "Rohe",
      city: "Taone",
      address: "Wāhitau",
      building_no: "Te nama whare",
      unit_no: "Tau waeine",
      postal_code: "Waehere poutāpeta",
      description: "Whakaahuatanga",
      order_delivered: "Kua tukuna te ota.",
      delivery_time: "Te wa tuku",
      tracking_code: "Waehere aroturuki",
      tracking_url: "URL Aroturuki",
      copy: "Tāruatia",
      copied: "Kua tāruatia",
      track_carrier: "Aroturuki i te paetukutuku o te kaikawe",
      delivered_on: "I tae {date}.",
      picked_up_on: "I tikina {date}.",
      cancelled_before_ship:
        "I whakakorea tēnei ota i mua i tōna tukunga. Kāore he mea e tukuna.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Ngā whakahou tuku",
        pickup_title: "Ngā whakahou tiki",
        carrier: "I tukuna mā",
        service: "Ratonga tuku",
        courier: "Kaikawe a te toa",
        store: "Tuku a te toa",
        call_courier: "Waea atu ki te kaikawe",
        waiting: "Ka puta mai ngā whakahou aroturuki ki konei ina tukuna te ota.",
        waiting_pickup:
          "Ka kite koe i konei ina rite tō ota mō te tiki.",
        placed: "Kua tukuna te ota",
        scheduled: "Kua whakaritea te tiki a te kaikawe",
        sent_service: "Kua hoatu ki a {carrier}",
        sent_courier: "Kua hoatu ki te kaikawe",
        sent_store: "I tukuna e {seller}",
        ready: "Kua rite mō te tiki",
        ready_note: "Kei te tatari tō ota ki a koe i te wāhi tiki.",
        transit: "Kei te ara",
        transit_service:
          "Kei te kawe a {carrier} i tō pākete. Ka puta mai ngā matawai hou a te kaikawe ki konei.",
        transit_courier: "Kei te ara a {carrier} me tō ota.",
        transit_store:
          "Mā {seller} anō tēnei ota e tuku. Kāore he aroturuki ora mō tēnei tikanga.",
        scan: "Whakahou a te kaikawe",
        cod_paid: "I utua i te wā tuku",
        delivered: "Kua tae",
        delivered_note: "Kua hoatu ki te kaiwhiwhi",
        picked_up: "Kua tikina",
        picked_up_note: "I tikina i te wāhi tiki",
        returned: "Kua whakahokia ki te kaihoko",
        returned_note: "I whakahokia te pākete, kāore i tae atu ki a koe.",
        canceled: "Kua whakakorea te tuku",
        canceled_note: "Nā te kaihoko, nā te kaikawe rānei tēnei tuku i whakakore.",
        next_delivery: "Tuku",
        next_pickup: "Tiki",
      },

      notifications: {
        confirm_delivery: "Kua whakamanahia to ota.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Te whakamana i te taketake o nga taonga",
      return: "Hoki mai",
      return_item: "Whakahokia te tūemi",
      customized: "Kua whakaritea motuhake",
      waiting_confirm: "E tatari ana kia whakaūngia tēnei tūemi e te kaihoko",
      returnable_until: "Ka taea te whakahoki tae noa ki te {date}",
      return_requested: "Kua tonoa te whakahoki",
      view_request: "Tirohia te tono",
      table: {
        product: "Ingoa Hua",
        count: "Tatau",
        unit_price: "Utu wae",
        total_price: "Utu Tapeke",
        discount: "Te utu",
        final_price: "Utu Whakamutunga",
        returned: "Kua hoki mai",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Hoki mai",
    count_input: "Te maha o nga mea kua whakahokia mai",
    count_input_message: "E hia nga taonga ka whakahokia mai e koe?",
    reason_input: "Te take mo te hokinga mai",
    reason_input_message: "Tohua te take mo te whakahoki mai i tenei mea.",
    note_input: "Whakaahuatanga",
    note_input_hint: "Whakaahuatia te take o te hokinga mai..",
    note_input_message:
      "Whakaahuahia te take mo te whakahoki mai i tenei taonga mena ka hiahiatia.",
    media_message:
      "Ka taea e koe te tuku pikitia, ororongo, ataata ranei o te hua ki konei kia pai ake ai te tautoko mo nga korero mana hua. Ko te kowhiri i te konae ka tuku aunoa me te whakau.",
    video: "Ataata",
    voice: "Reo",
    add_action: "Tukuna te tono whakahoki",
    notifications: "Kua rehita pai to tono whakahoki.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Ota",
    info: {
      title: "Hokona Hua Mariko",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Taku Whaiaro Whaiaro",
    name: "Ingoa",
    email: "Īmēra",
    tel: "Waea",
    identity: "Motuhēhēnga",
    success_kyc: "KYC kua whakamanahia",
    no_kyc: "Kāore he KYC",
    club: "Taumata Kaiwhakamahi",
    subscription: "Ohaurunga rongo",
    leave_shop: "Waiho tenei toa ka tango i nga taumata katoa o nga kaihoko",
    leave_shop_action: "Waiho te toa",
    edit_personal_info: "Whakatikahia nga korero whaiaro",
    leave_dialog: {
      title: "Waiho te toa",
      message:
        "Ko te whakakore i te ohaurunga ki tenei toa ka kore e mukua o korero ota me o rekoata.",
      action: "Waiho",
    },
    notifications: {
      leave_success: "Waiho te toa",
    },
    club_table: {
      discount: "Te utu",
      limit: "Tepe",
      currency: "Moni",
      free_shipping: "Kore utu",
    },

    my_profile: {
      title: "Taku kōtaha",
      subtitle: "Koinei aku mōhiohio kōtaha kiritaki mō te toa.",
      edit_action: "Whakatika kōtaha"
    },
    subscribe_status: {
      subscribed: "Kua ohauru au ki te whiwhi i ngā rongo hou me ngā whakatairanga mā te īmēra.",
      unsubscribed: "Kāore au i ohauru ki te whiwhi rongo, whakatairanga rānei mā te īmēra."
    },
    my_club: {
      subtitle: "Taku taumata karapu me ōna painga."
    },
    kyc: {
      subtitle: "Koinei aku mōhiohio tautuhi ā-ao."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Moni tāpui mō te rāhui",
    deposit_preview: {
      now: "Moni tāpui ināianei",
      confirms: "Ka whakaū te kaihoko atu",
      manual: "Kāore he tango moni aunoa",
      later: "Utua i muri i te whakaū",
      note: "Ka tangohia te moni tāpui i te utu katoa. Utua te toenga i te whārangi o tō tono.",
      refunds: "Whakahoki moni tāpui",
      rate: "{percent}% o tō moni tāpui",
      kept: "Ka puritia e te kaihoko atu",
    },
    service_balance: "Te toenga i muri i te whakaū a te kaihoko",
    service_cancel_refund: "Whakahokinga moni ina whakakore koe",
    service_no_show_refund: "Whakahokinga moni ki te kore koe e tae mai",
    service_other_refund: "Ka whakahokia katoatia ngā utu kē atu.",
    service_deposit_separate: "Me tono motuhake ngā ratonga me utu moni tāpui.",
    vendor_service_contact_notice: "Ka kite ngā kaihoko e whakahaere ana i tēnei ota i tō wāhitau īmēra me te ingoa, te nama waea rānei ka tāuru koe.",
    order_summary: "Whakarāpopototanga ota",
    bill_unavailable: "Kāore i taea e mātou te tātai i tō tapeke.",
    retry_bill: "Ngana anō",
    title: "Kete Hoko",
    total_price: "Tapeke moni",
    shipping: "Utu kaipuke",
    free_shipping: "Kore utu",
    shipping_not_pay: "Kaore i whakauruhia",
    total_discount: "utu tapeke",
    customer_club: "Mema Kiritaki Karapu",
    customer_club_discount: "Hekenga Mema",
    final_price: "Utu Whakamutunga",
    lead_time: "Te wa whakarite",
    lead_time_unit: "Haora",
    receive_time: "Te wa tuku pai",
    select_time: "Tīpakohia te Wā Tukunga",
    no_select_time: "Ka taea",
    transportation_type: "Momo tuku",
    days_input: "Nga ra tuku",
    days_input_label: "Nga ra",
    days_input_no_data: "Tīpakohia kia kotahi te ra",
    time_input: "Te wa tuku",
    time_input_label: "Tukunga i",
    time_input_label_no_data: "Tīpakohia kia kotahi te iti rawa te waahi",
    support_cod: "Moni i runga i te Tukunga",
    not_support_cod: "Kaore e taea te utu i te rohe!",
    final_confirm_action: "Whakapumautanga ota whakamutunga",
    pay_and_complete_action: "Utu Inaianei",
    pre_confirm_service: "Tuku tono",
    cross_selling_discount: "utu kohinga",

    errors: {
      no_address: "Tīpakohia te wāhitau e hiahia ana koe kia tukuna atu to ota.",
      no_phone: "Whakauruhia he nama whakapā hei whakarite i te whiwhinga o nga taonga.",
      select_billing_country: "Tīpakohia to whenua nama",
      select_billing_state: "Tīpakohia to rohe taake",
    },
    same_billing_address: "He rite tonu nga korero nama ki nga korero a te Kaiwhiwhi",
    invoice_recipient: "Te kaiwhiwhi nama",
    same_billing_address_desc:
      "He rite te wahitau nama ki te wahitau tuku.",
    custom_billing_info: "Nga korero putea rereke",
    custom_billing_info_desc:
      "Ka taea e koe te whakauru i to nama TAX me te whakarite i tetahi wahitau rereke mo te nama.",
    basket_empty: "Kei te putua te kete",
    browse_products: "Haere tonu ki te hoko",
    extra_shipping_count: "Ka whiwhi koe i nga putea {count}.",
    select_location_error:
      "Kimihia te waahi o te whiwhinga o te tuku i runga i te mapi ka paato i te tohu tohu kei waenganui o te mapi hei whakatau i te wahitau tika o te kaiwhiwhi.",

    billing_business_desc: "He putea pakihi me te nama TAX.",
    billing_personal_desc: "He pūkete whaiaro.",
    business_vat: {
      enter_details: "Whakaurua ngā taipitopito nama",
      street_address: "Wāhitau tiriti",
      number_hint: "Mō te manatoko VAT o te EU, whakaurua te kuhimua o te whenua.",
      verification_details:
        "Mā te manatoko ka tukuna tō nama VAT me ngā taipitopito o tō pakihi ki te Pūnaha Whakawhiti Mōhiohio VAT o te EU (VIES).",
      verify: "Manatoko te nama VAT",
      complete_details: "Whakaurua te ingoa rēhita o tō pakihi me te wāhitau nama katoa hei manatoko.",
      verified: "Kua manatokona te nama VAT me ngā taipitopito pakihi. Ka pā ngā ture tāke noa ki tēnei ota.",
      reverse_charge: "Kua manatokona te VAT. Ka pā te utu whakamuri ki ngā tūemi e āhei ana i tēnei ota.",
      invalid: "Kāore i taea te whakamana i te nama VAT. Tirohia te nama me te whenua. Ka pā ngā ture tāke noa.",
      unavailable: "Kāore e wātea ana te manatoko VAT mō tēnei wā. Ka pā ngā ture tāke noa.",
      identity_unconfirmed: "Kāore i taea e VIES te whakaū i ēnei taipitopito pakihi. Tirohia tō ingoa me tō wāhitau rēhita. Ka pā ngā ture tāke noa.",
      not_eligible: "Kāore tēnei ota e āhei ki te manatoko VAT o te EU. Ka pā ngā ture tāke noa.",
      save_failed: "Kāore i taea te tiaki i ō huringa nama.",
      retry_save: "Ngana anō ki te tiaki",
    },
    removed_items: {
      title: "Kāore i roto i tēnei ota",
      hint: "Ka taea tonu e koe te hoko i ngā toenga o tō kaata. Mēnā kei te hē tō wāhi, tō wāhitau rānei, whakatikahia, ka hoki mai te tūemi ki tō kaata.",
    },

    no_billing_title: "Kaore he nama",
    no_billing_desc: "Waiho kia noho kau te wahitau nama.",

    can_pay_cod_message:"Ka taea e koe te utu moni mō tēnei tono ina tukuna mai.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Haora",
    count_input: "Tatau",
    edit_add_ons: "Whakatika ngā tāpiringa",

    price_changed: "Kua rereke te utu. utu hou:",
    offer: "Tikina te {count}x tūemi me te {percent}% hekenga",
    offer_free: "Tikina {count}x kore utu",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Aku Wāhitau",
    subtitle:"Tirohia ō wāhitau kua tiakina ki konei, ā, tāpirihia he wāhitau hou me te ngāwari.",
    new_action: "Wāhitau Hou",
    receiver: "Kaiwhiwhi",
    address: "Wāhitau",
    building_no: "pereti raihana",
    building_unit: "wae",
    postcode: "Waehere poutāpeta",
    tel: "Waea",
    description: "Tuhipoka",

    map: {
      title: "Aku Wāhitau",
      confirm: "Rēhita wāhi noho",
      address_type: "Wāhitau",
      receptor_type: "Kaiwhiwhi",
    },
    add_dialog: {
      title: "Ingoa Wāhitau Hou",
      message: "Whakauruhia he taitara mo tetahi wahitau hou.",
      address_name_input: "Wāhitau (hiahia)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Nga tono whakahoki",
    subtitle:"Tirohia ō tono whakahoki ki konei. Mō ngā tūemi whai kaupapa here whakahoki, ka taea e koe te tuku tono whakahoki ki te whārangi tono.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Rarangi Hiahia",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Aku Korero",
    first_post: "Panui tuatahi",
    last_edit: "Whakatikanga whakamutunga",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Aku Kaari Koha",
    add_action: "Tāpiri kāri",
    add_card_dialog: {
      title: "Tāpiri Kaari Koha",
      message:
        "Whakauruhia te nama kaari me te waehere haumaru. Ka taapirihia he kaari koha ki to putea.",
      card_number_input: "Nama kaari",
      info: "Tuhipoka: Ka hoko mai i te toa, ka whakaatuhia koe ki te utu me nga kaari koha. Ma te kowhiri i tenei whiringa, ko te nui o to toenga utu ka tangohia mai i te moni ota.",
      add_action: "Rehita Kaari",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Whakataurite Hua",
    action_button: "Whakataurite",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Karekau he hua i taapiri atu ki te rarangi whakatairite.",
      price: "Utu",
      type: "Momo",
      brand: "Waitohu",
      warranty: "Pūtāhui",
      variants_comparison: "Whakatauritea nga momo hua",
      spec: "Whakatakotoranga Hangarau",
      pros: "AtAKi",
      cons: "Ngoikoretanga",
      user_review: "Nga korero a nga kaiwhakamahi",
      rating: "Whakatauranga",
      rating_count: "Te maha o nga arotake",
      info: "Ka taea e koe te tiri i tenei ripanga whakataurite hua ki o hoa ma te tuku i te hono e whai ake nei, ka uru atu ranei i muri mai ma te tiaki i tenei hononga.",
      copy_action: "Tārua Hononga Whakataurite",
      check_list: ["Ae", "Kua"],
      cross_list: ["Kao", "Kaore ano"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Ko nga mea taketake anake",
    only_has_discount: "Ka whakahekehia anake",
    price_range: "Awhe utu",
    brands: "Waitohu",
    main_shop_page: "Te wharangi matua toa",
    home: "Kainga",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "E te {user}, Kua hokona e koe tenei hua. He aha to whakaaro mo tenei hua?",
    notification: {
      title: "Mihi",
      message: "Kua tuhia to korero.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Rangitaki",
    add_new_blog: "Rangitaki hou",
    popular: "rongonui",
    topics: "Kaupapa",
    suggestions: "Nga whakaaro",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Mo matou",
    terms: "Nga tikanga whakamahi",
    privacy: "Kaupapahere tūmataiti",
    contact_us: "Whakapā mai",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Puka whakapā mai",
    name: "Ingoa",
    email: "Īmēra",
    phone: "Waea",
    message: "Karere",
    notifications: {
      success: "Kua tukuna to karere.",
    },
    submitted_title: "Mauruuru koe mo te toro atu ki a matou!",
    submitted_message:
      "Ka mihi matou ki to wa ki te whakapā mai. Kua tae mai to karere, a kei te arotakehia e ta matou roopu inaianei. Ka whakautu wawe matou, ka mihi atu ki a koe mo to manawanui i tenei wa. He mea nui to hiahia me to urupare ki a matou, a ka whakapau kaha matou ki te whakarato ki a koe te tautoko pai rawa atu.",
  },
  store_chat: {
    title: "Kōrerorero",
    open_chat: "Kōrero mai ki a mātou",
    close: "Katia te kōrerorero",
    write: "Tuhia he karere",
    photo: "Tāpirihia he whakaahua",
    photo_sign_in: "Takiuru ki te tāpiri whakaahua",
    photo_invalid: "Kōwhiria he whakaahua PNG, JPEG, WebP rānei, kia kaua e nui ake i te 5 MB.",
    photo_label: "Whakaahua",
    remove_photo: "Tangohia te whakaahua",
    emoji: "Emoji",
    hello: "Kia ora {name},",
    hello_guest: "Kia ora,",
    help: "me pēhea mātou e āwhina ai?",
    open: "Kei te tuwhera ināianei",
    open_until: "Kei te tuwhera, tae noa ki {time}",
    closed: "Kua kati ināianei",
    closed_until: "Kua kati, ka tuwhera {time}",
    back_at: "Ka hoki mai {time}",
    day_time: "{day} i te {time}",
    answer_minutes: "I te nuinga o te wā ka whakautu i roto i ngā meneti torutoru",
    answer_hours: "I te nuinga o te wā ka whakautu i roto i te haora kotahi | I te nuinga o te wā ka whakautu i roto i ngā haora e {count}",
    answer_days: "I te nuinga o te wā ka whakautu i roto i te rā kotahi | I te nuinga o te wā ka whakautu i roto i ngā rā e {count}",
    answer_morning: "Ka whakautu mātou i te ata",
    answer_open: "Ka whakautu mātou ina tuwhera anō",
    team: "Ko {names} kei konei ki te whakautu | Ko {names} kei konei ki te whakautu",
    answered: "Kua whakautu a {name} ki a koe",
    typing: "Kei te tuhi…",
    from: "{name} nō {shop}",
    about: "Mō {name}",
    this_product: "Tēnei hua",
    order: "Ota {code}",
    quick: "Whakautu tere",
    conversations: "Ō kōrerorero",
    sign_in: "Takiuru",
    sign_in_help: "Tirohia ō kōrerorero me ō ota",
    fresh: "Kōrerorero hou",
    start: "Tīmata i tētahi kōrerorero hou",
    end: "Whakamutu te kōrerorero",
    ended: "I mutu te kōrerorero {day}",
    rate: "I pēhea tā mātou mahi?",
    rate_help: "Ka kite a {name} me te tīma i tō whakatauranga.",
    rate_help_team: "Ka kite tō mātou tīma i tō whakatauranga.",
    thanks: "Ngā mihi!",
    rate_1: "Kino",
    rate_2: "Kāore i te pai",
    rate_3: "Āhua pai",
    rate_4: "Pai",
    rate_5: "Tino pai",
    where: "Me whakautu atu mātou ki hea?",
    where_help: "Ka tukuna tā mātou whakautu ki konei, mā te īmēra hoki.",
    name: "Tō ingoa",
    send_message: "Tukua te karere",
    sent_title: "Kua tukuna te karere",
    away: "Kua kati mātou ināianei. Ka tukuna anō tā mātou whakautu mā te īmēra.",
    away_until: "Kua kati mātou ināianei, ka tuwhera {time}. Ka tukuna anō tā mātou whakautu mā te īmēra.",
    sent: "Kua tukuna",
    not_sent: "Kāore i tukuna",
    retry: "Ngana anō",
    copy_code: "Tāruatia te waehere",
    off: "heke iho",
    use_in_cart: "Whakamahia ki te kaata",
    used: "Kua whakamahia ki tō kaata",
    cart_empty: "Tāpirihia tētahi taonga ki tō kaata i te tuatahi, kātahi ka whakamahi i tēnei waehere.",
    from_price: "Mai i te {price}",
    up_to: "Tae atu ki te {price}",
    until: "tae noa ki {date}",
    gift_card: "Kāri koha",
    gift_added: "Kua tāpirihia ki tō pūkete",
    gift_cards: "Tirohia aku kāri koha",
    in_cart: "Kei tō kaata",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Te Whakaaetanga Utu",
      payment_success: "Kua oti te utu.",
      buy_title: "Hoko",
      pay_by_giftcards: "I utua to ota ma te kaari koha.",
      free_order: "He kore utu to ota.",
      pay_by_cod: "Kua taapirihia to ota hei putea mo te tuku.",
      pay_by_dir:
        "Kua tutuki pai to ota. Inaianei ka taea e koe te utu ma te whakawhiti moni tika ka tuku i te rihīti utu ki te wharangi ota.",
      pay_title: "Utu",
      qr_code_payment: "Utu QR waehere wāhitau i hanga.",
      connecting_to_online_gateway: "Te hono ki te kuaha utu ipurangi.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "I noho tonu ki te timatanga",
    title_between_start_end: "I noho ki te mutunga",
    title_after_end: "Kua oti",
    title_no_start_end: "Karekau he wa!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Ka taea e koe te whiwhi koha kotahi mo ia ota.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Tīpakohia he kūpona",
    coupon_code: "Waehere coupon",
    add_coupon: "Tāpiri tīkitipati",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Ko te puka avocado kaore i te whakahohea!",
    last_update: "Whakahoutanga whakamutunga:",
    step1:
      "1. Whakauruhia te ingoa me nga taipitopito o te hua e hiahia ana koe ki te tono ka paato i te paatene Tāpiri.",
    title_plc: "Whakauruhia te ingoa o te hua.",
    description_plc: "Kei a koe etahi atu whakaahuatanga hua?",
    link_plc: "He hononga to ki te hua?",
    image: "Whakaahua Hua",
    image_msg: "Ka taea e koe te tuku i te whakaahua hua mena ka hiahiatia.",
    add_item: "Tāpiri tūemi",
    items_list: "Rarangi o nga hua e tonoa ana",
    currency_msg: "Me utu e koe te nui o tenei ota me tenei moni.",
    step2:
      "2. I muri i te taapiri i nga mea katoa e hiahiatia ana, paatohia te paatene tono arotake tono. I tenei wa, ka arotakehia e matou te ota ka whakamohio atu ki a koe mo te utu. Ma te panui i tenei hononga, ka kite koe i te utu me te hononga utu.",
    order_action: "Rehitatanga ota",
    show_all: "Whakaatu Katoa",
    show_accepted: "Whakaatuhia nga mea kua Whakapumautia",
    last_orders: "Rarangi o o ota tata",
    pending_status: "kei te arotakehia",
    check_now: "Tirohia te raupapa",
    add_new_order: "Whakaritea Hou",
    pay_online: "Utu ipurangi",
    pricing_not_completed_message:
      "Kei te arotakehia to ota. Ka arotakehia to ota me te utu tata ka taea e koe te utu i te ota.",

    select_address_message:
      "Whakauruhia to waahi noho, katahi ka taea e koe te tuku i te ota.",

    delete_item_dialog: {
      title: "Tangohia te taonga mai i te kaata hokohoko",
      message: "Me muku tenei mea mai i te kaata?",
      action: "Ae, mukua",
    },

    notifications: {
      order_success: "I tutuki pai to ota.",
      delete_success: "Kua mukua te taonga.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Te hanga ota",
    message:
      "Waihangahia te rarangi o nga hua e hiahia ana koe ki te hoko ma te matawai i te waehere hua.",

    currency_msg: "Ko te moni e hiahia ana koe ki te utu.",
    order_action: "Utu",
    add_new_order: "Ota hou",
    continue_order: "Tonu te ota",

    delete_item_dialog: {
      title: "Tangohia te taonga mai i te kaata hokohoko",
      message: "Me muku tenei mea mai i te kaata?",
      action: "Ae, mukua",
    },
    notifications: {
      order_success: "I tutuki pai to ota.",
      delete_success: "Kua mukua te taonga.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Tukuna ake te ahua o te rihīti utu.",
    upload_payment_receipt_done:
      "✔ Kua tukuna kee e koe te ahua rīhiti, tatari mo to maatau whakaaetanga. Mena ka hiahia koe ki te whakarereke, ka taea e koe te whakakapi i te ahua o mua me te mea hou.",
    public_form_title: "Nga korero putea mo te whakawhiti moni",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Rarangi mahi",
      message: "Tauwhāitihia nga taitara o te mahi e hiahia ana koe ki te mahi ka whakamohio ki te kaihoko mai te tawhiti o te ahunga whakamua.",
    },
    booking: {
      title: "Rahui / Rahui",
      message: "Ka tukatukahia tenei ota i te wa kua tohua, kua tohua e te kaihoko te waa e hiahiatia ana, ki te hiahia koe ki te whakarereke i te waa kua tohua, kia mohio te kaihoko.",

      selected_checkin: "Kua tohua te urunga mai e te kaihoko",
      selected_checkout: "Kua tohua e te kaihoko te tirotiro",
      change_days_question:
        "Me huri koe i nga ra kua tohua e te kaihoko?",
      show_calendar: "Whakaatu Maramataka o Ota",
    },
    pricing: {
      title: "Te utu",
      message: "E hia nga utu mo tenei ratonga?",
    },
    subscription: {
      title: "Ohaurunga",
      message:
        "Ka taea e koe te whiriwhiri i te wa ohaurunga ma te hoko i tenei ratonga i ia ra. Me mohio te kaihoko ki te hiahia koe ki te whakarereke i nga uara taunoa kua whakauruhia e koe.",
      duration: "Te wa ohaurunga",
    },
    charge: {
      title: "Te utu",
      message:
        "Kua tohua e koe he utu mo tenei mea. Ka taea e koe te whakarereke i te utu utu mo te taonga i hokona e te kaihoko.",
      charge: "Te utu",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "E tatari ana ki te taki uru...",
    no_access_message:
      "Kia aroha mai, kaore koe e uru ki to maatau toa.<br/> Tena koa whakapā mai.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Ota tiri",
    title: "Tuhia tenei ota ki etahi atu.",
    message:
      "He hononga haumaru, tohatoha noa ki te hunga e mohio ana koe. Ka taea e nga tangata katoa kei tenei hono te taarua i to ota ka kite i te wahitau kua tohua. Kei roto nga korero mo to kaata o naianei.",
    valid_period: "Ka pau tenei hononga i muri i nga haora 48.",
    import_order_action: "Tono kawemai",
    retrieve_dialog_title: "Tikina te raupapa o waho",
    address_included: "Tiria nga taonga kete + Wāhitau",
    address_excluded: "Tiria noa nga taonga kete",
    shared_cart_title: "Tō kaata kua tiritiria",
    shared_cart_help: "Arotakehia ēnei hua, ka tāpiri ai ki tō kaata ina rite koe.",
    shared_cart_quantity: "Rahinga: {count}",
    shared_cart_action: "Tāpiri ki taku kaata",
    shared_cart_added: "Kua tāpirihia ngā tūemi ki tō kaata",
    shared_cart_add_failed: "Kāore i taea te tāpiri i ngā tūemi. Me ngana anō.",
    shared_cart_unavailable: "Kāore e wātea ana tēnei hononga kaata. Tonoa te toa kia tukuna he hononga hou ki a koe.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Utu",
    inventory: "Rārangi rawa",
    discount: "Te utu",
  },

  rating: {
    product_rating_message:
      "Kua whiwhi tenei hua i te whakatauranga o te {rate} mai i te 5 whetu, ka whakatauhia e {rate_count} tangata.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Torotoro!",
      same_tags_subtitle: "Kimihia etahi atu mea whakamiharo e pa ana.",
      same_category_subtitle: "Kimihia etahi atu mea whakamiharo i tenei waahanga.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Tonoa {product} me",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Tirohia te toa a {vendor}",
  },

  login: {
    welcome: "Nau mai",
  },


};
