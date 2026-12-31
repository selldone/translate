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
    buy_in_store: "Beli di kedai",
    buy_handoff: "Teruskan ke kedai untuk melengkapkan pembelian anda.",
    open_image: "Buka imej produk",
    select_media: "Pilih media {number}",
    previous_media: "Media sebelumnya",
    next_media: "Media seterusnya",
    price_unavailable: "Harga tidak tersedia",
    price_unavailable_help: "Harga untuk pilihan ini tidak tersedia. Buka kedai untuk menyemak harga semasa.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Sangat miskin", "miskin", "Biasalah", "Baik", "Cemerlang"],

  /** @see SFooterSection **/
  footer: {
    map: "Peta",
    email: "E-mel",
    phone: "telefon",
    address: "Alamat",

    copyright:
      "Penggunaan kandungan hanya untuk tujuan bukan komersial dan dengan merujuk kepada sumber (pautan dengan {shop_title}). Semua hak terpelihara kepada {shop_title}.",
    powered_by: "Dikuasai oleh",
    privacy: "Dasar privasi",
    term_of_use: "Syarat penggunaan",
    shop_app_setting: "Tetapan kedai & GDPR",

    dialog_setting: {
      title: "Tetapan Aplikasi Kedai",
      app_list: "Senarai permohonan",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Habis dijual",
    review_unit: "Semakan",
    not_original: "Tidak asli",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Penapis",
    native: {
      title: "Log Masuk Permohonan",
      message:
        "Apl ini memerlukan akses kepada maklumat akaun kedai anda. Ini termasuk akses kepada nama, nombor hubungan, alamat, e-mel, sejarah pesanan, pesanan dan menyiarkan ulasan di kedai ini.",
      message_bold:
        "Pastikan anda menggunakan apl kedai rasmi untuk memasuki kedai ini.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Disusun mengikut",
    title_small: "Disusun mengikut..",
    nothing: "tiada apa-apa",
    most_views: "Kebanyakan pandangan",
    most_likes: "Paling popular",
    most_recent: "Terbaru",
    most_sell: "Terlaris",
    cheapest: "termurah",
    most_expensive: "Yang paling mahal",
    only_available: "Tersedia",
    view_mode: {
      normal: "Biasalah",
      grid: "Grid",
      list: "Senaraikan",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "palsu",
    action: "Lelong",
    compare_limit: "Had 10 item",
    compare_add: "Tambah ke Bandingkan",
    compare_be_in_list: "Dalam senarai bandingkan",

    type: "taip",
    brand: "Jenama",
    category: "kategori",
    discount: "Diskaun",
    track_price: "Jejaki harga",
    waiting_for_auction: "Menunggu lelongan?",
    inform_auction: "Beritahu saya tentang lelongan",
    return_in_days: "{days} Hari Pemulangan Waranti",
    support24h7: "Sokongan 24 jam 7 hari",
    support_normal: "Sokongan waktu bekerja",
    original_guarantee: "Jaminan asal",
    cod_payment: "Sokongan tunai atas penghantaran",

    pros: "Kebaikan",
    cons: "Keburukan",

    external_link: "Baca Lagi",
    notifications: {
      congratulation: "tahniah",
      waiting_list_add_success:
        "Kami akan memberitahu anda apabila produk ini dilelong.",
      waiting_list_delete_success: "Anda keluar daripada senarai menunggu lelongan.",
    },

    offer_message: "Beli {min_quantity} Dapatkan potongan {percent}% untuk item ini",
    up_to: "Sehingga {per_order}x setiap pesanan",
    get_free: "DAPATKAN PERCUMA",
    get_off: "DAPATKAN DISKAUN {percent}%.",
    select_a_vendor_message: "Sila pilih vendor.",
    product_description_header: "Memperkenalkan {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Kuantiti dibilkan · {count} {unit}",
    estimated_total: "Anggaran jumlah",
    enter_area: "Masukkan lebar dan panjang",
    enter_volume: "Masukkan lebar, panjang dan tinggi",
    check_dimensions: "Semak ukuran yang ditanda",
    minimum_size: "Minimum pengebilan · {count} {unit}",
    invalid_dimension: "Masukkan {range} {unit}",
    min_dimension: "Sekurang-kurangnya {min} {unit}",
    max_dimension: "Tidak melebihi {max} {unit}",
    size_unavailable: "Saiz ini di luar kuantiti yang tersedia. Semak ukurannya.",
    update_size: "Kemas kini saiz dalam troli",
    waiting_for_availability: "Menunggu ketersediaan",
    inform_me_when_available: "Menunggu ini?",
    pay_buy: "Bayar & Beli",
    quantity: "Kira",
    quantity_in_basket: "Item dalam troli",
    count_unit: "x",
    remove: "Alih keluar",
    add_to_basket: "Tambah ke troli",
    buy: "Beli",
    subscribe_now: "Langgan sekarang",
    unsubscribe: "Nyahlanggan",
    select_a_subscription_plan: "Pilih pelan dahulu!",
    manage_subscriptions: "Urus langganan",
    notifications: {
      inform_add_success: "Kami akan memberitahu anda apabila ia tersedia.",
      inform_remove_success: "Anda telah dialih keluar daripada senarai menunggu.",
    },
    zip_pin_input: "ZIP / PIN",
    zip_pin_not_available_msg: "Tidak tersedia di lokasi ini!",
    zip_pin_placeholder: "Pilih Kod ZIP/PIN...",
    sales_location: "Dari mana anda membeli?",
    sales_location_country: "Negara",
    sales_location_state: "Negeri atau wilayah",
    sales_location_postal: "Poskod",
    sales_location_use: "Guna lokasi ini",
    sales_location_saved: "Lokasi dipilih",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Semakan",
    spec: "Spesifikasi",
    comments: "Komen",
    price: "harga",
    rate: "Kadar",
    comment: "Komen",
    warranty: "Waranti",
    return_policy: "Syarat pengembalian",
    guide: "Panduan",
    shipping: "penghantaran",
    related_products_title: "Produk Berkaitan",
    related_categories_title: "Temui dalam koleksi",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Sejarah Pesanan",
      profile: "Profil saya",
      favorites: "Item Kegemaran",
      gift_cards: "Kad Hadiah",
      return_requests: "Pesanan Dikembalikan",
      basket: "Troli Beli Belah",
    },
    user_menu: {
      my_shops: "Kedai Saya",
      go_to_admin: "Urus {shop_name}",
      exit_from: "Log keluar {shop_name}",
      logout_failed: "Tidak dapat log keluar. Sila cuba lagi.",
      chips: "{chips} Cip",
    },
    login_to_shop: "Log masuk ke Kedai",
    login_to_shop_short: "log masuk",
    item_in_basket_message: "{count} Item ini ada dalam troli anda.",
    search_title: "Cari di kedai {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Troli",
    basket_is_empty: "Troli anda kosong.",
    total_price: "Jumlah",
    view_basket: "Troli Anda",
    more: "Lagi...",
    accept_and_pay: "Teruskan ke pembayaran",
    items: "Item",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Ditolak",
    table: {
      code: "Kod Pesanan",
      reserved: "Tarikh",
      delivery_state: "Status penghantaran",
      price: "Harga keseluruhan",
      status: "Status bayaran",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Kod Pesanan",
      items: "barang",
      reserved: "Tarikh",
      delivery_state: "Status terkini",
      price: "Harga keseluruhan",
      status: "Status bayaran",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Kad Hadiah",
      comments: "Komen",
      favorites: "Kegemaran",
      return_requests: "Pulangan",
      addresses: "Alamat",
      profile: "profil",
      orders: "Pesanan",
      wallets: "Dompet",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Dompet Saya",
    subtitle: "Jika anda layak dan program pulangan tunai aktif, sebahagian daripada pesanan anda akan dikreditkan ke dompet anda. Anda boleh menggunakan dana ini pada pembelian seterusnya."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Baki dompet saya",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Pesanan",

    hero: {
      placed: "Dipesan {date}",
      items: "{count} item | {count} item",
      track: "Jejak bungkusan",
      cancel_countdown: "Masa yang tinggal sebelum pesanan ini dibatalkan:",
      pay: { title: "Lengkapkan bayaran anda", lead: "Pesanan anda telah disimpan. Bayar sekarang dan kami akan menghantarnya kepada penjual." },
      review: { title: "Pesanan diterima", lead: "Penjual sedang menyemak pesanan anda dan akan mengesahkannya sebentar lagi." },
      confirmed: { title: "Pesanan disahkan", lead: "Penjual telah mengesahkan pesanan anda dan akan mula menyediakannya." },
      preparing: { title: "Pesanan anda sedang disediakan", lead: "Penjual sedang menyediakan pesanan anda." },
      sent: { title: "Dalam perjalanan kepada anda", lead: "Pesanan anda telah dihantar. Ikutinya dengan butiran penjejakan di bawah." },
      pickup: { title: "Sedia untuk diambil", lead: "Pesanan anda sedang menunggu di lokasi pengambilan." },
      pickup_action: "Butiran pengambilan",
      delivered: {
        title: "Telah diterima",
        lead: "Pesanan anda telah selesai. Terima kasih atas pembelian anda.",
        lead_dated: "Pesanan anda telah sampai pada {date}.",
        lead_return: "Item yang layak boleh dipulangkan sehingga {date}.",
      },
      cancelled: { title: "Pesanan dibatalkan", lead: "Pesanan ini telah dibatalkan." },
    },

    credit_notes: {
      title: "Nota kredit",
      invoice: "Invois asal",
      issued: "Dikeluarkan {date}",
      full: "Bayaran balik penuh",
      partial: "Bayaran balik separa",
      preview: "Lihat PDF",
      preview_named: "Lihat PDF nota kredit {number}",
      download: "Muat turun PDF",
      download_named: "Muat turun PDF nota kredit {number}",
      unavailable: "Nota kredit tidak dapat dimuatkan.",
      denied: "Nota kredit tidak tersedia dengan akses pesanan ini.",
      pdf_unavailable: "PDF ini tidak dapat dibuka. Cuba lagi.",
      retry: "Cuba lagi",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Bayaran",
      payment_waiting: "Menunggu pembayaran",
      payment_completed: "Dibayar",
      table: {
        title: "Tajuk",
        amount: "Jumlah",
        description: "Penerangan",
      },
      total_payment: "Amaun yang dibayar",
      discount: "Diskaun",
      discount_code: "Kod diskaun",
      delivery_fee: "Kos penghantaran",
      delivery_fee_after: "Tiada bayaran penghantaran",

      total_price: "Jumlah Harga Barang",
      total_items_discount: "Diskaun Barangan",
      total_price_after_offers: "Jumlah selepas memohon tawaran",
      total_order_price_before_tax: "Jumlah Harga Sebelum Cukai",

      buyer_payment: "Jumlah bayaran pembeli",

      payment_is_in_require_capture_message:
        "Kami telah menerima pembayaran anda, tetapi ia belum selesai diproses.",
      settle_the_earlier_bill_first: "Selesaikan bil terdahulu dahulu!",
      total: "Jumlah",
      invoice_pdf: "Muat turun invois (PDF)",
      details: "Butiran bayaran",
      subscribed: "Langganan aktif",
      unsubscribed: "Langganan dibatalkan",
      not_paid_yet: "Belum dibayar",
      cash_review_pending: "Bayaran tunai sedang disemak",
      by_subscription: "Melalui langganan",
      portal: "Urus langganan",
      portal_note: "Sejarah pengebilan, pelan semasa dan kaedah pembayaran yang disimpan.",
    },
    billing: {
      title: "Butiran pengebilan",
      tax_id: "ID cukai",
    },
    chat: {
      empty: "Ada soalan tentang pesanan ini? Hantar mesej kepada penjual di sini.",
      placeholder: "Tulis mesej kepada penjual",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Pelanggan tidak hadir",
      your_timezone: "Zon waktu anda",
      provider_time: "Waktu penyedia perkhidmatan",
      add_to_calendar: "Tambah pada kalendar",
      appointment_reminder: "Hantar e-mel kepada saya sejam sebelum janji temu",
      title: "Kemajuan perkhidmatan",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Permintaan pemulangan",
    },
    files: {
      scan_note: "Imbas fail yang dimuat turun dengan antivirus anda sebelum membukanya.",
      count: "{count} fail | {count} fail",
      contact: "Hubungi kedai",
      paused: "Muat turun dijeda.",
      paused_until: "Muat turun dijeda sehingga {date}.",
      paused_note: "Fail anda selamat dan pesanan anda kekal dalam akaun anda. Hubungi kedai.",
      paused_until_note: "Muat turun kedai telah habis digunakan buat masa ini. Fail anda selamat dan pesanan anda kekal dalam akaun anda. Hubungi kedai jika anda memerlukan fail lebih awal.",
      paused_list_note: "Hubungi kedai jika anda memerlukan fail lebih awal.",
      gone: "Fail ini tidak lagi tersedia.",
      gone_note: "Hubungi kedai. Pesanan anda dan resitnya kekal dalam akaun anda.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Penarikan balik pesanan",
      withdrawn: "Pesanan ini telah ditarik balik.",
      until: "Anda boleh menarik balik pesanan ini sehingga {date}.",
      expired: "Tempoh penarikan balik untuk pesanan ini telah tamat.",
      expired_on: "Tempoh penarikan balik untuk pesanan ini telah tamat pada {date}.",
      no_auto_refund:
        "Bayaran balik automatik tidak disokong untuk kaedah pembayaran ini. Sila hubungi penjual.",
      action: "Tarik balik pesanan",
      confirm_title: "Sahkan penarikan balik pesanan",
      confirm_message:
        "Tindakan ini meminta bayaran balik automatik penuh untuk amaun yang telah dibayar. Jika pesanan belum dihantar, ia akan dibatalkan secara automatik.",
      confirm_check:
        "Saya mengesahkan bahawa saya mahu menarik balik pesanan ini dan meminta bayaran balik penuh.",
      confirm_action: "Sahkan penarikan balik",
      submitted: "Penarikan balik pesanan telah dihantar.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Penghantaran",
      subtitle: "Maklumat pembeli",
      confirm_received_action: "Sahkan Resit Produk",
      confirm_received_info:
        "Klik butang pengesahan jika anda menerima pesanan. Jika perlu, anda boleh menghantar rujukan jika anda menerima pengesahan.",
      confirm_title: "Sudah terima pesanan anda?",
      confirm_pickup_title: "Sudah ambil pesanan anda?",
      confirm_auto: "Jika tidak, pesanan akan selesai secara automatik {when}.",
      Recipient: "Penerima",
      bill: "Invois",
      name: "nama",
      tel: "telefon",
      email: "E-mel",
      country: "Negara",
      state: "negeri",
      city: "Bandar",
      address: "Alamat",
      building_no: "Nombor bangunan",
      unit_no: "Nombor unit",
      postal_code: "Poskod",
      description: "Penerangan",
      order_delivered: "Pesanan telah dihantar.",
      delivery_time: "Masa penghantaran",
      tracking_code: "Kod Penjejakan",
      tracking_url: "URL Penjejakan",
      copy: "Salin",
      copied: "Disalin",
      track_carrier: "Jejak di laman web kurier",
      delivered_on: "Diterima {date}.",
      picked_up_on: "Diambil {date}.",
      cancelled_before_ship:
        "Pesanan ini dibatalkan sebelum dihantar. Tiada apa-apa yang akan dihantar.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Kemas kini penghantaran",
        pickup_title: "Kemas kini pengambilan",
        carrier: "Dihantar melalui",
        service: "Perkhidmatan penghantaran",
        courier: "Kurier kedai",
        store: "Penghantaran oleh kedai",
        call_courier: "Hubungi kurier",
        waiting: "Kemas kini penjejakan akan dipaparkan di sini sebaik sahaja pesanan dihantar.",
        waiting_pickup:
          "Anda akan melihat di sini apabila pesanan anda sedia untuk diambil.",
        placed: "Pesanan dibuat",
        scheduled: "Pengambilan oleh kurier dijadualkan",
        sent_service: "Diserahkan kepada {carrier}",
        sent_courier: "Diserahkan kepada kurier",
        sent_store: "Dihantar oleh {seller}",
        ready: "Sedia untuk diambil",
        ready_note: "Pesanan anda sedang menunggu di lokasi pengambilan.",
        transit: "Dalam transit",
        transit_service:
          "{carrier} sedang membawa bungkusan anda. Imbasan baharu daripada kurier akan dipaparkan di sini.",
        transit_courier: "{carrier} sedang dalam perjalanan dengan pesanan anda.",
        transit_store:
          "{seller} menghantar sendiri pesanan ini. Kaedah ini tidak mempunyai penjejakan langsung.",
        scan: "Kemas kini kurier",
        cod_paid: "Bayaran dikutip semasa penghantaran",
        delivered: "Telah diterima",
        delivered_note: "Diserahkan kepada penerima",
        picked_up: "Telah diambil",
        picked_up_note: "Diambil di lokasi pengambilan",
        returned: "Dipulangkan kepada penjual",
        returned_note: "Bungkusan telah dihantar balik dan tidak sampai kepada anda.",
        canceled: "Penghantaran dibatalkan",
        canceled_note: "Penjual atau kurier telah membatalkan penghantaran ini.",
        next_delivery: "Penghantaran",
        next_pickup: "Pengambilan",
      },

      notifications: {
        confirm_delivery: "Pesanan anda disahkan.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Jaminan keaslian barangan",
      return: "Kembali",
      return_item: "Pulangkan item",
      customized: "Disesuaikan",
      waiting_confirm: "Menunggu penjual mengesahkan item ini",
      returnable_until: "Boleh dipulangkan sehingga {date}",
      return_requested: "Pemulangan diminta",
      view_request: "Lihat permintaan",
      table: {
        product: "Nama Produk",
        count: "Kira",
        unit_price: "Harga seunit",
        total_price: "Harga keseluruhan",
        discount: "Diskaun",
        final_price: "Harga Akhir",
        returned: "Dipulangkan",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Kembali",
    count_input: "Bilangan item yang dipulangkan",
    count_input_message: "Berapa banyak barang yang anda pulangkan?",
    reason_input: "Sebab balik",
    reason_input_message: "Pilih sebab untuk memulangkan item ini.",
    note_input: "Penerangan",
    note_input_hint: "Terangkan sebab pulangan..",
    note_input_message:
      "Terangkan sebab untuk memulangkan item ini jika perlu.",
    media_message:
      "Anda boleh memuat naik imej, audio atau video produk di sini untuk mendapatkan sokongan yang lebih baik untuk maklumat status produk. Memilih fail akan menghantar dan mengesahkan secara automatik.",
    video: "Video",
    voice: "Suara",
    add_action: "Hantar permintaan pemulangan",
    notifications: "Permintaan pemulangan anda telah berjaya didaftarkan.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Pesanan",
    info: {
      title: "Membeli Produk Maya",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Maklumat Peribadi Saya",
    name: "nama",
    email: "E-mel",
    tel: "Telefon",
    identity: "Pengesahan",
    success_kyc: "KYC yang disahkan",
    no_kyc: "Tiada KYC",
    club: "Tahap Pengguna",
    subscription: "Langganan berita",
    leave_shop: "Tinggalkan kedai ini dan alih keluar semua peringkat pelanggan",
    leave_shop_action: "Tinggalkan kedai",
    edit_personal_info: "Edit maklumat peribadi",
    leave_dialog: {
      title: "Tinggalkan kedai",
      message:
        "Menyahlanggan kedai ini tidak akan memadamkan maklumat dan rekod pesanan anda.",
      action: "cuti",
    },
    notifications: {
      leave_success: "Tinggalkan kedai",
    },
    club_table: {
      discount: "Diskaun",
      limit: "Had",
      currency: "mata wang",
      free_shipping: "Penghantaran percuma",
    },

    my_profile: {
      title: "Profil Saya",
      subtitle: "Ini ialah maklumat profil pelanggan saya untuk kedai.",
      edit_action: "Edit Profil"
    },
    subscribe_status: {
      subscribed: "Saya melanggan untuk menerima berita dan promosi terkini melalui e-mel.",
      unsubscribed: "Saya tidak melanggan untuk menerima sebarang berita atau promosi melalui e-mel."
    },
    my_club: {
      subtitle: "Tahap kelab saya dan manfaatnya."
    },
    kyc: {
      subtitle: "Ini ialah maklumat pengenalan global saya."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Bayaran pendahuluan tempahan",
    deposit_preview: {
      now: "Pendahuluan sekarang",
      confirms: "Penjual mengesahkan",
      manual: "Tiada caj automatik",
      later: "Bayar selepas pengesahan",
      note: "Bayaran pendahuluan ditolak daripada jumlah keseluruhan. Bayar baki di halaman pesanan anda.",
      refunds: "Bayaran balik pendahuluan",
      rate: "{percent}% daripada bayaran pendahuluan anda",
      kept: "Penjual menyimpan",
    },
    service_balance: "Baki selepas pengesahan penjual",
    service_cancel_refund: "Bayaran balik jika anda membatalkan tempahan",
    service_no_show_refund: "Bayaran balik jika anda tidak hadir",
    service_other_refund: "Semua bayaran lain dipulangkan sepenuhnya.",
    service_deposit_separate: "Buat pesanan berasingan untuk perkhidmatan yang memerlukan bayaran pendahuluan.",
    vendor_service_contact_notice: "Penjual yang mengurus pesanan ini boleh melihat alamat e-mel anda serta nama atau nombor telefon yang anda masukkan.",
    order_summary: "Ringkasan pesanan",
    bill_unavailable: "Kami tidak dapat mengira jumlah anda.",
    retry_bill: "Cuba lagi",
    title: "Troli Beli Belah",
    total_price: "Jumlah keseluruhan",
    shipping: "Kos penghantaran",
    free_shipping: "Penghantaran percuma",
    shipping_not_pay: "Tidak termasuk",
    total_discount: "Jumlah diskaun",
    customer_club: "Ahli Kelab Pelanggan",
    customer_club_discount: "Diskaun Ahli",
    final_price: "Bayaran terakhir",
    lead_time: "Masa persediaan",
    lead_time_unit: "Jam",
    receive_time: "Masa penghantaran pilihan",
    select_time: "Pilih Masa Penghantaran",
    no_select_time: "Secepat mungkin",
    transportation_type: "Jenis penghantaran",
    days_input: "Hari penghantaran",
    days_input_label: "hari-hari",
    days_input_no_data: "Pilih sekurang-kurangnya satu hari",
    time_input: "Masa penghantaran",
    time_input_label: "Penghantaran di",
    time_input_label_no_data: "Pilih sekurang-kurangnya satu selang masa",
    support_cod: "Tunai semasa Penghantaran",
    not_support_cod: "Tidak dapat membayar secara tempatan!",
    final_confirm_action: "Pengesahan pesanan akhir",
    pay_and_complete_action: "Bayar sekarang",
    pre_confirm_service: "Hantar permintaan",
    cross_selling_discount: "Diskaun koleksi",

    errors: {
      no_address: "Pilih alamat yang anda mahu pesanan anda dihantar.",
      no_phone: "Masukkan nombor hubungan untuk menyelaraskan penerimaan barang.",
      select_billing_country: "Pilih negara pengebilan anda",
      select_billing_state: "Pilih kawasan cukai anda",
    },
    same_billing_address: "Maklumat pengebilan sama seperti maklumat Penerima",
    invoice_recipient: "Penerima invois",
    same_billing_address_desc:
      "Alamat pengebilan adalah sama dengan alamat penghantaran.",
    custom_billing_info: "Maklumat pengebilan yang berbeza",
    custom_billing_info_desc:
      "Anda boleh memasukkan nombor CUKAI anda dan menetapkan alamat lain untuk pengebilan.",
    basket_empty: "Bakul kosong",
    browse_products: "Teruskan membeli-belah",
    extra_shipping_count: "Anda akan menerima {count} pakej.",
    select_location_error:
      "Cari tempat penerimaan penghantaran pada peta dan klik pada penunjuk di tengah peta untuk menentukan alamat sebenar penerima.",

    billing_business_desc: "Ia adalah akaun perniagaan dengan nombor CUKAI.",
    billing_personal_desc: "Ia adalah akaun peribadi.",
    business_vat: {
      enter_details: "Masukkan butiran pengebilan",
      street_address: "Alamat jalan",
      number_hint: "Untuk pengesahan VAT EU, sertakan awalan negara.",
      verification_details:
        "Pengesahan akan menghantar nombor VAT dan butiran perniagaan anda ke Sistem Pertukaran Maklumat VAT EU (VIES).",
      verify: "Sahkan nombor VAT",
      complete_details: "Masukkan nama perniagaan berdaftar dan alamat pengebilan penuh anda untuk pengesahan.",
      verified: "Nombor VAT dan butiran perniagaan telah disahkan. Peraturan cukai standard terpakai untuk pesanan ini.",
      reverse_charge: "VAT disahkan. Caj balikan terpakai untuk item yang layak dalam pesanan ini.",
      invalid: "Nombor VAT tidak dapat disahkan. Semak nombor dan negara. Peraturan cukai standard terpakai.",
      unavailable: "Pengesahan VAT tidak tersedia buat sementara waktu. Peraturan cukai standard terpakai.",
      identity_unconfirmed: "VIES tidak dapat mengesahkan butiran perniagaan ini. Semak nama dan alamat berdaftar anda. Peraturan cukai standard terpakai.",
      not_eligible: "Pesanan ini tidak layak untuk pengesahan VAT EU. Peraturan cukai standard terpakai.",
      save_failed: "Perubahan pengebilan anda tidak dapat disimpan.",
      retry_save: "Cuba simpan semula",
    },
    removed_items: {
      title: "Tidak termasuk dalam pesanan ini",
      hint: "Anda masih boleh membeli item lain dalam troli anda. Jika lokasi atau alamat anda salah, betulkannya dan item itu akan kembali ke troli.",
    },

    no_billing_title: "Tiada pengebilan",
    no_billing_desc: "Biarkan alamat pengebilan kosong.",

    can_pay_cod_message:"Anda boleh membayar pesanan ini secara tunai semasa penghantaran.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Jam",
    count_input: "Kira",
    edit_add_ons: "Edit tambahan",

    price_changed: "Harga telah berubah. harga baru:",
    offer: "Dapatkan potongan {count}x item sebanyak {percent}%.",
    offer_free: "Dapatkan {count}x percuma",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Alamat Saya",
    subtitle:"Lihat alamat yang disimpan di sini dan tambah alamat baharu dengan mudah.",
    new_action: "Alamat Baru",
    receiver: "Penerima",
    address: "Alamat",
    building_no: "plat lesen",
    building_unit: "unit",
    postcode: "Poskod",
    tel: "Telefon",
    description: "Catatan",

    map: {
      title: "Alamat Saya",
      confirm: "Pendaftaran alamat",
      address_type: "Alamat",
      receptor_type: "Penerima",
    },
    add_dialog: {
      title: "Nama Alamat Baharu",
      message: "Masukkan tajuk untuk alamat baharu.",
      address_name_input: "Alamat (diperlukan)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Kembalikan permintaan",
    subtitle:"Lihat permintaan pemulangan anda di sini. Untuk item yang mempunyai polisi pemulangan, anda boleh menghantar permintaan pemulangan pada halaman pesanan.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Senarai hajat",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Komen Saya",
    first_post: "Jawatan pertama",
    last_edit: "Suntingan terakhir",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Kad Hadiah Saya",
    add_action: "Tambah kad",
    add_card_dialog: {
      title: "Tambah Kad Hadiah",
      message:
        "Masukkan nombor kad dan kod keselamatan. Kad hadiah akan ditambahkan pada akaun anda.",
      card_number_input: "Nombor kad",
      info: "Nota: Apabila membeli dari kedai, anda akan ditunjukkan pilihan untuk membayar menggunakan kad hadiah. Dengan memilih pilihan ini, jumlah baki caj semula anda akan ditolak daripada jumlah pesanan.",
      add_action: "Pendaftaran Kad",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Bandingkan Produk",
    action_button: "Bandingkan",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Tiada produk ditambahkan pada senarai perbandingan.",
      price: "harga",
      type: "taip",
      brand: "Jenama",
      warranty: "Waranti",
      variants_comparison: "Bandingkan varian produk",
      spec: "Spesifikasi teknikal",
      pros: "Kebaikan",
      cons: "Keburukan",
      user_review: "Komen pengguna",
      rating: "Penilaian",
      rating_count: "Bilangan ulasan",
      info: "Anda boleh berkongsi jadual perbandingan produk ini dengan rakan anda dengan menghantar pautan berikut, atau mengaksesnya kemudian dengan menyimpan pautan ini.",
      copy_action: "Salin Pautan Perbandingan",
      check_list: ["ya", "Mempunyai"],
      cross_list: ["Tidak", "belum"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Hanya yang asli",
    only_has_discount: "Hanya diskaun",
    price_range: "Julat harga",
    brands: "Jenama",
    main_shop_page: "Laman utama kedai",
    home: "Rumah",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "{user} yang dihormati, Anda telah membeli produk ini. Apa pendapat anda tentang produk ini?",
    notification: {
      title: "tahniah",
      message: "Ulasan anda telah direkodkan.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blog",
    add_new_blog: "Blog Baru",
    popular: "Popular",
    topics: "Topik",
    suggestions: "Cadangan",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Tentang kita",
    terms: "Syarat penggunaan",
    privacy: "Dasar privasi",
    contact_us: "Hubungi Kami",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Borang hubungi kami",
    name: "nama",
    email: "E-mel",
    phone: "telefon",
    message: "Mesej",
    notifications: {
      success: "Mesej anda telah di hantar.",
    },
    submitted_title: "Terima kasih kerana Menghubungi Kami!",
    submitted_message:
      "Kami menghargai masa anda untuk menghubungi kami. Mesej anda telah diterima dan pasukan kami sedang menyemaknya. Kami akan membalas secepat mungkin, dan kami berterima kasih atas kesabaran anda selama ini. Minat dan maklum balas anda adalah penting bagi kami, dan kami komited untuk memberikan anda sokongan yang terbaik.",
  },
  store_chat: {
    title: "Sembang",
    open_chat: "Sembang dengan kami",
    close: "Tutup sembang",
    write: "Tulis mesej",
    photo: "Tambah foto",
    photo_sign_in: "Log masuk untuk menambah foto",
    photo_invalid: "Pilih foto PNG, JPEG atau WebP sehingga 5 MB.",
    photo_label: "Foto",
    remove_photo: "Buang foto",
    emoji: "Emoji",
    hello: "Hai {name},",
    hello_guest: "Hai,",
    help: "apa yang boleh kami bantu?",
    open: "Dibuka sekarang",
    open_until: "Dibuka sekarang, sehingga {time}",
    closed: "Ditutup sekarang",
    closed_until: "Ditutup, dibuka {time}",
    back_at: "Kembali {time}",
    day_time: "{day} pada {time}",
    answer_minutes: "Biasanya membalas dalam beberapa minit",
    answer_hours: "Biasanya membalas dalam masa sejam | Biasanya membalas dalam masa {count} jam",
    answer_days: "Biasanya membalas dalam masa sehari | Biasanya membalas dalam masa {count} hari",
    answer_morning: "Kami akan membalas pada waktu pagi",
    answer_open: "Kami akan membalas apabila dibuka semula",
    team: "{names} menjawab di sini | {names} menjawab di sini",
    answered: "{name} telah membalas anda",
    typing: "Sedang menulis…",
    from: "{name} dari {shop}",
    about: "Tentang {name}",
    this_product: "Produk ini",
    order: "Pesanan {code}",
    quick: "Jawapan pantas",
    conversations: "Perbualan anda",
    sign_in: "Log masuk",
    sign_in_help: "Lihat perbualan dan pesanan anda",
    fresh: "Perbualan baharu",
    start: "Mulakan perbualan baharu",
    end: "Tamatkan perbualan",
    ended: "Perbualan ditamatkan {day}",
    rate: "Bagaimana khidmat kami?",
    rate_help: "{name} dan pasukan akan melihat penilaian anda.",
    rate_help_team: "Pasukan kami akan melihat penilaian anda.",
    thanks: "Terima kasih!",
    rate_1: "Teruk",
    rate_2: "Kurang baik",
    rate_3: "Sederhana",
    rate_4: "Baik",
    rate_5: "Hebat",
    where: "Ke mana kami patut membalas?",
    where_help: "Jawapan kami akan dihantar di sini dan melalui e-mel.",
    name: "Nama anda",
    send_message: "Hantar mesej",
    sent_title: "Mesej dihantar",
    away: "Kami sudah tutup sekarang. Jawapan kami juga akan dihantar melalui e-mel.",
    away_until: "Kami sudah tutup sekarang dan dibuka {time}. Jawapan kami juga akan dihantar melalui e-mel.",
    sent: "Dihantar",
    not_sent: "Tidak dihantar",
    retry: "Cuba lagi",
    copy_code: "Salin kod",
    off: "diskaun",
    use_in_cart: "Guna dalam troli",
    used: "Digunakan dalam troli anda",
    cart_empty: "Tambah barang ke troli dahulu, kemudian guna kod ini.",
    from_price: "Dari {price}",
    up_to: "Sehingga {price}",
    until: "sehingga {date}",
    gift_card: "Kad hadiah",
    gift_added: "Ditambah ke akaun anda",
    gift_cards: "Lihat kad hadiah saya",
    in_cart: "Ada dalam troli anda",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Pengesahan pembayaran",
      payment_success: "Pembayaran selesai.",
      buy_title: "Beli",
      pay_by_giftcards: "Pesanan anda telah dibayar dengan kad hadiah.",
      free_order: "Pesanan anda adalah percuma.",
      pay_by_cod: "Pesanan anda telah ditambahkan sebagai tunai semasa penghantaran.",
      pay_by_dir:
        "Pesanan anda telah berjaya ditambahkan. Kini anda boleh membayar melalui pindahan wang terus dan kemudian memuat naik resit pembayaran pada halaman pesanan.",
      pay_title: "Bayaran",
      qr_code_payment: "Alamat kod QR pembayaran dibuat.",
      connecting_to_online_gateway: "Menyambung ke gerbang pembayaran dalam talian.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Kekal hingga permulaan",
    title_between_start_end: "Kekal hingga ke akhirnya",
    title_after_end: "Selesai",
    title_no_start_end: "Tanpa tempoh masa!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Anda boleh menerima satu hadiah setiap pesanan.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Pilih kupon",
    coupon_code: "Kod Kupon",
    add_coupon: "Tambah kupon",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Bentuk alpukat tidak didayakan!",
    last_update: "Kemaskini terakhir:",
    step1:
      "1. Masukkan nama dan butiran produk yang ingin ditempah dan klik butang Tambah.",
    title_plc: "Masukkan nama produk.",
    description_plc: "Adakah anda mempunyai lebih banyak penerangan produk?",
    link_plc: "Adakah anda mempunyai pautan ke produk?",
    image: "Imej Produk",
    image_msg: "Anda boleh menghantar imej produk jika perlu.",
    add_item: "Tambah item",
    items_list: "Senarai produk yang diminta",
    currency_msg: "Anda mesti membayar jumlah pesanan ini dengan mata wang ini.",
    step2:
      "2. Selepas menambah semua item yang dikehendaki, klik pada butang permintaan semakan pesanan. Pada peringkat ini, kami akan menyemak pesanan dan memberitahu anda tentang harga. Dengan mengklik pautan ini, anda akan dapat melihat pautan harga dan pembayaran.",
    order_action: "Pendaftaran pesanan",
    show_all: "Tunjukkan semua",
    show_accepted: "Tunjukkan Item Disahkan",
    last_orders: "Senarai pesanan terbaru anda",
    pending_status: "ditinjau",
    check_now: "Semak pesanan",
    add_new_order: "Buat Pesanan Baru",
    pay_online: "Bayar dalam talian",
    pricing_not_completed_message:
      "Pesanan anda sedang disemak. Pesanan anda akan disemak dan diberi harga tidak lama lagi dan anda akan dapat membayar pesanan tersebut.",

    select_address_message:
      "Sila masukkan alamat anda, dan kemudian anda boleh menghantar pesanan.",

    delete_item_dialog: {
      title: "Alih keluar item daripada troli beli-belah",
      message: "Adakah anda mahu memadamkan item ini daripada troli?",
      action: "Ya, padamkan",
    },

    notifications: {
      order_success: "Pesanan anda telah berjaya dibuat.",
      delete_success: "Item dipadamkan.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Penciptaan pesanan",
    message:
      "Buat senarai produk yang ingin anda beli dengan mengimbas kod produk.",

    currency_msg: "Mata wang yang anda ingin bayar.",
    order_action: "Bayaran",
    add_new_order: "Pesanan baru",
    continue_order: "Teruskan pesanan",

    delete_item_dialog: {
      title: "Alih keluar item daripada troli beli-belah",
      message: "Adakah anda mahu memadamkan item ini daripada troli?",
      action: "Ya, padamkan",
    },
    notifications: {
      order_success: "Pesanan anda telah berjaya dibuat.",
      delete_success: "Item dipadamkan.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Muat naik imej resit pembayaran.",
    upload_payment_receipt_done:
      "✔ Anda telah pun memuat naik imej resit, tunggu kelulusan kami. Jika anda perlu menukar, anda boleh menggantikan imej sebelumnya dengan yang baru.",
    public_form_title: "Maklumat akaun untuk pemindahan wang",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Senarai yang hendak dibuat",
      message: "Nyatakan tajuk kerja yang ingin anda lakukan dan beritahu pembeli sejauh mana ia telah berkembang.",
    },
    booking: {
      title: "Tempahan / Tempahan",
      message: "Pesanan ini akan diproses pada masa yang ditetapkan, pelanggan telah memilih tempoh yang dikehendaki, jika anda ingin membuat sebarang perubahan dalam tempoh yang dipilih, beritahu pelanggan.",

      selected_checkin: "Daftar masuk yang dipilih oleh pelanggan",
      selected_checkout: "Daftar keluar yang dipilih oleh pelanggan",
      change_days_question:
        "Adakah anda perlu menukar pada hari yang dipilih oleh pelanggan?",
      show_calendar: "Tunjukkan Kalendar Pesanan",
    },
    pricing: {
      title: "penentuan harga",
      message: "Berapakah caj anda untuk perkhidmatan ini?",
    },
    subscription: {
      title: "Langganan",
      message:
        "Anda boleh memilih tempoh langganan dengan membeli perkhidmatan ini setiap hari. Beritahu pembeli jika anda ingin menukar nilai lalai yang telah anda masukkan.",
      duration: "Tempoh langganan",
    },
    charge: {
      title: "caj",
      message:
        "Anda telah menetapkan caj untuk item ini. Anda boleh menukar jumlah caj untuk item yang dibeli oleh pelanggan.",
      charge: "caj",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Menunggu untuk menyemak akses...",
    no_access_message:
      "Malangnya, anda tidak mempunyai akses ke kedai kami.<br/> Sila hubungi kami.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Kongsi pesanan",
    title: "Kongsi pesanan ini dengan orang lain.",
    message:
      "Ia adalah pautan selamat, hanya kongsi dengan mereka yang anda kenali. Semua orang yang mempunyai pautan ini boleh menduplikasi pesanan anda dan melihat alamat yang dipilih. Ia akan mengandungi maklumat tentang troli semasa anda.",
    valid_period: "Pautan ini akan tamat tempoh selepas 48 jam.",
    import_order_action: "Pesanan import",
    retrieve_dialog_title: "Dapatkan semula pesanan luaran",
    address_included: "Kongsi barang bakul + Alamat",
    address_excluded: "Kongsi barang bakul sahaja",
    shared_cart_title: "Troli yang dikongsi dengan anda",
    shared_cart_help: "Semak produk ini dan tambahkannya ke troli anda apabila anda sudah bersedia.",
    shared_cart_quantity: "Kuantiti: {count}",
    shared_cart_action: "Tambah ke troli saya",
    shared_cart_added: "Item ditambah ke troli anda",
    shared_cart_add_failed: "Item tidak dapat ditambah. Sila cuba lagi.",
    shared_cart_unavailable: "Pautan troli ini tidak tersedia. Minta kedai menghantar pautan baharu kepada anda.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "harga",
    inventory: "Inventori",
    discount: "Diskaun",
  },

  rating: {
    product_rating_message:
      "Produk ini telah menerima penarafan {rate} daripada 5 bintang dan dinilai oleh {rate_count} orang.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Meneroka!",
      same_tags_subtitle: "Cari item berkaitan yang lebih menarik.",
      same_category_subtitle: "Cari lebih banyak item yang luar biasa dalam kategori ini.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Pesan {product} bersama",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Lihat kedai {vendor}",
  },

  login: {
    welcome: "Selamat datang",
  },


};
