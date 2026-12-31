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
    buy_in_store: "Koop in die winkel",
    buy_handoff: "Gaan voort na die winkel om jou aankoop te voltooi.",
    open_image: "Maak produkbeeld oop",
    select_media: "Kies media {number}",
    previous_media: "Vorige media",
    next_media: "Volgende media",
    price_unavailable: "Prys nie beskikbaar nie",
    price_unavailable_help: "Die prys vir hierdie keuse is nie beskikbaar nie. Maak die winkel oop om die huidige prys te sien.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Baie swak", "Arm", "Normaal", "Goed", "Uitstekend"],

  /** @see SFooterSection **/
  footer: {
    map: "Kaart",
    email: "E-pos",
    phone: "Foon",
    address: "Adres",

    copyright:
      "Die gebruik van inhoud slegs vir nie-kommersiële doeleindes en met verwysing na die bron (skakel met {shop_title}). Alle regte voorbehou aan {shop_title}.",
    powered_by: "Aangedryf deur",
    privacy: "Privaatheidsbeleid",
    term_of_use: "Gebruiksvoorwaardes",
    shop_app_setting: "Winkelinstelling en GDPR",

    dialog_setting: {
      title: "Winkeltoepassingsinstelling",
      app_list: "Lys van toepassings",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Uitverkoop",
    review_unit: "Resensie",
    not_original: "Nie oorspronklik nie",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filter",
    native: {
      title: "Aansoek aanmeld",
      message:
        "Hierdie toepassing vereis toegang tot jou winkelrekeninginligting. Dit sluit toegang tot naam, kontaknommer, adres, e-pos, bestelgeskiedenis, bestelling en die plasing van kommentaar op hierdie winkel in.",
      message_bold:
        "Maak seker dat jy die amptelike winkel-toepassing gebruik om hierdie winkel te betree.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Sorteer Volgens",
    title_small: "Sorteer Volgens..",
    nothing: "Niks nie",
    most_views: "Meeste uitsigte",
    most_likes: "Gewildste",
    most_recent: "Nuutste",
    most_sell: "Topverkoper",
    cheapest: "Goedkoopste",
    most_expensive: "Duurste",
    only_available: "Beskikbaar",
    view_mode: {
      normal: "Normaal",
      grid: "Rooster",
      list: "Lys",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Vals",
    action: "Veiling",
    compare_limit: "10 items limiet",
    compare_add: "Voeg by om te vergelyk",
    compare_be_in_list: "In vergelykingslys",

    type: "Tik",
    brand: "Handelsmerk",
    category: "Kategorie",
    discount: "Afslag",
    track_price: "Volg prys",
    waiting_for_auction: "Wag jy vir die veiling?",
    inform_auction: "Vertel my van die veiling",
    return_in_days: "{days} Dae Waarborg Terugkeer",
    support24h7: "Ondersteun 24 uur 7 dae",
    support_normal: "Werksure ondersteuning",
    original_guarantee: "Oorspronklike waarborg",
    cod_payment: "Kontant by aflewering ondersteuning",

    pros: "Voordele",
    cons: "Nadele",

    external_link: "Lees meer",
    notifications: {
      congratulation: "Baie geluk",
      waiting_list_add_success:
        "Ons sal jou in kennis stel wanneer hierdie produk opgeveil word.",
      waiting_list_delete_success: "Jy het uit die veilingswaglys gegaan.",
    },

    offer_message: "Koop {min_quantity} Kry {percent}% afslag vir hierdie items",
    up_to: "Tot {per_order}x per bestelling",
    get_free: "KRY GRATIS",
    get_off: "KRY {percent}% AFSLAG",
    select_a_vendor_message: "Kies asseblief 'n verkoper.",
    product_description_header: "Bekendstelling van {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Gefaktureerde hoeveelheid · {count} {unit}",
    estimated_total: "Geskatte totaal",
    enter_area: "Voer breedte en lengte in",
    enter_volume: "Voer breedte, lengte en hoogte in",
    check_dimensions: "Kontroleer die gemerkte afmetings",
    minimum_size: "Faktuurminimum · {count} {unit}",
    invalid_dimension: "Voer {range} {unit} in",
    min_dimension: "Minstens {min} {unit}",
    max_dimension: "Hoogstens {max} {unit}",
    size_unavailable: "Hierdie grootte val buite die beskikbare hoeveelheid. Kontroleer die afmetings.",
    update_size: "Werk grootte in mandjie by",
    waiting_for_availability: "Wag vir beskikbaarheid",
    inform_me_when_available: "Wag jy hiervoor?",
    pay_buy: "Betaal & Koop",
    quantity: "Telefoon",
    quantity_in_basket: "Items in kar",
    count_unit: "x",
    remove: "Verwyder",
    add_to_basket: "Voeg by mandjie",
    buy: "Koop",
    subscribe_now: "Sluit nou aan",
    unsubscribe: "Teken uit",
    select_a_subscription_plan: "Kies eers 'n plan!",
    manage_subscriptions: "Bestuur intekeninge",
    notifications: {
      inform_add_success: "Ons sal jou laat weet wanneer dit beskikbaar is.",
      inform_remove_success: "Jy is van die waglys verwyder.",
    },
    zip_pin_input: "Poskode / PIN",
    zip_pin_not_available_msg: "Nie in hierdie ligging beskikbaar nie!",
    zip_pin_placeholder: "Kies poskode/PIN...",
    sales_location: "Waarvandaan koop jy?",
    sales_location_country: "Land",
    sales_location_state: "Provinsie of streek",
    sales_location_postal: "Poskode of ZIP-kode",
    sales_location_use: "Gebruik hierdie ligging",
    sales_location_saved: "Ligging gekies",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Beskrywing",
    spec: "Spesifikasies",
    comments: "Resensies",
    price: "Prys",
    rate: "Gradering",
    comment: "Kommentaar",
    warranty: "Waarborg",
    return_policy: "Retourbeleid",
    guide: "Gids",
    shipping: "Versending",
    related_products_title: "Jy sal dalk ook hiervan hou",
    related_categories_title: "Ontdek in versamelings",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Bestellings geskiedenis",
      profile: "My profiel",
      favorites: "Gunsteling items",
      gift_cards: "Geskenkbewyse",
      return_requests: "Bestellings teruggestuur",
      basket: "Inkopiemandjie",
    },
    user_menu: {
      my_shops: "My Winkels",
      go_to_admin: "Bestuur {shop_name}",
      exit_from: "Meld uit {shop_name}",
      logout_failed: "Kon nie afmeld nie. Probeer asseblief weer.",
      chips: "{chips} tekens",
    },
    login_to_shop: "Meld aan by Winkel",
    login_to_shop_short: "Teken aan",
    item_in_basket_message: "{count} Hierdie item is in jou mandjie.",
    search_title: "Soek in winkel {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Karretjie",
    basket_is_empty: "Jou mandjie is leeg.",
    total_price: "Totaal",
    view_basket: "Jou mandjie",
    more: "Meer...",
    accept_and_pay: "Uitteken",
    items: "Artikel(s)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Verwerp",
    table: {
      code: "Bestel kode",
      reserved: "Datum",
      delivery_state: "Afleweringstatus",
      price: "Totale prys",
      status: "Betalingstatus",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Bestel kode",
      items: "Artikels",
      reserved: "Datum",
      delivery_state: "Jongste status",
      price: "Totale prys",
      status: "Betalingstatus",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Geskenkbewys",
      comments: "Kommentaar",
      favorites: "Gunstelinge",
      return_requests: "Terugsendings",
      addresses: "Adresse",
      profile: "Profiel",
      orders: "Bestellings",
      wallets: "Beursies",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "My beursies",
    subtitle: "As jy in aanmerking kom en ’n terugbetalingsprogram aktief is, sal ’n deel van jou bestelling in jou beursie gekrediteer word. Jy kan hierdie fondse vir jou volgende aankoop gebruik."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"My beursiesaldo",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Orde",

    hero: {
      placed: "Geplaas {date}",
      items: "{count} artikel | {count} artikels",
      track: "Spoor pakkie na",
      cancel_countdown: "Tyd oor voordat hierdie bestelling gekanselleer word:",
      pay: { title: "Voltooi jou betaling", lead: "Jou bestelling is gestoor. Betaal nou en ons stuur dit aan die verkoper." },
      review: { title: "Bestelling ontvang", lead: "Die verkoper gaan jou bestelling na en sal dit binnekort bevestig." },
      confirmed: { title: "Bestelling bevestig", lead: "Die verkoper het jou bestelling bevestig en sal dit begin voorberei." },
      preparing: { title: "Jou bestelling word voorberei", lead: "Die verkoper maak jou bestelling gereed." },
      sent: { title: "Op pad na jou", lead: "Jou bestelling is gestuur. Volg dit met die naspoorbesonderhede hieronder." },
      pickup: { title: "Gereed vir afhaal", lead: "Jou bestelling wag vir jou by die afhaalpunt." },
      pickup_action: "Afhaalbesonderhede",
      delivered: {
        title: "Afgelewer",
        lead: "Jou bestelling is voltooi. Dankie vir jou aankoop.",
        lead_dated: "Jou bestelling is op {date} afgelewer.",
        lead_return: "Geskikte artikels kan tot {date} teruggestuur word.",
      },
      cancelled: { title: "Bestelling gekanselleer", lead: "Hierdie bestelling is gekanselleer." },
    },

    credit_notes: {
      title: "Kredietnotas",
      invoice: "Oorspronklike faktuur",
      issued: "Uitgereik {date}",
      full: "Volle terugbetaling",
      partial: "Gedeeltelike terugbetaling",
      preview: "Bekyk PDF",
      preview_named: "Bekyk PDF vir kredietnota {number}",
      download: "Laai PDF af",
      download_named: "Laai PDF vir kredietnota {number} af",
      unavailable: "Kredietnotas kon nie gelaai word nie.",
      denied: "Kredietnotas is nie met hierdie bestellingstoegang beskikbaar nie.",
      pdf_unavailable: "Hierdie PDF kon nie oopgemaak word nie. Probeer weer.",
      retry: "Probeer weer",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Betaling",
      payment_waiting: "Wag vir betaling",
      payment_completed: "Betaal",
      table: {
        title: "Titel",
        amount: "Bedrag",
        description: "Beskrywing",
      },
      total_payment: "Bedrag betaal",
      discount: "Afslag",
      discount_code: "Afslagkode",
      delivery_fee: "Gestuurkoste",
      delivery_fee_after: "Geen aflewering betaal nie",

      total_price: "Totale Items Prys",
      total_items_discount: "Items afslag",
      total_price_after_offers: "Totaal na toepassing van aanbiedinge",
      total_order_price_before_tax: "Totale prys voor belasting",

      buyer_payment: "Koper se betalingsbedrag",

      payment_is_in_require_capture_message:
        "Ons het jou betaling ontvang, maar dit is nog nie vasgelê nie.",
      settle_the_earlier_bill_first: "Vereffen eers die vorige rekening!",
      total: "Totaal",
      invoice_pdf: "Laai faktuur af (PDF)",
      details: "Betalingsbesonderhede",
      subscribed: "Intekening aktief",
      unsubscribed: "Intekening gekanselleer",
      not_paid_yet: "Nog nie betaal nie",
      cash_review_pending: "Kontantbetaling word nagegaan",
      by_subscription: "Deur intekening",
      portal: "Bestuur intekening",
      portal_note: "Faktuurgeskiedenis, huidige planne en gestoorde betaalmetodes.",
    },
    billing: {
      title: "Faktuurbesonderhede",
      tax_id: "Belastingnommer",
    },
    chat: {
      empty: "Vrae oor hierdie bestelling? Stuur die verkoper hier 'n boodskap.",
      placeholder: "Skryf 'n boodskap aan die verkoper",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Nie opgedaag nie",
      your_timezone: "Jou tydsone",
      provider_time: "Diensverskaffer se tyd",
      add_to_calendar: "Voeg by kalender",
      appointment_reminder: "Stuur vir my ’n e-pos een uur voor die afspraak",
      title: "Diensvordering",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Terugsendversoeke",
    },
    files: {
      scan_note: "Skandeer afgelaaide lêers met jou antivirus voordat jy dit oopmaak.",
      count: "{count} lêer | {count} lêers",
      contact: "Kontak die winkel",
      paused: "Aflaaie is onderbreek.",
      paused_until: "Aflaaie is onderbreek tot {date}.",
      paused_note: "Jou lêer is veilig en jou bestelling bly in jou rekening. Kontak die winkel.",
      paused_until_note: "Die winkel se aflaaie is vir eers opgebruik. Jou lêer is veilig en jou bestelling bly in jou rekening. Kontak die winkel as jy ’n lêer vroeër nodig het.",
      paused_list_note: "Kontak die winkel as jy ’n lêer vroeër nodig het.",
      gone: "Hierdie lêer is nie meer beskikbaar nie.",
      gone_note: "Kontak die winkel. Jou bestelling en die kwitansie bly in jou rekening.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Herroeping van bestelling",
      withdrawn: "Hierdie bestelling is herroep.",
      until: "Jy kan hierdie bestelling tot {date} herroep.",
      expired: "Die herroepingstydperk vir hierdie bestelling het verstryk.",
      expired_on: "Die herroepingstydperk vir hierdie bestelling het op {date} geëindig.",
      no_auto_refund:
        "Outomatiese terugbetaling word nie vir hierdie betaalmetode ondersteun nie. Kontak asseblief die verkoper.",
      action: "Herroep bestelling",
      confirm_title: "Bevestig herroeping van bestelling",
      confirm_message:
        "Hierdie aksie versoek 'n volle outomatiese terugbetaling van die betaalde bedrag. As die bestelling nog nie gestuur is nie, word dit outomaties gekanselleer.",
      confirm_check:
        "Ek bevestig dat ek hierdie bestelling wil herroep en 'n volle terugbetaling versoek.",
      confirm_action: "Bevestig herroeping",
      submitted: "Herroeping van bestelling is ingedien.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Aflewering",
      subtitle: "Koper inligting",
      confirm_received_action: "Bevestig produkontvangs",
      confirm_received_info:
        "Klik op die bevestigingsknoppie as jy die bestelling ontvang het. Indien nodig, sal jy 'n verwysing kan indien as jy bevestiging ontvang.",
      confirm_title: "Het jy jou bestelling ontvang?",
      confirm_pickup_title: "Het jy jou bestelling afgehaal?",
      confirm_auto: "Anders word dit outomaties {when} voltooi.",
      Recipient: "Ontvanger",
      bill: "Faktuur",
      name: "Naam",
      tel: "Foon",
      email: "E-pos",
      country: "Land",
      state: "Staat",
      city: "Stad",
      address: "Adres",
      building_no: "Gebou nommer",
      unit_no: "Eenheidnommer",
      postal_code: "Poskode",
      description: "Beskrywing",
      order_delivered: "Die bestelling is afgelewer.",
      delivery_time: "Afleweringstyd",
      tracking_code: "Spoorkode",
      tracking_url: "Naspoor-url",
      copy: "Kopieer",
      copied: "Gekopieer",
      track_carrier: "Spoor na op die vervoerder se webwerf",
      delivered_on: "Afgelewer {date}.",
      picked_up_on: "Afgehaal {date}.",
      cancelled_before_ship:
        "Hierdie bestelling is gekanselleer voordat dit gestuur is. Niks sal afgelewer word nie.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Versendingsopdaterings",
        pickup_title: "Afhaalopdaterings",
        carrier: "Gestuur met",
        service: "Versendingsdiens",
        courier: "Winkelkoerier",
        store: "Winkelaflewering",
        call_courier: "Bel koerier",
        waiting: "Naspooropdaterings verskyn hier sodra die bestelling gestuur is.",
        waiting_pickup:
          "Jy sal hier sien wanneer jou bestelling gereed is vir afhaal.",
        placed: "Bestelling geplaas",
        scheduled: "Afhaal deur vervoerder geskeduleer",
        sent_service: "Aan {carrier} oorhandig",
        sent_courier: "Aan die koerier oorhandig",
        sent_store: "Gestuur deur {seller}",
        ready: "Gereed vir afhaal",
        ready_note: "Jou bestelling wag vir jou by die afhaalpunt.",
        transit: "Onderweg",
        transit_service:
          "{carrier} vervoer jou pakkie. Nuwe skanderings van die vervoerder verskyn hier.",
        transit_courier: "{carrier} is op pad met jou bestelling.",
        transit_store:
          "{seller} lewer hierdie bestelling self af. Hierdie metode het geen regstreekse naspoor nie.",
        scan: "Vervoerderopdatering",
        cod_paid: "Betaling by aflewering ingevorder",
        delivered: "Afgelewer",
        delivered_note: "Aan die ontvanger oorhandig",
        picked_up: "Afgehaal",
        picked_up_note: "By die afhaalpunt afgehaal",
        returned: "Na die verkoper teruggestuur",
        returned_note: "Die pakkie is teruggestuur en het jou nie bereik nie.",
        canceled: "Versending gekanselleer",
        canceled_note: "Die verkoper of die vervoerder het hierdie versending gekanselleer.",
        next_delivery: "Aflewering",
        next_pickup: "Afhaal",
      },

      notifications: {
        confirm_delivery: "Jou bestelling is bevestig.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Waarborg van oorspronklikheid van goedere",
      return: "Keer terug",
      return_item: "Stuur artikel terug",
      customized: "Pasgemaak",
      waiting_confirm: "Wag vir die verkoper om hierdie artikel te bevestig",
      returnable_until: "Terugstuurbaar tot {date}",
      return_requested: "Terugsending versoek",
      view_request: "Bekyk versoek",
      table: {
        product: "Produk Naam",
        count: "Telefoon",
        unit_price: "Eenheidsprys",
        total_price: "Totale prys",
        discount: "Afslag",
        final_price: "Finale prys",
        returned: "Teruggekeer",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Keer terug",
    count_input: "Aantal teruggestuurde items",
    count_input_message: "Hoeveel items gee jy terug?",
    reason_input: "Rede vir terugkeer",
    reason_input_message: "Kies die rede vir die terugstuur van hierdie item.",
    note_input: "Beskrywing",
    note_input_hint: "Beskryf die rede vir die terugkeer ..",
    note_input_message:
      "Beskryf die rede waarom hierdie item teruggestuur word indien nodig.",
    media_message:
      "Jy kan beeld, oudio of video van die produk hier oplaai om beter ondersteuning vir produkstatusinligting te kry. As u die lêer kies, sal dit outomaties gestuur en bevestig word.",
    video: "Video",
    voice: "Stem",
    add_action: "Stuur terugversoek",
    notifications: "Jou terugkeerversoek is suksesvol geregistreer.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Orde",
    info: {
      title: "Virtuele produk gekoop",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "My persoonlike inligting",
    name: "Naam",
    email: "E-pos",
    tel: "Telefoon",
    identity: "Stawing",
    success_kyc: "Geverifieerde KYC",
    no_kyc: "Geen KYC",
    club: "Gebruikersvlak",
    subscription: "Nuus intekening",
    leave_shop: "Verlaat hierdie winkel en verwyder alle kliëntevlak",
    leave_shop_action: "Los winkel",
    edit_personal_info: "Wysig persoonlike inligting",
    leave_dialog: {
      title: "Los winkel",
      message:
        "As u by hierdie winkel uitteken, sal u nie u bestellinginligting en -rekords uitvee nie.",
      action: "Verlaat",
    },
    notifications: {
      leave_success: "Los winkel",
    },
    club_table: {
      discount: "Afslag",
      limit: "Beperk",
      currency: "Geldeenheid",
      free_shipping: "Gratis aflewering",
    },

    my_profile: {
      title: "My profiel",
      subtitle: "Dit is my klantprofielinligting vir die winkel.",
      edit_action: "Wysig profiel"
    },
    subscribe_status: {
      subscribed: "Ek is ingeteken om die jongste nuus en promosies per e-pos te ontvang.",
      unsubscribed: "Ek is nie ingeteken om enige nuus of promosies per e-pos te ontvang nie."
    },
    my_club: {
      subtitle: "My klubvlak en die voordele daarvan."
    },
    kyc: {
      subtitle: "Dit is my globale identifikasie-inligting."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Besprekingsdeposito",
    deposit_preview: {
      now: "Deposito nou",
      confirms: "Verkoper bevestig",
      manual: "Geen outomatiese debiet nie",
      later: "Betaal ná bevestiging",
      note: "Jou deposito tel by die totaal in. Betaal die res op jou bestelblad.",
      refunds: "Terugbetaling van deposito",
      rate: "{percent}% van jou deposito",
      kept: "Verkoper hou",
    },
    service_balance: "Saldo ná bevestiging deur die verkoper",
    service_cancel_refund: "Terugbetaling by kansellasie",
    service_no_show_refund: "Terugbetaling as jy nie opdaag nie",
    service_other_refund: "Alle ander betalings word ten volle terugbetaal.",
    service_deposit_separate: "Bestel dienste wat ’n deposito vereis, afsonderlik.",
    vendor_service_contact_notice: "Verkopers wat hierdie bestelling hanteer, kan jou e-posadres sien, asook enige naam of telefoonnommer wat jy invul.",
    order_summary: "Bestellingsopsomming",
    bill_unavailable: "Ons kon nie jou totaal bereken nie.",
    retry_bill: "Probeer weer",
    title: "Inkopiemandjie",
    total_price: "Totale bedrag",
    shipping: "Gestuurkoste",
    free_shipping: "Gratis aflewering",
    shipping_not_pay: "Nie ingesluit",
    total_discount: "Totale afslag",
    customer_club: "Kliëntklublid",
    customer_club_discount: "Ledeafslag",
    final_price: "Finale betaling",
    lead_time: "Voorbereidingstyd",
    lead_time_unit: "Uur",
    receive_time: "Voorkeur afleweringstyd",
    select_time: "Kies Afleweringstyd",
    no_select_time: "So gou as moontlik",
    transportation_type: "Versending tipe",
    days_input: "Afleweringsdae",
    days_input_label: "Dae",
    days_input_no_data: "Kies ten minste een dag",
    time_input: "Afleweringstyd",
    time_input_label: "Aflewering by",
    time_input_label_no_data: "Kies ten minste een tydinterval",
    support_cod: "Kontant by aflewering",
    not_support_cod: "Kan nie plaaslik betaal nie!",
    final_confirm_action: "Finale bestelling bevestiging",
    pay_and_complete_action: "Betaal nou",
    pre_confirm_service: "Dien versoek in",
    cross_selling_discount: "Versameling afslag",

    errors: {
      no_address: "Kies die adres waarheen jy wil hê jou bestelling moet gestuur word.",
      no_phone: "Voer 'n kontaknommer in om die ontvangs van goedere te koördineer.",
      select_billing_country: "Kies jou faktuurland",
      select_billing_state: "Kies jou belastingstreek",
    },
    same_billing_address: "Faktureringinligting dieselfde as Ontvangerinligting",
    invoice_recipient: "Faktuurontvanger",
    same_billing_address_desc:
      "Die faktuuradres is dieselfde as die afleweringsadres.",
    custom_billing_info: "Verskillende faktuurinligting",
    custom_billing_info_desc:
      "Jy kan jou BELASTINGnommer invoer en 'n ander adres vir fakturering stel.",
    basket_empty: "Mandjie is leeg",
    browse_products: "Gaan voort met inkopies",
    extra_shipping_count: "Jy sal {count} pakkette ontvang.",
    select_location_error:
      "Vind die plek van ontvangs van die verskeping op die kaart en klik op die aanwyser in die middel van die kaart om die presiese adres van die ontvanger te bepaal.",

    billing_business_desc: "Dit is 'n besigheidsrekening met 'n BELASTINGnommer.",
    billing_personal_desc: "Dit is 'n persoonlike rekening.",
    business_vat: {
      enter_details: "Voer faktuurbesonderhede in",
      street_address: "Straatadres",
      number_hint: "Sluit die landvoorvoegsel in vir EU-BTW-verifikasie.",
      verification_details:
        "Verifikasie stuur jou BTW-nommer en besigheidsbesonderhede na die EU se BTW-inligtinguitruilstelsel (VIES).",
      verify: "Verifieer BTW-nommer",
      complete_details: "Voer jou geregistreerde besigheidsnaam en volledige faktuuradres in om te verifieer.",
      verified: "BTW-nommer en besigheidsbesonderhede geverifieer. Standaard belastingreëls geld vir hierdie bestelling.",
      reverse_charge: "BTW geverifieer. Omgekeerde heffing geld vir geskikte artikels in hierdie bestelling.",
      invalid: "Die BTW-nommer kon nie gevalideer word nie. Kontroleer die nommer en land. Standaard belastingreëls geld.",
      unavailable: "BTW-verifikasie is tydelik nie beskikbaar nie. Standaard belastingreëls geld.",
      identity_unconfirmed: "VIES kon nie hierdie besigheidsbesonderhede bevestig nie. Kontroleer jou geregistreerde naam en adres. Standaard belastingreëls geld.",
      not_eligible: "Hierdie bestelling kwalifiseer nie vir EU-BTW-verifikasie nie. Standaard belastingreëls geld.",
      save_failed: "Jou faktuurveranderinge kon nie gestoor word nie.",
      retry_save: "Probeer weer stoor",
    },
    removed_items: {
      title: "Nie by hierdie bestelling ingesluit nie",
      hint: "Jy kan steeds die res van jou mandjie koop. As jou ligging of adres verkeerd is, maak dit reg en die artikel kom terug in jou mandjie.",
    },

    no_billing_title: "Geen faktuur nie",
    no_billing_desc: "Laat faktuuradres leeg.",

    can_pay_cod_message:"Jy kan hierdie bestelling kontant by aflewering betaal.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Uur",
    count_input: "Telefoon",
    edit_add_ons: "Wysig byvoegings",

    price_changed: "Prys het verander. nuwe prys:",
    offer: "Kry {count}x item met {percent}% afslag",
    offer_free: "Kry {count}x gratis",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "My adresse",
    subtitle:"Bekyk jou gestoorde adresse hier en voeg maklik ’n nuwe een by.",
    new_action: "Nuwe adres",
    receiver: "Ontvanger",
    address: "Adres",
    building_no: "huisnommer",
    building_unit: "Eenheid",
    postcode: "Poskode",
    tel: "Telefoon",
    description: "Let wel",

    map: {
      title: "My adresse",
      confirm: "Adresregistrasie",
      address_type: "Adres",
      receptor_type: "Ontvanger",
    },
    add_dialog: {
      title: "Nuwe adres naam",
      message: "Voer 'n titel vir 'n nuwe adres in.",
      address_name_input: "Adres (vereis)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Retourversoeke",
    subtitle:"Bekyk jou terugstuurversoeke hier. Vir items met ’n terugstuurbeleid kan jy ’n terugstuurversoek op die bestelblad indien.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Wenslys",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "My opmerkings",
    first_post: "Eerste pos",
    last_edit: "Laaste wysiging",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "My Geskenkbewyse",
    add_action: "Voeg kaart by",
    add_card_dialog: {
      title: "Voeg geskenkbewys by",
      message:
        "Voer die kaartnommer en sekuriteitskode in. 'n Geskenkbewys sal by jou rekening gevoeg word.",
      card_number_input: "Kaart nommer",
      info: "Let wel: Wanneer jy by die winkel koop, sal jy die opsie wys om met geskenkbewyse te betaal. Deur hierdie opsie te kies, sal die bedrag van jou herlaaisaldo van die bestelbedrag afgetrek word.",
      add_action: "Kaartregistrasie",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Vergelyk produk",
    action_button: "Vergelyk",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Geen produkte is by die vergelykingslys gevoeg nie.",
      price: "Prys",
      type: "Tik",
      brand: "Handelsmerk",
      warranty: "Waarborg",
      variants_comparison: "Vergelyk produkvariante",
      spec: "Tegniese spesifikasies",
      pros: "Voordele",
      cons: "Nadele",
      user_review: "Gebruiker se opmerkings",
      rating: "Gradering",
      rating_count: "Aantal resensies",
      info: "Jy kan hierdie produkvergelykingstabel met jou vriende deel deur die volgende skakel te stuur, of later toegang daartoe kry deur hierdie skakel te stoor.",
      copy_action: "Kopieer vergelyking skakel",
      check_list: ["Ja", "Het"],
      cross_list: ["geen", "Het nie"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Slegs oorspronklikes",
    only_has_discount: "Slegs afslag",
    price_range: "Prysklas",
    brands: "Handelsmerk",
    main_shop_page: "Stoor hoofblad",
    home: "Tuis",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Beste {user}, Jy het hierdie produk gekoop. Wat dink jy van hierdie produk?",
    notification: {
      title: "Baie geluk",
      message: "Jou opmerking is opgeneem.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blog",
    add_new_blog: "Nuwe Blog",
    popular: "Gewild",
    topics: "Onderwerpe",
    suggestions: "Voorstelle",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Oor ons",
    terms: "Gebruiksvoorwaardes",
    privacy: "Privaatheidsbeleid",
    contact_us: "Kontak Ons",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Kontak ons vorm",
    name: "Naam",
    email: "E-pos",
    phone: "Foon",
    message: "Boodskap",
    notifications: {
      success: "Jou boodskap is gestuur.",
    },
    submitted_title: "Dankie dat jy na ons uitreik!",
    submitted_message:
      "Ons waardeer jou tyd om ons te kontak. Jou boodskap is ontvang en ons span hersien dit tans. Ons sal so gou moontlik reageer, en ons bedank u vir u geduld gedurende hierdie tyd. Jou belangstelling en terugvoer is vir ons belangrik, en ons is daartoe verbind om jou die beste moontlike ondersteuning te bied.",
  },
  store_chat: {
    title: "Klets",
    open_chat: "Klets met ons",
    close: "Maak klets toe",
    write: "Skryf 'n boodskap",
    photo: "Voeg 'n foto by",
    photo_sign_in: "Meld aan om 'n foto by te voeg",
    photo_invalid: "Kies 'n PNG-, JPEG- of WebP-foto van hoogstens 5 MB.",
    photo_label: "Foto",
    remove_photo: "Verwyder foto",
    emoji: "Emoji",
    hello: "Hallo {name},",
    hello_guest: "Hallo daar,",
    help: "hoe kan ons help?",
    open: "Nou oop",
    open_until: "Nou oop, tot {time}",
    closed: "Nou gesluit",
    closed_until: "Gesluit, weer oop vanaf {time}",
    back_at: "Terug vanaf {time}",
    day_time: "{day} om {time}",
    answer_minutes: "Antwoord gewoonlik binne 'n paar minute",
    answer_hours: "Antwoord gewoonlik binne 'n uur | Antwoord gewoonlik binne {count} uur",
    answer_days: "Antwoord gewoonlik binne 'n dag | Antwoord gewoonlik binne {count} dae",
    answer_morning: "Ons antwoord in die oggend",
    answer_open: "Ons antwoord wanneer ons weer oop is",
    team: "{names} antwoord hier | {names} antwoord hier",
    answered: "{name} het jou geantwoord",
    typing: "Besig om te tik…",
    from: "{name} van {shop}",
    about: "Oor {name}",
    this_product: "Hierdie produk",
    order: "Bestelling {code}",
    quick: "Vinnige antwoorde",
    conversations: "Jou gesprekke",
    sign_in: "Meld aan",
    sign_in_help: "Sien jou gesprekke en bestellings",
    fresh: "Nuwe gesprek",
    start: "Begin 'n nuwe gesprek",
    end: "Beëindig gesprek",
    ended: "Gesprek beëindig: {day}",
    rate: "Hoe het ons gevaar?",
    rate_help: "{name} en die span sien jou gradering.",
    rate_help_team: "Ons span sien jou gradering.",
    thanks: "Dankie!",
    rate_1: "Sleg",
    rate_2: "Swak",
    rate_3: "Redelik",
    rate_4: "Goed",
    rate_5: "Uitstekend",
    where: "Waar moet ons antwoord?",
    where_help: "Ons antwoord kom hier en per e-pos.",
    name: "Jou naam",
    send_message: "Stuur boodskap",
    sent_title: "Boodskap gestuur",
    away: "Ons is nou gesluit. Ons antwoord kom ook per e-pos.",
    away_until: "Ons is nou gesluit en maak weer oop: {time}. Ons antwoord kom ook per e-pos.",
    sent: "Gestuur",
    not_sent: "Nie gestuur nie",
    retry: "Probeer weer",
    copy_code: "Kopieer kode",
    off: "afslag",
    use_in_cart: "Gebruik in mandjie",
    used: "In jou mandjie gebruik",
    cart_empty: "Voeg eers 'n item by jou mandjie en gebruik dan hierdie kode.",
    from_price: "Vanaf {price}",
    up_to: "Tot {price}",
    until: "tot {date}",
    gift_card: "Geskenkbewys",
    gift_added: "By jou rekening gevoeg",
    gift_cards: "Sien my geskenkbewyse",
    in_cart: "In jou mandjie",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Bevestiging van betaling",
      payment_success: "Betaling voltooi.",
      buy_title: "Koop",
      pay_by_giftcards: "Jou bestelling is met 'n geskenkbewys betaal.",
      free_order: "Jou bestelling is gratis.",
      pay_by_cod: "Jou bestelling is bygevoeg as kontant by aflewering.",
      pay_by_dir:
        "Jou bestelling is suksesvol bygevoeg. Nou kan jy met direkte geldoordrag betaal en dan die betalingskwitansie op die bestelbladsy oplaai.",
      pay_title: "Betaling",
      qr_code_payment: "Betaling QR-kode adres geskep.",
      connecting_to_online_gateway: "Koppel aan die aanlyn betaalpoort.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Gebly tot die begin",
    title_between_start_end: "Gebly tot die einde toe",
    title_after_end: "Klaar",
    title_no_start_end: "Sonder tydperk!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Jy kan een geskenk per bestelling ontvang.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Kies koepon",
    coupon_code: "Koepon kode",
    add_coupon: "Voeg koepon by",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Die avokado-vorm is nie geaktiveer nie!",
    last_update: "Laaste opdatering",
    step1:
      "1. Voer die naam en besonderhede van die produk in wat jy wil bestel en klik die Voeg by-knoppie.",
    title_plc: "Voer die naam van die produk in.",
    description_plc: "Het jy meer produkbeskrywings?",
    link_plc: "Het jy 'n skakel na die produk?",
    image: "Produkbeeld",
    image_msg: "U kan die produkbeeld stuur indien nodig.",
    add_item: "Voeg item by",
    items_list: "Lys van verlangde produkte",
    currency_msg: "Jy moet die bedrag van hierdie bestelling met hierdie geldeenheid betaal.",
    step2:
      "2. Nadat u al die verlangde items bygevoeg het, klik op die bestelling hersiening versoek knoppie. Op hierdie stadium sal ons die bestelling hersien en jou van die prys laat weet. Deur op hierdie skakel te klik, sal jy die prys- en betalingskakel kan sien.",
    order_action: "Bestel registrasie",
    show_all: "Wys alles",
    show_accepted: "Wys bevestigde items",
    last_orders: "Lys van jou onlangse bestellings",
    pending_status: "onder oorsig",
    check_now: "Gaan bestelling na",
    add_new_order: "Maak nuwe bestelling",
    pay_online: "Betaal aanlyn",
    pricing_not_completed_message:
      "Jou bestelling word hersien. Jou bestelling sal binnekort hersien en geprys word en jy sal die bestelling kan betaal.",

    select_address_message:
      "Voer asseblief jou adres in, en dan kan jy die bestelling indien.",

    delete_item_dialog: {
      title: "Verwyder item uit die inkopiemandjie",
      message: "Wil jy hierdie item uit die mandjie skrap?",
      action: "Ja, verwyder",
    },

    notifications: {
      order_success: "Jou bestelling is suksesvol geplaas.",
      delete_success: "Item is uitgevee.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Orde skepping",
    message:
      "Skep die lys van produkte wat jy wil koop deur die produkkode te skandeer.",

    currency_msg: "Die geldeenheid waarmee u wil betaal.",
    order_action: "Betaling",
    add_new_order: "Nuwe bestelling",
    continue_order: "Gaan voort met bestelling",

    delete_item_dialog: {
      title: "Verwyder item uit die inkopiemandjie",
      message: "Wil jy hierdie item uit die mandjie skrap?",
      action: "Ja, verwyder",
    },
    notifications: {
      order_success: "Jou bestelling is suksesvol geplaas.",
      delete_success: "Item is uitgevee.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Laai prent van die betalingskwitansie op.",
    upload_payment_receipt_done:
      "✔ Jy het reeds die kwitansieprent opgelaai, wag vir ons goedkeuring. As jy moet verander, kan jy die vorige prent met 'n nuwe een vervang.",
    public_form_title: "Rekeninginligting vir geldoordrag",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Taaklys",
      message: "Spesifiseer die titels van die werk wat jy wil doen en laat die koper weet hoe ver dit gevorder het.",
    },
    booking: {
      title: "Bespreking / Bespreking",
      message: "Hierdie bestelling sal op 'n bepaalde tyd verwerk word, die kliënt het die verlangde tydperk gekies, as jy enige veranderinge in die geselekteerde tydperk wil maak, laat weet die kliënt.",

      selected_checkin: "Geselekteerde inklok deur kliënt",
      selected_checkout: "Geselekteerde uitklok deur klant",
      change_days_question:
        "Moet jy verander gedurende die deur die kliënt geselekteerde dae?",
      show_calendar: "Wys Bestellingskalender",
    },
    pricing: {
      title: "Pryse",
      message: "Hoeveel vra jy vir hierdie diens?",
    },
    subscription: {
      title: "Intekening",
      message:
        "U kan die intekeningtydperk kies deur hierdie diens op 'n daaglikse basis te koop. Laat weet die koper as jy die verstekwaardes wat jy reeds ingevoer het wil verander.",
      duration: "Intekenperiode",
    },
    charge: {
      title: "Laai",
      message:
        "Jy het 'n heffing vir hierdie item gespesifiseer. Jy kan die heffingsbedrag verander vir die item wat deur die kliënt gekoop is.",
      charge: "Laai",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Wag tans om toegang na te gaan...",
    no_access_message:
      "Ongelukkig het jy nie toegang tot ons winkel nie.<br/> Kontak ons asseblief.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Deel bestelling",
    title: "Deel hierdie bestelling met ander.",
    message:
      "Dit is 'n veilige skakel, deel dit net met diegene wat jy ken. Almal met hierdie skakel kan jou bestelling dupliseer en die geselekteerde adres sien. Dit sal inligting oor jou huidige mandjie bevat.",
    valid_period: "Hierdie skakel sal na 48 uur verval.",
    import_order_action: "Voer bestelling in",
    retrieve_dialog_title: "Haal eksterne orde op",
    address_included: "Deel mandjie items + adres",
    address_excluded: "Deel slegs mandjie-items",
    shared_cart_title: "Jou gedeelde mandjie",
    shared_cart_help: "Gaan hierdie produkte na en voeg dit by jou mandjie wanneer jy gereed is.",
    shared_cart_quantity: "Hoeveelheid: {count}",
    shared_cart_action: "Voeg by my mandjie",
    shared_cart_added: "Artikels by jou mandjie gevoeg",
    shared_cart_add_failed: "Die artikels kon nie bygevoeg word nie. Probeer asseblief weer.",
    shared_cart_unavailable: "Hierdie mandjieskakel is nie beskikbaar nie. Vra die winkel om jou 'n nuwe skakel te stuur.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Pryse",
    inventory: "Voorraad",
    discount: "Afslag",
  },

  rating: {
    product_rating_message:
      "Hierdie produk het 'n gradering van {rate} uit 5 sterre ontvang en deur {rate_count} mense gegradeer.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Verken!",
      same_tags_subtitle: "Vind meer merkwaardige verwante items.",
      same_category_subtitle: "Vind meer merkwaardige items in hierdie kategorie.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Bestel {product} saam met",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Bekyk winkel van {vendor}",
  },

  login: {
    welcome: "Welkom",
  },


};
