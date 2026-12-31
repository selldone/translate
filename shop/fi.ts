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
    buy_in_store: "Osta kaupasta",
    buy_handoff: "Siirry kauppaan ja viimeistele ostos.",
    open_image: "Avaa tuotekuva",
    select_media: "Valitse media {number}",
    previous_media: "Edellinen media",
    next_media: "Seuraava media",
    price_unavailable: "Hinta ei saatavilla",
    price_unavailable_help: "Tämän valinnan hinta ei ole saatavilla. Tarkista ajantasainen hinta kaupasta.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Erittäin huono", "Huono", "Normaali", "Hyvä", "Erinomainen"],

  /** @see SFooterSection **/
  footer: {
    map: "Kartta",
    email: "Sähköposti",
    phone: "Puhelin",
    address: "Osoite",

    copyright:
      "Sisällön käyttö vain ei-kaupallisiin tarkoituksiin ja lähteeseen viittaamalla (linkki osoitteeseen {shop_title}). Kaikki oikeudet pidätetään käyttäjälle {shop_title}.",
    powered_by: "Palvelun tarjoaa",
    privacy: "Tietosuojakäytäntö",
    term_of_use: "Käyttöehdot",
    shop_app_setting: "Kaupan asetukset ja GDPR",

    dialog_setting: {
      title: "Kaupan sovellusasetukset",
      app_list: "Luettelo sovelluksista",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Loppuunmyyty",
    review_unit: "Arvostelu",
    not_original: "Ei alkuperäinen",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Suodattaa",
    native: {
      title: "Sovelluksen kirjautuminen",
      message:
        "Tämä sovellus vaatii pääsyn kauppatilisi tietoihin. Tämä sisältää pääsyn nimeen, yhteysnumeroon, osoitteeseen, sähköpostiosoitteeseen, tilaushistoriaan, tilaamiseen ja kommenttien lähettämiseen tähän kauppaan.",
      message_bold:
        "Muista käyttää virallista kauppasovellusta päästäksesi tähän kauppaan.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Järjestä",
    title_small: "Järjestä..",
    nothing: "Ei mitään",
    most_views: "Useimmat näkymät",
    most_likes: "Suosituin",
    most_recent: "Uusin",
    most_sell: "Myydyin",
    cheapest: "Halvin",
    most_expensive: "Kalleimmat",
    only_available: "Saatavilla",
    view_mode: {
      normal: "Normaali",
      grid: "Ruudukko",
      list: "Lista",
      insta: "Insta-tyyli",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Väärennös",
    action: "Huutokauppa",
    compare_limit: "10 kohteen raja",
    compare_add: "Lisää Vertailuun",
    compare_be_in_list: "Vertailulistalla",

    type: "Tyyppi",
    brand: "Brändi",
    category: "Kategoria",
    discount: "Alennus",
    track_price: "Seuraa hintaa",
    waiting_for_auction: "Huutokauppaa odotellessa?",
    inform_auction: "Kerro huutokaupasta",
    return_in_days: "{days} päivän palautusoikeus",
    support24h7: "Tuki 24 tuntia 7 päivää",
    support_normal: "Työaikatuki",
    original_guarantee: "Alkuperäinen takuu",
    cod_payment: "Postiennakkotuki",

    pros: "Plussat",
    cons: "Haittoja",

    external_link: "Lue lisää",
    notifications: {
      congratulation: "Onnittelut",
      waiting_list_add_success:
        "Ilmoitamme sinulle, kun tämä tuote huutokaupataan.",
      waiting_list_delete_success: "Poistuit huutokaupan jonotuslistalta.",
    },

    offer_message: "Osta {min_quantity} Saat {percent}% alennusta näistä tuotteista",
    up_to: "Jopa {per_order}x tilausta kohti",
    get_free: "SAAT ILMAISEKSI",
    get_off: "SAAT {percent}% ALennusta",
    select_a_vendor_message: "Valitse toimittaja.",
    product_description_header: "Esittelyssä {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Laskutettava määrä · {count} {unit}",
    estimated_total: "Arvioitu kokonaissumma",
    enter_area: "Syötä leveys ja pituus",
    enter_volume: "Syötä leveys, pituus ja korkeus",
    check_dimensions: "Tarkista merkityt mitat",
    minimum_size: "Vähimmäislaskutus · {count} {unit}",
    invalid_dimension: "Syötä {range} {unit}",
    min_dimension: "Vähintään {min} {unit}",
    max_dimension: "Enintään {max} {unit}",
    size_unavailable: "Tämä koko ei mahdu saatavilla olevan määrän rajoihin. Tarkista mitat.",
    update_size: "Päivitä koko ostoskoriin",
    waiting_for_availability: "Odotetaan saatavuutta",
    inform_me_when_available: "Odotatko tätä?",
    pay_buy: "Maksa ja osta",
    quantity: "Kreivi",
    quantity_in_basket: "Tuotteet ostoskorissa",
    count_unit: "x",
    remove: "Poista",
    add_to_basket: "Lisää ostoskoriin",
    buy: "Ostaa",
    subscribe_now: "Tilaa nyt",
    unsubscribe: "Lopeta tilaus",
    select_a_subscription_plan: "Valitse ensin suunnitelma!",
    manage_subscriptions: "Hallinnoi tilauksia",
    notifications: {
      inform_add_success: "Ilmoitamme, kun se on saatavilla.",
      inform_remove_success: "Sinut on poistettu jonotuslistalta.",
    },
    zip_pin_input: "Postinumero / PIN",
    zip_pin_not_available_msg: "Ei saatavilla tässä sijainnissa!",
    zip_pin_placeholder: "Valitse postinumero/PIN-koodi...",
    sales_location: "Mistä ostat?",
    sales_location_country: "Maa",
    sales_location_state: "Osavaltio tai alue",
    sales_location_postal: "Postinumero",
    sales_location_use: "Käytä tätä sijaintia",
    sales_location_saved: "Sijainti valittu",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Arvostelu",
    spec: "Tekniset tiedot",
    comments: "Kommentit",
    price: "Hinta",
    rate: "Arvio",
    comment: "Kommentti",
    warranty: "Takuu",
    return_policy: "PALAUTUSKÄYTÄNTÖ",
    guide: "Opas",
    shipping: "laivaus",
    related_products_title: "Liittyvät tuotteet",
    related_categories_title: "Tutustu kokoelmiin",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Tilaushistoria",
      profile: "Profiilini",
      favorites: "Suosikkikohteet",
      gift_cards: "Lahjakortit",
      return_requests: "Palautetut tilaukset",
      basket: "Ostoskärry",
    },
    user_menu: {
      my_shops: "Omat kaupat",
      go_to_admin: "Hallinnoi {shop_name}",
      exit_from: "Kirjaudu ulos {shop_name}",
      logout_failed: "Uloskirjautuminen epäonnistui. Yritä uudelleen.",
      chips: "{chips} pelimerkkiä",
    },
    login_to_shop: "Kirjaudu kauppaan",
    login_to_shop_short: "Kirjaudu sisään",
    item_in_basket_message: "{count} Tämä tuote on ostoskorissasi.",
    search_title: "Hae kaupasta {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Kärry",
    basket_is_empty: "Ostoskorisi on tyhjä.",
    total_price: "Kaikki yhteensä",
    view_basket: "Ostoskorisi",
    more: "Lisää...",
    accept_and_pay: "Tarkista",
    items: "Tuote(t)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Hylätty",
    table: {
      code: "Tilauskoodi",
      reserved: "Päivämäärä",
      delivery_state: "Toimituksen tila",
      price: "Kokonaishinta",
      status: "Maksun tilanne",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Tilauskoodi",
      items: "Tuotteet",
      reserved: "Päivämäärä",
      delivery_state: "Viimeisin tila",
      price: "Kokonaishinta",
      status: "Maksun tilanne",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Lahjakortti",
      comments: "Kommentit",
      favorites: "Suosikit",
      return_requests: "Palauttaa",
      addresses: "Osoitteet",
      profile: "profiili",
      orders: "Tilaukset",
      wallets: "Lompakot",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Omat lompakot",
    subtitle: "Jos olet oikeutettu ja cashback-ohjelma on aktiivinen, osa tilauksestasi hyvitetään lompakkoosi. Voit käyttää näitä varoja seuraavassa ostoksessasi."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Oman lompakon saldo',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Tilaus",

    hero: {
      placed: "Tilattu {date}",
      items: "{count} tuote | {count} tuotetta",
      track: "Seuraa pakettia",
      cancel_countdown: "Aikaa jäljellä ennen tilauksen peruuntumista:",
      pay: { title: "Viimeistele maksu", lead: "Tilauksesi on tallennettu. Maksa nyt, niin välitämme sen myyjälle." },
      review: { title: "Tilaus vastaanotettu", lead: "Myyjä tarkistaa tilauksesi ja vahvistaa sen pian." },
      confirmed: { title: "Tilaus vahvistettu", lead: "Myyjä on vahvistanut tilauksesi ja alkaa valmistella sitä." },
      preparing: { title: "Tilaustasi valmistellaan", lead: "Myyjä valmistelee tilaustasi." },
      sent: { title: "Matkalla sinulle", lead: "Tilauksesi on lähetetty. Seuraa sitä alla olevien seurantatietojen avulla." },
      pickup: { title: "Noudettavissa", lead: "Tilauksesi odottaa sinua noutopisteessä." },
      pickup_action: "Noutotiedot",
      delivered: {
        title: "Toimitettu",
        lead: "Tilauksesi on valmis. Kiitos ostoksestasi.",
        lead_dated: "Tilauksesi toimitettiin {date}.",
        lead_return: "Palautuskelpoiset tuotteet voi palauttaa {date} asti.",
      },
      cancelled: { title: "Tilaus peruttu", lead: "Tämä tilaus peruttiin." },
    },

    credit_notes: {
      title: "Hyvityslaskut",
      invoice: "Alkuperäinen lasku",
      issued: "Päivätty {date}",
      full: "Täysi hyvitys",
      partial: "Osittainen hyvitys",
      preview: "Näytä PDF",
      preview_named: "Näytä hyvityslaskun {number} PDF",
      download: "Lataa PDF",
      download_named: "Lataa hyvityslaskun {number} PDF",
      unavailable: "Hyvityslaskuja ei voitu ladata.",
      denied: "Hyvityslaskut eivät ole saatavilla tällä tilauksen käyttöoikeudella.",
      pdf_unavailable: "PDF-tiedostoa ei voitu avata. Yritä uudelleen.",
      retry: "Yritä uudelleen",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Maksu",
      payment_waiting: "odottaa maksua",
      payment_completed: "Maksettu",
      table: {
        title: "Otsikko",
        amount: "Määrä",
        description: "Kuvaus",
      },
      total_payment: "Maksettu summa",
      discount: "Alennus",
      discount_code: "Alennuskoodi",
      delivery_fee: "Toimituskulut",
      delivery_fee_after: "Toimitusta ei maksettu",

      total_price: "Tuotteiden kokonaishinta",
      total_items_discount: "Tuotteet alennus",
      total_price_after_offers: "Yhteensä tarjousten jättämisen jälkeen",
      total_order_price_before_tax: "Kokonaishinta ennen veroja",

      buyer_payment: "Ostajan maksun summa",

      payment_is_in_require_capture_message:
        "Olemme vastaanottaneet maksusi, mutta sitä ei ole vielä vahvistettu.",
      settle_the_earlier_bill_first: "Maksa aiempi lasku ensin!",
      total: "Yhteensä",
      invoice_pdf: "Lataa lasku (PDF)",
      details: "Maksutiedot",
      subscribed: "Kestotilaus aktiivinen",
      unsubscribed: "Kestotilaus peruttu",
      not_paid_yet: "Ei vielä maksettu",
      cash_review_pending: "Käteismaksua tarkistetaan",
      by_subscription: "Kestotilauksella",
      portal: "Hallitse kestotilausta",
      portal_note: "Laskutushistoria, nykyiset paketit ja tallennetut maksutavat.",
    },
    billing: {
      title: "Laskutustiedot",
      tax_id: "Verotunnus",
    },
    chat: {
      empty: "Kysyttävää tilauksesta? Lähetä viesti myyjälle täällä.",
      placeholder: "Kirjoita viesti myyjälle",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Asiakas ei saapunut",
      your_timezone: "Aikavyöhykkeesi",
      provider_time: "Palveluntarjoajan aika",
      add_to_calendar: "Lisää kalenteriin",
      appointment_reminder: "Lähetä minulle sähköposti tunti ennen tapaamista",
      title: "Palvelun eteneminen",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Palautuspyynnöt",
    },
    files: {
      scan_note: "Tarkista ladatut tiedostot virustorjuntaohjelmalla ennen kuin avaat ne.",
      count: "{count} tiedosto | {count} tiedostoa",
      contact: "Ota yhteyttä kauppaan",
      paused: "Lataukset ovat tauolla.",
      paused_until: "Lataukset ovat tauolla {date} asti.",
      paused_note: "Tiedostosi on tallessa ja tilauksesi säilyy tililläsi. Ota yhteyttä kauppaan.",
      paused_until_note: "Kaupan lataukset on toistaiseksi käytetty. Tiedostosi on tallessa ja tilauksesi säilyy tililläsi. Jos tarvitset tiedoston aiemmin, ota yhteyttä kauppaan.",
      paused_list_note: "Jos tarvitset tiedoston aiemmin, ota yhteyttä kauppaan.",
      gone: "Tämä tiedosto ei ole enää saatavilla.",
      gone_note: "Ota yhteyttä kauppaan. Tilauksesi ja sen kuitti säilyvät tililläsi.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Peruuttamisoikeus",
      withdrawn: "Tämä tilaus on peruttu.",
      until: "Voit perua tämän tilauksen {date} asti.",
      expired: "Tämän tilauksen peruutusaika on päättynyt.",
      expired_on: "Tämän tilauksen peruutusaika päättyi {date}.",
      no_auto_refund:
        "Automaattista hyvitystä ei tueta tälle maksutavalle. Ota yhteyttä myyjään.",
      action: "Peru tilaus",
      confirm_title: "Vahvista tilauksen peruminen",
      confirm_message:
        "Tämä pyytää maksetusta summasta täyden automaattisen hyvityksen. Jos tilausta ei ole lähetetty, se perutaan automaattisesti.",
      confirm_check:
        "Vahvistan, että haluan perua tämän tilauksen ja pyytää täyttä hyvitystä.",
      confirm_action: "Vahvista peruminen",
      submitted: "Tilauksen peruminen on lähetetty.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Toimitus",
      subtitle: "Ostajan tiedot",
      confirm_received_action: "Vahvista tuotteen kuitti",
      confirm_received_info:
        "Napsauta vahvistuspainiketta, jos olet vastaanottanut tilauksen. Tarvittaessa voit lähettää lähetteen, jos saat vahvistuksen.",
      confirm_title: "Saitko tilauksesi?",
      confirm_pickup_title: "Noudditko tilauksesi?",
      confirm_auto: "Muuten tilaus merkitään valmiiksi automaattisesti {when}.",
      Recipient: "Vastaanottaja",
      bill: "Lasku",
      name: "Nimi",
      tel: "Puhelin",
      email: "Sähköposti",
      country: "Maa",
      state: "Osavaltio",
      city: "Kaupunki",
      address: "Osoite",
      building_no: "Rakennuksen numero",
      unit_no: "YKSIKKÖNUMERO",
      postal_code: "Postinumero",
      description: "Kuvaus",
      order_delivered: "Tilaus on toimitettu.",
      delivery_time: "Toimitusaika",
      tracking_code: "Seurantakoodi",
      tracking_url: "Seuranta-url",
      copy: "Kopioi",
      copied: "Kopioitu",
      track_carrier: "Seuraa kuljetusyhtiön sivustolla",
      delivered_on: "Toimitettu {date}.",
      picked_up_on: "Noudettu {date}.",
      cancelled_before_ship:
        "Tämä tilaus peruttiin ennen lähetystä. Mitään ei toimiteta.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Lähetyksen seuranta",
        pickup_title: "Noudon seuranta",
        carrier: "Kuljetusyhtiö",
        service: "Kuljetuspalvelu",
        courier: "Kaupan lähetti",
        store: "Kaupan oma toimitus",
        call_courier: "Soita lähetille",
        waiting: "Seurantapäivitykset näkyvät täällä, kun tilaus on lähetetty.",
        waiting_pickup:
          "Näet täältä, kun tilauksesi on noudettavissa.",
        placed: "Tilaus tehty",
        scheduled: "Kuljetusyhtiön nouto sovittu",
        sent_service: "Luovutettu kuljetusyhtiölle {carrier}",
        sent_courier: "Luovutettu lähetille",
        sent_store: "Lähettäjä: {seller}",
        ready: "Noudettavissa",
        ready_note: "Tilauksesi odottaa sinua noutopisteessä.",
        transit: "Kuljetuksessa",
        transit_service:
          "{carrier} kuljettaa pakettiasi. Uudet seurantatiedot näkyvät täällä.",
        transit_courier: "{carrier} on matkalla tilauksesi kanssa.",
        transit_store:
          "{seller} toimittaa tämän tilauksen itse. Tällä toimitustavalla ei ole reaaliaikaista seurantaa.",
        scan: "Kuljetusyhtiön päivitys",
        cod_paid: "Maksu peritty toimituksen yhteydessä",
        delivered: "Toimitettu",
        delivered_note: "Luovutettu vastaanottajalle",
        picked_up: "Noudettu",
        picked_up_note: "Noudettu noutopisteestä",
        returned: "Palautettu myyjälle",
        returned_note: "Paketti palautettiin, eikä se tavoittanut sinua.",
        canceled: "Lähetys peruttu",
        canceled_note: "Myyjä tai kuljetusyhtiö perui tämän lähetyksen.",
        next_delivery: "Toimitus",
        next_pickup: "Nouto",
      },

      notifications: {
        confirm_delivery: "Tilauksesi on vahvistettu.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Tavaran alkuperäisyyden takuu",
      return: "Palata",
      return_item: "Palauta tuote",
      customized: "Mukautettu",
      waiting_confirm: "Odottaa myyjän vahvistusta tälle tuotteelle",
      returnable_until: "Palautettavissa {date} asti",
      return_requested: "Palautusta pyydetty",
      view_request: "Näytä pyyntö",
      table: {
        product: "tuotteen nimi",
        count: "Kreivi",
        unit_price: "Yksikköhinta",
        total_price: "Kokonaishinta",
        discount: "Alennus",
        final_price: "Lopullinen hinta",
        returned: "Palannut",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Palata",
    count_input: "Palautettujen tuotteiden määrä",
    count_input_message: "Kuinka monta tuotetta palautat?",
    reason_input: "syy palata",
    reason_input_message: "Valitse syy tämän tuotteen palauttamiseen.",
    note_input: "Kuvaus",
    note_input_hint: "Kerro palautuksen syy..",
    note_input_message:
      "Kerro tarvittaessa tämän tuotteen palauttamisen syy.",
    media_message:
      "Voit ladata tuotteen kuvan, äänen tai videon tänne saadaksesi paremman tuen tuotteen tilatiedoille. Tiedoston valinta lähettää ja vahvistaa automaattisesti.",
    video: "Video",
    voice: "Ääni",
    add_action: "Lähetä palautuspyyntö",
    notifications: "Palautuspyyntösi on rekisteröity onnistuneesti.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Tilaus",
    info: {
      title: "Ostettu virtuaalinen tuote",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Henkilötietoni",
    name: "Nimi",
    email: "Sähköposti",
    tel: "Puh",
    identity: "Todennus",
    success_kyc: "Vahvistettu KYC",
    no_kyc: "Ei KYC:tä",
    club: "Käyttäjätaso",
    subscription: "Uutisten tilaus",
    leave_shop: "Poistu tästä kaupasta ja poista kaikki asiakastaso",
    leave_shop_action: "Poistu kaupasta",
    edit_personal_info: "Muokkaa henkilökohtaisia tietoja",
    leave_dialog: {
      title: "Poistu kaupasta",
      message:
        "Tämän kaupan tilauksen peruuttaminen ei poista tilaustietojasi ja tietueitasi.",
      action: "Lähde",
    },
    notifications: {
      leave_success: "Poistu kaupasta",
    },
    club_table: {
      discount: "Alennus",
      limit: "Raja",
      currency: "Valuutta",
      free_shipping: "Ilmainen toimitus",
    },

    my_profile: {
      title: "Oma profiili",
      subtitle: "Tämä on asiakasprofiilini tieto tälle kaupalle.",
      edit_action: "Muokkaa profiilia"
    },
    subscribe_status: {
      subscribed: "Olen tilannut uusimmat uutiset ja tarjoukset sähköpostitse.",
      unsubscribed: "En ole tilannut uutisia tai tarjouksia sähköpostitse."
    },
    my_club: {
      subtitle: "Oma klubitasoni ja sen edut."
    },
    kyc: {
      subtitle: "Tämä on globaali tunnistautumistietoni."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Varauksen ennakkomaksu",
    deposit_preview: {
      now: "Ennakkomaksu nyt",
      confirms: "Myyjä vahvistaa",
      manual: "Ei automaattista veloitusta",
      later: "Maksa vahvistuksen jälkeen",
      note: "Ennakkomaksu vähennetään kokonaissummasta. Maksa loppusumma tilaussivulla.",
      refunds: "Ennakkomaksun palautus",
      rate: "{percent} % ennakkomaksustasi",
      kept: "Myyjälle jää",
    },
    service_balance: "Loppumaksu myyjän vahvistuksen jälkeen",
    service_cancel_refund: "Palautus peruutuksesta",
    service_no_show_refund: "Palautus, jos et saavu paikalle",
    service_other_refund: "Kaikki muut maksut palautetaan kokonaan.",
    service_deposit_separate: "Tilaa ennakkomaksua edellyttävät palvelut erikseen.",
    vendor_service_contact_notice: "Tätä tilausta käsittelevät myyjät näkevät sähköpostiosoitteesi sekä mahdollisesti antamasi nimen ja puhelinnumeron.",
    order_summary: "Tilauksen yhteenveto",
    bill_unavailable: "Kokonaissummaa ei voitu laskea.",
    retry_bill: "Yritä uudelleen",
    title: "Ostoskärry",
    total_price: "Kokonaismäärä",
    shipping: "Toimituskulut",
    free_shipping: "Ilmainen toimitus",
    shipping_not_pay: "Ei sisälly",
    total_discount: "Kokonaisalennus",
    customer_club: "Asiakasklubin jäsen",
    customer_club_discount: "Jäsenalennus",
    final_price: "Viimeinen maksu",
    lead_time: "Valmistelu aika",
    lead_time_unit: "Tunnin",
    receive_time: "Suositeltu toimitusaika",
    select_time: "Valitse Toimitusaika",
    no_select_time: "Niin pian kuin mahdollista",
    transportation_type: "Toimitustyyppi",
    days_input: "Toimituspäivät",
    days_input_label: "päivää",
    days_input_no_data: "Valitse vähintään yksi päivä",
    time_input: "Toimitusaika",
    time_input_label: "Toimitus klo",
    time_input_label_no_data: "Valitse vähintään yksi aikaväli",
    support_cod: "Postiennakko",
    not_support_cod: "Ei voi maksaa paikan päällä!",
    final_confirm_action: "Lopullinen tilausvahvistus",
    pay_and_complete_action: "Maksa nyt",
    pre_confirm_service: "Lähetä pyyntö",
    cross_selling_discount: "Keräysalennus",

    errors: {
      no_address: "Valitse osoite, johon haluat tilauksesi lähetettävän.",
      no_phone: "Syötä yhteysnumero tavaroiden vastaanoton koordinoimiseksi.",
      select_billing_country: "Valitse laskutusmaasi",
      select_billing_state: "Valitse veroalueesi",
    },
    same_billing_address: "Laskutustiedot samat kuin vastaanottajan tiedot",
    invoice_recipient: "Laskun vastaanottaja",
    same_billing_address_desc:
      "Laskutusosoite on sama kuin toimitusosoite.",
    custom_billing_info: "Eri laskutustiedot",
    custom_billing_info_desc:
      "Voit syöttää TAX-numerosi ja asettaa toisen laskutusosoitteen.",
    basket_empty: "Kori on tyhjä",
    browse_products: "Jatka ostoksia",
    extra_shipping_count: "Saat {count} pakettia.",
    select_location_error:
      "Etsi lähetyksen vastaanottopaikka kartalta ja napsauta kartan keskellä olevaa osoitinta saadaksesi tarkan vastaanottajan osoitteen.",

    billing_business_desc: "Se on yritystili, jolla on TAX-numero.",
    billing_personal_desc: "Se on henkilökohtainen tili.",
    business_vat: {
      enter_details: "Syötä laskutustiedot",
      street_address: "Katuosoite",
      number_hint: "Lisää maatunnus EU:n ALV-tarkistusta varten.",
      verification_details:
        "Tarkistuksessa ALV-numerosi ja yritystietosi lähetetään EU:n arvonlisäverotietojen vaihtojärjestelmään (VIES).",
      verify: "Tarkista ALV-numero",
      complete_details: "Syötä yrityksesi rekisteröity nimi ja täydellinen laskutusosoite tarkistusta varten.",
      verified: "ALV-numero ja yritystiedot tarkistettu. Tilaukseen sovelletaan tavallisia verosääntöjä.",
      reverse_charge: "ALV tarkistettu. Tilauksen soveltuviin tuotteisiin sovelletaan käännettyä verovelvollisuutta.",
      invalid: "ALV-numeroa ei voitu vahvistaa. Tarkista numero ja maa. Tavallisia verosääntöjä sovelletaan.",
      unavailable: "ALV-tarkistus ei ole tilapäisesti käytettävissä. Tavallisia verosääntöjä sovelletaan.",
      identity_unconfirmed: "VIES ei voinut vahvistaa näitä yritystietoja. Tarkista rekisteröity nimi ja osoite. Tavallisia verosääntöjä sovelletaan.",
      not_eligible: "Tämä tilaus ei ole oikeutettu EU:n ALV-tarkistukseen. Tavallisia verosääntöjä sovelletaan.",
      save_failed: "Laskutustietojen muutoksia ei voitu tallentaa.",
      retry_save: "Yritä tallentaa uudelleen",
    },
    removed_items: {
      title: "Ei sisälly tähän tilaukseen",
      hint: "Voit silti ostaa muut ostoskorisi tuotteet. Jos sijaintisi tai osoitteesi on väärin, korjaa se, niin tuote palaa ostoskoriin.",
    },

    no_billing_title: "Ei laskutusta",
    no_billing_desc: "Jätä laskutusosoite tyhjäksi.",

    can_pay_cod_message:"Voit maksaa tämän tilauksen käteisellä toimituksen yhteydessä.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Tunnin",
    count_input: "Kreivi",
    edit_add_ons: "Muokkaa lisävalintoja",

    price_changed: "Hinta on muuttunut. uusi hinta:",
    offer: "Saat {count}x tuotteen {percent}% alennuksella",
    offer_free: "Saat {count}x ilmaiseksi",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Omat osoitteet",
    subtitle:"Näet tallennetut osoitteesi täällä ja voit lisätä uuden helposti.",
    new_action: "Uusi osoite",
    receiver: "Vastaanottaja",
    address: "Osoite",
    building_no: "rekisterikilpi",
    building_unit: "yksikkö",
    postcode: "Postinumero",
    tel: "Puh",
    description: "Huomautus",

    map: {
      title: "Omat osoitteet",
      confirm: "Osoitteen rekisteröinti",
      address_type: "Osoite",
      receptor_type: "Vastaanottaja",
    },
    add_dialog: {
      title: "Uusi osoitteen nimi",
      message: "Kirjoita otsikko uudelle osoitteelle.",
      address_name_input: "Osoite (pakollinen)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Palautuspyynnöt",
    subtitle:"Näet palautuspyyntösi täällä. Palautuskäytännön piirissä oleville tuotteille voit lähettää palautuspyynnön tilaussivulla.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Toivelista",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Omat kommentit",
    first_post: "Ensimmäinen postaus",
    last_edit: "Viimeisin muokkaus",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Minun lahjakortit",
    add_action: "Lisää kortti",
    add_card_dialog: {
      title: "Lisää lahjakortti",
      message:
        "Syötä kortin numero ja turvakoodi. Lahjakortti lisätään tilillesi.",
      card_number_input: "Kortin numero",
      info: "Huomaa: Kun ostat kaupasta, sinulle näytetään mahdollisuus maksaa lahjakorteilla. Valitsemalla tämän vaihtoehdon lataussaldosi summa vähennetään tilauksen summasta.",
      add_action: "Kortin rekisteröinti",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Vertaa tuotetta",
    action_button: "Vertailla",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Vertailulistalle ei lisätty tuotteita.",
      price: "Hinta",
      type: "Tyyppi",
      brand: "Brändi",
      warranty: "Takuu",
      variants_comparison: "Vertaa tuotevariaatioita",
      spec: "Tekniset tiedot",
      pros: "Plussat",
      cons: "Haittoja",
      user_review: "Käyttäjien kommentit",
      rating: "Luokitus",
      rating_count: "Arvostelujen määrä",
      info: "Voit jakaa tämän tuotevertailutaulukon ystäviesi kanssa lähettämällä seuraavan linkin tai päästä siihen myöhemmin tallentamalla tämän linkin.",
      copy_action: "Kopioi vertailulinkki",
      check_list: ["Joo", "On"],
      cross_list: ["Ei", "Ei ole"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Vain alkuperäiset",
    only_has_discount: "Vain alennettu",
    price_range: "Hintaluokka",
    brands: "Brändi",
    main_shop_page: "Kaupan pääsivu",
    home: "Koti",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Hyvä {user}, olet ostanut tämän tuotteen. Mitä mieltä olet tästä tuotteesta?",
    notification: {
      title: "Onnittelut",
      message: "Kommenttisi on tallennettu.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blogi",
    add_new_blog: "Uusi blogi",
    popular: "Suosittu",
    topics: "Aiheet",
    suggestions: "Ehdotukset",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Meistä",
    terms: "Käyttöehdot",
    privacy: "Tietosuojakäytäntö",
    contact_us: "Ota meihin yhteyttä",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Ota yhteyttä -lomake",
    name: "Nimi",
    email: "Sähköposti",
    phone: "Puhelin",
    message: "Viesti",
    notifications: {
      success: "Viestisi on lähetetty.",
    },
    submitted_title: "Kiitos, että otit yhteyttä meihin!",
    submitted_message:
      "Arvostamme aikaasi, jonka olet ottanut meihin yhteyttä. Viestisi on vastaanotettu ja tiimimme tarkistaa sitä parhaillaan. Vastaamme mahdollisimman pian ja kiitämme kärsivällisyydestäsi tänä aikana. Kiinnostuksesi ja palautteesi ovat meille tärkeitä, ja olemme sitoutuneet tarjoamaan sinulle parasta mahdollista tukea.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Chattaile kanssamme",
    close: "Sulje chat",
    write: "Kirjoita viesti",
    photo: "Lisää kuva",
    photo_sign_in: "Kirjaudu sisään lisätäksesi kuvan",
    photo_invalid: "Valitse enintään 5 MB:n PNG-, JPEG- tai WebP-kuva.",
    photo_label: "Kuva",
    remove_photo: "Poista kuva",
    emoji: "Emoji",
    hello: "Hei {name},",
    hello_guest: "Hei,",
    help: "miten voimme auttaa?",
    open: "Avoinna nyt",
    open_until: "Avoinna nyt, {time} asti",
    closed: "Suljettu nyt",
    closed_until: "Suljettu, avaamme taas: {time}",
    back_at: "Palaamme: {time}",
    day_time: "{day} klo {time}",
    answer_minutes: "Vastaa yleensä muutamassa minuutissa",
    answer_hours: "Vastaa yleensä tunnin sisällä | Vastaa yleensä {count} tunnin sisällä",
    answer_days: "Vastaa yleensä päivän sisällä | Vastaa yleensä {count} päivän sisällä",
    answer_morning: "Vastaamme aamulla",
    answer_open: "Vastaamme, kun avaamme taas",
    team: "{names} vastaa täällä | {names} vastaavat täällä",
    answered: "{name} vastasi sinulle",
    typing: "Kirjoittaa…",
    from: "{name} ({shop})",
    about: "Aihe: {name}",
    this_product: "Tämä tuote",
    order: "Tilaus {code}",
    quick: "Pikavastaukset",
    conversations: "Keskustelusi",
    sign_in: "Kirjaudu sisään",
    sign_in_help: "Näe keskustelusi ja tilauksesi",
    fresh: "Uusi keskustelu",
    start: "Aloita uusi keskustelu",
    end: "Lopeta keskustelu",
    ended: "Keskustelu päättyi: {day}",
    rate: "Miten onnistuimme?",
    rate_help: "{name} ja tiimi näkevät arviosi.",
    rate_help_team: "Tiimimme näkee arviosi.",
    thanks: "Kiitos!",
    rate_1: "Huono",
    rate_2: "Heikko",
    rate_3: "Ihan ok",
    rate_4: "Hyvä",
    rate_5: "Loistava",
    where: "Minne vastaamme?",
    where_help: "Vastauksemme tulee tänne ja sähköpostiin.",
    name: "Nimesi",
    send_message: "Lähetä viesti",
    sent_title: "Viesti lähetetty",
    away: "Olemme nyt suljettu. Vastauksemme tulee myös sähköpostiin.",
    away_until: "Olemme nyt suljettu ja avaamme taas: {time}. Vastauksemme tulee myös sähköpostiin.",
    sent: "Lähetetty",
    not_sent: "Ei lähetetty",
    retry: "Yritä uudelleen",
    copy_code: "Kopioi koodi",
    off: "alennus",
    use_in_cart: "Käytä ostoskorissa",
    used: "Käytössä ostoskorissasi",
    cart_empty: "Lisää ensin tuote ostoskoriin ja käytä sitten tätä koodia.",
    from_price: "Alkaen {price}",
    up_to: "Enintään {price}",
    until: "{date} asti",
    gift_card: "Lahjakortti",
    gift_added: "Lisätty tilillesi",
    gift_cards: "Näytä lahjakorttini",
    in_cart: "Ostoskorissasi",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Maksuvahvistus",
      payment_success: "Maksu suoritettu.",
      buy_title: "Ostaa",
      pay_by_giftcards: "Tilauksesi on maksettu lahjakortilla.",
      free_order: "Tilauksesi on ilmainen.",
      pay_by_cod: "Tilauksesi on lisätty postiennakolla.",
      pay_by_dir:
        "Tilauksesi on lisätty onnistuneesti. Nyt voit maksaa suoralla rahansiirrolla ja ladata maksukuitin tilaussivulle.",
      pay_title: "Maksu",
      qr_code_payment: "Maksun QR-koodi osoite luotu.",
      connecting_to_online_gateway: "Yhteyden muodostaminen online-maksuyhdyskäytävään.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Pysyi alkuun",
    title_between_start_end: "Pysyi loppuun asti",
    title_after_end: "Valmis",
    title_no_start_end: "Ilman aikajaksoa!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Voit saada yhden lahjan per tilaus.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Valitse kuponki",
    coupon_code: "Kuponkikoodi",
    add_coupon: "Lisää kuponki",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Avokado-lomake ei ole käytössä!",
    last_update: "Viimeisin päivitys:",
    step1:
      "1. Syötä tilattavan tuotteen nimi ja tiedot ja napsauta Lisää-painiketta.",
    title_plc: "Syötä tuotteen nimi.",
    description_plc: "Onko sinulla lisää tuotekuvauksia?",
    link_plc: "Onko sinulla linkkiä tuotteeseen?",
    image: "Tuotekuva",
    image_msg: "Voit lähettää tuotekuvan tarvittaessa.",
    add_item: "Lisää tavara",
    items_list: "Luettelo pyydetyistä tuotteista",
    currency_msg: "Sinun on maksettava tämän tilauksen summa tällä valuutalla.",
    step2:
      "2. Kun olet lisännyt kaikki haluamasi tuotteet, napsauta tilauksen tarkistuspyyntöpainiketta. Tässä vaiheessa tarkistamme tilauksen ja ilmoitamme sinulle hinnan. Klikkaamalla tätä linkkiä näet hinnan ja maksulinkin.",
    order_action: "Tilauksen rekisteröinti",
    show_all: "Näytä kaikki",
    show_accepted: "Näytä vahvistetut kohteet",
    last_orders: "Luettelo viimeaikaisista tilauksistasi",
    pending_status: "tarkistettavana",
    check_now: "Tarkista tilaus",
    add_new_order: "Tee uusi tilaus",
    pay_online: "Maksa verkossa",
    pricing_not_completed_message:
      "Tilaustasi tarkistetaan. Tilauksesi tarkistetaan ja hinnoitellaan pian, ja voit maksaa tilauksen.",

    select_address_message:
      "Anna osoitteesi, niin voit lähettää tilauksen.",

    delete_item_dialog: {
      title: "Poista tuote ostoskorista",
      message: "Haluatko poistaa tämän tuotteen ostoskorista?",
      action: "Kyllä, poista",
    },

    notifications: {
      order_success: "Tilauksesi on tehty onnistuneesti.",
      delete_success: "Kohde poistettu.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Tilauksen luominen",
    message:
      "Luo luettelo tuotteista, jotka haluat ostaa skannaamalla tuotekoodi.",

    currency_msg: "Valuutta, jolla haluat maksaa.",
    order_action: "Maksu",
    add_new_order: "Uusi järjestys",
    continue_order: "Jatka tilausta",

    delete_item_dialog: {
      title: "Poista tuote ostoskorista",
      message: "Haluatko poistaa tämän tuotteen ostoskorista?",
      action: "Kyllä, poista",
    },
    notifications: {
      order_success: "Tilauksesi on tehty onnistuneesti.",
      delete_success: "Kohde poistettu.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Lataa maksukuitin kuva.",
    upload_payment_receipt_done:
      "✔ Olet jo ladannut kuittikuvan, odota hyväksyntäämme. Jos haluat muuttaa, voit korvata edellisen kuvan uudella.",
    public_form_title: "Tilitiedot rahansiirtoa varten",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Tehtävälista",
      message: "Määritä haluamasi työn otsikot ja kerro ostajalle, kuinka pitkälle se on edennyt.",
    },
    booking: {
      title: "Varaus/varaus",
      message: "Tämä tilaus käsitellään määrättynä ajankohtana, asiakas on valinnut haluamasi ajanjakson, jos haluat tehdä muutoksia valitulla jaksolla, ilmoita siitä asiakkaalle.",

      selected_checkin: "Asiakkaan valitsema sisäänkirjautuminen",
      selected_checkout: "Asiakkaan valitsema uloskirjautuminen",
      change_days_question:
        "Pitääkö sinun vaihtaa asiakkaan valitsemien päivien aikana?",
      show_calendar: "Näytä tilauskalenteri",
    },
    pricing: {
      title: "Hinnoittelu",
      message: "Paljonko veloitat tästä palvelusta?",
    },
    subscription: {
      title: "Tilaus",
      message:
        "Voit valita tilausjakson ostamalla tämän palvelun päivittäin. Kerro ostajalle, jos haluat muuttaa jo syöttämiäsi oletusarvoja.",
      duration: "Tilausaika",
    },
    charge: {
      title: "Lataa",
      message:
        "Olet määrittänyt veloituksen tästä tuotteesta. Voit muuttaa asiakkaan ostaman tuotteen veloitussummaa.",
      charge: "Lataa",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Odotetaan pääsyn tarkistamista...",
    no_access_message:
      "Valitettavasti sinulla ei ole pääsyä myymäläämme.<br/> Ota yhteyttä.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Jaa tilaus",
    title: "Jaa tämä tilaus muiden kanssa.",
    message:
      "Se on turvallinen linkki, jaa se vain tuntemillesi. Kaikki tämän linkin saaneet voivat kopioida tilauksesi ja nähdä valitun osoitteen. Se sisältää tietoja nykyisestä ostoskoristasi.",
    valid_period: "Tämä linkki vanhenee 48 tunnin kuluttua.",
    import_order_action: "Tuo tilaus",
    retrieve_dialog_title: "Hae ulkoinen tilaus",
    address_included: "Jaa korituotteet + Osoite",
    address_excluded: "Jaa vain korituotteita",
    shared_cart_title: "Jaettu ostoskorisi",
    shared_cart_help: "Tarkista nämä tuotteet ja lisää ne ostoskoriisi, kun olet valmis.",
    shared_cart_quantity: "Määrä: {count}",
    shared_cart_action: "Lisää ostoskoriini",
    shared_cart_added: "Tuotteet lisätty ostoskoriisi",
    shared_cart_add_failed: "Tuotteita ei voitu lisätä. Yritä uudelleen.",
    shared_cart_unavailable: "Tämä ostoskorilinkki ei ole käytettävissä. Pyydä kauppaa lähettämään sinulle uusi linkki.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "hinnat",
    inventory: "Varasto",
    discount: "Alennus",
  },

  rating: {
    product_rating_message:
      "Tämä tuote on saanut arvosanan {rate}/5 tähteä, ja sen on arvioinut {rate_count} henkilöä.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Tutkia!",
      same_tags_subtitle: "Löydä lisää merkittäviä aiheeseen liittyviä kohteita.",
      same_category_subtitle: "Löydä lisää merkittäviä kohteita tästä kategoriasta.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Tilaa {product} yhdessä",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Näytä myyjän {vendor} kauppa",
  },

  login: {
    welcome: "Tervetuloa",
  },


};
