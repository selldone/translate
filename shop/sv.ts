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
    buy_in_store: "Köp i butiken",
    buy_handoff: "Fortsätt till butiken för att slutföra köpet.",
    open_image: "Öppna produktbild",
    select_media: "Välj media {number}",
    previous_media: "Föregående media",
    next_media: "Nästa media",
    price_unavailable: "Pris ej tillgängligt",
    price_unavailable_help: "Priset för det här valet är inte tillgängligt. Öppna butiken för att se aktuellt pris.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Väldigt fattig", "Fattig", "Vanligt", "Bra", "Utmärkt"],

  /** @see SFooterSection **/
  footer: {
    map: "Karta",
    email: "E-post",
    phone: "Telefon",
    address: "Adress",

    copyright:
      "Användning av innehåll endast för icke-kommersiella ändamål och med hänvisning till källan (länk med {shop_title}). Alla rättigheter reserverade till {shop_title}.",
    powered_by: "Drivs av",
    privacy: "Integritetspolicy",
    term_of_use: "Villkor",
    shop_app_setting: "Butiksinställning & GDPR",

    dialog_setting: {
      title: "Inställningar för butiksappar",
      app_list: "Lista över applikationer",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Utsåld",
    review_unit: "Recension",
    not_original: "Inte original",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Filtrera",
    native: {
      title: "Ansökan logga in",
      message:
        "Den här appen kräver åtkomst till din butikskontoinformation. Detta inkluderar tillgång till namn, kontaktnummer, adress, e-post, beställningshistorik, beställning och att lägga upp kommentarer i denna butik.",
      message_bold:
        "Se till att använda den officiella butiksappen för att komma in i den här butiken.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Sortera efter",
    title_small: "Sortera efter..",
    nothing: "Ingenting",
    most_views: "De flesta vyer",
    most_likes: "Mest populär",
    most_recent: "Nyaste",
    most_sell: "Bästsäljare",
    cheapest: "Billigast",
    most_expensive: "Dyraste",
    only_available: "Tillgängliga",
    view_mode: {
      normal: "Vanligt",
      grid: "Rutnät",
      list: "Lista",
      insta: "Insta-vy",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Falsk",
    action: "Auktion",
    compare_limit: "10 artiklar gräns",
    compare_add: "Lägg till för att jämföra",
    compare_be_in_list: "I jämförelselistan",

    type: "Typ",
    brand: "varumärke",
    category: "Kategori",
    discount: "Rabatt",
    track_price: "Spårpris",
    waiting_for_auction: "Väntar du på auktionen?",
    inform_auction: "Berätta om auktion",
    return_in_days: "{days} dagars garanti retur",
    support24h7: "Support 24 timmar 7 dagar",
    support_normal: "Arbetstidsstöd",
    original_guarantee: "Originalgaranti",
    cod_payment: "Postförskottsstöd",

    pros: "Fördelar",
    cons: "Nackdelar",

    external_link: "Läs mer",
    notifications: {
      congratulation: "Grattis",
      waiting_list_add_success:
        "Vi kommer att meddela dig när denna produkt auktioneras ut.",
      waiting_list_delete_success: "Du lämnade auktionens väntelista.",
    },

    offer_message: "Köp {min_quantity} Få {percent} % rabatt på dessa varor",
    up_to: "Upp till {per_order}x per beställning",
    get_free: "FÅ GRATIS",
    get_off: "FÅ {percent} % RABATT",
    select_a_vendor_message: "Välj en leverantör.",
    product_description_header: "Vi presenterar {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Debiterad mängd · {count} {unit}",
    estimated_total: "Beräknad summa",
    enter_area: "Ange bredd och längd",
    enter_volume: "Ange bredd, längd och höjd",
    check_dimensions: "Kontrollera de markerade måtten",
    minimum_size: "Minsta debitering · {count} {unit}",
    invalid_dimension: "Ange {range} {unit}",
    min_dimension: "Minst {min} {unit}",
    max_dimension: "Högst {max} {unit}",
    size_unavailable: "Den här storleken ligger utanför tillgänglig mängd. Kontrollera måtten.",
    update_size: "Uppdatera storlek i kundvagnen",
    waiting_for_availability: "Väntar på tillgänglighet",
    inform_me_when_available: "Väntar du på det här?",
    pay_buy: "Betala & Köp",
    quantity: "Räkna",
    quantity_in_basket: "Artiklar i varukorgen",
    count_unit: "x",
    remove: "Ta bort",
    add_to_basket: "Lägg till i kundvagn",
    buy: "köpa",
    subscribe_now: "Prenumerera nu",
    unsubscribe: "Säga upp",
    select_a_subscription_plan: "Välj en plan först!",
    manage_subscriptions: "Hantera prenumerationer",
    notifications: {
      inform_add_success: "Vi meddelar dig när den är tillgänglig.",
      inform_remove_success: "Du har tagits bort från väntelistan.",
    },
    zip_pin_input: "Postnummer/PIN",
    zip_pin_not_available_msg: "Ej tillgängligt på denna plats!",
    zip_pin_placeholder: "Välj postnummer...",
    sales_location: "Var handlar du från?",
    sales_location_country: "Land",
    sales_location_state: "Delstat eller region",
    sales_location_postal: "Postnummer",
    sales_location_use: "Använd den här platsen",
    sales_location_saved: "Plats vald",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Recension",
    spec: "Specifikation",
    comments: "Kommentarer",
    price: "Pris",
    rate: "Betygsätta",
    comment: "Kommentar",
    warranty: "Garanti",
    return_policy: "Returpolicy",
    guide: "Vägledning",
    shipping: "Frakt",
    related_products_title: "Relaterade produkter",
    related_categories_title: "Upptäck i samlingar",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Orderhistorik",
      profile: "Min profil",
      favorites: "Favoritartiklar",
      gift_cards: "Presentkort",
      return_requests: "Returnerade beställningar",
      basket: "Kundvagn",
    },
    user_menu: {
      my_shops: "Mina butiker",
      go_to_admin: "Hantera {shop_name}",
      exit_from: "Logga ut {shop_name}",
      logout_failed: "Det gick inte att logga ut. Försök igen.",
      chips: "{chips} marker",
    },
    login_to_shop: "Logga in i butiken",
    login_to_shop_short: "Logga in",
    item_in_basket_message: "{count} Den här artikeln finns i din kundvagn.",
    search_title: "Sök i butik {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Vagn",
    basket_is_empty: "Din vagn är tom.",
    total_price: "Totalt",
    view_basket: "Din vagn",
    more: "Mer ...",
    accept_and_pay: "Kolla upp",
    items: "Objekt",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "avvisade",
    table: {
      code: "Beställningskod",
      reserved: "Datum",
      delivery_state: "Leveransstatus",
      price: "Totalbelopp",
      status: "Betalningsstatus",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Beställningskod",
      items: "Föremål",
      reserved: "Datum",
      delivery_state: "Senaste läge",
      price: "Totalbelopp",
      status: "Betalningsstatus",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Present kort",
      comments: "Kommentarer",
      favorites: "Favoriter",
      return_requests: "Returnerar",
      addresses: "Adresser",
      profile: "Profil",
      orders: "Beställningar",
      wallets: "Plånböcker",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Mina plånböcker",
    subtitle: "Om du är berättigad och ett cashback-program är aktivt krediteras en del av din beställning till din plånbok. Du kan använda dessa medel vid ditt nästa köp."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Mitt plånbokssaldo",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Beställa",

    hero: {
      placed: "Beställd {date}",
      items: "{count} artikel | {count} artiklar",
      track: "Spåra paket",
      cancel_countdown: "Tid kvar innan beställningen avbryts:",
      pay: { title: "Slutför din betalning", lead: "Din beställning är sparad. Betala nu så skickar vi den till säljaren." },
      review: { title: "Beställning mottagen", lead: "Säljaren granskar din beställning och bekräftar den inom kort." },
      confirmed: { title: "Beställning bekräftad", lead: "Säljaren har bekräftat din beställning och börjar förbereda den." },
      preparing: { title: "Din beställning förbereds", lead: "Säljaren gör i ordning din beställning." },
      sent: { title: "På väg till dig", lead: "Din beställning har skickats. Följ den med spårningsuppgifterna nedan." },
      pickup: { title: "Redo att hämtas", lead: "Din beställning väntar på dig på utlämningsstället." },
      pickup_action: "Information om upphämtning",
      delivered: {
        title: "Levererad",
        lead: "Din beställning är slutförd. Tack för ditt köp.",
        lead_dated: "Din beställning levererades {date}.",
        lead_return: "Returberättigade artiklar kan returneras till och med {date}.",
      },
      cancelled: { title: "Beställning avbruten", lead: "Den här beställningen har avbrutits." },
    },

    credit_notes: {
      title: "Kreditnotor",
      invoice: "Ursprunglig faktura",
      issued: "Utfärdad {date}",
      full: "Full återbetalning",
      partial: "Delvis återbetalning",
      preview: "Visa PDF",
      preview_named: "Visa PDF för kreditnota {number}",
      download: "Ladda ned PDF",
      download_named: "Ladda ned PDF för kreditnota {number}",
      unavailable: "Kreditnotorna kunde inte läsas in.",
      denied: "Kreditnotor är inte tillgängliga med den här orderåtkomsten.",
      pdf_unavailable: "Den här PDF-filen kunde inte öppnas. Försök igen.",
      retry: "Försök igen",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Betalning",
      payment_waiting: "Väntar på utbetalning",
      payment_completed: "Betalt",
      table: {
        title: "Titel",
        amount: "Belopp",
        description: "Beskrivning",
      },
      total_payment: "Betalt belopp",
      discount: "Rabatt",
      discount_code: "Rabattkod",
      delivery_fee: "Fraktkostnad",
      delivery_fee_after: "Ingen leverans betald",

      total_price: "Totalt artiklar pris",
      total_items_discount: "Artiklar rabatt",
      total_price_after_offers: "Totalt efter ansökning av erbjudanden",
      total_order_price_before_tax: "Totalpris före skatt",

      buyer_payment: "Köparens betalningsbelopp",

      payment_is_in_require_capture_message:
        "Vi har tagit emot din betalning, men den har inte registrerats ännu.",
      settle_the_earlier_bill_first: "Avgör den tidigare räkningen först!",
      total: "Totalt",
      invoice_pdf: "Ladda ned faktura (PDF)",
      details: "Betalningsuppgifter",
      subscribed: "Prenumeration aktiv",
      unsubscribed: "Prenumeration avslutad",
      not_paid_yet: "Inte betald än",
      cash_review_pending: "Kontantbetalningen granskas",
      by_subscription: "Via prenumeration",
      portal: "Hantera prenumeration",
      portal_note: "Betalningshistorik, aktuella planer och sparade betalningsmetoder.",
    },
    billing: {
      title: "Faktureringsuppgifter",
      tax_id: "Skattenummer",
    },
    chat: {
      empty: "Frågor om den här beställningen? Skriv till säljaren här.",
      placeholder: "Skriv ett meddelande till säljaren",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Kunden uteblev",
      your_timezone: "Din tidszon",
      provider_time: "Leverantörens tid",
      add_to_calendar: "Lägg till i kalendern",
      appointment_reminder: "Skicka ett mejl till mig en timme före besöket",
      title: "Tjänstens förlopp",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Returförfrågningar",
    },
    files: {
      scan_note: "Skanna nedladdade filer med ditt antivirusprogram innan du öppnar dem.",
      count: "{count} fil | {count} filer",
      contact: "Kontakta butiken",
      paused: "Nedladdningar är pausade.",
      paused_until: "Nedladdningar är pausade till {date}.",
      paused_note: "Din fil är säker och din beställning finns kvar på ditt konto. Kontakta butiken.",
      paused_until_note: "Butikens nedladdningar är slut för tillfället. Din fil är säker och din beställning finns kvar på ditt konto. Kontakta butiken om du behöver en fil tidigare.",
      paused_list_note: "Kontakta butiken om du behöver en fil tidigare.",
      gone: "Den här filen är inte längre tillgänglig.",
      gone_note: "Kontakta butiken. Din beställning och kvittot finns kvar på ditt konto.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Ångerrätt",
      withdrawn: "Den här beställningen har ångrats.",
      until: "Du kan ångra den här beställningen till och med {date}.",
      expired: "Ångerfristen för den här beställningen har gått ut.",
      expired_on: "Ångerfristen för den här beställningen gick ut {date}.",
      no_auto_refund:
        "Automatisk återbetalning stöds inte för den här betalningsmetoden. Kontakta säljaren.",
      action: "Ångra beställning",
      confirm_title: "Bekräfta att du ångrar beställningen",
      confirm_message:
        "Detta begär en fullständig automatisk återbetalning av det betalda beloppet. Om beställningen inte har skickats avbryts den automatiskt.",
      confirm_check:
        "Jag bekräftar att jag vill ångra den här beställningen och begära full återbetalning.",
      confirm_action: "Bekräfta och ångra",
      submitted: "Din begäran om att ångra beställningen har skickats.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Leverans",
      subtitle: "Köparinformation",
      confirm_received_action: "Bekräfta produktkvitto",
      confirm_received_info:
        "Klicka på bekräftelseknappen om du tagit emot beställningen. Vid behov kommer du att kunna skicka in en remiss om du får bekräftelse.",
      confirm_title: "Har du fått din beställning?",
      confirm_pickup_title: "Har du hämtat din beställning?",
      confirm_auto: "Annars slutförs den automatiskt {when}.",
      Recipient: "Mottagare",
      bill: "Faktura",
      name: "namn",
      tel: "Telefon",
      email: "E-post",
      country: "Land",
      state: "stat",
      city: "Stad",
      address: "Adress",
      building_no: "Husnummer",
      unit_no: "Enhetsnummer",
      postal_code: "Postnummer",
      description: "Beskrivning",
      order_delivered: "Beställningen har levererats.",
      delivery_time: "Leveranstid",
      tracking_code: "Spårningskod",
      tracking_url: "Spårningsurl",
      copy: "Kopiera",
      copied: "Kopierat",
      track_carrier: "Spåra på transportörens webbplats",
      delivered_on: "Levererad {date}.",
      picked_up_on: "Hämtad {date}.",
      cancelled_before_ship:
        "Den här beställningen avbröts innan den skickades. Inget kommer att levereras.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Försändelseuppdateringar",
        pickup_title: "Uppdateringar om upphämtning",
        carrier: "Skickas med",
        service: "Frakttjänst",
        courier: "Butikens bud",
        store: "Butiksleverans",
        call_courier: "Ring budet",
        waiting: "Spårningsuppdateringar visas här när beställningen har skickats.",
        waiting_pickup:
          "Här ser du när din beställning är redo att hämtas.",
        placed: "Beställning lagd",
        scheduled: "Upphämtning av transportör bokad",
        sent_service: "Överlämnad till {carrier}",
        sent_courier: "Överlämnad till budet",
        sent_store: "Skickad av {seller}",
        ready: "Redo att hämtas",
        ready_note: "Din beställning väntar på dig på utlämningsstället.",
        transit: "Under transport",
        transit_service:
          "{carrier} transporterar ditt paket. Nya skanningar från transportören visas här.",
        transit_courier: "{carrier} är på väg med din beställning.",
        transit_store:
          "{seller} levererar den här beställningen själv. Den här metoden har ingen livespårning.",
        scan: "Uppdatering från transportören",
        cod_paid: "Betalning mottagen vid leverans",
        delivered: "Levererad",
        delivered_note: "Överlämnad till mottagaren",
        picked_up: "Hämtad",
        picked_up_note: "Hämtad på utlämningsstället",
        returned: "Returnerad till säljaren",
        returned_note: "Paketet skickades tillbaka och nådde inte fram till dig.",
        canceled: "Försändelse avbruten",
        canceled_note: "Säljaren eller transportören avbröt den här försändelsen.",
        next_delivery: "Leverans",
        next_pickup: "Upphämtning",
      },

      notifications: {
        confirm_delivery: "Din beställning är bekräftad.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Garanti för varornas originalitet",
      return: "Lämna tillbaka",
      return_item: "Returnera artikel",
      customized: "Anpassad",
      waiting_confirm: "Väntar på att säljaren bekräftar den här artikeln",
      returnable_until: "Kan returneras till och med {date}",
      return_requested: "Retur begärd",
      view_request: "Visa begäran",
      table: {
        product: "produktnamn",
        count: "Räkna",
        unit_price: "Enhetspris",
        total_price: "Totalbelopp",
        discount: "Rabatt",
        final_price: "Slutgiltigt pris",
        returned: "Returnerad",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Lämna tillbaka",
    count_input: "Antal returnerade varor",
    count_input_message: "Hur många varor returnerar du?",
    reason_input: "anledning att återvända",
    reason_input_message: "Välj skälet till att returnera denna vara.",
    note_input: "Beskrivning",
    note_input_hint: "Beskriv orsaken till returen..",
    note_input_message:
      "Beskriv anledningen till att returnera denna vara om det behövs.",
    media_message:
      "Du kan ladda upp bild, ljud eller video av produkten här för att få bättre support för produktstatusinformation. Om du väljer filen skickas och bekräftas automatiskt.",
    video: "Videoklipp",
    voice: "Röst",
    add_action: "Skicka returförfrågan",
    notifications: "Din returförfrågan har registrerats.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Beställa",
    info: {
      title: "Köpt virtuell produkt",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Min personliga information",
    name: "namn",
    email: "E-post",
    tel: "Telefon",
    identity: "Autentisering",
    success_kyc: "Verifierad KYC",
    no_kyc: "Ingen KYC",
    club: "Användarnivå",
    subscription: "Nyhetsprenumeration",
    leave_shop: "Lämna den här butiken och ta bort alla kundnivåer",
    leave_shop_action: "Lämna butiken",
    edit_personal_info: "Redigera personlig information",
    leave_dialog: {
      title: "Lämna butiken",
      message:
        "Att avbryta prenumerationen på den här butiken kommer inte att radera din beställningsinformation och register.",
      action: "Lämna",
    },
    notifications: {
      leave_success: "Lämna butiken",
    },
    club_table: {
      discount: "Rabatt",
      limit: "Begränsa",
      currency: "Valuta",
      free_shipping: "Gratis frakt",
    },

    my_profile: {
      title: "Min profil",
      subtitle: "Det här är min kundprofilinformation för butiken.",
      edit_action: "Redigera profil"
    },
    subscribe_status: {
      subscribed: "Jag prenumererar på de senaste nyheterna och kampanjerna via e-post.",
      unsubscribed: "Jag prenumererar inte på nyheter eller kampanjer via e-post."
    },
    my_club: {
      subtitle: "Min klubbnivå och dess förmåner."
    },
    kyc: {
      subtitle: "Det här är min globala identifieringsinformation."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Förskottsbetalning vid bokning",
    deposit_preview: {
      now: "Förskott nu",
      confirms: "Säljaren bekräftar",
      manual: "Ingen automatisk debitering",
      later: "Betala efter bekräftelse",
      note: "Förskottet dras av från totalbeloppet. Betala resten på din ordersida.",
      refunds: "Återbetalning av förskott",
      rate: "{percent} % av ditt förskott",
      kept: "Säljaren behåller",
    },
    service_balance: "Restbelopp efter säljarens bekräftelse",
    service_cancel_refund: "Återbetalning vid avbokning",
    service_no_show_refund: "Återbetalning om du inte kommer",
    service_other_refund: "Alla andra betalningar återbetalas i sin helhet.",
    service_deposit_separate: "Beställ tjänster som kräver förskottsbetalning separat.",
    vendor_service_contact_notice: "Säljare som hanterar beställningen kan se din e-postadress och det namn eller telefonnummer du anger.",
    order_summary: "Ordersammanfattning",
    bill_unavailable: "Vi kunde inte beräkna din totalsumma.",
    retry_bill: "Försök igen",
    title: "Kundvagn",
    total_price: "Totala summan",
    shipping: "Fraktkostnad",
    free_shipping: "Gratis frakt",
    shipping_not_pay: "Ingår ej",
    total_discount: "Samlad rabatt",
    customer_club: "Klientklubbmedlem",
    customer_club_discount: "Medlemsrabatt",
    final_price: "Sista betalningen",
    lead_time: "Förberedelsetid",
    lead_time_unit: "Timme",
    receive_time: "Önskad leveranstid",
    select_time: "Välj Leveranstid",
    no_select_time: "Så snart som möjligt",
    transportation_type: "Frakttyp",
    days_input: "Leveransdagar",
    days_input_label: "dagar",
    days_input_no_data: "Välj minst en dag",
    time_input: "Leveranstid",
    time_input_label: "Leverans kl",
    time_input_label_no_data: "Välj minst ett tidsintervall",
    support_cod: "Postförskott",
    not_support_cod: "Kan inte betala lokalt!",
    final_confirm_action: "Slutlig orderbekräftelse",
    pay_and_complete_action: "Betala nu",
    pre_confirm_service: "Skicka förfrågan",
    cross_selling_discount: "Samlingsrabatt",

    errors: {
      no_address: "Välj den adress du vill att din beställning ska skickas till.",
      no_phone: "Ange ett kontaktnummer för att samordna mottagandet av varor.",
      select_billing_country: "Välj ditt faktureringsland",
      select_billing_state: "Välj din skatteregion",
    },
    same_billing_address: "Faktureringsinformation samma som mottagarens information",
    invoice_recipient: "Fakturamottagare",
    same_billing_address_desc:
      "Faktureringsadressen är densamma som leveransadressen.",
    custom_billing_info: "Olika faktureringsuppgifter",
    custom_billing_info_desc:
      "Du kan ange ditt skattenummer och ange en annan adress för fakturering.",
    basket_empty: "Korgen är tom",
    browse_products: "Fortsätt handla",
    extra_shipping_count: "Du kommer att få {count} paket.",
    select_location_error:
      "Hitta platsen för mottagandet av försändelsen på kartan och klicka på indikatorn i mitten av kartan för att fastställa mottagarens exakta adress.",

    billing_business_desc: "Det är ett företagskonto med ett skattenummer.",
    billing_personal_desc: "Det är ett personligt konto.",
    business_vat: {
      enter_details: "Ange faktureringsuppgifter",
      street_address: "Gatuadress",
      number_hint: "Ange landsprefixet för verifiering av EU-moms.",
      verification_details:
        "Vid verifieringen skickas ditt momsregistreringsnummer och dina företagsuppgifter till EU:s system för utbyte av momsinformation (VIES).",
      verify: "Verifiera momsregistreringsnummer",
      complete_details: "Ange ditt registrerade företagsnamn och din fullständiga faktureringsadress för att verifiera.",
      verified: "Momsregistreringsnummer och företagsuppgifter har verifierats. Ordinarie skatteregler gäller för den här beställningen.",
      reverse_charge: "Moms verifierad. Omvänd skattskyldighet gäller för berättigade artiklar i den här beställningen.",
      invalid: "Momsregistreringsnumret kunde inte valideras. Kontrollera numret och landet. Ordinarie skatteregler gäller.",
      unavailable: "Momsverifieringen är tillfälligt otillgänglig. Ordinarie skatteregler gäller.",
      identity_unconfirmed: "VIES kunde inte bekräfta de här företagsuppgifterna. Kontrollera ditt registrerade namn och din adress. Ordinarie skatteregler gäller.",
      not_eligible: "Den här beställningen kvalificerar inte för verifiering av EU-moms. Ordinarie skatteregler gäller.",
      save_failed: "Dina faktureringsändringar kunde inte sparas.",
      retry_save: "Försök spara igen",
    },
    removed_items: {
      title: "Ingår inte i den här beställningen",
      hint: "Du kan fortfarande köpa resten av din kundvagn. Om din plats eller adress är fel kan du rätta den, så kommer artikeln tillbaka i kundvagnen.",
    },

    no_billing_title: "Ingen fakturering",
    no_billing_desc: "Lämna faktureringsadressen tom.",

    can_pay_cod_message:"Du kan betala den här ordern kontant vid leverans.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Timme",
    count_input: "Räkna",
    edit_add_ons: "Redigera tillval",

    price_changed: "Priset har ändrats. nytt pris:",
    offer: "Få {count}x varor med {percent} % rabatt",
    offer_free: "Få {count}x gratis",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Mina adresser",
    subtitle:"Visa dina sparade adresser här och lägg enkelt till en ny.",
    new_action: "Ny adress",
    receiver: "Mottagare",
    address: "Adress",
    building_no: "registreringsskylt",
    building_unit: "enhet",
    postcode: "Postnummer",
    tel: "Telefon",
    description: "Notera",

    map: {
      title: "Mina adresser",
      confirm: "Adressregistrering",
      address_type: "Adress",
      receptor_type: "Mottagare",
    },
    add_dialog: {
      title: "Nytt adressnamn",
      message: "Ange en titel för en ny adress.",
      address_name_input: "Adress (obligatoriskt)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Returförfrågningar",
    subtitle:"Visa dina returförfrågningar här. För artiklar med returpolicy kan du skicka en returförfrågan på ordersidan.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "önskelista",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Mina kommentarer",
    first_post: "Första inlägg",
    last_edit: "Senaste redigering",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Mina presentkort",
    add_action: "Lägg till kort",
    add_card_dialog: {
      title: "Lägg till presentkort",
      message:
        "Ange kortnummer och säkerhetskod. Ett presentkort kommer att läggas till ditt konto.",
      card_number_input: "Kortnummer",
      info: "Obs: När du köper från butiken visas möjligheten att betala med presentkort. Genom att välja det här alternativet kommer beloppet för ditt omladdningssaldo att dras från beställningsbeloppet.",
      add_action: "Kortregistrering",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Jämför produkt",
    action_button: "Jämföra",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Inga produkter har lagts till i jämförelselistan.",
      price: "Pris",
      type: "Typ",
      brand: "varumärke",
      warranty: "Garanti",
      variants_comparison: "Jämför produktvarianter",
      spec: "Tekniska specifikationer",
      pros: "Fördelar",
      cons: "Nackdelar",
      user_review: "Användarkommentarer",
      rating: "Betyg",
      rating_count: "Antal recensioner",
      info: "Du kan dela denna produktjämförelsetabell med dina vänner genom att skicka följande länk, eller komma åt den senare genom att spara den här länken.",
      copy_action: "Kopiera jämförelselänk",
      check_list: ["Ja", "Har"],
      cross_list: ["Nej", "Har inte"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Endast original",
    only_has_discount: "Endast rabatterat",
    price_range: "Prisklass",
    brands: "varumärke",
    main_shop_page: "Butiks huvudsida",
    home: "Hem",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Bästa {user}, Du har köpt den här produkten. Vad tycker du om denna produkt?",
    notification: {
      title: "Grattis",
      message: "Din kommentar har spelats in.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blogg",
    add_new_blog: "Nytt blogginlägg",
    popular: "Populär",
    topics: "Ämnen",
    suggestions: "Förslag",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Om oss",
    terms: "Villkor",
    privacy: "Integritetspolicy",
    contact_us: "Kontakta oss",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Kontakta oss formulär",
    name: "namn",
    email: "E-post",
    phone: "Telefon",
    message: "Meddelande",
    notifications: {
      success: "Ditt meddelande har skickats.",
    },
    submitted_title: "Tack för att du kontaktar oss!",
    submitted_message:
      "Vi uppskattar att du tar dig tid att kontakta oss. Ditt meddelande har tagits emot och vårt team granskar det för närvarande. Vi kommer att svara så snart som möjligt och vi tackar dig för ditt tålamod under denna tid. Ditt intresse och din feedback är viktigt för oss, och vi är angelägna om att ge dig bästa möjliga stöd.",
  },
  store_chat: {
    title: "Chatt",
    open_chat: "Chatta med oss",
    close: "Stäng chatten",
    write: "Skriv ett meddelande",
    photo: "Lägg till ett foto",
    photo_sign_in: "Logga in för att lägga till ett foto",
    photo_invalid: "Välj ett PNG-, JPEG- eller WebP-foto på högst 5 MB.",
    photo_label: "Foto",
    remove_photo: "Ta bort foto",
    emoji: "Emoji",
    hello: "Hej {name},",
    hello_guest: "Hej,",
    help: "hur kan vi hjälpa till?",
    open: "Öppet nu",
    open_until: "Öppet nu, till {time}",
    closed: "Stängt nu",
    closed_until: "Stängt, öppnar igen {time}",
    back_at: "Tillbaka {time}",
    day_time: "{day} kl. {time}",
    answer_minutes: "Svarar oftast inom några minuter",
    answer_hours: "Svarar oftast inom en timme | Svarar oftast inom {count} timmar",
    answer_days: "Svarar oftast inom en dag | Svarar oftast inom {count} dagar",
    answer_morning: "Vi svarar på morgonen",
    answer_open: "Vi svarar när vi öppnar igen",
    team: "{names} svarar här | {names} svarar här",
    answered: "{name} har svarat dig",
    typing: "Skriver…",
    from: "{name} från {shop}",
    about: "Om {name}",
    this_product: "Den här produkten",
    order: "Beställning {code}",
    quick: "Snabba svar",
    conversations: "Dina konversationer",
    sign_in: "Logga in",
    sign_in_help: "Se dina konversationer och beställningar",
    fresh: "Ny konversation",
    start: "Starta en ny konversation",
    end: "Avsluta konversationen",
    ended: "Konversationen avslutades: {day}",
    rate: "Hur gjorde vi?",
    rate_help: "{name} och teamet ser ditt betyg.",
    rate_help_team: "Vårt team ser ditt betyg.",
    thanks: "Tack!",
    rate_1: "Dåligt",
    rate_2: "Sådär",
    rate_3: "Okej",
    rate_4: "Bra",
    rate_5: "Toppen",
    where: "Vart ska vi svara?",
    where_help: "Vårt svar kommer här och via e-post.",
    name: "Ditt namn",
    send_message: "Skicka meddelande",
    sent_title: "Meddelandet har skickats",
    away: "Vi har stängt nu. Vårt svar kommer även via e-post.",
    away_until: "Vi har stängt nu och öppnar igen {time}. Vårt svar kommer även via e-post.",
    sent: "Skickat",
    not_sent: "Inte skickat",
    retry: "Försök igen",
    copy_code: "Kopiera kod",
    off: "rabatt",
    use_in_cart: "Använd i kundvagnen",
    used: "Används i din kundvagn",
    cart_empty: "Lägg först en vara i kundvagnen och använd sedan koden.",
    from_price: "Från {price}",
    up_to: "Upp till {price}",
    until: "till {date}",
    gift_card: "Presentkort",
    gift_added: "Tillagt på ditt konto",
    gift_cards: "Visa mina presentkort",
    in_cart: "I din kundvagn",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Betalningsbekräftelse",
      payment_success: "Betalning genomförd.",
      buy_title: "köpa",
      pay_by_giftcards: "Din beställning betalades med ett presentkort.",
      free_order: "Din beställning är gratis.",
      pay_by_cod: "Din beställning har lagts till som postförskott.",
      pay_by_dir:
        "Din beställning har lagts till. Nu kan du betala med direkt pengaöverföring och sedan ladda upp betalningskvittot på beställningssidan.",
      pay_title: "Betalning",
      qr_code_payment: "QR-kod för betalning har skapats.",
      connecting_to_online_gateway: "Ansluter till onlinebetalningsporten.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Kvar till början",
    title_between_start_end: "Kvar till slutet",
    title_after_end: "Färdiga",
    title_no_start_end: "Utan tidsperiod!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Du kan få en gåva per beställning.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Välj kupong",
    coupon_code: "Kupongskod",
    add_coupon: "Lägg till kupong",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Avokadoformen är inte aktiverad!",
    last_update: "Senaste uppdateringen:",
    step1:
      "1. Ange namn och detaljer för den produkt du vill beställa och klicka på knappen Lägg till.",
    title_plc: "Ange namnet på produkten.",
    description_plc: "Har du fler produktbeskrivningar?",
    link_plc: "Har du en länk till produkten?",
    image: "Produktbild",
    image_msg: "Du kan skicka produktbilden vid behov.",
    add_item: "Lägg till vara",
    items_list: "Lista över efterfrågade produkter",
    currency_msg: "Du måste betala beloppet för denna beställning med denna valuta.",
    step2:
      "2. När du har lagt till alla önskade artiklar klickar du på knappen för begäran om beställningsgranskning. I detta skede kommer vi att granska beställningen och meddela dig om priset. Genom att klicka på denna länk kommer du att kunna se pris och betalningslänk.",
    order_action: "Beställningsregistrering",
    show_all: "Visa allt",
    show_accepted: "Visa bekräftade objekt",
    last_orders: "Lista över dina senaste beställningar",
    pending_status: "under granskning",
    check_now: "Kontrollera ordning",
    add_new_order: "Gör ny beställning",
    pay_online: "Betala online",
    pricing_not_completed_message:
      "Din beställning granskas. Din beställning kommer att granskas och prissättas snart och du kommer att kunna betala beställningen.",

    select_address_message:
      "Ange din adress så kan du skicka beställningen.",

    delete_item_dialog: {
      title: "Ta bort varan från varukorgen",
      message: "Vill du ta bort denna artikel från kundvagnen?",
      action: "Ja, radera",
    },

    notifications: {
      order_success: "Din beställning gjordes framgångsrikt.",
      delete_success: "Objektet raderat.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Skapa beställning",
    message:
      "Skapa listan över produkter du vill köpa genom att skanna produktkoden.",

    currency_msg: "Valutan du vill betala med.",
    order_action: "Betalning",
    add_new_order: "Ny beställning",
    continue_order: "Fortsätt beställa",

    delete_item_dialog: {
      title: "Ta bort varan från varukorgen",
      message: "Vill du ta bort denna artikel från kundvagnen?",
      action: "Ja, radera",
    },
    notifications: {
      order_success: "Din beställning gjordes framgångsrikt.",
      delete_success: "Objektet raderat.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Ladda upp bild på betalningskvittot.",
    upload_payment_receipt_done:
      "✔ Du har redan laddat upp kvittobilden, vänta på vårt godkännande. Om du behöver ändra kan du ersätta den tidigare bilden med en ny.",
    public_form_title: "Kontoinformation för överföring av pengar",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Att göra lista",
      message: "Ange titlarna på det arbete du vill göra och låt köparen veta hur långt det har kommit.",
    },
    booking: {
      title: "Bokning / Bokning",
      message: "Denna beställning kommer att behandlas vid en angiven tidpunkt, kunden har valt önskad period, om du vill göra några ändringar i den valda perioden, meddela kunden.",

      selected_checkin: "Vald incheckning av kund",
      selected_checkout: "Vald utcheckning av kund",
      change_days_question:
        "Behöver du byta under de kundvalda dagarna?",
      show_calendar: "Visa beställningskalender",
    },
    pricing: {
      title: "Prissättning",
      message: "Hur mycket tar du för den här tjänsten?",
    },
    subscription: {
      title: "Prenumeration",
      message:
        "Du kan välja prenumerationsperiod genom att köpa denna tjänst dagligen. Meddela köparen om du vill ändra de standardvärden du redan har angett.",
      duration: "Prenumerationsperiod",
    },
    charge: {
      title: "Avgift",
      message:
        "Du har angett en avgift för denna artikel. Du kan ändra debiteringsbeloppet för varan köpt av kunden.",
      charge: "Avgift",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Väntar på att kontrollera åtkomst...",
    no_access_message:
      "Tyvärr har du inte tillgång till vår butik.<br/> Vänligen kontakta oss.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Dela beställning",
    title: "Dela denna beställning med andra.",
    message:
      "Det är en säker länk, dela den bara med dem du känner. Alla med denna länk kan duplicera din beställning och se den valda adressen. Den kommer att innehålla information om din nuvarande varukorg.",
    valid_period: "Denna länk upphör att gälla efter 48 timmar.",
    import_order_action: "Importorder",
    retrieve_dialog_title: "Hämta extern beställning",
    address_included: "Dela korgartiklar + Adress",
    address_excluded: "Dela endast korgartiklar",
    shared_cart_title: "Din delade kundvagn",
    shared_cart_help: "Gå igenom produkterna och lägg dem i din kundvagn när du är redo.",
    shared_cart_quantity: "Antal: {count}",
    shared_cart_action: "Lägg i min kundvagn",
    shared_cart_added: "Artiklarna har lagts i din kundvagn",
    shared_cart_add_failed: "Artiklarna kunde inte läggas till. Försök igen.",
    shared_cart_unavailable: "Den här kundvagnslänken är inte tillgänglig. Be butiken att skicka en ny länk.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Priser",
    inventory: "Lager",
    discount: "Rabatt",
  },

  rating: {
    product_rating_message:
      "Den här produkten har fått betyget {rate} av 5 stjärnor och betygsatt av {rate_count} personer.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Utforska!",
      same_tags_subtitle: "Hitta fler anmärkningsvärda relaterade föremål.",
      same_category_subtitle: "Hitta fler anmärkningsvärda föremål i denna kategori.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Beställ {product} med",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Se butik för {vendor}",
  },

  login: {
    welcome: "Välkomna",
  },


};
