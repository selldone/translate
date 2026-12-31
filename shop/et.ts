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
    buy_in_store: "Osta poest",
    buy_handoff: "Jätkake poes, et ost lõpule viia.",
    open_image: "Ava tootepilt",
    select_media: "Vali meedia {number}",
    previous_media: "Eelmine meedia",
    next_media: "Järgmine meedia",
    price_unavailable: "Hind pole saadaval",
    price_unavailable_help: "Selle valiku hind pole saadaval. Avage pood, et näha kehtivat hinda.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Väga halb", "Vaene", "Tavaline", "Hea", "Suurepärane"],

  /** @see SFooterSection **/
  footer: {
    map: "Kaart",
    email: "Meil",
    phone: "Telefon",
    address: "Aadress",

    copyright:
      "Sisu kasutamine ainult mitteärilistel eesmärkidel ja viitega allikale (link {shop_title}-ga). Kõik õigused on reserveeritud ettevõttele {shop_title}.",
    powered_by: "Toiteallikaks",
    privacy: "Privaatsuspoliitika",
    term_of_use: "Kasutustingimused",
    shop_app_setting: "Poe seaded ja GDPR",

    dialog_setting: {
      title: "Poe rakenduste seadistus",
      app_list: "Rakenduste loend",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Välja müüdud",
    review_unit: "Ülevaade",
    not_original: "Mitte originaal",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filtreeri",
    native: {
      title: "Rakenduse sisselogimine",
      message:
        "See rakendus nõuab juurdepääsu teie poe konto teabele. See hõlmab juurdepääsu nimele, kontaktnumbrile, aadressile, e-posti aadressile, tellimuste ajaloole, tellimisele ja selle poe kommentaaride postitamisele.",
      message_bold:
        "Sellesse poodi sisenemiseks kasutage kindlasti ametlikku poe rakendust.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Sorteerima",
    title_small: "Sorteerima..",
    nothing: "Mitte midagi",
    most_views: "Enamik vaateid",
    most_likes: "Populaarseim",
    most_recent: "Uusim",
    most_sell: "Enimmüüdud",
    cheapest: "Odavaim",
    most_expensive: "Kõige kallim",
    only_available: "Saadaval",
    view_mode: {
      normal: "Tavaline",
      grid: "Võre",
      list: "Nimekiri",
      insta: "Insta-stiil",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Võlts",
    action: "Oksjon",
    compare_limit: "10 kauba piirang",
    compare_add: "Lisa võrdlusesse",
    compare_be_in_list: "Võrdlusnimekirjas",

    type: "Tüüp",
    brand: "Bränd",
    category: "Kategooria",
    discount: "Allahindlus",
    track_price: "Jälgi hinda",
    waiting_for_auction: "Ootad oksjonit?",
    inform_auction: "Räägi mulle oksjonist",
    return_in_days: "{days} päeva garantiiga tagastus",
    support24h7: "Tugi 24 tundi 7 päeva",
    support_normal: "Tööaja toetus",
    original_guarantee: "Originaalgarantii",
    cod_payment: "Sularahas kohaletoimetamise tugi",

    pros: "Plussid",
    cons: "Miinused",

    external_link: "Loe rohkem",
    notifications: {
      congratulation: "Palju õnne",
      waiting_list_add_success:
        "Anname teile teada, kui see toode oksjonile läheb.",
      waiting_list_delete_success: "Lahkusite oksjoni ootenimekirjast.",
    },

    offer_message: "Ostke {min_quantity} Saate nende kaupade puhul {percent}% allahindlust",
    up_to: "Kuni {per_order}x tellimuse kohta",
    get_free: "SAA TASUTA",
    get_off: "SAADA {percent}% SOODSALT",
    select_a_vendor_message: "Valige müüja.",
    product_description_header: "Tutvustame {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Arveldatav kogus · {count} {unit}",
    estimated_total: "Hinnanguline kogusumma",
    enter_area: "Sisestage laius ja pikkus",
    enter_volume: "Sisestage laius, pikkus ja kõrgus",
    check_dimensions: "Kontrollige märgitud mõõte",
    minimum_size: "Minimaalne arveldatav kogus · {count} {unit}",
    invalid_dimension: "Sisestage {range} {unit}",
    min_dimension: "Vähemalt {min} {unit}",
    max_dimension: "Kuni {max} {unit}",
    size_unavailable: "See suurus jääb saadaolevast kogusest välja. Kontrollige mõõte.",
    update_size: "Uuenda suurust ostukorvis",
    waiting_for_availability: "Saadavuse ootel",
    inform_me_when_available: "Ootad seda?",
    pay_buy: "Maksa ja osta",
    quantity: "Kogus",
    quantity_in_basket: "Kaubad ostukorvis",
    count_unit: "x",
    remove: "Eemalda",
    add_to_basket: "Lisa ostukorvi",
    buy: "Osta",
    subscribe_now: "Telli nüüd",
    unsubscribe: "Loobu tellimusest",
    select_a_subscription_plan: "Valige esmalt plaan!",
    manage_subscriptions: "Hallake tellimusi",
    notifications: {
      inform_add_success: "Anname teile teada, kui see on saadaval.",
      inform_remove_success: "Olete ootenimekirjast eemaldatud.",
    },
    zip_pin_input: "Postiindeks / PIN",
    zip_pin_not_available_msg: "Pole selles asukohas saadaval!",
    zip_pin_placeholder: "Vali postiindeks/PIN-kood...",
    sales_location: "Kust te ostate?",
    sales_location_country: "Riik",
    sales_location_state: "Osariik või piirkond",
    sales_location_postal: "Postiindeks",
    sales_location_use: "Kasuta seda asukohta",
    sales_location_saved: "Asukoht valitud",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Ülevaade",
    spec: "Tehnilised andmed",
    comments: "Kommentaarid",
    price: "Hind",
    rate: "Hinda",
    comment: "kommenteerida",
    warranty: "Garantii",
    return_policy: "Tagastusreeglid",
    guide: "Giid",
    shipping: "Saatmine",
    related_products_title: "Seotud tooted",
    related_categories_title: "Avastage kollektsioonides",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Tellimuste ajalugu",
      profile: "Minu profiil",
      favorites: "Lemmikesemed",
      gift_cards: "Kinkekaardid",
      return_requests: "Tagastatud tellimused",
      basket: "Ostukorv",
    },
    user_menu: {
      my_shops: "Minu poed",
      go_to_admin: "{shop_name} haldamine",
      exit_from: "Logi välja {shop_name}",
      logout_failed: "Väljalogimine ebaõnnestus. Proovige uuesti.",
      chips: "{chips} Laastud",
    },
    login_to_shop: "Logige poodi sisse",
    login_to_shop_short: "Logi sisse",
    item_in_basket_message: "{count} See toode on teie ostukorvis.",
    search_title: "Otsi poest {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Käru",
    basket_is_empty: "Teie ostukorv on tühi.",
    total_price: "Kokku",
    view_basket: "Teie ostukorvi",
    more: "Veel...",
    accept_and_pay: "Kassasse",
    items: "üksus(id)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Tagasi lükatud",
    table: {
      code: "Tellimuse kood",
      reserved: "Kuupäev",
      delivery_state: "Kohaletoimetamise staatus",
      price: "Koguhind",
      status: "Makse staatus",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Tellimuse kood",
      items: "Üksused",
      reserved: "Kuupäev",
      delivery_state: "Viimane olek",
      price: "Koguhind",
      status: "Makse staatus",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Kinkekaart",
      comments: "Kommentaarid",
      favorites: "Lemmikud",
      return_requests: "Tagastab",
      addresses: "Aadressid",
      profile: "profiil",
      orders: "Tellimused",
      wallets: "Rahakotid",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Minu rahakotid",
    subtitle: "Kui vastate tingimustele ja rahatagastusprogramm on aktiivne, kantakse osa teie tellimusest teie rahakotti. Saate neid vahendeid kasutada järgmisel ostul."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Minu rahakoti saldo',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Telli",

    hero: {
      placed: "Esitatud {date}",
      items: "{count} toode | {count} toodet",
      track: "Jälgi pakki",
      cancel_countdown: "Aega jäänud tellimuse tühistamiseni:",
      pay: { title: "Viige makse lõpule", lead: "Teie tellimus on salvestatud. Makske kohe ja me edastame selle müüjale." },
      review: { title: "Tellimus vastu võetud", lead: "Müüja vaatab teie tellimuse üle ja kinnitab selle peagi." },
      confirmed: { title: "Tellimus kinnitatud", lead: "Müüja kinnitas teie tellimuse ja alustab selle ettevalmistamist." },
      preparing: { title: "Teie tellimust valmistatakse ette", lead: "Müüja valmistab teie tellimust ette." },
      sent: { title: "Teel teie juurde", lead: "Teie tellimus on teele saadetud. Jälgige seda allolevate jälgimisandmete abil." },
      pickup: { title: "Valmis järeletulemiseks", lead: "Teie tellimus ootab teid väljastuspunktis." },
      pickup_action: "Kättesaamise teave",
      delivered: {
        title: "Kohale toimetatud",
        lead: "Teie tellimus on täidetud. Täname ostu eest.",
        lead_dated: "Teie tellimus toimetati kohale {date}.",
        lead_return: "Tagastamisõigusega tooteid saab tagastada kuni {date}.",
      },
      cancelled: { title: "Tellimus tühistatud", lead: "See tellimus tühistati." },
    },

    credit_notes: {
      title: "Kreeditarved",
      invoice: "Algne arve",
      issued: "Väljastatud {date}",
      full: "Täielik tagasimakse",
      partial: "Osaline tagasimakse",
      preview: "Vaata PDF-i",
      preview_named: "Vaata kreeditarve {number} PDF-i",
      download: "Laadi PDF alla",
      download_named: "Laadi kreeditarve {number} PDF alla",
      unavailable: "Kreeditarveid ei õnnestunud laadida.",
      denied: "Kreeditarved pole selle tellimuse juurdepääsuga saadaval.",
      pdf_unavailable: "Seda PDF-i ei õnnestunud avada. Proovige uuesti.",
      retry: "Proovi uuesti",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Makse",
      payment_waiting: "Ootan makset",
      payment_completed: "Tasuline",
      table: {
        title: "Pealkiri",
        amount: "Summa",
        description: "Kirjeldus",
      },
      total_payment: "Makstud summa",
      discount: "Allahindlus",
      discount_code: "Sooduskood",
      delivery_fee: "Postikulu",
      delivery_fee_after: "Kohaletoimetamist ei tasutud",

      total_price: "Kauba koguhind",
      total_items_discount: "Kaupade allahindlus",
      total_price_after_offers: "Kokku pärast pakkumiste rakendamist",
      total_order_price_before_tax: "Maksueelne koguhind",

      buyer_payment: "Ostja maksesumma",

      payment_is_in_require_capture_message:
        "Oleme teie makse kätte saanud, kuid seda pole veel lõplikult kinnitatud.",
      settle_the_earlier_bill_first: "Tasuge esmalt varasem arve!",
      total: "Kokku",
      invoice_pdf: "Laadi arve alla (PDF)",
      details: "Makse üksikasjad",
      subscribed: "Püsitellimus aktiivne",
      unsubscribed: "Püsitellimus tühistatud",
      not_paid_yet: "Pole veel makstud",
      cash_review_pending: "Sularahamakset kontrollitakse",
      by_subscription: "Püsitellimusega",
      portal: "Halda püsitellimust",
      portal_note: "Arvelduste ajalugu, kehtivad paketid ja salvestatud makseviisid.",
    },
    billing: {
      title: "Arveldusandmed",
      tax_id: "Maksunumber",
    },
    chat: {
      empty: "Küsimusi selle tellimuse kohta? Kirjutage müüjale siin.",
      placeholder: "Kirjutage müüjale sõnum",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Klient ei ilmunud kohale",
      your_timezone: "Sinu ajavöönd",
      provider_time: "Teenusepakkuja aeg",
      add_to_calendar: "Lisa kalendrisse",
      appointment_reminder: "Saatke mulle e-kiri tund enne kohtumist",
      title: "Teenuse edenemine",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Tagastustaotlused",
    },
    files: {
      scan_note: "Kontrollige allalaaditud faile enne avamist viirusetõrjega.",
      count: "{count} fail | {count} faili",
      contact: "Võtke poega ühendust",
      paused: "Allalaadimised on peatatud.",
      paused_until: "Allalaadimised on peatatud kuni {date}.",
      paused_note: "Teie fail on alles ja tellimus jääb teie kontole. Võtke ühendust poega.",
      paused_until_note: "Poe allalaadimiste maht on praeguseks täis. Teie fail on alles ja tellimus jääb teie kontole. Kui vajate faili varem, võtke ühendust poega.",
      paused_list_note: "Kui vajate faili varem, võtke ühendust poega.",
      gone: "See fail pole enam saadaval.",
      gone_note: "Võtke ühendust poega. Teie tellimus ja selle kviitung jäävad teie kontole.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Taganemisõigus",
      withdrawn: "Sellest tellimusest on taganetud.",
      until: "Saate sellest tellimusest taganeda kuni {date}.",
      expired: "Selle tellimuse taganemisaeg on möödunud.",
      expired_on: "Selle tellimuse taganemisaeg lõppes {date}.",
      no_auto_refund:
        "Selle makseviisi puhul automaatset tagasimakset ei toetata. Võtke ühendust müüjaga.",
      action: "Tagane tellimusest",
      confirm_title: "Kinnitage tellimusest taganemine",
      confirm_message:
        "Selle toiminguga taotletakse makstud summa täielikku automaatset tagasimakset. Kui tellimust pole veel välja saadetud, tühistatakse see automaatselt.",
      confirm_check:
        "Kinnitan, et soovin sellest tellimusest taganeda ja taotlen täielikku tagasimakset.",
      confirm_action: "Kinnita taganemine",
      submitted: "Tellimusest taganemise taotlus on esitatud.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Kohaletoimetamine",
      subtitle: "Ostja teave",
      confirm_received_action: "Kinnitage toote kviitung",
      confirm_received_info:
        "Kui olete tellimuse kätte saanud, klõpsake kinnitusnupul. Vajadusel saate esitada saatekirja, kui saate kinnituse.",
      confirm_title: "Kas saite tellimuse kätte?",
      confirm_pickup_title: "Kas tõite tellimuse ära?",
      confirm_auto: "Vastasel juhul lõpetatakse see automaatselt {when}.",
      Recipient: "Saaja",
      bill: "Arve",
      name: "Nimi",
      tel: "Telefon",
      email: "Meil",
      country: "Riik",
      state: "osariik",
      city: "Linn",
      address: "Aadress",
      building_no: "Hoone number",
      unit_no: "Üksuse number",
      postal_code: "Postiindeks",
      description: "Kirjeldus",
      order_delivered: "Tellimus on üle antud.",
      delivery_time: "Tarne aeg",
      tracking_code: "Jälgimiskood",
      tracking_url: "Jälgimise URL",
      copy: "Kopeeri",
      copied: "Kopeeritud",
      track_carrier: "Jälgi vedaja veebisaidil",
      delivered_on: "Kohale toimetatud {date}.",
      picked_up_on: "Kätte saadud {date}.",
      cancelled_before_ship:
        "See tellimus tühistati enne väljasaatmist. Midagi ei toimetata kohale.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Saadetise olek",
        pickup_title: "Kättesaamise olek",
        carrier: "Vedaja",
        service: "Saatmisteenus",
        courier: "Poe kuller",
        store: "Poe kohaletoimetamine",
        call_courier: "Helista kullerile",
        waiting: "Jälgimisinfo kuvatakse siin, kui tellimus on välja saadetud.",
        waiting_pickup:
          "Siit näete, millal teie tellimus on järeletulemiseks valmis.",
        placed: "Tellimus esitatud",
        scheduled: "Vedaja pealevõtmine planeeritud",
        sent_service: "Üle antud vedajale {carrier}",
        sent_courier: "Üle antud kullerile",
        sent_store: "Saatja: {seller}",
        ready: "Valmis järeletulemiseks",
        ready_note: "Teie tellimus ootab teid väljastuspunktis.",
        transit: "Teel",
        transit_service:
          "{carrier} veab teie pakki. Vedaja uued skaneeringud kuvatakse siin.",
        transit_courier: "{carrier} on teie tellimusega teel.",
        transit_store:
          "{seller} toimetab selle tellimuse ise kohale. Sellel meetodil puudub reaalajas jälgimine.",
        scan: "Vedaja uuendus",
        cod_paid: "Makse kohaletoimetamisel kätte saadud",
        delivered: "Kohale toimetatud",
        delivered_note: "Üle antud saajale",
        picked_up: "Kätte saadud",
        picked_up_note: "Väljastuspunktist kätte saadud",
        returned: "Tagastatud müüjale",
        returned_note: "Pakk saadeti tagasi ega jõudnud teieni.",
        canceled: "Saadetis tühistatud",
        canceled_note: "Müüja või vedaja tühistas selle saadetise.",
        next_delivery: "Kohaletoimetamine",
        next_pickup: "Kättesaamine",
      },

      notifications: {
        confirm_delivery: "Teie tellimus on kinnitatud.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Kauba originaalsuse garantii",
      return: "Tagasi",
      return_item: "Tagasta toode",
      customized: "Kohandatud",
      waiting_confirm: "Ootab, et müüja selle toote kinnitaks",
      returnable_until: "Tagastatav kuni {date}",
      return_requested: "Tagastamist taotletud",
      view_request: "Vaata taotlust",
      table: {
        product: "tootenimi",
        count: "Kogus",
        unit_price: "Ühiku hind",
        total_price: "Koguhind",
        discount: "Allahindlus",
        final_price: "Lõplik hind",
        returned: "Tagastatud",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Tagasi",
    count_input: "Tagastatud kaupade arv",
    count_input_message: "Mitu kaupa te tagastate?",
    reason_input: "Tagastamise põhjus",
    reason_input_message: "Valige selle kauba tagastamise põhjus.",
    note_input: "Kirjeldus",
    note_input_hint: "Kirjeldage tagastamise põhjust..",
    note_input_message:
      "Vajadusel kirjeldage selle kauba tagastamise põhjust.",
    media_message:
      "Toote olekuteabe parema toe saamiseks saate siia üles laadida toote pildi, heli või video. Faili valimisel saadetakse ja kinnitatakse automaatselt.",
    video: "Video",
    voice: "Hääl",
    add_action: "Saada tagastustaotlus",
    notifications: "Teie tagastustaotlus on edukalt registreeritud.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Telli",
    info: {
      title: "Ostetud virtuaalne toode",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Minu isikuandmed",
    name: "Nimi",
    email: "Meil",
    tel: "Telefon",
    identity: "Autentimine",
    success_kyc: "Kinnitatud KYC",
    no_kyc: "KYC puudub",
    club: "Kasutajatase",
    subscription: "Uudiste tellimine",
    leave_shop: "Lahkuge sellest poest ja eemaldage kõik kliendid",
    leave_shop_action: "Lahku poest",
    edit_personal_info: "Isikuandmete muutmine",
    leave_dialog: {
      title: "Lahku poest",
      message:
        "Selle poe tellimuse tühistamine ei kustuta teie tellimuse teavet ega kirjeid.",
      action: "Lahku",
    },
    notifications: {
      leave_success: "Lahku poest",
    },
    club_table: {
      discount: "Allahindlus",
      limit: "Piirang",
      currency: "Valuuta",
      free_shipping: "Tasuta saatmine",
    },

    my_profile: {
      title: "Minu profiil",
      subtitle: "See on minu kliendiprofiili teave selle poe jaoks.",
      edit_action: "Muuda profiili"
    },
    subscribe_status: {
      subscribed: "Olen tellinud uusimate uudiste ja kampaaniate saamise e-posti teel.",
      unsubscribed: "Ma ei ole tellinud uudiste ega kampaaniate saamist e-posti teel."
    },
    my_club: {
      subtitle: "Minu klubitase ja selle eelised."
    },
    kyc: {
      subtitle: "See on minu globaalne isikutuvastuse teave."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Broneeringu ettemaks",
    deposit_preview: {
      now: "Ettemaks kohe",
      confirms: "Müüja kinnitab",
      manual: "Automaatset debiteerimist ei toimu",
      later: "Maksa pärast kinnitamist",
      note: "Ettemaks arvestatakse kogusummast maha. Maksa ülejäänud summa tellimuse lehel.",
      refunds: "Ettemaksu tagastus",
      rate: "{percent}% sinu ettemaksust",
      kept: "Müüjale jääb",
    },
    service_balance: "Jääk pärast müüja kinnitust",
    service_cancel_refund: "Tagasimakse tühistamisel",
    service_no_show_refund: "Tagasimakse ilmumata jätmisel",
    service_other_refund: "Kõik muud maksed tagastatakse täies ulatuses.",
    service_deposit_separate: "Telli ettemaksu nõudvad teenused eraldi.",
    vendor_service_contact_notice: "Seda tellimust täitvad müüjad näevad sinu e-posti aadressi ja sinu sisestatud nime või telefoninumbrit.",
    order_summary: "Tellimuse kokkuvõte",
    bill_unavailable: "Me ei saanud teie kogusummat arvutada.",
    retry_bill: "Proovi uuesti",
    title: "Ostukorv",
    total_price: "Kogu summa",
    shipping: "Postikulu",
    free_shipping: "Tasuta saatmine",
    shipping_not_pay: "Ei sisalda",
    total_discount: "Kogu allahindlus",
    customer_club: "Kliendiklubi liige",
    customer_club_discount: "Liikme allahindlus",
    final_price: "Lõplik makse",
    lead_time: "Ettevalmistusaeg",
    lead_time_unit: "Tund",
    receive_time: "Eelistatud tarneaeg",
    select_time: "Valige Tarneaeg",
    no_select_time: "Niipea kui võimalik",
    transportation_type: "Saatmise tüüp",
    days_input: "Tarnepäevad",
    days_input_label: "Päevad",
    days_input_no_data: "Valige vähemalt üks päev",
    time_input: "Tarne aeg",
    time_input_label: "Kohaletoimetamine kl",
    time_input_label_no_data: "Valige vähemalt üks ajavahemik",
    support_cod: "Kohaletoimetamise sularaha",
    not_support_cod: "Kohapeal ei saa maksta!",
    final_confirm_action: "Tellimuse lõplik kinnitus",
    pay_and_complete_action: "Maksa nüüd",
    pre_confirm_service: "Esitage taotlus",
    cross_selling_discount: "Kollektsiooni allahindlus",

    errors: {
      no_address: "Valige aadress, kuhu soovite tellimust saata.",
      no_phone: "Kauba kättesaamise koordineerimiseks sisestage kontaktnumber.",
      select_billing_country: "Valige oma arveldusriik",
      select_billing_state: "Valige oma maksupiirkond",
    },
    same_billing_address: "Arveldusteave on sama, mis saaja teave",
    invoice_recipient: "Arve saaja",
    same_billing_address_desc:
      "Arveldusaadress on sama mis tarneaadress.",
    custom_billing_info: "Erinevad arveldusandmed",
    custom_billing_info_desc:
      "Saate sisestada oma TAX-numbri ja määrata arveldamiseks teise aadressi.",
    basket_empty: "Korv on tühi",
    browse_products: "Jätka ostlemist",
    extra_shipping_count: "Saate {count} pakki.",
    select_location_error:
      "Leia kaardilt saadetise kättesaamise koht ja kliki kaardi keskel asuvale indikaatorile, et määrata saaja täpne aadress.",

    billing_business_desc: "See on TAX-numbriga ettevõttekonto.",
    billing_personal_desc: "See on isiklik konto.",
    business_vat: {
      enter_details: "Sisestage arveldusandmed",
      street_address: "Tänav ja majanumber",
      number_hint: "ELi käibemaksu kontrolliks lisage riigi eesliide.",
      verification_details:
        "Kontrollimisel saadetakse teie KMKR number ja ettevõtte andmed ELi käibemaksu teabevahetussüsteemi (VIES).",
      verify: "Kontrolli KMKR numbrit",
      complete_details: "Kontrollimiseks sisestage ettevõtte registreeritud nimi ja täielik arveldusaadress.",
      verified: "KMKR number ja ettevõtte andmed on kontrollitud. Sellele tellimusele kehtivad tavalised maksureeglid.",
      reverse_charge: "Käibemaks kontrollitud. Selle tellimuse nõuetele vastavatele toodetele kohaldatakse pöördmaksustamist.",
      invalid: "KMKR numbrit ei õnnestunud kinnitada. Kontrollige numbrit ja riiki. Kehtivad tavalised maksureeglid.",
      unavailable: "Käibemaksu kontroll pole ajutiselt saadaval. Kehtivad tavalised maksureeglid.",
      identity_unconfirmed: "VIES ei suutnud neid ettevõtte andmeid kinnitada. Kontrollige registreeritud nime ja aadressi. Kehtivad tavalised maksureeglid.",
      not_eligible: "See tellimus ei kvalifitseeru ELi käibemaksu kontrolliks. Kehtivad tavalised maksureeglid.",
      save_failed: "Teie arveldusandmete muudatusi ei õnnestunud salvestada.",
      retry_save: "Proovi uuesti salvestada",
    },
    removed_items: {
      title: "Ei sisaldu selles tellimuses",
      hint: "Ülejäänud ostukorvi saate ikkagi osta. Kui teie asukoht või aadress on vale, parandage see ja toode ilmub ostukorvi tagasi.",
    },

    no_billing_title: "Ei mingit arveldust",
    no_billing_desc: "Jätke arveldusaadress tühjaks.",

    can_pay_cod_message:"Saate selle tellimuse eest maksta sularahas kohaletoimetamisel.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Tund",
    count_input: "Kogus",
    edit_add_ons: "Muuda lisavalikuid",

    price_changed: "Hind on muutunud. uus hind:",
    offer: "Hankige {count}x üksus {percent}% soodsamalt",
    offer_free: "Saate {count}x tasuta",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Minu aadressid",
    subtitle:"Vaadake siin oma salvestatud aadresse ja lisage hõlpsalt uus.",
    new_action: "Uus aadress",
    receiver: "Saaja",
    address: "Aadress",
    building_no: "numbrimärk",
    building_unit: "üksus",
    postcode: "Postiindeks",
    tel: "Telefon",
    description: "Märge",

    map: {
      title: "Minu aadressid",
      confirm: "Aadressi registreerimine",
      address_type: "Aadress",
      receptor_type: "Saaja",
    },
    add_dialog: {
      title: "Uus aadressi nimi",
      message: "Sisestage uue aadressi pealkiri.",
      address_name_input: "Aadress (nõutav)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Tagastamistaotlused",
    subtitle:"Vaadake siin oma tagastustaotlusi. Tagastuspoliitikaga toodete puhul saate tagastustaotluse esitada tellimuse lehel.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Soovinimekiri",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Minu kommentaarid",
    first_post: "Esimene postitus",
    last_edit: "Viimane redigeerimine",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Minu kinkekaardid",
    add_action: "Lisa kaart",
    add_card_dialog: {
      title: "Lisa kinkekaart",
      message:
        "Sisestage kaardi number ja turvakood. Teie kontole lisatakse kinkekaart.",
      card_number_input: "Kaardi number",
      info: "Märkus: Poest ostes kuvatakse kinkekaartidega tasumise võimalus. Selle valiku valimisel arvatakse tellimuse summast maha teie kontojäägi summa.",
      add_action: "Kaardi registreerimine",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Võrdle toodet",
    action_button: "Võrdlema",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Ühtegi toodet võrdlusnimekirja ei lisatud.",
      price: "Hind",
      type: "Tüüp",
      brand: "Bränd",
      warranty: "Garantii",
      variants_comparison: "Võrrelge tootevariante",
      spec: "Tehnilised kirjeldused",
      pros: "Plussid",
      cons: "Miinused",
      user_review: "Kasutajate kommentaarid",
      rating: "Hinnang",
      rating_count: "Arvustuste arv",
      info: "Saate seda toodete võrdlustabelit oma sõpradega jagada, saates järgmise lingi, või pääsete sellele hiljem juurde, salvestades selle lingi.",
      copy_action: "Kopeeri võrdluslink",
      check_list: ["Jah", "On"],
      cross_list: ["Ei", "Ei ole"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Ainult originaalid",
    only_has_discount: "Ainult allahinnatud",
    price_range: "Hinnavahemik",
    brands: "Bränd",
    main_shop_page: "Poe avaleht",
    home: "Kodu",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Lugupeetud {user}, olete selle toote ostnud. Mida arvate sellest tootest?",
    notification: {
      title: "Õnnitlused",
      message: "Teie kommentaar on salvestatud.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blogi",
    add_new_blog: "Uus blogi",
    popular: "Populaarne",
    topics: "Teemad",
    suggestions: "Ettepanekud",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Meist",
    terms: "Kasutustingimused",
    privacy: "Privaatsuspoliitika",
    contact_us: "Võta meiega ühendust",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Võtke meiega ühendust vorm",
    name: "Nimi",
    email: "Meil",
    phone: "Telefon",
    message: "Sõnum",
    notifications: {
      success: "Sinu sõnum on saadetud.",
    },
    submitted_title: "Täname, et meie poole pöördusite!",
    submitted_message:
      "Oleme tänulikud, kui aega veetsite meiega ühendust võtmisel. Teie sõnum on kätte saadud ja meie meeskond vaatab seda praegu üle. Vastame niipea kui võimalik ja täname teid kannatlikkuse eest selle aja jooksul. Teie huvi ja tagasiside on meile olulised ning oleme pühendunud teile parima võimaliku toe pakkumisele.",
  },
  store_chat: {
    title: "Vestlus",
    open_chat: "Vestle meiega",
    close: "Sulge vestlus",
    write: "Kirjutage sõnum",
    photo: "Lisa foto",
    photo_sign_in: "Foto lisamiseks logige sisse",
    photo_invalid: "Valige kuni 5 MB suurune PNG-, JPEG- või WebP-foto.",
    photo_label: "Foto",
    remove_photo: "Eemalda foto",
    emoji: "Emotikon",
    hello: "Tere, {name},",
    hello_guest: "Tere,",
    help: "kuidas saame aidata?",
    open: "Praegu avatud",
    open_until: "Praegu avatud kuni {time}",
    closed: "Praegu suletud",
    closed_until: "Suletud, avame uuesti: {time}",
    back_at: "Oleme tagasi: {time}",
    day_time: "{day} kell {time}",
    answer_minutes: "Vastab tavaliselt mõne minuti jooksul",
    answer_hours: "Vastab tavaliselt tunni aja jooksul | Vastab tavaliselt {count} tunni jooksul",
    answer_days: "Vastab tavaliselt päeva jooksul | Vastab tavaliselt {count} päeva jooksul",
    answer_morning: "Vastame hommikul",
    answer_open: "Vastame, kui oleme taas avatud",
    team: "Siin vastab {names} | Siin vastavad {names}",
    answered: "{name} vastas teile",
    typing: "Kirjutab…",
    from: "{name} ({shop})",
    about: "Teema: {name}",
    this_product: "See toode",
    order: "Tellimus {code}",
    quick: "Kiirvastused",
    conversations: "Teie vestlused",
    sign_in: "Logi sisse",
    sign_in_help: "Vaadake oma vestlusi ja tellimusi",
    fresh: "Uus vestlus",
    start: "Alusta uut vestlust",
    end: "Lõpeta vestlus",
    ended: "Vestlus lõppes: {day}",
    rate: "Kuidas meil läks?",
    rate_help: "{name} ja meeskond näevad teie hinnangut.",
    rate_help_team: "Meie meeskond näeb teie hinnangut.",
    thanks: "Aitäh!",
    rate_1: "Halb",
    rate_2: "Kehv",
    rate_3: "Rahuldav",
    rate_4: "Hea",
    rate_5: "Suurepärane",
    where: "Kuhu peaksime vastama?",
    where_help: "Meie vastus tuleb siia ja e-postiga.",
    name: "Teie nimi",
    send_message: "Saada sõnum",
    sent_title: "Sõnum saadetud",
    away: "Oleme praegu suletud. Meie vastus tuleb ka e-postiga.",
    away_until: "Oleme praegu suletud ja avame uuesti: {time}. Meie vastus tuleb ka e-postiga.",
    sent: "Saadetud",
    not_sent: "Ei saadetud",
    retry: "Proovi uuesti",
    copy_code: "Kopeeri kood",
    off: "soodsam",
    use_in_cart: "Kasuta ostukorvis",
    used: "Kasutusel teie ostukorvis",
    cart_empty: "Lisage kõigepealt toode ostukorvi ja kasutage siis seda koodi.",
    from_price: "Alates {price}",
    up_to: "Kuni {price}",
    until: "kuni {date}",
    gift_card: "Kinkekaart",
    gift_added: "Lisatud teie kontole",
    gift_cards: "Vaata minu kinkekaarte",
    in_cart: "Teie ostukorvis",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Maksekinnitus",
      payment_success: "Makse sooritatud.",
      buy_title: "Osta",
      pay_by_giftcards: "Teie tellimus tasuti kinkekaardiga.",
      free_order: "Teie tellimus on tasuta.",
      pay_by_cod: "Teie tellimus on lisatud sularahana.",
      pay_by_dir:
        "Teie tellimus on edukalt lisatud. Nüüd saate maksta otse rahaülekandega ja seejärel laadida maksekviitung tellimuse lehele.",
      pay_title: "Makse",
      qr_code_payment: "Makse QR-koodi aadress loodud.",
      connecting_to_online_gateway: "Ühenduse loomine võrgumaksete lüüsiga.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Jäi algusesse",
    title_between_start_end: "Jäi lõpuni",
    title_after_end: "Valmis",
    title_no_start_end: "Ilma ajaperioodita!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Tellimuse kohta saate ühe kingituse.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Vali kupong",
    coupon_code: "Kupongi kood",
    add_coupon: "Lisa kupong",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Avokaadovorm pole lubatud!",
    last_update: "Viimane uuendus:",
    step1:
      "1. Sisesta tellitava toote nimi ja andmed ning vajuta nupule Lisa.",
    title_plc: "Sisestage toote nimi.",
    description_plc: "Kas teil on rohkem tootekirjeldusi?",
    link_plc: "Kas teil on toote link?",
    image: "Toote pilt",
    image_msg: "Vajadusel saate saata tootepildi.",
    add_item: "Lisa üksus",
    items_list: "Soovitud toodete nimekiri",
    currency_msg: "Peate maksma selle tellimuse summa selles valuutas.",
    step2:
      "2. Pärast kõigi soovitud üksuste lisamist klõpsake tellimuse ülevaatuse taotluse nuppu. Selles etapis vaatame tellimuse üle ja anname teile teada hinna. Sellel lingil klõpsates näete hinda ja makse linki.",
    order_action: "Tellimuse registreerimine",
    show_all: "Näita kõike",
    show_accepted: "Näita kinnitatud üksusi",
    last_orders: "Teie hiljutiste tellimuste loend",
    pending_status: "ülevaatlusel",
    check_now: "Kontrolli tellimust",
    add_new_order: "Tehke uus tellimus",
    pay_online: "Maksa internetis",
    pricing_not_completed_message:
      "Teie tellimust vaadatakse üle. Teie tellimus vaadatakse peagi üle ja hinnatakse ning teil on võimalik tellimuse eest tasuda.",

    select_address_message:
      "Sisestage oma aadress ja seejärel saate tellimuse esitada.",

    delete_item_dialog: {
      title: "Eemaldage kaup ostukorvist",
      message: "Kas soovite selle kauba ostukorvist kustutada?",
      action: "Jah, kustuta",
    },

    notifications: {
      order_success: "Teie tellimus sooritati edukalt.",
      delete_success: "Üksus kustutatud.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Tellimuse loomine",
    message:
      "Looge tootekoodi skannides nimekiri toodetest, mida soovite osta.",

    currency_msg: "Valuuta, millega soovite maksta.",
    order_action: "Makse",
    add_new_order: "Uus tellimus",
    continue_order: "Jätka tellimust",

    delete_item_dialog: {
      title: "Eemaldage kaup ostukorvist",
      message: "Kas soovite selle kauba ostukorvist kustutada?",
      action: "Jah, kustuta",
    },
    notifications: {
      order_success: "Teie tellimus sooritati edukalt.",
      delete_success: "Üksus kustutatud.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Laadige üles maksekviitungi pilt.",
    upload_payment_receipt_done:
      "✔ Olete kviitungi pildi juba üles laadinud, oodake meie kinnitust. Kui teil on vaja muuta, saate eelmise pildi uuega asendada.",
    public_form_title: "Konto teave raha ülekandmiseks",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Nimekiri",
      message: "Täpsustage töö pealkirjad, mida soovite teha, ja andke ostjale teada, kui kaugele see on edenenud.",
    },
    booking: {
      title: "Broneerimine / Broneerimine",
      message: "Seda tellimust töödeldakse kindlaksmääratud ajal, klient on valinud soovitud perioodi, kui soovite valitud perioodil muudatusi teha, andke sellest kliendile teada.",

      selected_checkin: "Kliendi valitud sisseregistreerimine",
      selected_checkout: "Kliendi valitud väljaregistreerimine",
      change_days_question:
        "Kas peate vahetama kliendi valitud päevadel?",
      show_calendar: "Kuva tellimuste kalender",
    },
    pricing: {
      title: "Hinnakujundus",
      message: "Kui palju maksate selle teenuse eest?",
    },
    subscription: {
      title: "Tellimus",
      message:
        "Tellimisperioodi saate valida, ostes seda teenust igapäevaselt. Andke ostjale teada, kui soovite juba sisestatud vaikeväärtusi muuta.",
      duration: "Tellimisperiood",
    },
    charge: {
      title: "Lae",
      message:
        "Olete määranud selle üksuse tasu. Saate muuta kliendi ostetud kauba tasu suurust.",
      charge: "Lae",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Juurdepääsu kontrollimise ootel...",
    no_access_message:
      "Kahjuks pole teil meie kauplusele juurdepääsu.<br/> Palun võtke meiega ühendust.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Jaga tellimust",
    title: "Jaga seda tellimust teistega.",
    message:
      "See on turvaline link, jagage seda ainult nendega, keda teate. Kõik, kellel on see link, saavad teie tellimust kopeerida ja valitud aadressi näha. See sisaldab teavet teie praeguse ostukorvi kohta.",
    valid_period: "See link aegub 48 tunni pärast.",
    import_order_action: "Impordi tellimus",
    retrieve_dialog_title: "Välise tellimuse toomine",
    address_included: "Jaga ostukorvi esemeid + aadress",
    address_excluded: "Jaga ainult ostukorvi tooteid",
    shared_cart_title: "Teiega jagatud ostukorv",
    shared_cart_help: "Vaadake need tooted üle ja lisage need oma ostukorvi, kui olete valmis.",
    shared_cart_quantity: "Kogus: {count}",
    shared_cart_action: "Lisa minu ostukorvi",
    shared_cart_added: "Tooted lisati teie ostukorvi",
    shared_cart_add_failed: "Tooteid ei õnnestunud lisada. Proovige uuesti.",
    shared_cart_unavailable: "See ostukorvi link pole saadaval. Paluge poel saata teile uus link.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Hinnad",
    inventory: "Inventuur",
    discount: "Allahindlus",
  },

  rating: {
    product_rating_message:
      "See toode on saanud hinnangu {rate} tärnist 5-st ja seda on hinnanud {rate_count} inimest.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Avastage!",
      same_tags_subtitle: "Otsige rohkem tähelepanuväärseid seotud üksusi.",
      same_category_subtitle: "Otsige sellest kategooriast rohkem tähelepanuväärseid esemeid.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Telli {product} koos",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Vaata müüja {vendor} poodi",
  },

  login: {
    welcome: "Tere tulemast",
  },


};
