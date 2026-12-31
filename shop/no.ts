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
    buy_in_store: "Kjøp i butikken",
    buy_handoff: "Gå videre til butikken for å fullføre kjøpet.",
    open_image: "Åpne produktbilde",
    select_media: "Velg media {number}",
    previous_media: "Forrige media",
    next_media: "Neste media",
    price_unavailable: "Pris ikke tilgjengelig",
    price_unavailable_help: "Prisen for dette valget er ikke tilgjengelig. Åpne butikken for å se gjeldende pris.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Svært dårlig", "Dårlig", "Normal", "God", "Utmerket"],

  /** @see SFooterSection **/
  footer: {
    map: "Kart",
    email: "E-post",
    phone: "Telefon",
    address: "Adresse",

    copyright:
      "Bruk av innhold kun til ikke-kommersielle formål og med referanse til kilden (lenke med {shop_title}). Alle rettigheter forbeholdt {shop_title}.",
    powered_by: "Drevet av",
    privacy: "Personvernerklæring",
    term_of_use: "Vilkår for bruk",
    shop_app_setting: "Butikkinnstilling og GDPR",

    dialog_setting: {
      title: "Innstilling for butikkapplikasjoner",
      app_list: "Liste over applikasjoner",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Utsolgt",
    review_unit: "Anmeldelse",
    not_original: "Ikke original",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filter",
    native: {
      title: "Søknadspålogging",
      message:
        "Denne appen krever tilgang til butikkkontoinformasjonen din. Dette inkluderer tilgang til navn, kontaktnummer, adresse, e-post, bestillingshistorikk, bestilling og å legge ut kommentarer på denne butikken.",
      message_bold:
        "Sørg for å bruke den offisielle butikkappen for å gå inn i denne butikken.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Sorter etter",
    title_small: "Sorter etter..",
    nothing: "Ingenting",
    most_views: "De fleste utsiktene",
    most_likes: "Mest populær",
    most_recent: "Nyeste",
    most_sell: "Bestselger",
    cheapest: "Billigst",
    most_expensive: "Dyrest",
    only_available: "Tilgjengelig",
    view_mode: {
      normal: "Normal",
      grid: "Nett",
      list: "Liste",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Forfalskning",
    action: "Auksjon",
    compare_limit: "Begrensning på 10 varer",
    compare_add: "Legg til for å sammenligne",
    compare_be_in_list: "I sammenligningslisten",

    type: "Type",
    brand: "Merke",
    category: "Kategori",
    discount: "Rabatt",
    track_price: "Sporpris",
    waiting_for_auction: "Venter du på auksjonen?",
    inform_auction: "Fortell meg om auksjon",
    return_in_days: "{days} dagers garantiretur",
    support24h7: "Støtte 24 timer 7 dager",
    support_normal: "Arbeidstidsstøtte",
    original_guarantee: "Ekthetsgaranti",
    cod_payment: "Postoppkravsstøtte",

    pros: "Fordeler",
    cons: "Ulemper",

    external_link: "Les mer",
    notifications: {
      congratulation: "Gratulerer",
      waiting_list_add_success:
        "Vi vil varsle deg når dette produktet er auksjonert.",
      waiting_list_delete_success: "Du gikk ut av auksjonens venteliste.",
    },

    offer_message: "Kjøp {min_quantity} Få {percent} % rabatt for disse varene",
    up_to: "Opptil {per_order}x per bestilling",
    get_free: "FÅ GRATIS",
    get_off: "FÅ {percent} % RABATT",
    select_a_vendor_message: "Velg en leverandør.",
    product_description_header: "Vi introduserer {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Fakturert mengde · {count} {unit}",
    estimated_total: "Estimert totalbeløp",
    enter_area: "Angi bredde og lengde",
    enter_volume: "Angi bredde, lengde og høyde",
    check_dimensions: "Kontroller de markerte målene",
    minimum_size: "Minste fakturerte mengde · {count} {unit}",
    invalid_dimension: "Angi {range} {unit}",
    min_dimension: "Minst {min} {unit}",
    max_dimension: "Høyst {max} {unit}",
    size_unavailable: "Denne størrelsen er utenfor tilgjengelig mengde. Kontroller målene.",
    update_size: "Oppdater størrelse i handlekurven",
    waiting_for_availability: "Venter på tilgjengelighet",
    inform_me_when_available: "Venter du på dette?",
    pay_buy: "Betal og kjøp",
    quantity: "Telle",
    quantity_in_basket: "Varer i handlekurven",
    count_unit: "x",
    remove: "Ta vekk",
    add_to_basket: "Legg i handlekurv",
    buy: "Kjøpe",
    subscribe_now: "Abonner nå",
    unsubscribe: "Avslutte abonnementet",
    select_a_subscription_plan: "Velg en plan først!",
    manage_subscriptions: "Administrer abonnementer",
    notifications: {
      inform_add_success: "Vi gir deg beskjed når den er tilgjengelig.",
      inform_remove_success: "Du er fjernet fra ventelisten.",
    },
    zip_pin_input: "Postnummer / PIN",
    zip_pin_not_available_msg: "Ikke tilgjengelig på dette stedet!",
    zip_pin_placeholder: "Velg postnummer/PIN-kode...",
    sales_location: "Hvor handler du fra?",
    sales_location_country: "Land",
    sales_location_state: "Delstat eller region",
    sales_location_postal: "Postnummer",
    sales_location_use: "Bruk denne plasseringen",
    sales_location_saved: "Plassering valgt",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Anmeldelse",
    spec: "Spes",
    comments: "Kommentarer",
    price: "Pris",
    rate: "Vurdere",
    comment: "Kommentar",
    warranty: "Garanti",
    return_policy: "Returpolicy",
    guide: "Veiledning",
    shipping: "Frakt",
    related_products_title: "Relaterte produkter",
    related_categories_title: "Oppdag i samlinger",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Bestillingshistorikk",
      profile: "Min profil",
      favorites: "Favorittartikler",
      gift_cards: "Gavekort",
      return_requests: "Returnerte bestillinger",
      basket: "Handlevogn",
    },
    user_menu: {
      my_shops: "Mine butikker",
      go_to_admin: "Administrer {shop_name}",
      exit_from: "Logg ut {shop_name}",
      logout_failed: "Kunne ikke logge ut. Prøv igjen.",
      chips: "{chips} Sjetonger",
    },
    login_to_shop: "Logg inn i butikken",
    login_to_shop_short: "Logg Inn",
    item_in_basket_message: "{count} Denne varen er i handlekurven din.",
    search_title: "Søk i butikken {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Handlevogn",
    basket_is_empty: "Vognen din er tom.",
    total_price: "Totalt",
    view_basket: "Din handlekurv",
    more: "Mer ...",
    accept_and_pay: "Sjekk ut",
    items: "Vare(r)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Avvist",
    table: {
      code: "Bestillingskode",
      reserved: "Dato",
      delivery_state: "Leveringsstatus",
      price: "Totalpris",
      status: "Betalingsstatus",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Bestillingskode",
      items: "Varer",
      reserved: "Dato",
      delivery_state: "Siste status",
      price: "Totalpris",
      status: "Betalingsstatus",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Gavekort",
      comments: "Kommentarer",
      favorites: "Favoritter",
      return_requests: "Returnerer",
      addresses: "Adresser",
      profile: "profil",
      orders: "Ordrene",
      wallets: "Lommebøker",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Mine lommebøker",
    subtitle: "Hvis du er kvalifisert og et cashback-program er aktivt, blir en del av bestillingen din kreditert lommeboken din. Du kan bruke disse midlene ved neste kjøp."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Min lommeboksaldo",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Rekkefølge",

    hero: {
      placed: "Bestilt {date}",
      items: "{count} vare | {count} varer",
      track: "Spor pakken",
      cancel_countdown: "Tid igjen før bestillingen kanselleres:",
      pay: { title: "Fullfør betalingen", lead: "Bestillingen din er lagret. Betal nå, så sender vi den til selgeren." },
      review: { title: "Bestilling mottatt", lead: "Selgeren går gjennom bestillingen din og bekrefter den snart." },
      confirmed: { title: "Bestilling bekreftet", lead: "Selgeren har bekreftet bestillingen din og begynner å klargjøre den." },
      preparing: { title: "Bestillingen din klargjøres", lead: "Selgeren gjør bestillingen din klar." },
      sent: { title: "På vei til deg", lead: "Bestillingen din er sendt. Følg den med sporingsinformasjonen nedenfor." },
      pickup: { title: "Klar til henting", lead: "Bestillingen din venter på deg på hentestedet." },
      pickup_action: "Henteinformasjon",
      delivered: {
        title: "Levert",
        lead: "Bestillingen din er fullført. Takk for handelen.",
        lead_dated: "Bestillingen din ble levert {date}.",
        lead_return: "Returberettigede varer kan returneres til og med {date}.",
      },
      cancelled: { title: "Bestilling kansellert", lead: "Denne bestillingen ble kansellert." },
    },

    credit_notes: {
      title: "Kreditnotaer",
      invoice: "Opprinnelig faktura",
      issued: "Utstedt {date}",
      full: "Full refusjon",
      partial: "Delvis refusjon",
      preview: "Vis PDF",
      preview_named: "Vis PDF for kreditnota {number}",
      download: "Last ned PDF",
      download_named: "Last ned PDF for kreditnota {number}",
      unavailable: "Kreditnotaene kunne ikke lastes inn.",
      denied: "Kreditnotaer er ikke tilgjengelige med denne ordretilgangen.",
      pdf_unavailable: "Denne PDF-en kunne ikke åpnes. Prøv igjen.",
      retry: "Prøv igjen",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "innbetaling",
      payment_waiting: "venter på betaling",
      payment_completed: "Betalt",
      table: {
        title: "Tittel",
        amount: "Beløp",
        description: "Beskrivelse",
      },
      total_payment: "Beløpet betalt",
      discount: "Rabatt",
      discount_code: "Rabattkode",
      delivery_fee: "Frakt kostnad",
      delivery_fee_after: "Ingen levering betalt",

      total_price: "Totalpris for varer",
      total_items_discount: "Varer rabatt",
      total_price_after_offers: "Totalt etter søknad om tilbud",
      total_order_price_before_tax: "Totalpris før skatt",

      buyer_payment: "Kjøpers betalingsbeløp",

      payment_is_in_require_capture_message:
        "Vi har mottatt betalingen din, men den er ikke trukket ennå.",
      settle_the_earlier_bill_first: "Gjør opp den tidligere regningen først!",
      total: "Totalt",
      invoice_pdf: "Last ned faktura (PDF)",
      details: "Betalingsdetaljer",
      subscribed: "Abonnement aktivt",
      unsubscribed: "Abonnement avsluttet",
      not_paid_yet: "Ikke betalt ennå",
      cash_review_pending: "Kontantbetalingen kontrolleres",
      by_subscription: "Via abonnement",
      portal: "Administrer abonnement",
      portal_note: "Betalingshistorikk, nåværende planer og lagrede betalingsmåter.",
    },
    billing: {
      title: "Fakturaopplysninger",
      tax_id: "Skatte-ID",
    },
    chat: {
      empty: "Spørsmål om denne bestillingen? Send selgeren en melding her.",
      placeholder: "Skriv en melding til selgeren",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Kunden møtte ikke opp",
      your_timezone: "Din tidssone",
      provider_time: "Leverandørens tid",
      add_to_calendar: "Legg til i kalenderen",
      appointment_reminder: "Send meg en e-post én time før avtalen",
      title: "Tjenestefremdrift",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Returforespørsler",
    },
    files: {
      scan_note: "Skann nedlastede filer med antivirusprogrammet ditt før du åpner dem.",
      count: "{count} fil | {count} filer",
      contact: "Kontakt butikken",
      paused: "Nedlastinger er satt på pause.",
      paused_until: "Nedlastinger er satt på pause til {date}.",
      paused_note: "Filen din er trygg, og bestillingen blir værende på kontoen din. Kontakt butikken.",
      paused_until_note: "Butikkens nedlastinger er brukt opp for øyeblikket. Filen din er trygg, og bestillingen blir værende på kontoen din. Kontakt butikken hvis du trenger en fil tidligere.",
      paused_list_note: "Kontakt butikken hvis du trenger en fil tidligere.",
      gone: "Denne filen er ikke lenger tilgjengelig.",
      gone_note: "Kontakt butikken. Bestillingen og kvitteringen blir værende på kontoen din.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Angrerett",
      withdrawn: "Denne bestillingen er angret.",
      until: "Du kan angre denne bestillingen til og med {date}.",
      expired: "Angrefristen for denne bestillingen har utløpt.",
      expired_on: "Angrefristen for denne bestillingen utløp {date}.",
      no_auto_refund:
        "Automatisk refusjon støttes ikke for denne betalingsmåten. Kontakt selgeren.",
      action: "Angre bestilling",
      confirm_title: "Bekreft angring av bestillingen",
      confirm_message:
        "Dette ber om full automatisk refusjon av det betalte beløpet. Hvis bestillingen ikke er sendt, kanselleres den automatisk.",
      confirm_check:
        "Jeg bekrefter at jeg vil angre denne bestillingen og be om full refusjon.",
      confirm_action: "Bekreft angring",
      submitted: "Angringen av bestillingen er sendt inn.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Leveranse",
      subtitle: "Kjøperinformasjon",
      confirm_received_action: "Bekreft produktkvittering",
      confirm_received_info:
        "Klikk på bekreftelsesknappen hvis du mottok bestillingen. Ved behov vil du kunne sende inn en henvisning hvis du mottar bekreftelse.",
      confirm_title: "Har du fått bestillingen?",
      confirm_pickup_title: "Har du hentet bestillingen?",
      confirm_auto: "Ellers fullføres den automatisk {when}.",
      Recipient: "Mottaker",
      bill: "Faktura",
      name: "Navn",
      tel: "Telefon",
      email: "E-post",
      country: "Land",
      state: "Stat",
      city: "By",
      address: "Adresse",
      building_no: "Husnummer",
      unit_no: "Enhetsnummer",
      postal_code: "postnummer",
      description: "Beskrivelse",
      order_delivered: "Bestillingen er levert.",
      delivery_time: "Leveringstid",
      tracking_code: "Sporingskode",
      tracking_url: "Sporingsurl",
      copy: "Kopier",
      copied: "Kopiert",
      track_carrier: "Spor på transportørens nettsted",
      delivered_on: "Levert {date}.",
      picked_up_on: "Hentet {date}.",
      cancelled_before_ship:
        "Denne bestillingen ble kansellert før den ble sendt. Ingenting blir levert.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Forsendelsesoppdateringer",
        pickup_title: "Henteoppdateringer",
        carrier: "Sendt med",
        service: "Frakttjeneste",
        courier: "Butikkens bud",
        store: "Levering fra butikken",
        call_courier: "Ring budet",
        waiting: "Sporingsoppdateringer vises her når bestillingen er sendt.",
        waiting_pickup:
          "Her ser du når bestillingen din er klar til henting.",
        placed: "Bestilling lagt inn",
        scheduled: "Henting av transportør planlagt",
        sent_service: "Overlevert til {carrier}",
        sent_courier: "Overlevert til budet",
        sent_store: "Sendt av {seller}",
        ready: "Klar til henting",
        ready_note: "Bestillingen din venter på deg på hentestedet.",
        transit: "Under transport",
        transit_service:
          "{carrier} frakter pakken din. Nye skanninger fra transportøren vises her.",
        transit_courier: "{carrier} er på vei med bestillingen din.",
        transit_store:
          "{seller} leverer denne bestillingen selv. Denne metoden har ikke sanntidssporing.",
        scan: "Oppdatering fra transportøren",
        cod_paid: "Betaling mottatt ved levering",
        delivered: "Levert",
        delivered_note: "Overlevert til mottakeren",
        picked_up: "Hentet",
        picked_up_note: "Hentet på hentestedet",
        returned: "Returnert til selgeren",
        returned_note: "Pakken ble sendt tilbake og nådde ikke frem til deg.",
        canceled: "Forsendelse kansellert",
        canceled_note: "Selgeren eller transportøren kansellerte denne forsendelsen.",
        next_delivery: "Levering",
        next_pickup: "Henting",
      },

      notifications: {
        confirm_delivery: "Bestillingen din er bekreftet.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garanti for originalitet av varer",
      return: "Komme tilbake",
      return_item: "Returner vare",
      customized: "Tilpasset",
      waiting_confirm: "Venter på at selgeren bekrefter denne varen",
      returnable_until: "Kan returneres til og med {date}",
      return_requested: "Retur forespurt",
      view_request: "Vis forespørsel",
      table: {
        product: "Produktnavn",
        count: "Telle",
        unit_price: "Enhetspris",
        total_price: "Totalpris",
        discount: "Rabatt",
        final_price: "Siste pris",
        returned: "Returnert",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Komme tilbake",
    count_input: "Antall returnerte varer",
    count_input_message: "Hvor mange varer returnerer du?",
    reason_input: "Årsak til retur",
    reason_input_message: "Velg årsaken til å returnere denne varen.",
    note_input: "Beskrivelse",
    note_input_hint: "Beskriv årsaken til returen..",
    note_input_message:
      "Beskriv årsaken til å returnere denne varen hvis nødvendig.",
    media_message:
      "Du kan laste opp bilde, lyd eller video av produktet her for å få bedre støtte for informasjon om produktstatus. Hvis du velger filen, sendes og bekreftes automatisk.",
    video: "Video",
    voice: "Stemme",
    add_action: "Send returforespørsel",
    notifications: "Din returforespørsel er registrert.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Rekkefølge",
    info: {
      title: "Kjøpt virtuelt produkt",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Mine personlige opplysninger",
    name: "Navn",
    email: "E-post",
    tel: "Tlf",
    identity: "Autentisering",
    success_kyc: "Verifisert KYC",
    no_kyc: "Ingen KYC",
    club: "Brukernivå",
    subscription: "Nyhetsabonnement",
    leave_shop: "Forlat denne butikken og fjern alle kundenivåer",
    leave_shop_action: "Forlat butikken",
    edit_personal_info: "Rediger personlig informasjon",
    leave_dialog: {
      title: "Forlat butikken",
      message:
        "Hvis du avslutter abonnementet på denne butikken, slettes ikke bestillingsinformasjonen og registreringene dine.",
      action: "Permisjon",
    },
    notifications: {
      leave_success: "Forlat butikken",
    },
    club_table: {
      discount: "Rabatt",
      limit: "Grense",
      currency: "Valuta",
      free_shipping: "Gratis frakt",
    },

    my_profile: {
      title: "Min profil",
      subtitle: "Dette er kundeprofilinformasjonen min for butikken.",
      edit_action: "Rediger profil"
    },
    subscribe_status: {
      subscribed: "Jeg abonnerer på de siste nyhetene og kampanjene via e-post.",
      unsubscribed: "Jeg abonnerer ikke på nyheter eller kampanjer via e-post."
    },
    my_club: {
      subtitle: "Mitt klubbnivå og fordelene."
    },
    kyc: {
      subtitle: "Dette er min globale identifikasjonsinformasjon."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Forskuddsbetaling ved reservasjon",
    deposit_preview: {
      now: "Forskudd nå",
      confirms: "Selger bekrefter",
      manual: "Ingen automatisk belastning",
      later: "Betal etter bekreftelse",
      note: "Forskuddet trekkes fra totalbeløpet. Betal resten på bestillingssiden.",
      refunds: "Tilbakebetaling av forskudd",
      rate: "{percent} % av forskuddet ditt",
      kept: "Selger beholder",
    },
    service_balance: "Restbeløp etter selgerens bekreftelse",
    service_cancel_refund: "Refusjon ved avbestilling",
    service_no_show_refund: "Refusjon hvis du ikke møter opp",
    service_other_refund: "Alle andre betalinger refunderes i sin helhet.",
    service_deposit_separate: "Bestill tjenester som krever forskuddsbetaling separat.",
    vendor_service_contact_notice: "Selgerne som behandler denne bestillingen, kan se e-postadressen din og navnet eller telefonnummeret du oppgir.",
    order_summary: "Ordresammendrag",
    bill_unavailable: "Vi kunne ikke beregne totalbeløpet ditt.",
    retry_bill: "Prøv igjen",
    title: "Handlevogn",
    total_price: "Totale mengden",
    shipping: "Frakt kostnad",
    free_shipping: "Gratis frakt",
    shipping_not_pay: "Ikke inkludert",
    total_discount: "Samlet rabatt",
    customer_club: "Klientklubbmedlem",
    customer_club_discount: "Medlemsrabatt",
    final_price: "Siste betaling",
    lead_time: "Forberedelsestid",
    lead_time_unit: "Time",
    receive_time: "Foretrukket leveringstid",
    select_time: "Velg Leveringstid",
    no_select_time: "Så snart som mulig",
    transportation_type: "Frakttype",
    days_input: "Leveringsdager",
    days_input_label: "Dager",
    days_input_no_data: "Velg minst én dag",
    time_input: "Leveringstid",
    time_input_label: "Levering kl",
    time_input_label_no_data: "Velg minst ett tidsintervall",
    support_cod: "Kontantbetaling ved levering",
    not_support_cod: "Kan ikke betale lokalt!",
    final_confirm_action: "Endelig ordrebekreftelse",
    pay_and_complete_action: "Betal nå",
    pre_confirm_service: "Send inn forespørsel",
    cross_selling_discount: "Samlingsrabatt",

    errors: {
      no_address: "Velg adressen du vil at bestillingen skal sendes til.",
      no_phone: "Skriv inn et kontaktnummer for å koordinere mottak av varer.",
      select_billing_country: "Velg faktureringsland",
      select_billing_state: "Velg din skatteregion",
    },
    same_billing_address: "Faktureringsinformasjon samme som mottakerinformasjon",
    invoice_recipient: "Fakturamottaker",
    same_billing_address_desc:
      "Faktureringsadressen er den samme som leveringsadressen.",
    custom_billing_info: "Ulik faktureringsinformasjon",
    custom_billing_info_desc:
      "Du kan angi skattenummeret ditt og angi en annen adresse for fakturering.",
    basket_empty: "Kurven er tom",
    browse_products: "Fortsett å handle",
    extra_shipping_count: "Du vil motta {count} pakker.",
    select_location_error:
      "Finn mottaksstedet for forsendelsen på kartet og klikk på indikatoren i midten av kartet for å finne den nøyaktige adressen til mottakeren.",

    billing_business_desc: "Det er en bedriftskonto med et skattenummer.",
    billing_personal_desc: "Det er en personlig konto.",
    business_vat: {
      enter_details: "Angi fakturaopplysninger",
      street_address: "Gateadresse",
      number_hint: "Ta med landsprefikset for EU-MVA-verifisering.",
      verification_details:
        "Ved verifisering sendes MVA-nummeret og bedriftsopplysningene dine til EUs system for utveksling av MVA-informasjon (VIES).",
      verify: "Verifiser MVA-nummer",
      complete_details: "Angi registrert firmanavn og fullstendig fakturaadresse for å verifisere.",
      verified: "MVA-nummer og bedriftsopplysninger er verifisert. Vanlige avgiftsregler gjelder for denne bestillingen.",
      reverse_charge: "MVA verifisert. Omvendt avgiftsplikt gjelder for kvalifiserte varer i denne bestillingen.",
      invalid: "MVA-nummeret kunne ikke valideres. Kontroller nummeret og landet. Vanlige avgiftsregler gjelder.",
      unavailable: "MVA-verifisering er midlertidig utilgjengelig. Vanlige avgiftsregler gjelder.",
      identity_unconfirmed: "VIES kunne ikke bekrefte disse bedriftsopplysningene. Kontroller registrert navn og adresse. Vanlige avgiftsregler gjelder.",
      not_eligible: "Denne bestillingen kvalifiserer ikke for EU-MVA-verifisering. Vanlige avgiftsregler gjelder.",
      save_failed: "Endringene i fakturaopplysningene kunne ikke lagres.",
      retry_save: "Prøv å lagre igjen",
    },
    removed_items: {
      title: "Ikke med i denne bestillingen",
      hint: "Du kan fortsatt kjøpe resten av handlekurven. Hvis plasseringen eller adressen din er feil, kan du rette den, så kommer varen tilbake i handlekurven.",
    },

    no_billing_title: "Ingen fakturering",
    no_billing_desc: "La faktureringsadressen stå tom.",

    can_pay_cod_message:"Du kan betale for denne bestillingen kontant ved levering.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Time",
    count_input: "Telle",
    edit_add_ons: "Rediger tillegg",

    price_changed: "Prisen har endret seg. ny pris:",
    offer: "Få {count}x vare med {percent} % rabatt",
    offer_free: "Få {count}x gratis",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Mine adresser",
    subtitle:"Se de lagrede adressene dine her, og legg enkelt til en ny.",
    new_action: "Ny adresse",
    receiver: "Mottaker",
    address: "Adresse",
    building_no: "bilskilt",
    building_unit: "enhet",
    postcode: "postnummer",
    tel: "Tlf",
    description: "Merk",

    map: {
      title: "Mine adresser",
      confirm: "Adresseregistrering",
      address_type: "Adresse",
      receptor_type: "Mottaker",
    },
    add_dialog: {
      title: "Nytt adressenavn",
      message: "Skriv inn en tittel for en ny adresse.",
      address_name_input: "Adresse (obligatorisk)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Returforespørsler",
    subtitle:"Se returforespørslene dine her. For varer med returpolicy kan du sende inn en returforespørsel på ordresiden.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Ønskeliste",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Mine kommentarer",
    first_post: "Første innlegg",
    last_edit: "Siste redigering",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Mine gavekort",
    add_action: "Legg til kort",
    add_card_dialog: {
      title: "Legg til gavekort",
      message:
        "Skriv inn kortnummer og sikkerhetskode. Et gavekort vil bli lagt til kontoen din.",
      card_number_input: "Kortnummer",
      info: "Merk: Ved kjøp i butikken vil du få mulighet til å betale med gavekort. Ved å velge dette alternativet vil beløpet for oppladingssaldoen din bli trukket fra bestillingsbeløpet.",
      add_action: "Kortregistrering",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Sammenlign produkt",
    action_button: "Sammenligne",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Ingen produkter ble lagt til sammenligningslisten.",
      price: "Pris",
      type: "Type",
      brand: "Merke",
      warranty: "Garanti",
      variants_comparison: "Sammenlign produktvarianter",
      spec: "Tekniske spesifikasjoner",
      pros: "Fordeler",
      cons: "Ulemper",
      user_review: "Brukerkommentarer",
      rating: "Vurdering",
      rating_count: "Antall anmeldelser",
      info: "Du kan dele denne produktsammenligningstabellen med vennene dine ved å sende følgende lenke, eller få tilgang til den senere ved å lagre denne lenken.",
      copy_action: "Kopier sammenligningslenke",
      check_list: ["Ja", "Har"],
      cross_list: ["Nei", "Har ikke"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Kun originaler",
    only_has_discount: "Kun rabattert",
    price_range: "Prisklasse",
    brands: "Merke",
    main_shop_page: "Butikkens hovedside",
    home: "Hjem",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Kjære {user}, Du har kjøpt dette produktet. Hva synes du om dette produktet?",
    notification: {
      title: "Gratulerer",
      message: "Kommentaren din er registrert.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blogg",
    add_new_blog: "Ny blogg",
    popular: "Populær",
    topics: "Emner",
    suggestions: "Forslag",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Om oss",
    terms: "Vilkår for bruk",
    privacy: "Personvernerklæring",
    contact_us: "Kontakt oss",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Kontakt oss skjema",
    name: "Navn",
    email: "E-post",
    phone: "Telefon",
    message: "Beskjed",
    notifications: {
      success: "Din melding har blitt sendt.",
    },
    submitted_title: "Takk for at du kontakter oss!",
    submitted_message:
      "Vi setter pris på at du tar deg tid til å kontakte oss. Meldingen din er mottatt og teamet vårt vurderer den nå. Vi vil svare så snart som mulig, og vi takker for tålmodigheten i denne tiden. Din interesse og tilbakemelding er viktig for oss, og vi er forpliktet til å gi deg best mulig støtte.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Chat med oss",
    close: "Lukk chatten",
    write: "Skriv en melding",
    photo: "Legg til et bilde",
    photo_sign_in: "Logg inn for å legge til et bilde",
    photo_invalid: "Velg et PNG-, JPEG- eller WebP-bilde på opptil 5 MB.",
    photo_label: "Bilde",
    remove_photo: "Fjern bilde",
    emoji: "Emoji",
    hello: "Hei {name},",
    hello_guest: "Hei,",
    help: "hva kan vi hjelpe med?",
    open: "Åpent nå",
    open_until: "Åpent nå, til {time}",
    closed: "Stengt nå",
    closed_until: "Stengt, åpner igjen {time}",
    back_at: "Tilbake {time}",
    day_time: "{day} kl. {time}",
    answer_minutes: "Svarer vanligvis i løpet av noen minutter",
    answer_hours: "Svarer vanligvis innen en time | Svarer vanligvis innen {count} timer",
    answer_days: "Svarer vanligvis innen en dag | Svarer vanligvis innen {count} dager",
    answer_morning: "Vi svarer på morgenen",
    answer_open: "Vi svarer når vi åpner igjen",
    team: "{names} svarer her | {names} svarer her",
    answered: "{name} har svart deg",
    typing: "Skriver…",
    from: "{name} fra {shop}",
    about: "Om {name}",
    this_product: "Dette produktet",
    order: "Bestilling {code}",
    quick: "Hurtigsvar",
    conversations: "Dine samtaler",
    sign_in: "Logg inn",
    sign_in_help: "Se samtalene og bestillingene dine",
    fresh: "Ny samtale",
    start: "Start en ny samtale",
    end: "Avslutt samtalen",
    ended: "Samtalen ble avsluttet: {day}",
    rate: "Hvordan gjorde vi det?",
    rate_help: "{name} og teamet ser vurderingen din.",
    rate_help_team: "Teamet vårt ser vurderingen din.",
    thanks: "Takk!",
    rate_1: "Dårlig",
    rate_2: "Svakt",
    rate_3: "Greit",
    rate_4: "Bra",
    rate_5: "Supert",
    where: "Hvor skal vi svare?",
    where_help: "Svaret vårt kommer her og på e-post.",
    name: "Navnet ditt",
    send_message: "Send melding",
    sent_title: "Meldingen er sendt",
    away: "Vi har stengt nå. Svaret vårt kommer også på e-post.",
    away_until: "Vi har stengt nå og åpner igjen {time}. Svaret vårt kommer også på e-post.",
    sent: "Sendt",
    not_sent: "Ikke sendt",
    retry: "Prøv igjen",
    copy_code: "Kopier kode",
    off: "rabatt",
    use_in_cart: "Bruk i handlekurven",
    used: "Brukt i handlekurven din",
    cart_empty: "Legg først en vare i handlekurven, og bruk så koden.",
    from_price: "Fra {price}",
    up_to: "Opptil {price}",
    until: "til {date}",
    gift_card: "Gavekort",
    gift_added: "Lagt til på kontoen din",
    gift_cards: "Se gavekortene mine",
    in_cart: "I handlekurven din",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Betalingsbekreftelse",
      payment_success: "Betaling fullført.",
      buy_title: "Kjøpe",
      pay_by_giftcards: "Bestillingen din ble betalt med et gavekort.",
      free_order: "Bestillingen din er gratis.",
      pay_by_cod: "Bestillingen din er lagt til som oppkrav.",
      pay_by_dir:
        "Bestillingen din er lagt til. Nå kan du betale med direkte pengeoverføring og deretter laste opp betalingskvitteringen på bestillingssiden.",
      pay_title: "innbetaling",
      qr_code_payment: "Betalings QR-kodeadresse opprettet.",
      connecting_to_online_gateway: "Kobler til nettbetalingsporten.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Gjort til begynnelsen",
    title_between_start_end: "Forble til slutten",
    title_after_end: "Ferdig",
    title_no_start_end: "Uten tidsperiode!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Du kan motta én gave per bestilling.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Velg kupong",
    coupon_code: "Kupongkode",
    add_coupon: "Legg til kupong",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Avokadoformen er ikke aktivert!",
    last_update: "Siste oppdatering:",
    step1:
      "1. Skriv inn navnet og detaljene for produktet du vil bestille og klikk på Legg til-knappen.",
    title_plc: "Skriv inn navnet på produktet.",
    description_plc: "Har du flere produktbeskrivelser?",
    link_plc: "Har du en link til produktet?",
    image: "Produktbilde",
    image_msg: "Du kan sende produktbildet ved behov.",
    add_item: "Legg til element",
    items_list: "Liste over forespurte produkter",
    currency_msg: "Du må betale beløpet for denne bestillingen med denne valutaen.",
    step2:
      "2. Etter å ha lagt til alle de ønskede elementene, klikk på knappen for forespørsel om bestillingsgjennomgang. På dette stadiet vil vi vurdere bestillingen og gi deg beskjed om prisen. Ved å klikke på denne lenken vil du kunne se pris og betalingslenke.",
    order_action: "Bestillingsregistrering",
    show_all: "Vis alt",
    show_accepted: "Vis bekreftede elementer",
    last_orders: "Liste over de siste bestillingene dine",
    pending_status: "til gjennomgang",
    check_now: "Sjekk rekkefølgen",
    add_new_order: "Lag ny bestilling",
    pay_online: "Betal online",
    pricing_not_completed_message:
      "Bestillingen din blir vurdert. Bestillingen din vil bli vurdert og priset snart, og du vil kunne betale bestillingen.",

    select_address_message:
      "Vennligst skriv inn adressen din, og deretter kan du sende inn bestillingen.",

    delete_item_dialog: {
      title: "Fjern varen fra handlekurven",
      message: "Vil du slette denne varen fra handlekurven?",
      action: "Ja, slett",
    },

    notifications: {
      order_success: "Bestillingen din ble plassert.",
      delete_success: "Element slettet.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Ordreoppretting",
    message:
      "Lag listen over produkter du ønsker å kjøpe ved å skanne produktkoden.",

    currency_msg: "Valutaen du ønsker å betale med.",
    order_action: "innbetaling",
    add_new_order: "Ny bestilling",
    continue_order: "Fortsett bestillingen",

    delete_item_dialog: {
      title: "Fjern varen fra handlekurven",
      message: "Vil du slette denne varen fra handlekurven?",
      action: "Ja, slett",
    },
    notifications: {
      order_success: "Bestillingen din ble plassert.",
      delete_success: "Element slettet.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Last opp bilde av betalingskvitteringen.",
    upload_payment_receipt_done:
      "✔ Du har allerede lastet opp kvitteringsbildet, vent på vår godkjenning. Hvis du trenger å endre, kan du erstatte det forrige bildet med et nytt.",
    public_form_title: "Kontoinformasjon for pengeoverføring",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Gjøremålsliste",
      message: "Spesifiser titlene på arbeidet du ønsker å gjøre og la kjøperen få vite hvor langt det har kommet.",
    },
    booking: {
      title: "Bestilling / Reservasjon",
      message: "Denne bestillingen vil bli behandlet til et spesifisert tidspunkt, kunden har valgt ønsket periode, hvis du ønsker å gjøre noen endringer i den valgte perioden, gi beskjed til kunden.",

      selected_checkin: "Valgt innsjekking av kunde",
      selected_checkout: "Valgt utsjekk av kunde",
      change_days_question:
        "Trenger du å endre i løpet av kundens valgte dager?",
      show_calendar: "Vis bestillingskalender",
    },
    pricing: {
      title: "Prissetting",
      message: "Hvor mye tar du for denne tjenesten?",
    },
    subscription: {
      title: "Abonnement",
      message:
        "Du kan velge abonnementsperiode ved å kjøpe denne tjenesten på daglig basis. Gi beskjed til kjøperen hvis du ønsker å endre standardverdiene du allerede har lagt inn.",
      duration: "Abonnementsperiode",
    },
    charge: {
      title: "Lade",
      message:
        "Du har spesifisert en kostnad for denne varen. Du kan endre belastningsbeløpet for varen kjøpt av kunden.",
      charge: "Lade",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Venter på å sjekke tilgang...",
    no_access_message:
      "Du har dessverre ikke tilgang til butikken vår.<br/> Værsåsnill kontakt oss.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Del ordre",
    title: "Del denne bestillingen med andre.",
    message:
      "Det er en sikker lenke, bare del den med de du kjenner. Alle med denne lenken kan duplisere bestillingen din og se den valgte adressen. Den vil inneholde informasjon om din nåværende handlekurv.",
    valid_period: "Denne lenken vil utløpe etter 48 timer.",
    import_order_action: "Importbestilling",
    retrieve_dialog_title: "Hent ekstern ordre",
    address_included: "Del handlekurv + adresse",
    address_excluded: "Del kun kurvvarer",
    shared_cart_title: "Din delte handlekurv",
    shared_cart_help: "Se gjennom disse produktene og legg dem i handlekurven når du er klar.",
    shared_cart_quantity: "Antall: {count}",
    shared_cart_action: "Legg i min handlekurv",
    shared_cart_added: "Varene er lagt i handlekurven",
    shared_cart_add_failed: "Varene kunne ikke legges til. Prøv igjen.",
    shared_cart_unavailable: "Denne handlekurvlenken er ikke tilgjengelig. Be butikken sende deg en ny lenke.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Priser",
    inventory: "Inventar",
    discount: "Rabatt",
  },

  rating: {
    product_rating_message:
      "Dette produktet har fått en vurdering på {rate} av 5 stjerner og vurdert av {rate_count} personer.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Utforske!",
      same_tags_subtitle: "Finn flere bemerkelsesverdige relaterte elementer.",
      same_category_subtitle: "Finn flere bemerkelsesverdige varer i denne kategorien.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Bestill {product} med",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Vis butikken til {vendor}",
  },

  login: {
    welcome: "Velkommen",
  },


};
