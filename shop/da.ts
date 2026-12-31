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
    buy_in_store: "Køb i butikken",
    buy_handoff: "Fortsæt til butikken for at gennemføre dit køb.",
    open_image: "Åbn produktbillede",
    select_media: "Vælg medie {number}",
    previous_media: "Forrige medie",
    next_media: "Næste medie",
    price_unavailable: "Pris ikke tilgængelig",
    price_unavailable_help: "Prisen for dette valg er ikke tilgængelig. Åbn butikken for at se den aktuelle pris.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Meget dårlig", "Fattige", "Normal", "godt", "Fremragende"],

  /** @see SFooterSection **/
  footer: {
    map: "Kort",
    email: "E-mail",
    phone: "telefon",
    address: "Adresse",

    copyright:
      "Brugen af indhold kun til ikke-kommercielle formål og med henvisning til kilden (link med {shop_title}). Alle rettigheder forbeholdt {shop_title}.",
    powered_by: "Drevet af",
    privacy: "Fortrolighedspolitik",
    term_of_use: "Vilkår for brug",
    shop_app_setting: "Butiksindstilling og GDPR",

    dialog_setting: {
      title: "Indstilling af butiksapplikationer",
      app_list: "Liste over applikationer",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Udsolgt",
    review_unit: "Anmeldelse",
    not_original: "Ikke original",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filter",
    native: {
      title: "Ansøgning login",
      message:
        "Denne app kræver adgang til dine butikskontooplysninger. Dette inkluderer adgang til navn, kontaktnummer, adresse, e-mail, ordrehistorik, bestilling og udsendelse af kommentarer til denne butik.",
      message_bold:
        "Sørg for at bruge den officielle butiksapp til at komme ind i denne butik.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Sorter efter",
    title_small: "Sorter efter..",
    nothing: "Ikke noget",
    most_views: "De fleste udsigter",
    most_likes: "Mest populære",
    most_recent: "Nyeste",
    most_sell: "Bedstsælgende",
    cheapest: "Billigst",
    most_expensive: "Dyreste",
    only_available: "Ledig",
    view_mode: {
      normal: "Normal",
      grid: "Gitter",
      list: "Liste",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Falsk",
    action: "Auktion",
    compare_limit: "10 varer grænse",
    compare_add: "Tilføj til sammenligning",
    compare_be_in_list: "I sammenligningslisten",

    type: "Type",
    brand: "Mærke",
    category: "Kategori",
    discount: "Rabat",
    track_price: "Spor pris",
    waiting_for_auction: "Venter du på auktionen?",
    inform_auction: "Fortæl mig om auktion",
    return_in_days: "Returnering af {days} dages garanti",
    support24h7: "Support 24 timer 7 dage",
    support_normal: "Arbejdstidsstøtte",
    original_guarantee: "Original garanti",
    cod_payment: "Efterkrav support",

    pros: "Fordele",
    cons: "Ulemper",

    external_link: "Læs mere",
    notifications: {
      congratulation: "Tillykke",
      waiting_list_add_success:
        "Vi giver dig besked, når dette produkt er på auktion.",
      waiting_list_delete_success: "Du forlod auktionens venteliste.",
    },

    offer_message: "Køb {min_quantity} Få {percent} % i rabat på disse varer",
    up_to: "Op til {per_order}x pr. ordre",
    get_free: "FÅ GRATIS",
    get_off: "FÅ {percent} % i rabat",
    select_a_vendor_message: "Vælg venligst en leverandør.",
    product_description_header: "Vi præsenterer {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Faktureret mængde · {count} {unit}",
    estimated_total: "Anslået total",
    enter_area: "Indtast bredde og længde",
    enter_volume: "Indtast bredde, længde og højde",
    check_dimensions: "Kontrollér de markerede mål",
    minimum_size: "Mindste fakturering · {count} {unit}",
    invalid_dimension: "Indtast {range} {unit}",
    min_dimension: "Mindst {min} {unit}",
    max_dimension: "Højst {max} {unit}",
    size_unavailable: "Denne størrelse ligger uden for den tilgængelige mængde. Kontrollér målene.",
    update_size: "Opdater størrelse i kurven",
    waiting_for_availability: "Venter på tilgængelighed",
    inform_me_when_available: "Venter du på dette?",
    pay_buy: "Betal & Køb",
    quantity: "Tælle",
    quantity_in_basket: "Varer i indkøbskurven",
    count_unit: "x",
    remove: "Fjerne",
    add_to_basket: "Tilføj til kurv",
    buy: "Købe",
    subscribe_now: "Tilmeld nu",
    unsubscribe: "Opsige abonnement",
    select_a_subscription_plan: "Vælg først en plan!",
    manage_subscriptions: "Administrer abonnementer",
    notifications: {
      inform_add_success: "Vi giver dig besked, når den er tilgængelig.",
      inform_remove_success: "Du er blevet fjernet fra ventelisten.",
    },
    zip_pin_input: "Postnummer / PIN",
    zip_pin_not_available_msg: "Ikke tilgængelig på denne placering!",
    zip_pin_placeholder: "Vælg postnummer/PIN...",
    sales_location: "Hvor handler du fra?",
    sales_location_country: "Land",
    sales_location_state: "Delstat eller region",
    sales_location_postal: "Postnummer",
    sales_location_use: "Brug denne placering",
    sales_location_saved: "Placering valgt",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Beskrivelse",
    spec: "Specifikationer",
    comments: "Anmeldelser",
    price: "Pris",
    rate: "Bedømmelse",
    comment: "Kommentar",
    warranty: "Garanti",
    return_policy: "Returpolitik",
    guide: "Guide",
    shipping: "Forsendelse",
    related_products_title: "Du vil måske også synes om",
    related_categories_title: "Oplev i samlinger",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Ordrehistorie",
      profile: "Min profil",
      favorites: "Yndlingsgenstande",
      gift_cards: "Gavekort",
      return_requests: "Returnerede ordrer",
      basket: "Indkøbskurv",
    },
    user_menu: {
      my_shops: "Mine butikker",
      go_to_admin: "Administrer {shop_name}",
      exit_from: "Log ud {shop_name}",
      logout_failed: "Kunne ikke logge ud. Prøv igen.",
      chips: "{chips} poletter",
    },
    login_to_shop: "Log ind på butik",
    login_to_shop_short: "Log på",
    item_in_basket_message: "{count} Denne vare er i din indkøbskurv.",
    search_title: "Søg i butik {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Vogn",
    basket_is_empty: "Din vogn er tom.",
    total_price: "i alt",
    view_basket: "Din kurv",
    more: "Mere ...",
    accept_and_pay: "Gå til betaling",
    items: "Vare(r)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Afvist",
    table: {
      code: "Bestillingskode",
      reserved: "Dato",
      delivery_state: "Forsendelses status",
      price: "Total pris",
      status: "Betalingsstatus",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Bestillingskode",
      items: "genstande",
      reserved: "Dato",
      delivery_state: "Seneste status",
      price: "Total pris",
      status: "Betalingsstatus",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Gavekort",
      comments: "Kommentarer",
      favorites: "Favoritter",
      return_requests: "Vender tilbage",
      addresses: "Adresser",
      profile: "Profil",
      orders: "Ordre:% s",
      wallets: "Tegnebøger",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Mine tegnebøger",
    subtitle: "Hvis du er berettiget, og et cashback-program er aktivt, bliver en del af din ordre krediteret til din tegnebog. Du kan bruge disse midler ved dit næste køb."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Min tegnebogssaldo",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Bestille",

    hero: {
      placed: "Bestilt {date}",
      items: "{count} vare | {count} varer",
      track: "Spor pakke",
      cancel_countdown: "Tid tilbage, før denne ordre annulleres:",
      pay: { title: "Gennemfør din betaling", lead: "Din ordre er gemt. Betal nu, så sender vi den til sælgeren." },
      review: { title: "Ordre modtaget", lead: "Sælgeren gennemgår din ordre og bekræfter den snarest." },
      confirmed: { title: "Ordre bekræftet", lead: "Sælgeren har bekræftet din ordre og begynder at klargøre den." },
      preparing: { title: "Din ordre klargøres", lead: "Sælgeren gør din ordre klar." },
      sent: { title: "På vej til dig", lead: "Din ordre er afsendt. Følg den med sporingsoplysningerne nedenfor." },
      pickup: { title: "Klar til afhentning", lead: "Din ordre venter på dig på afhentningsstedet." },
      pickup_action: "Afhentningsoplysninger",
      delivered: {
        title: "Leveret",
        lead: "Din ordre er gennemført. Tak for dit køb.",
        lead_dated: "Din ordre blev leveret {date}.",
        lead_return: "Varer, der kan returneres, kan returneres til og med {date}.",
      },
      cancelled: { title: "Ordre annulleret", lead: "Denne ordre blev annulleret." },
    },

    credit_notes: {
      title: "Kreditnotaer",
      invoice: "Oprindelig faktura",
      issued: "Udstedt {date}",
      full: "Fuld refusion",
      partial: "Delvis refusion",
      preview: "Vis PDF",
      preview_named: "Vis PDF for kreditnota {number}",
      download: "Hent PDF",
      download_named: "Hent PDF for kreditnota {number}",
      unavailable: "Kreditnotaerne kunne ikke indlæses.",
      denied: "Kreditnotaer er ikke tilgængelige med denne ordreadgang.",
      pdf_unavailable: "Denne PDF kunne ikke åbnes. Prøv igen.",
      retry: "Prøv igen",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Betaling",
      payment_waiting: "Venter på betaling",
      payment_completed: "Betalt",
      table: {
        title: "Titel",
        amount: "Beløb",
        description: "Beskrivelse",
      },
      total_payment: "Betalt beløb",
      discount: "Rabat",
      discount_code: "Rabatkode",
      delivery_fee: "Forsendelsesomkostninger",
      delivery_fee_after: "Ingen levering betalt",

      total_price: "Samlet varepris",
      total_items_discount: "Varerabat",
      total_price_after_offers: "I alt efter ansøgning om tilbud",
      total_order_price_before_tax: "Samlet pris før skat",

      buyer_payment: "Købers betalingsbeløb",

      payment_is_in_require_capture_message:
        "Vi har modtaget din betaling, men den er endnu ikke blevet registreret.",
      settle_the_earlier_bill_first: "Betal den tidligere regning først!",
      total: "I alt",
      invoice_pdf: "Hent faktura (PDF)",
      details: "Betalingsoplysninger",
      subscribed: "Abonnement aktivt",
      unsubscribed: "Abonnement opsagt",
      not_paid_yet: "Endnu ikke betalt",
      cash_review_pending: "Kontantbetalingen kontrolleres",
      by_subscription: "Via abonnement",
      portal: "Administrer abonnement",
      portal_note: "Betalingshistorik, aktuelle planer og gemte betalingsmetoder.",
    },
    billing: {
      title: "Faktureringsoplysninger",
      tax_id: "Skattenummer",
    },
    chat: {
      empty: "Spørgsmål om denne ordre? Skriv til sælgeren her.",
      placeholder: "Skriv en besked til sælgeren",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Kunden udeblev",
      your_timezone: "Din tidszone",
      provider_time: "Udbyderens tid",
      add_to_calendar: "Føj til kalender",
      appointment_reminder: "Send mig en e-mail en time før aftalen",
      title: "Serviceforløb",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Returanmodninger",
    },
    files: {
      scan_note: "Scan downloadede filer med dit antivirusprogram, før du åbner dem.",
      count: "{count} fil | {count} filer",
      contact: "Kontakt butikken",
      paused: "Downloads er sat på pause.",
      paused_until: "Downloads er sat på pause indtil {date}.",
      paused_note: "Din fil er i sikkerhed, og din ordre bliver på din konto. Kontakt butikken.",
      paused_until_note: "Butikkens downloads er brugt op for nu. Din fil er i sikkerhed, og din ordre bliver på din konto. Kontakt butikken, hvis du skal bruge en fil før.",
      paused_list_note: "Kontakt butikken, hvis du skal bruge en fil før.",
      gone: "Denne fil er ikke længere tilgængelig.",
      gone_note: "Kontakt butikken. Din ordre og kvitteringen bliver på din konto.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Fortrydelsesret",
      withdrawn: "Denne ordre er blevet fortrudt.",
      until: "Du kan fortryde denne ordre til og med {date}.",
      expired: "Fortrydelsesfristen for denne ordre er udløbet.",
      expired_on: "Fortrydelsesfristen for denne ordre udløb {date}.",
      no_auto_refund:
        "Automatisk refusion understøttes ikke for denne betalingsmetode. Kontakt sælgeren.",
      action: "Fortryd ordre",
      confirm_title: "Bekræft fortrydelse af ordren",
      confirm_message:
        "Denne handling anmoder om fuld automatisk refusion af det betalte beløb. Hvis ordren ikke er afsendt, annulleres den automatisk.",
      confirm_check:
        "Jeg bekræfter, at jeg vil fortryde denne ordre og anmode om fuld refusion.",
      confirm_action: "Bekræft fortrydelse",
      submitted: "Fortrydelsen af ordren er indsendt.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Levering",
      subtitle: "Køberoplysninger",
      confirm_received_action: "Bekræft produktkvittering",
      confirm_received_info:
        "Klik på bekræftelsesknappen, hvis du har modtaget ordren. Hvis det er nødvendigt, vil du kunne indsende en henvisning, hvis du modtager bekræftelse.",
      confirm_title: "Har du modtaget din ordre?",
      confirm_pickup_title: "Har du afhentet din ordre?",
      confirm_auto: "Ellers afsluttes den automatisk {when}.",
      Recipient: "Modtager",
      bill: "Faktura",
      name: "Navn",
      tel: "telefon",
      email: "E-mail",
      country: "Land",
      state: "Stat",
      city: "By",
      address: "Adresse",
      building_no: "Bygningsnummer",
      unit_no: "Enhedsnummer",
      postal_code: "Postnummer",
      description: "Beskrivelse",
      order_delivered: "Ordren er blevet leveret.",
      delivery_time: "Leveringstid",
      tracking_code: "Sporingskode",
      tracking_url: "Sporingsurl",
      copy: "Kopiér",
      copied: "Kopieret",
      track_carrier: "Spor på fragtfirmaets websted",
      delivered_on: "Leveret {date}.",
      picked_up_on: "Afhentet {date}.",
      cancelled_before_ship:
        "Denne ordre blev annulleret, før den blev afsendt. Intet vil blive leveret.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Forsendelsesopdateringer",
        pickup_title: "Afhentningsopdateringer",
        carrier: "Sendt med",
        service: "Fragtservice",
        courier: "Butikkens bud",
        store: "Levering fra butikken",
        call_courier: "Ring til buddet",
        waiting: "Sporingsopdateringer vises her, når ordren er afsendt.",
        waiting_pickup:
          "Her kan du se, når din ordre er klar til afhentning.",
        placed: "Ordre afgivet",
        scheduled: "Afhentning af fragtfirma planlagt",
        sent_service: "Overdraget til {carrier}",
        sent_courier: "Overdraget til buddet",
        sent_store: "Afsendt af {seller}",
        ready: "Klar til afhentning",
        ready_note: "Din ordre venter på dig på afhentningsstedet.",
        transit: "Undervejs",
        transit_service:
          "{carrier} transporterer din pakke. Nye scanninger fra fragtfirmaet vises her.",
        transit_courier: "{carrier} er på vej med din ordre.",
        transit_store:
          "{seller} leverer selv denne ordre. Denne metode har ingen live-sporing.",
        scan: "Opdatering fra fragtfirmaet",
        cod_paid: "Betaling opkrævet ved levering",
        delivered: "Leveret",
        delivered_note: "Overdraget til modtageren",
        picked_up: "Afhentet",
        picked_up_note: "Afhentet på afhentningsstedet",
        returned: "Returneret til sælgeren",
        returned_note: "Pakken blev sendt retur og nåede ikke frem til dig.",
        canceled: "Forsendelse annulleret",
        canceled_note: "Sælgeren eller fragtfirmaet annullerede denne forsendelse.",
        next_delivery: "Levering",
        next_pickup: "Afhentning",
      },

      notifications: {
        confirm_delivery: "Din ordre er bekræftet.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garanti for varernes originalitet",
      return: "Vend tilbage",
      return_item: "Returnér vare",
      customized: "Tilpasset",
      waiting_confirm: "Venter på, at sælgeren bekræfter denne vare",
      returnable_until: "Kan returneres til og med {date}",
      return_requested: "Retur anmodet",
      view_request: "Se anmodning",
      table: {
        product: "produktnavn",
        count: "Tælle",
        unit_price: "Pris per stk",
        total_price: "Total pris",
        discount: "Rabat",
        final_price: "Endelig pris",
        returned: "Vendt tilbage",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Vend tilbage",
    count_input: "Antal returnerede varer",
    count_input_message: "Hvor mange varer returnerer du?",
    reason_input: "Årsag til returnering",
    reason_input_message: "Vælg årsagen til at returnere denne vare.",
    note_input: "Beskrivelse",
    note_input_hint: "Beskriv årsagen til returneringen..",
    note_input_message:
      "Beskriv årsagen til at returnere denne vare, hvis det er nødvendigt.",
    media_message:
      "Du kan uploade billede, lyd eller video af produktet her for at få bedre support til information om produktstatus. Valg af filen vil automatisk sende og bekræfte.",
    video: "Video",
    voice: "Stemme",
    add_action: "Send returanmodning",
    notifications: "Din returanmodning er blevet registreret.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Bestille",
    info: {
      title: "Købt virtuelt produkt",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Mine personlige oplysninger",
    name: "Navn",
    email: "E-mail",
    tel: "Tlf",
    identity: "Godkendelse",
    success_kyc: "Verificeret KYC",
    no_kyc: "Ingen KYC",
    club: "Brugerniveau",
    subscription: "Nyhedsabonnement",
    leave_shop: "Forlad denne butik og fjern alle kundeniveauer",
    leave_shop_action: "Forlad butikken",
    edit_personal_info: "Rediger personlige oplysninger",
    leave_dialog: {
      title: "Forlad butikken",
      message:
        "Afmeldelse af denne butik vil ikke slette dine ordreoplysninger og registreringer.",
      action: "Forlade",
    },
    notifications: {
      leave_success: "Forlad butikken",
    },
    club_table: {
      discount: "Rabat",
      limit: "Begrænse",
      currency: "betalingsmiddel",
      free_shipping: "Gratis fragt",
    },

    my_profile: {
      title: "Min profil",
      subtitle: "Dette er mine kundeprofiloplysninger for butikken.",
      edit_action: "Rediger profil"
    },
    subscribe_status: {
      subscribed: "Jeg abonnerer på at modtage de seneste nyheder og kampagner via e-mail.",
      unsubscribed: "Jeg abonnerer ikke på at modtage nyheder eller kampagner via e-mail."
    },
    my_club: {
      subtitle: "Mit klubniveau og dets fordele."
    },
    kyc: {
      subtitle: "Dette er mine globale identifikationsoplysninger."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Forudbetaling ved reservation",
    deposit_preview: {
      now: "Forudbetaling nu",
      confirms: "Sælger bekræfter",
      manual: "Ingen automatisk hævning",
      later: "Betal efter bekræftelse",
      note: "Forudbetalingen trækkes fra det samlede beløb. Betal resten på din ordreside.",
      refunds: "Tilbagebetaling af forskud",
      rate: "{percent} % af din forudbetaling",
      kept: "Sælger beholder",
    },
    service_balance: "Restbeløb efter sælgerens bekræftelse",
    service_cancel_refund: "Refusion ved afbestilling",
    service_no_show_refund: "Refusion ved udeblivelse",
    service_other_refund: "Alle andre betalinger refunderes fuldt ud.",
    service_deposit_separate: "Bestil tjenester med forudbetaling separat.",
    vendor_service_contact_notice: "De sælgere, der håndterer denne ordre, kan se din e-mailadresse og det navn eller telefonnummer, du angiver.",
    order_summary: "Ordreoversigt",
    bill_unavailable: "Vi kunne ikke beregne din total.",
    retry_bill: "Prøv igen",
    title: "Indkøbskurv",
    total_price: "Total beløb",
    shipping: "Forsendelsesomkostninger",
    free_shipping: "Gratis fragt",
    shipping_not_pay: "Ikke inkluderet",
    total_discount: "Samlet rabat",
    customer_club: "Klientklubmedlem",
    customer_club_discount: "Medlemsrabat",
    final_price: "Endelig betaling",
    lead_time: "Forberedelsestid",
    lead_time_unit: "Time",
    receive_time: "Foretrukken leveringstid",
    select_time: "Vælg Leveringstid",
    no_select_time: "Så hurtigt som muligt",
    transportation_type: "Forsendelsestype",
    days_input: "Leveringsdage",
    days_input_label: "Dage",
    days_input_no_data: "Vælg mindst én dag",
    time_input: "Leveringstid",
    time_input_label: "Levering kl",
    time_input_label_no_data: "Vælg mindst ét tidsinterval",
    support_cod: "Kontant ved levering",
    not_support_cod: "Kan ikke betale lokalt!",
    final_confirm_action: "Endelig ordrebekræftelse",
    pay_and_complete_action: "Betal nu",
    pre_confirm_service: "Indsend anmodning",
    cross_selling_discount: "Samlingsrabat",

    errors: {
      no_address: "Vælg den adresse, du vil have din ordre sendt til.",
      no_phone: "Indtast et kontaktnummer for at koordinere varemodtagelsen.",
      select_billing_country: "Vælg dit faktureringsland",
      select_billing_state: "Vælg din skatteregion",
    },
    same_billing_address: "Faktureringsoplysninger samme som modtageroplysninger",
    invoice_recipient: "Fakturamodtager",
    same_billing_address_desc:
      "Faktureringsadressen er den samme som forsendelsesadressen.",
    custom_billing_info: "Forskellige faktureringsoplysninger",
    custom_billing_info_desc:
      "Du kan indtaste dit SKAT-nummer og angive en anden adresse til fakturering.",
    basket_empty: "Kurven er tom",
    browse_products: "Fortsæt med at handle",
    extra_shipping_count: "Du modtager {count} pakker.",
    select_location_error:
      "Find modtagelsesstedet for forsendelsen på kortet, og klik på indikatoren i midten af kortet for at bestemme modtagerens nøjagtige adresse.",

    billing_business_desc: "Det er en virksomhedskonto med et SKAT-nummer.",
    billing_personal_desc: "Det er en personlig konto.",
    business_vat: {
      enter_details: "Indtast faktureringsoplysninger",
      street_address: "Gadeadresse",
      number_hint: "Medtag landepræfikset til EU-momsverifikation.",
      verification_details:
        "Ved verifikation sendes dit momsnummer og dine virksomhedsoplysninger til EU's system til udveksling af momsoplysninger (VIES).",
      verify: "Verificér momsnummer",
      complete_details: "Indtast dit registrerede virksomhedsnavn og din fulde faktureringsadresse for at verificere.",
      verified: "Momsnummer og virksomhedsoplysninger er verificeret. Almindelige momsregler gælder for denne ordre.",
      reverse_charge: "Moms verificeret. Omvendt betalingspligt gælder for berettigede varer i denne ordre.",
      invalid: "Momsnummeret kunne ikke valideres. Kontrollér nummeret og landet. Almindelige momsregler gælder.",
      unavailable: "Momsverifikation er midlertidigt utilgængelig. Almindelige momsregler gælder.",
      identity_unconfirmed: "VIES kunne ikke bekræfte disse virksomhedsoplysninger. Kontrollér dit registrerede navn og din adresse. Almindelige momsregler gælder.",
      not_eligible: "Denne ordre er ikke omfattet af EU-momsverifikation. Almindelige momsregler gælder.",
      save_failed: "Dine ændringer af faktureringsoplysningerne kunne ikke gemmes.",
      retry_save: "Prøv at gemme igen",
    },
    removed_items: {
      title: "Ikke med i denne ordre",
      hint: "Du kan stadig købe resten af din kurv. Hvis din placering eller adresse er forkert, kan du rette den, så kommer varen tilbage i kurven.",
    },

    no_billing_title: "Ingen fakturering",
    no_billing_desc: "Lad faktureringsadressen være tom.",

    can_pay_cod_message:"Du kan betale for denne ordre kontant ved levering.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Time",
    count_input: "Tælle",
    edit_add_ons: "Rediger tilvalg",

    price_changed: "Prisen har ændret sig. ny pris:",
    offer: "Få {count}x vare med {percent} % i rabat",
    offer_free: "Få {count}x gratis",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Mine adresser",
    subtitle:"Se dine gemte adresser her, og tilføj nemt en ny.",
    new_action: "Ny adresse",
    receiver: "Modtager",
    address: "Adresse",
    building_no: "bygningsnummer",
    building_unit: "enhed",
    postcode: "Postnummer",
    tel: "Tlf",
    description: "Bemærk",

    map: {
      title: "Mine adresser",
      confirm: "Adresseregistrering",
      address_type: "Adresse",
      receptor_type: "Modtager",
    },
    add_dialog: {
      title: "Nyt adressenavn",
      message: "Indtast en titel for en ny adresse.",
      address_name_input: "Adresse (påkrævet)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Returanmodninger",
    subtitle:"Se dine returanmodninger her. For varer med en returpolitik kan du indsende en returanmodning på ordresiden.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Ønskeliste",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Mine kommentarer",
    first_post: "Første indlæg",
    last_edit: "Sidste redigering",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Mine gavekort",
    add_action: "Tilføj kort",
    add_card_dialog: {
      title: "Tilføj gavekort",
      message:
        "Indtast kortnummeret og sikkerhedskoden. Et gavekort vil blive tilføjet til din konto.",
      card_number_input: "Kortnummer",
      info: "Bemærk: Ved køb i butikken får du vist muligheden for at betale med gavekort. Ved at vælge denne mulighed vil beløbet for din genopladningssaldo blive trukket fra ordrebeløbet.",
      add_action: "Kortregistrering",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Sammenlign produkt",
    action_button: "Sammenligne",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Ingen produkter blev tilføjet til sammenligningslisten.",
      price: "Pris",
      type: "Type",
      brand: "Mærke",
      warranty: "Garanti",
      variants_comparison: "Sammenlign produktvarianter",
      spec: "Tekniske specifikationer",
      pros: "Fordele",
      cons: "Ulemper",
      user_review: "Brugerkommentarer",
      rating: "Bedømmelse",
      rating_count: "Antal anmeldelser",
      info: "Du kan dele denne produktsammenligningstabel med dine venner ved at sende følgende link, eller få adgang til den senere ved at gemme dette link.",
      copy_action: "Kopiér sammenligningslink",
      check_list: ["Ja", "Har"],
      cross_list: ["Ingen", "Har ikke"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Kun originaler",
    only_has_discount: "Kun nedsat",
    price_range: "Prisklasse",
    brands: "Mærke",
    main_shop_page: "Butiks hovedside",
    home: "Hjem",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Kære {user}, du har købt dette produkt. Hvad synes du om dette produkt?",
    notification: {
      title: "Tillykke",
      message: "Din kommentar er blevet optaget.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blog",
    add_new_blog: "Ny blog",
    popular: "Populær",
    topics: "Emner",
    suggestions: "Forslag",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Om os",
    terms: "Vilkår for brug",
    privacy: "Fortrolighedspolitik",
    contact_us: "Kontakt os",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Kontakt os formular",
    name: "Navn",
    email: "E-mail",
    phone: "telefon",
    message: "Besked",
    notifications: {
      success: "Din besked er blevet sendt.",
    },
    submitted_title: "Tak fordi du henvendte dig til os!",
    submitted_message:
      "Vi sætter pris på din tid til at kontakte os. Din besked er modtaget, og vores team gennemgår den i øjeblikket. Vi vil svare så hurtigt som muligt, og vi takker for din tålmodighed i denne periode. Din interesse og feedback er vigtig for os, og vi er forpligtet til at give dig den bedst mulige support.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Chat med os",
    close: "Luk chatten",
    write: "Skriv en besked",
    photo: "Tilføj et foto",
    photo_sign_in: "Log ind for at tilføje et foto",
    photo_invalid: "Vælg et PNG-, JPEG- eller WebP-foto på højst 5 MB.",
    photo_label: "Foto",
    remove_photo: "Fjern foto",
    emoji: "Emoji",
    hello: "Hej {name},",
    hello_guest: "Hej,",
    help: "hvordan kan vi hjælpe?",
    open: "Åbent nu",
    open_until: "Åbent nu, til {time}",
    closed: "Lukket nu",
    closed_until: "Lukket, åbner igen {time}",
    back_at: "Tilbage {time}",
    day_time: "{day} kl. {time}",
    answer_minutes: "Svarer som regel inden for få minutter",
    answer_hours: "Svarer som regel inden for en time | Svarer som regel inden for {count} timer",
    answer_days: "Svarer som regel inden for en dag | Svarer som regel inden for {count} dage",
    answer_morning: "Vi svarer i løbet af morgenen",
    answer_open: "Vi svarer, når vi åbner igen",
    team: "{names} svarer her | {names} svarer her",
    answered: "{name} har svaret dig",
    typing: "Skriver…",
    from: "{name} fra {shop}",
    about: "Om {name}",
    this_product: "Dette produkt",
    order: "Ordre {code}",
    quick: "Hurtige svar",
    conversations: "Dine samtaler",
    sign_in: "Log ind",
    sign_in_help: "Se dine samtaler og ordrer",
    fresh: "Ny samtale",
    start: "Start en ny samtale",
    end: "Afslut samtale",
    ended: "Samtale afsluttet: {day}",
    rate: "Hvordan klarede vi det?",
    rate_help: "{name} og teamet kan se din vurdering.",
    rate_help_team: "Vores team kan se din vurdering.",
    thanks: "Tak!",
    rate_1: "Dårligt",
    rate_2: "Ikke så godt",
    rate_3: "Okay",
    rate_4: "Godt",
    rate_5: "Super",
    where: "Hvor skal vi svare?",
    where_help: "Vores svar kommer her og på e-mail.",
    name: "Dit navn",
    send_message: "Send besked",
    sent_title: "Besked sendt",
    away: "Vi har lukket nu. Vores svar kommer også på e-mail.",
    away_until: "Vi har lukket nu og åbner igen {time}. Vores svar kommer også på e-mail.",
    sent: "Sendt",
    not_sent: "Ikke sendt",
    retry: "Prøv igen",
    copy_code: "Kopiér kode",
    off: "rabat",
    use_in_cart: "Brug i kurven",
    used: "Brugt i din kurv",
    cart_empty: "Læg først en vare i kurven, og brug så koden.",
    from_price: "Fra {price}",
    up_to: "Op til {price}",
    until: "til {date}",
    gift_card: "Gavekort",
    gift_added: "Føjet til din konto",
    gift_cards: "Se mine gavekort",
    in_cart: "I din kurv",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Betalingsbekræftelse",
      payment_success: "Betaling gennemført.",
      buy_title: "Købe",
      pay_by_giftcards: "Din ordre blev betalt med et gavekort.",
      free_order: "Din ordre er gratis.",
      pay_by_cod: "Din ordre er tilføjet som efterkrav.",
      pay_by_dir:
        "Din ordre er blevet tilføjet. Nu kan du betale med direkte pengeoverførsel og derefter uploade betalingskvitteringen på ordresiden.",
      pay_title: "Betaling",
      qr_code_payment: "Betalings QR-kodeadresse er oprettet.",
      connecting_to_online_gateway: "Tilslutning til online betalingsgateway.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Forblev til begyndelsen",
    title_between_start_end: "Forblev til slutningen",
    title_after_end: "Færdig",
    title_no_start_end: "Uden tidsrum!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Du kan modtage én gave pr. ordre.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Vælg kupon",
    coupon_code: "Kuponkode",
    add_coupon: "Tilføj kupon",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Avocadoformen er ikke aktiveret!",
    last_update: "Sidste ændring:",
    step1:
      "1. Indtast navn og detaljer for det produkt, du vil bestille, og klik på knappen Tilføj.",
    title_plc: "Indtast navnet på produktet.",
    description_plc: "Har du flere produktbeskrivelser?",
    link_plc: "Har du et link til produktet?",
    image: "Produktbillede",
    image_msg: "Du kan sende produktbilledet, hvis det er nødvendigt.",
    add_item: "Tilføj element",
    items_list: "Liste over efterspurgte produkter",
    currency_msg: "Du skal betale beløbet for denne ordre med denne valuta.",
    step2:
      "2. Når du har tilføjet alle de ønskede varer, skal du klikke på knappen for anmodning om ordregennemgang. På dette tidspunkt vil vi gennemgå ordren og give dig besked om prisen. Ved at klikke på dette link vil du kunne se pris og betalingslink.",
    order_action: "Ordreregistrering",
    show_all: "Vis alt",
    show_accepted: "Vis bekræftede elementer",
    last_orders: "Liste over dine seneste ordrer",
    pending_status: "Under gennemsyn",
    check_now: "Tjek rækkefølgen",
    add_new_order: "Lav ny ordre",
    pay_online: "Betal online",
    pricing_not_completed_message:
      "Din ordre bliver gennemgået. Din ordre vil snart blive gennemgået og prissat, og du vil være i stand til at betale ordren.",

    select_address_message:
      "Indtast venligst din adresse, og så kan du afgive ordren.",

    delete_item_dialog: {
      title: "Fjern varen fra indkøbskurven",
      message: "Vil du slette denne vare fra indkøbskurven?",
      action: "Ja, slet",
    },

    notifications: {
      order_success: "Din ordre blev afgivet.",
      delete_success: "Varen er slettet.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Ordreoprettelse",
    message:
      "Opret listen over produkter, du ønsker at købe, ved at scanne produktkoden.",

    currency_msg: "Den valuta du vil betale med.",
    order_action: "Betaling",
    add_new_order: "Ny ordre",
    continue_order: "Fortsæt bestilling",

    delete_item_dialog: {
      title: "Fjern varen fra indkøbskurven",
      message: "Vil du slette denne vare fra indkøbskurven?",
      action: "Ja, slet",
    },
    notifications: {
      order_success: "Din ordre blev afgivet.",
      delete_success: "Varen er slettet.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Upload billede af betalingskvitteringen.",
    upload_payment_receipt_done:
      "✔ Du har allerede uploadet kvitteringsbilledet, vent på vores godkendelse. Hvis du har brug for at ændre, kan du erstatte det forrige billede med et nyt.",
    public_form_title: "Kontooplysninger til pengeoverførsel",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "To-do liste",
      message: "Angiv titlerne på det arbejde, du vil udføre, og lad køberen vide, hvor langt det er nået.",
    },
    booking: {
      title: "Booking / Reservation",
      message: "Denne ordre vil blive behandlet på et angivet tidspunkt, kunden har valgt den ønskede periode, hvis du ønsker at foretage ændringer i den valgte periode, så giv besked til kunden.",

      selected_checkin: "Valgt check-in af kunde",
      selected_checkout: "Udvalgt udtjekning af kunde",
      change_days_question:
        "Skal du ændre i løbet af de kundevalgte dage?",
      show_calendar: "Vis ordrekalender",
    },
    pricing: {
      title: "Prissætning",
      message: "Hvor meget tager du for denne service?",
    },
    subscription: {
      title: "Abonnement",
      message:
        "Du kan vælge abonnementsperiode ved at købe denne service på daglig basis. Fortæl køberen, hvis du vil ændre de standardværdier, du allerede har indtastet.",
      duration: "Abonnementsperiode",
    },
    charge: {
      title: "Oplade",
      message:
        "Du har angivet et gebyr for denne vare. Du kan ændre debiteringsbeløbet for den vare, kunden har købt.",
      charge: "Oplade",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Venter på at tjekke adgang...",
    no_access_message:
      "Du har desværre ikke adgang til vores butik.<br/> Kontakt os venligst.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Del ordre",
    title: "Del denne ordre med andre.",
    message:
      "Det er et sikkert link, del det kun med dem du kender. Alle med dette link kan duplikere din ordre og se den valgte adresse. Den vil indeholde oplysninger om din nuværende indkøbskurv.",
    valid_period: "Dette link udløber efter 48 timer.",
    import_order_action: "Importordre",
    retrieve_dialog_title: "Hent ekstern ordre",
    address_included: "Del kurv varer + adresse",
    address_excluded: "Del kun kurvevarer",
    shared_cart_title: "Din delte kurv",
    shared_cart_help: "Gennemgå disse produkter, og læg dem i din kurv, når du er klar.",
    shared_cart_quantity: "Antal: {count}",
    shared_cart_action: "Læg i min kurv",
    shared_cart_added: "Varerne er lagt i din kurv",
    shared_cart_add_failed: "Varerne kunne ikke tilføjes. Prøv igen.",
    shared_cart_unavailable: "Dette kurvlink er ikke tilgængeligt. Bed butikken om at sende dig et nyt link.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Priser",
    inventory: "Beholdning",
    discount: "Rabat",
  },

  rating: {
    product_rating_message:
      "Dette produkt har modtaget en vurdering på {rate} ud af 5 stjerner og bedømt af {rate_count} personer.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Udforske!",
      same_tags_subtitle: "Find mere bemærkelsesværdige relaterede genstande.",
      same_category_subtitle: "Find flere bemærkelsesværdige varer i denne kategori.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Bestil {product} med",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Se butik for {vendor}",
  },

  login: {
    welcome: "Velkommen",
  },


};
