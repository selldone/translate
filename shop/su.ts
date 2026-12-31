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
    buy_in_store: "Mésér di toko",
    buy_handoff: "Teraskeun ka toko pikeun ngaréngsékeun pameseran anjeun.",
    open_image: "Buka gambar produk",
    select_media: "Pilih média {number}",
    previous_media: "Média saméméhna",
    next_media: "Média salajengna",
    price_unavailable: "Harga teu sayogi",
    price_unavailable_help: "Harga pikeun pilihan ieu teu sayogi. Buka toko pikeun mariksa harga ayeuna.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Kacida goréngna", "Malarat", "Biasa", "Alus", "alus teuing"],

  /** @see SFooterSection **/
  footer: {
    map: "Harita",
    email: "Surélék",
    phone: "Telepon",
    address: "Alamat",

    copyright:
      "Eusi ngan tiasa dianggo pikeun tujuan non-komersial sareng kalayan nyebutkeun sumberna (tumbu sareng {shop_title}). Sadaya hak ditangtayungan pikeun {shop_title}.",
    powered_by: "Ditanagaan ku",
    privacy: "Kabijakan privasi",
    term_of_use: "Syarat panggunaan",
    shop_app_setting: "Setélan toko & GDPR",

    dialog_setting: {
      title: "Setélan Aplikasi Toko",
      app_list: "Daptar aplikasi",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Laku",
    review_unit: "Tinjauan",
    not_original: "Teu asli",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Nyaring",
    native: {
      title: "Asup Aplikasi",
      message:
        "Aplikasi ieu butuh aksés kana inpormasi akun toko anjeun. Ieu kalebet aksés kana nami, nomer kontak, alamat, surélék, riwayat pesenan, pesenan sareng ngeposkeun koméntar dina toko ieu.",
      message_bold:
        "Pastikeun ngagunakeun aplikasi toko resmi pikeun asup ka toko ieu.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Diurutkeun dumasarkeun",
    title_small: "Diurutkeun dumasarkeun..",
    nothing: "Euweuh nanaon",
    most_views: "Paling pintonan",
    most_likes: "Nu pang populerna",
    most_recent: "Panganyarna",
    most_sell: "Laris laris",
    cheapest: "Pangmurahna",
    most_expensive: "Paling mahal",
    only_available: "Aya",
    view_mode: {
      normal: "Biasa",
      grid: "Kisi",
      list: "Daptar",
      insta: "Tampilan Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Palsu",
    action: "Lelang",
    compare_limit: "Wates 10 barang",
    compare_add: "Tambahkeun ka Bandingkeun",
    compare_be_in_list: "Dina daptar ngabandingkeun",

    type: "Tipe",
    brand: "merek",
    category: "Kategori",
    discount: "Diskon",
    track_price: "harga lagu",
    waiting_for_auction: "Nungguan lelang?",
    inform_auction: "Ngabejaan kuring ngeunaan lelang",
    return_in_days: "{days} poé garansi balik",
    support24h7: "Rojongan 24 jam 7 dinten",
    support_normal: "Pangrojong jam gawé",
    original_guarantee: "Garansi asli",
    cod_payment: "Dukungan mayar kontan nalika pangiriman",

    pros: "Naros",
    cons: "Kontra",

    external_link: "Maca deui",
    notifications: {
      congratulation: "ngawilujengkeun",
      waiting_list_add_success:
        "Kami bakal ngabéjaan nalika produk ieu dilélang.",
      waiting_list_delete_success: "Anjeun kaluar tina daptar tunggu lelang.",
    },

    offer_message: "Mésér {min_quantity} Kéngingkeun potongan {percent}% kanggo barang-barang ieu",
    up_to: "Dugi ka {per_order}x pikeun tiap pesenan",
    get_free: "Kéngingkeun GRATIS",
    get_off: "Kéngingkeun potongan {percent}%.",
    select_a_vendor_message: "Mangga pilih padagang.",
    product_description_header: "Nepangkeun {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Jumlah anu ditagih · {count} {unit}",
    estimated_total: "Perkiraan jumlah",
    enter_area: "Asupkeun rubak jeung panjang",
    enter_volume: "Asupkeun rubak, panjang jeung jangkung",
    check_dimensions: "Pariksa ukuran anu ditandaan",
    minimum_size: "Minimum tagihan · {count} {unit}",
    invalid_dimension: "Asupkeun {range} {unit}",
    min_dimension: "Sahenteuna {min} {unit}",
    max_dimension: "Paling loba {max} {unit}",
    size_unavailable: "Ukuran ieu di luar jumlah anu sayogi. Pariksa ukuranana.",
    update_size: "Robih ukuran dina karanjang",
    waiting_for_availability: "Ngadagoan kasadiaan",
    inform_me_when_available: "Nungguan ieu?",
    pay_buy: "Mayar & Mésér",
    quantity: "Ngitung",
    quantity_in_basket: "Barang dina karanjang",
    count_unit: "x",
    remove: "Cabut",
    add_to_basket: "Tambihkeun kana karanjang",
    buy: "Meuli",
    subscribe_now: "Ngalanggan Ayeuna",
    unsubscribe: "Eureun langganan",
    select_a_subscription_plan: "Pilih rencana heula!",
    manage_subscriptions: "Ngatur langganan",
    notifications: {
      inform_add_success: "Kami bakal nginpokeun ka anjeun nalika éta sayogi.",
      inform_remove_success: "Anjeun geus dikaluarkeun tina daptar antosan.",
    },
    zip_pin_input: "Kode ZIP / PIN",
    zip_pin_not_available_msg: "Teu sayogi di lokasi ieu!",
    zip_pin_placeholder: "Pilih kode ZIP/PIN...",
    sales_location: "Anjeun mésér ti mana?",
    sales_location_country: "Nagara",
    sales_location_state: "Propinsi atanapi wilayah",
    sales_location_postal: "Kode pos",
    sales_location_use: "Anggo lokasi ieu",
    sales_location_saved: "Lokasi dipilih",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Tinjauan",
    spec: "Spésifikasi",
    comments: "Koméntar",
    price: "Harga",
    rate: "Meunteun",
    comment: "mairan",
    warranty: "Garansi",
    return_policy: "Kabijakan pamulangan",
    guide: "Pituduh",
    shipping: "Balanja",
    related_products_title: "produk patali",
    related_categories_title: "Panggihan dina kumpulan",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Sajarah pesenan",
      profile: "Profil abdi",
      favorites: "Barang karesep",
      gift_cards: "Kartu kado",
      return_requests: "Pesenan Dipulangkeun",
      basket: "Karanjang balanja",
    },
    user_menu: {
      my_shops: "Toko abdi",
      go_to_admin: "Atur {shop_name}",
      exit_from: "Kaluar ti {shop_name}",
      logout_failed: "Teu tiasa kaluar. Mangga cobian deui.",
      chips: "{chips} Chip",
    },
    login_to_shop: "Asup ka Toko",
    login_to_shop_short: "lebet",
    item_in_basket_message: "{count} Barang ieu aya dina karanjang anjeun.",
    search_title: "Pilarian di toko {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Gorobag",
    basket_is_empty: "karanjang anjeun kosong.",
    total_price: "Jumlah",
    view_basket: "Gorobag Anjeun",
    more: "Tambih deui ...",
    accept_and_pay: "Parios",
    items: "Barang",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Ditampik",
    table: {
      code: "Kode pesenan",
      reserved: "Kaping",
      delivery_state: "Kaayaan pangiriman",
      price: "Jumlah harga",
      status: "Kaayaan pamayaran",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Kode pesenan",
      items: "Barang",
      reserved: "Kaping",
      delivery_state: "Kaayaan panganyarna",
      price: "Jumlah harga",
      status: "Kaayaan pamayaran",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Kartu kado",
      comments: "Koméntar",
      favorites: "Paporit",
      return_requests: "Mulih",
      addresses: "Alamat",
      profile: "profil",
      orders: "Paréntah",
      wallets: "Dompét",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Dompét abdi",
    subtitle: "Upami anjeun layak sareng program cashback aktip, sabagian tina pesenan anjeun bakal diasupkeun kana dompét anjeun. Dana ieu tiasa dianggo dina pameseran salajengna."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Saldo dompét abdi",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "pesenan",

    hero: {
      placed: "Dipesen {date}",
      items: "{count} barang | {count} barang",
      track: "Lacak pakét",
      cancel_countdown: "Sésa waktos saméméh pesenan ieu dibatalkeun:",
      pay: { title: "Réngsékeun pamayaran anjeun", lead: "Pesenan anjeun parantos disimpen. Bayar ayeuna sarta kami bakal neraskeunana ka penjual." },
      review: { title: "Pesenan katampi", lead: "Penjual nuju mariksa pesenan anjeun sarta baris enggal ngonfirmasina." },
      confirmed: { title: "Pesenan dikonfirmasi", lead: "Penjual parantos ngonfirmasi pesenan anjeun sarta baris ngamimitian nyiapkeunana." },
      preparing: { title: "Pesenan anjeun nuju disiapkeun", lead: "Penjual nuju nyiapkeun pesenan anjeun." },
      sent: { title: "Nuju di jalan ka anjeun", lead: "Pesenan anjeun parantos dikirimkeun. Pantau ku rincian lacak di handap." },
      pickup: { title: "Siap dicandak", lead: "Pesenan anjeun nuju ngantosan di tempat nyandak." },
      pickup_action: "Rincian nyandak",
      delivered: {
        title: "Parantos dugi",
        lead: "Pesenan anjeun parantos réngsé. Hatur nuhun parantos mésér.",
        lead_dated: "Pesenan anjeun parantos dugi dina {date}.",
        lead_return: "Barang anu nyumponan sarat tiasa dipulangkeun dugi ka {date}.",
      },
      cancelled: { title: "Pesenan dibatalkeun", lead: "Pesenan ieu parantos dibatalkeun." },
    },

    credit_notes: {
      title: "Nota kredit",
      invoice: "Faktur asli",
      issued: "Dikaluarkeun {date}",
      full: "Pangbalikan dana pinuh",
      partial: "Pangbalikan dana sabagian",
      preview: "Tingali PDF",
      preview_named: "Tingali PDF nota kredit {number}",
      download: "Unduh PDF",
      download_named: "Unduh PDF nota kredit {number}",
      unavailable: "Nota kredit teu tiasa dimuat.",
      denied: "Nota kredit teu sayogi kalayan aksés pesenan ieu.",
      pdf_unavailable: "PDF ieu teu tiasa dibuka. Cobian deui.",
      retry: "Cobian deui",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "pangmayaran",
      payment_waiting: "Nunggu bayaran",
      payment_completed: "Dibayar",
      table: {
        title: "Judul",
        amount: "Jumlah",
        description: "Katerangan",
      },
      total_payment: "Jumlah dibayar",
      discount: "Diskon",
      discount_code: "Kode diskon",
      delivery_fee: "Biaya pengiriman barang",
      delivery_fee_after: "Taya pangiriman dibayar",

      total_price: "Jumlah harga barang",
      total_items_discount: "Barang Diskon",
      total_price_after_offers: "Jumlah sanggeus nerapkeun panawaran",
      total_order_price_before_tax: "Jumlah harga saméméh pajeg",

      buyer_payment: "Jumlah pamayaran pembeli",

      payment_is_in_require_capture_message:
        "Kami parantos nampi pamayaran anjeun, tapi tacan dikonfirmasi.",
      settle_the_earlier_bill_first: "Bayar heula tagihan saméméhna!",
      total: "Jumlah",
      invoice_pdf: "Unduh faktur (PDF)",
      details: "Rincian pamayaran",
      subscribed: "Langganan aktip",
      unsubscribed: "Langganan dibatalkeun",
      not_paid_yet: "Teu acan dibayar",
      cash_review_pending: "Pangmayaran tunai keur dipariksa",
      by_subscription: "Ngaliwatan langganan",
      portal: "Atur langganan",
      portal_note: "Riwayat tagihan, paket ayeuna, sareng metode pamayaran anu disimpen.",
    },
    billing: {
      title: "Rincian tagihan",
      tax_id: "Nomer pajeg",
    },
    chat: {
      empty: "Aya patarosan ngeunaan pesenan ieu? Kirim pesen ka penjual di dieu.",
      placeholder: "Tulis pesen ka penjual",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Palanggan teu sumping",
      your_timezone: "Zona waktos anjeun",
      provider_time: "Waktos panyadia jasa",
      add_to_calendar: "Tambahkeun kana kalénder",
      appointment_reminder: "Kirim surélék ka abdi sajam sateuacan pasini",
      title: "Kamajuan layanan",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Pamundut mulangkeun",
    },
    files: {
      scan_note: "Pindai file anu diunduh ku antivirus anjeun saméméh dibuka.",
      count: "{count} file | {count} file",
      contact: "Hubungi toko",
      paused: "Undeuran dieureunkeun samentara.",
      paused_until: "Undeuran dieureunkeun dugi ka {date}.",
      paused_note: "File anjeun aman sareng pesenan tetep aya dina akun anjeun. Hubungi toko.",
      paused_until_note: "Jatah undeuran toko béak kanggo ayeuna. File anjeun aman sareng pesenan tetep aya dina akun anjeun. Hubungi toko upami anjeun peryogi file langkung gancang.",
      paused_list_note: "Hubungi toko upami anjeun peryogi file langkung gancang.",
      gone: "File ieu geus teu sadia.",
      gone_note: "Hubungi toko. Pesenan sareng resina tetep aya dina akun anjeun.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Penarikan pesenan",
      withdrawn: "Pesenan ieu parantos ditarik.",
      until: "Anjeun tiasa narik pesenan ieu dugi ka {date}.",
      expired: "Waktos penarikan pikeun pesenan ieu parantos béak.",
      expired_on: "Waktos penarikan pikeun pesenan ieu parantos béak dina {date}.",
      no_auto_refund:
        "Pangbalikan dana otomatis teu dirojong pikeun metode pamayaran ieu. Mangga hubungi penjual.",
      action: "Tarik pesenan",
      confirm_title: "Konfirmasi penarikan pesenan",
      confirm_message:
        "Tindakan ieu ménta pangbalikan dana pinuh sacara otomatis pikeun jumlah anu parantos dibayar. Upami pesenan teu acan dikirimkeun, pesenan bakal dibatalkeun sacara otomatis.",
      confirm_check:
        "Abdi mastikeun yén abdi hoyong narik pesenan ieu sarta ménta pangbalikan dana pinuh.",
      confirm_action: "Konfirmasi penarikan",
      submitted: "Penarikan pesenan parantos dikintunkeun.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Pangiriman",
      subtitle: "Inpo meuli",
      confirm_received_action: "Konfirmasi resi Produk",
      confirm_received_info:
        "Pencét tombol konfirmasi upami anjeun nampi pesenan. Upami diperyogikeun, anjeun tiasa ngalebetkeun rujukan upami anjeun nampi konfirmasi.",
      confirm_title: "Pesenan anjeun parantos katampi?",
      confirm_pickup_title: "Pesenan anjeun parantos dicandak?",
      confirm_auto: "Upami henteu, pesenan bakal réngsé otomatis {when}.",
      Recipient: "Panarima",
      bill: "Faktur",
      name: "Ngaran",
      tel: "Telepon",
      email: "Surélék",
      country: "Nagara",
      state: "Nagara",
      city: "Kota",
      address: "Alamat",
      building_no: "Nomer wangunan",
      unit_no: "Nomer Unit",
      postal_code: "Kodeu pos",
      description: "Katerangan",
      order_delivered: "pesenan geus dikirimkeun.",
      delivery_time: "Waktos pangiriman",
      tracking_code: "Kodeu nyukcruk",
      tracking_url: "URL nyukcruk",
      copy: "Salin",
      copied: "Disalin",
      track_carrier: "Lacak di situs kurir",
      delivered_on: "Dugi {date}.",
      picked_up_on: "Dicandak {date}.",
      cancelled_before_ship:
        "Pesenan ieu dibatalkeun saméméh dikirimkeun. Moal aya anu dikirimkeun.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Apdet pangiriman",
        pickup_title: "Apdet nyandak",
        carrier: "Dikirimkeun ku",
        service: "Layanan pangiriman",
        courier: "Kurir toko",
        store: "Pangiriman ku toko",
        call_courier: "Telepon kurir",
        waiting: "Apdet lacak bakal muncul di dieu saatos pesenan dikirimkeun.",
        waiting_pickup:
          "Anjeun bakal ningali di dieu nalika pesenan anjeun siap dicandak.",
        placed: "Pesenan dijieun",
        scheduled: "Pangjemputan ku kurir dijadwalkeun",
        sent_service: "Dipasrahkeun ka {carrier}",
        sent_courier: "Dipasrahkeun ka kurir",
        sent_store: "Dikirimkeun ku {seller}",
        ready: "Siap dicandak",
        ready_note: "Pesenan anjeun nuju ngantosan di tempat nyandak.",
        transit: "Nuju di jalan",
        transit_service:
          "{carrier} nuju mawa pakét anjeun. Pindaian anyar ti kurir bakal muncul di dieu.",
        transit_courier: "{carrier} nuju di jalan mawa pesenan anjeun.",
        transit_store:
          "{seller} ngirimkeun pesenan ieu nyalira. Métode ieu teu gaduh lacak langsung.",
        scan: "Apdet kurir",
        cod_paid: "Pamayaran ditampi nalika barang dugi",
        delivered: "Parantos dugi",
        delivered_note: "Dipasrahkeun ka panarima",
        picked_up: "Parantos dicandak",
        picked_up_note: "Dicandak di tempat nyandak",
        returned: "Dipulangkeun ka penjual",
        returned_note: "Pakét dikirim deui sarta teu dugi ka anjeun.",
        canceled: "Pangiriman dibatalkeun",
        canceled_note: "Penjual atanapi kurir ngabatalkeun pangiriman ieu.",
        next_delivery: "Pangiriman",
        next_pickup: "Nyandak",
      },

      notifications: {
        confirm_delivery: "pesenan anjeun dikonfirmasi.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Jaminan orisinalitas barang",
      return: "Balik deui",
      return_item: "Pulangkeun barang",
      customized: "Disaluyukeun",
      waiting_confirm: "Ngantosan penjual ngonfirmasi barang ieu",
      returnable_until: "Tiasa dipulangkeun dugi ka {date}",
      return_requested: "Pamulangan dipénta",
      view_request: "Tingali pamundut",
      table: {
        product: "Ngaran Produk",
        count: "Ngitung",
        unit_price: "Harga hijian",
        total_price: "Jumlah harga",
        discount: "Diskon",
        final_price: "Harga ahir",
        returned: "Dipulangkeun",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Balik deui",
    count_input: "Jumlah barang balik",
    count_input_message: "Sabaraha barang anu badé anjeun balikeun?",
    reason_input: "Alesan pikeun mulang",
    reason_input_message: "Pilih alesan pikeun mulangkeun barang ieu.",
    note_input: "Katerangan",
    note_input_hint: "Tuliskeun alesan balikna..",
    note_input_message:
      "Jelaskeun alesan pikeun ngabalikeun barang ieu upami diperyogikeun.",
    media_message:
      "Anjeun tiasa unggah gambar, audio, atanapi vidéo produk di dieu pikeun kéngingkeun dukungan anu langkung saé ngeunaan kaayaan produk. Milih file bakal otomatis ngirim sareng mastikeun.",
    video: "Pidéo",
    voice: "Sora",
    add_action: "Kirim pamundut mulang",
    notifications: "Paménta mulang anjeun parantos suksés didaptarkeun.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "pesenan",
    info: {
      title: "Produk digital anu dipésér",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Inpormasi Pribadi kuring",
    name: "Ngaran",
    email: "Surélék",
    tel: "Telp",
    identity: "Auténtikasi",
    success_kyc: "KYC diverifikasi",
    no_kyc: "Teu aya KYC",
    club: "Tingkat pamaké",
    subscription: "Langganan warta",
    leave_shop: "Ninggalkeun toko ieu sareng cabut sadaya tingkat palanggan",
    leave_shop_action: "Ninggalkeun warung",
    edit_personal_info: "Édit inpormasi pribadi",
    leave_dialog: {
      title: "Ninggalkeun warung",
      message:
        "Eureun ngalanggan ka toko ieu moal mupus inpormasi pesenan sareng rékaman anjeun.",
      action: "Ninggalkeun",
    },
    notifications: {
      leave_success: "Ninggalkeun warung",
    },
    club_table: {
      discount: "Diskon",
      limit: "Wates",
      currency: "Mata uang",
      free_shipping: "Pangiriman haratis",
    },

    my_profile: {
      title: "Profil abdi",
      subtitle: "Ieu inpormasi profil palanggan abdi pikeun toko.",
      edit_action: "Édit profil"
    },
    subscribe_status: {
      subscribed: "Abdi ngalanggan pikeun nampi warta panganyarna sareng promosi liwat surélék.",
      unsubscribed: "Abdi henteu ngalanggan pikeun nampi warta atanapi promosi liwat surélék."
    },
    my_club: {
      subtitle: "Tingkat klub abdi sareng mangpaatna."
    },
    kyc: {
      subtitle: "Ieu inpormasi idéntifikasi sadunya abdi."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Panjar pesenan",
    deposit_preview: {
      now: "Panjar ayeuna",
      confirms: "Nu ngajual mastikeun",
      manual: "Teu aya tagihan otomatis",
      later: "Bayar sanggeus dikonfirmasi",
      note: "Panjar dikurangan tina jumlah tagihan. Bayar sésana dina kaca pesenan anjeun.",
      refunds: "Pangbalikan panjar",
      rate: "{percent}% tina panjar anjeun",
      kept: "Ditahan ku nu ngajual",
    },
    service_balance: "Sésa pamayaran sanggeus dikonfirmasi ku nu ngajual",
    service_cancel_refund: "Pangmayaran balik lamun ngabatalkeun",
    service_no_show_refund: "Pangmayaran balik lamun teu datang",
    service_other_refund: "Sakabéh pangmayaran séjén dibalikeun sapinuhna.",
    service_deposit_separate: "Pesen jasa nu merlukeun panjar sacara misah.",
    vendor_service_contact_notice: "Nu ngajual anu ngurus pesenan ieu tiasa ningali alamat surélék anjeun sareng nami atanapi nomer telepon anu anjeun lebetkeun.",
    order_summary: "Ringkesan pesenan",
    bill_unavailable: "Kami teu tiasa ngitung jumlah anjeun.",
    retry_bill: "Cobian deui",
    title: "Karanjang balanja",
    total_price: "Jumlah harga",
    shipping: "Biaya pengiriman barang",
    free_shipping: "Pangiriman haratis",
    shipping_not_pay: "Teu kaasup",
    total_discount: "Jumlah diskon",
    customer_club: "Anggota Klub Klién",
    customer_club_discount: "Diskon Anggota",
    final_price: "Pamayaran ahir",
    lead_time: "Waktu persiapan",
    lead_time_unit: "Jam",
    receive_time: "waktos pangiriman pikaresep",
    select_time: "Pilih Waktu Pangiriman",
    no_select_time: "Sagancang-gancangna",
    transportation_type: "Jenis pangiriman",
    days_input: "poé pangiriman",
    days_input_label: "Poé",
    days_input_no_data: "Pilih sahenteuna hiji dinten",
    time_input: "Waktos pangiriman",
    time_input_label: "Pangiriman di",
    time_input_label_no_data: "Pilih sahenteuna hiji rentang waktos",
    support_cod: "Kas dina Pangiriman",
    not_support_cod: "Henteu tiasa mayar lokal!",
    final_confirm_action: "Konfirmasi urutan ahir",
    pay_and_complete_action: "Bayar Ayeuna",
    pre_confirm_service: "Nepikeun pamundut",
    cross_selling_discount: "Koléksi diskon",

    errors: {
      no_address: "Pilih alamat anu anjeun hoyong kirimkeun pesenan anjeun.",
      no_phone: "Lebetkeun nomer kontak pikeun koordinat resi barang.",
      select_billing_country: "Pilih nagara tagihan anjeun",
      select_billing_state: "Pilih daérah pajeg anjeun",
    },
    same_billing_address: "Inpormasi tagihan sami sareng inpormasi Panarima",
    invoice_recipient: "Panarima faktur",
    same_billing_address_desc:
      "Alamat tagihanana sami sareng alamat pengiriman barang.",
    custom_billing_info: "Inpo tagihan béda",
    custom_billing_info_desc:
      "Anjeun tiasa ngalebetkeun nomer PAJAK anjeun sareng nyetél alamat anu béda pikeun tagihan.",
    basket_empty: "Karanjang kosong",
    browse_products: "Teraskeun balanja",
    extra_shipping_count: "Anjeun bakal nampi {count} bungkusan.",
    select_location_error:
      "Panggihan tempat resi kiriman dina peta teras klik dina indikator di tengah peta pikeun nangtukeun alamat pasti tina panarima.",

    billing_business_desc: "Ieu akun bisnis sareng nomer PAJAK.",
    billing_personal_desc: "Ieu akun pribadi.",
    business_vat: {
      enter_details: "Asupkeun rincian tagihan",
      street_address: "Alamat jalan",
      number_hint: "Pikeun vérifikasi PPN EU, lebetkeun awalan kode nagara.",
      verification_details:
        "Vérifikasi bakal ngirim nomer PPN sareng rincian usaha anjeun ka Sistem Pertukaran Informasi PPN EU (VIES).",
      verify: "Vérifikasi nomer PPN",
      complete_details: "Asupkeun nami usaha anu kadaptar sareng alamat tagihan lengkep pikeun vérifikasi.",
      verified: "Nomer PPN sareng rincian usaha parantos diverifikasi. Aturan pajeg standar lumaku pikeun pesenan ieu.",
      reverse_charge: "PPN parantos diverifikasi. Mékanisme reverse charge lumaku pikeun barang anu nyumponan sarat dina pesenan ieu.",
      invalid: "Nomer PPN teu tiasa divalidasi. Pariksa nomer sareng nagarana. Aturan pajeg standar lumaku.",
      unavailable: "Vérifikasi PPN samentawis teu sayogi. Aturan pajeg standar lumaku.",
      identity_unconfirmed: "VIES teu tiasa ngonfirmasi rincian usaha ieu. Pariksa nami sareng alamat anu kadaptar. Aturan pajeg standar lumaku.",
      not_eligible: "Pesenan ieu teu nyumponan sarat pikeun vérifikasi PPN EU. Aturan pajeg standar lumaku.",
      save_failed: "Parobahan tagihan anjeun teu tiasa disimpen.",
      retry_save: "Cobian nyimpen deui",
    },
    removed_items: {
      title: "Teu kalebet dina pesenan ieu",
      hint: "Anjeun masih tiasa mésér barang sanésna dina karanjang. Upami lokasi atanapi alamat anjeun lepat, mangga lereskeun, barangna bakal balik deui kana karanjang.",
    },

    no_billing_title: "Taya tagihan",
    no_billing_desc: "Ninggalkeun alamat tagihan kosong.",

    can_pay_cod_message:"Anjeun tiasa mayar pesenan ieu sacara tunai nalika dikirimkeun.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Jam",
    count_input: "Ngitung",
    edit_add_ons: "Robih tambahan",

    price_changed: "harga geus robah. harga anyar:",
    offer: "Kéngingkeun {count}x barang kalayan diskon {percent}%",
    offer_free: "Kéngingkeun {count}x gratis",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Alamat abdi",
    subtitle:"Tingali alamat anu disimpen di dieu, sareng tambahkeun anu énggal kalayan gampang.",
    new_action: "Alamat anyar",
    receiver: "Panarima",
    address: "Alamat",
    building_no: "plat lisénsi",
    building_unit: "hijian",
    postcode: "Kodeu pos",
    tel: "Telp",
    description: "Catetan",

    map: {
      title: "Alamat abdi",
      confirm: "Pendaptaran alamat",
      address_type: "Alamat",
      receptor_type: "Panarima",
    },
    add_dialog: {
      title: "Ngaran Alamat Anyar",
      message: "Lebetkeun judul pikeun alamat anyar.",
      address_name_input: "Alamat (wajib)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Paménta mulang",
    subtitle:"Tingali pamundut retur anjeun di dieu. Pikeun barang anu gaduh kawijakan retur, anjeun tiasa ngirim pamundut retur dina kaca pesenan.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Daptar kahayang",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Koméntar abdi",
    first_post: "Tulisan munggaran",
    last_edit: "éditan panungtungan",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Kartu kado abdi",
    add_action: "Tambahkeun kartu",
    add_card_dialog: {
      title: "Tambahkeun Kartu Hadiah",
      message:
        "Lebetkeun nomer kartu sareng kode kaamanan. Hiji kartu kado bakal ditambahkeun kana akun anjeun.",
      card_number_input: "Nomer kartu",
      info: "Catetan: Nalika ngagaleuh ti toko, anjeun bakal ditingalikeun pilihan mayar nganggo kartu kado. Ku milih pilihan ieu, jumlah kasaimbangan ngecas anjeun bakal dikurangan tina jumlah pesenan.",
      add_action: "Pendaptaran Kartu",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Bandingkeun Produk",
    action_button: "Bandingkeun",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Taya produk ditambahkeun kana daptar ngabandingkeun.",
      price: "Harga",
      type: "Tipe",
      brand: "merek",
      warranty: "Garansi",
      variants_comparison: "Bandingkeun varian produk",
      spec: "Spésifikasi teknis",
      pros: "Naros",
      cons: "Kontra",
      user_review: "komentar pamaké",
      rating: "Peunteun",
      rating_count: "Jumlah ulasan",
      info: "Anjeun tiasa ngabagi tabel ngabandingkeun produk ieu sareng réréncangan anjeun ku ngirim tautan ieu, atanapi ngaksés éta engké ku ngahémat tautan ieu.",
      copy_action: "Nyalin Patalina Babandingan",
      check_list: ["Sumuhun", "Geus"],
      cross_list: ["Henteu", "teu acan"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Ukur asli",
    only_has_discount: "Ukur diskon",
    price_range: "rentang harga",
    brands: "merek",
    main_shop_page: "Kaca utama toko",
    home: "Imah",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Kanggo {user}, anjeun parantos mésér produk ieu. Kumaha pendapat anjeun ngeunaan produk ieu?",
    notification: {
      title: "Wilujeng",
      message: "Koméntar anjeun parantos dirékam.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blogo",
    add_new_blog: "Tulisan anyar",
    popular: "Populér",
    topics: "Jejer",
    suggestions: "bongbolongan",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Tentang Kami",
    terms: "Syarat panggunaan",
    privacy: "Kabijakan privasi",
    contact_us: "Taros Kami",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Ngahubungan kami formulir",
    name: "Ngaran",
    email: "Surélék",
    phone: "Telepon",
    message: "talatah",
    notifications: {
      success: "Pesen anjeun parantos dikirim.",
    },
    submitted_title: "Hatur nuhun pikeun Ngahontal Ka Kami!",
    submitted_message:
      "Kami ngahargaan waktos anjeun ngahubungi kami. Pesen anjeun parantos katampi sareng tim kami ayeuna nuju marios éta. Kami bakal ngabales pas mungkin, sareng kami hatur nuhun pikeun kasabaran anjeun salami ieu. Minat sareng eupan balik anjeun penting pikeun kami, sareng kami komitmen pikeun nyayogikeun dukungan anu pangsaéna.",
  },
  store_chat: {
    title: "Obrolan",
    open_chat: "Ngobrol sareng kami",
    close: "Tutup obrolan",
    write: "Serat pesen",
    photo: "Tambihkeun poto",
    photo_sign_in: "Asup pikeun nambihan poto",
    photo_invalid: "Pilih poto PNG, JPEG atanapi WebP maksimal 5 MB.",
    photo_label: "Poto",
    remove_photo: "Hapus poto",
    emoji: "Emoji",
    hello: "Halo {name},",
    hello_guest: "Halo,",
    help: "aya anu tiasa dibantos?",
    open: "Ayeuna buka",
    open_until: "Ayeuna buka, dugi ka {time}",
    closed: "Ayeuna tutup",
    closed_until: "Tutup, buka {time}",
    back_at: "Uih deui {time}",
    day_time: "{day} tabuh {time}",
    answer_minutes: "Biasana ngawaler dina sababaraha menit",
    answer_hours: "Biasana ngawaler dina sajam | Biasana ngawaler dina {count} jam",
    answer_days: "Biasana ngawaler dina sadinten | Biasana ngawaler dina {count} dinten",
    answer_morning: "Kami bakal ngawaler isuk-isuk",
    answer_open: "Kami bakal ngawaler upami tos buka deui",
    team: "{names} ngawaler di dieu | {names} ngawaler di dieu",
    answered: "{name} parantos ngawaler anjeun",
    typing: "Nuju nyerat…",
    from: "{name} ti {shop}",
    about: "Ngeunaan {name}",
    this_product: "Produk ieu",
    order: "Pesenan {code}",
    quick: "Waleran gancang",
    conversations: "Obrolan anjeun",
    sign_in: "Asup",
    sign_in_help: "Tingali obrolan sareng pesenan anjeun",
    fresh: "Obrolan anyar",
    start: "Mimitian obrolan anyar",
    end: "Réngsékeun obrolan",
    ended: "Obrolan réngsé {day}",
    rate: "Kumaha palayanan kami?",
    rate_help: "{name} sareng tim bakal ningali peunteun anjeun.",
    rate_help_team: "Tim kami bakal ningali peunteun anjeun.",
    thanks: "Hatur nuhun!",
    rate_1: "Goréng",
    rate_2: "Kirang",
    rate_3: "Cekap",
    rate_4: "Saé",
    rate_5: "Saé pisan",
    where: "Waleranana dikirim ka mana?",
    where_help: "Waleran kami dikirim di dieu sareng ku email.",
    name: "Nami anjeun",
    send_message: "Kirim pesen",
    sent_title: "Pesen parantos dikirim",
    away: "Ayeuna kami tos tutup. Waleran kami ogé dikirim ku email.",
    away_until: "Ayeuna kami tos tutup sareng buka {time}. Waleran kami ogé dikirim ku email.",
    sent: "Terkirim",
    not_sent: "Teu kakirim",
    retry: "Cobian deui",
    copy_code: "Salin kode",
    off: "diskon",
    use_in_cart: "Anggo dina karanjang",
    used: "Parantos dianggo dina karanjang anjeun",
    cart_empty: "Tambihkeun heula barang kana karanjang, teras anggo kode ieu.",
    from_price: "Ti {price}",
    up_to: "Dugi ka {price}",
    until: "dugi ka {date}",
    gift_card: "Kartu kado",
    gift_added: "Parantos ditambihkeun kana akun anjeun",
    gift_cards: "Tingali kartu kado abdi",
    in_cart: "Aya dina karanjang anjeun",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Konfirmasi pamayaran",
      payment_success: "Pamayaran réngsé.",
      buy_title: "Meuli",
      pay_by_giftcards: "Pesenan anjeun dibayar nganggo kartu kado.",
      free_order: "Pesenan anjeun gratis.",
      pay_by_cod: "pesenan anjeun geus ditambahkeun salaku tunai on pangiriman.",
      pay_by_dir:
        "Pesenan anjeun parantos suksés ditambahkeun. Ayeuna anjeun tiasa mayar ku mindahkeun artos langsung teras unggah resi pembayaran dina halaman pesenan.",
      pay_title: "pangmayaran",
      qr_code_payment: "Pangmayaran alamat kode QR dijieun.",
      connecting_to_online_gateway: "Nyambung ka gerbang pamayaran internét.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Tetep ka mimiti",
    title_between_start_end: "Tetep nepi ka ahir",
    title_after_end: "Réngsé",
    title_no_start_end: "Tanpa periode waktu!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Anjeun tiasa nampi hiji kado pikeun unggal pesenan.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Pilih kupon",
    coupon_code: "Kode Kupon",
    add_coupon: "Tambahkeun kupon",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Bentuk alpukat henteu diaktipkeun!",
    last_update: "Pembaruan terakhir:",
    step1:
      "1. Lebetkeun nami sareng detil produk anu anjeun hoyong pesen teras klik tombol Tambihkeun.",
    title_plc: "Lebetkeun nami produk.",
    description_plc: "Dupi anjeun gaduh langkung déskripsi produk?",
    link_plc: "Dupi anjeun gaduh tumbu ka produk?",
    image: "Gambar produk",
    image_msg: "Anjeun tiasa ngirim gambar produk upami diperyogikeun.",
    add_item: "Tambahkeun barang",
    items_list: "Daptar produk dipénta",
    currency_msg: "Anjeun kedah mayar jumlah pesenan ieu nganggo mata uang ieu.",
    step2:
      "2. Saatos nambahkeun sadaya barang anu dipikahoyong, klik tombol pamundut ulasan pesenan. Dina tahap ieu, kami bakal marios pesenan sareng ngawartosan harga. Ku ngaklik tumbu ieu, anjeun tiasa ningali harga sareng tumbu pamayaran.",
    order_action: "pendaptaran pesenan",
    show_all: "Témbongkeun Sadaya",
    show_accepted: "Témbongkeun barang anu dikonfirmasi",
    last_orders: "Daptar pesenan panganyarna Anjeun",
    pending_status: "keur ditinjau",
    check_now: "Pariksa urutan",
    add_new_order: "Jieun Orde Baru",
    pay_online: "Mayar via internét",
    pricing_not_completed_message:
      "Pesenan anjeun keur ditinjau. Pesenan anjeun bakal ditinjau sareng dibéré harga pas, teras anjeun bakal tiasa mayar pesenan.",

    select_address_message:
      "Punten lebetkeun alamat anjeun, teras anjeun tiasa ngalebetkeun pesenan.",

    delete_item_dialog: {
      title: "Cabut barang tina karanjang balanja",
      message: "Naha anjeun badé mupus barang ieu tina karanjang?",
      action: "Enya, mupus",
    },

    notifications: {
      order_success: "Pesenan anjeun suksés disimpen.",
      delete_success: "Barang dihapus.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Nyiptakeun pesenan",
    message:
      "Jieun daptar produk anu anjeun hoyong mésér ku nyeken kode produk.",

    currency_msg: "Mata uang anu anjeun hoyong mayar.",
    order_action: "pangmayaran",
    add_new_order: "Orde anyar",
    continue_order: "Neruskeun pesenan",

    delete_item_dialog: {
      title: "Cabut barang tina karanjang balanja",
      message: "Naha anjeun badé mupus barang ieu tina karanjang?",
      action: "Enya, mupus",
    },
    notifications: {
      order_success: "Pesenan anjeun suksés disimpen.",
      delete_success: "Barang dihapus.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Unggah gambar tina resi pembayaran.",
    upload_payment_receipt_done:
      "✔ Anjeun parantos unggah gambar resi, ngantosan persetujuan kami. Upami anjeun kedah ngarobih, anjeun tiasa ngagentos gambar sateuacana ku anu énggal.",
    public_form_title: "Inpo akun pikeun mindahkeun duit",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Daptar tugas",
      message: "Sebutkeun judul-judul karya anu anjeun hoyong laksanakeun sareng béwarakeun ka anu mésér sabaraha jauh kamajuanana.",
    },
    booking: {
      title: "Pemesanan / Reservasi",
      message: "Pesenan ieu bakal diolah dina waktos anu ditangtukeun, palanggan parantos milih waktos anu dipikahoyong, upami anjeun hoyong parobihan dina waktos anu dipilih, pasihan terang ka nasabah.",

      selected_checkin: "Check-in anu dipilih ku palanggan",
      selected_checkout: "Check-out anu dipilih ku palanggan",
      change_days_question:
        "Naha anjeun kedah robih salami dinten anu dipilih pelanggan?",
      show_calendar: "Témbongkeun kalénder pesenan",
    },
    pricing: {
      title: "hargaan",
      message: "Sabaraha anjeun ngecas pikeun layanan ieu?",
    },
    subscription: {
      title: "Langganan",
      message:
        "Anjeun tiasa milih jaman langganan ku mésér jasa ieu unggal dinten. Béjakeun ka anu mésér upami anjeun badé ngarobih nilai standar anu anjeun parantos lebetkeun.",
      duration: "jaman langganan",
    },
    charge: {
      title: "muatan",
      message:
        "Anjeun parantos netepkeun biaya pikeun barang ieu. Anjeun tiasa ngarobih jumlah biaya pikeun barang anu dipésér ku nasabah.",
      charge: "muatan",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Nungguan mariksa aksés...",
    no_access_message:
      "Hanjakal, anjeun teu boga aksés ka toko kami.<br/> Mangga ngahubungan kami.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Bagikeun pesenan",
    title: "Bagikeun pesenan ieu ka batur.",
    message:
      "Ieu mangrupikeun tautan anu aman, ngan ukur bagikeun ka anu anjeun terang. Saha waé anu gaduh tautan ieu tiasa nyalin pesenan anjeun sareng ningali alamat anu dipilih. Bakal ngandung inpormasi ngeunaan karanjang anjeun ayeuna.",
    valid_period: "Tautan ieu bakal kadaluwarsa saatos 48 jam.",
    import_order_action: "pesenan impor",
    retrieve_dialog_title: "Meunangkeun urutan éksternal",
    address_included: "Bagikeun barang karanjang + Alamat",
    address_excluded: "Bagikeun ukur barang karanjang",
    shared_cart_title: "Karanjang anu dibagikeun ka anjeun",
    shared_cart_help: "Pariksa produk-produk ieu sarta tambihkeun kana karanjang anjeun upami parantos siap.",
    shared_cart_quantity: "Jumlah: {count}",
    shared_cart_action: "Tambihkeun kana karanjang abdi",
    shared_cart_added: "Barang parantos ditambihkeun kana karanjang anjeun",
    shared_cart_add_failed: "Barang teu tiasa ditambihkeun. Mangga cobian deui.",
    shared_cart_unavailable: "Tautan karanjang ieu teu sayogi. Pénta toko ngirimkeun tautan anyar.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Harga",
    inventory: "Inventarisasi",
    discount: "Diskon",
  },

  rating: {
    product_rating_message:
      "Produk ieu nampi peunteun {rate} tina 5 béntang sareng dipeunteun ku {rate_count} jalma.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Jelajah!",
      same_tags_subtitle: "Manggihan deui barang patali anu luar biasa.",
      same_category_subtitle: "Milarian barang anu langkung luar biasa dina kategori ieu.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Pesen {product} sareng",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Tingali toko {vendor}",
  },

  login: {
    welcome: "Wilujeng sumping",
  },


};
