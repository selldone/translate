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
    buy_in_store: "Beli di toko",
    buy_handoff: "Lanjutkan ke toko untuk menyelesaikan pembelian Anda.",
    open_image: "Buka gambar produk",
    select_media: "Pilih media {number}",
    previous_media: "Media sebelumnya",
    next_media: "Media berikutnya",
    price_unavailable: "Harga tidak tersedia",
    price_unavailable_help: "Harga untuk pilihan ini tidak tersedia. Buka toko untuk melihat harga terkini.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Sangat miskin", "Miskin", "Normal", "Bagus", "Bagus sekali"],

  /** @see SFooterSection **/
  footer: {
    map: "Peta",
    email: "Surel",
    phone: "Telepon",
    address: "Alamat",

    copyright:
      "Penggunaan konten hanya untuk tujuan non-komersial dan dengan mengacu pada sumbernya (tautan dengan {shop_title}). Semua hak dilindungi undang-undang untuk {shop_title}.",
    powered_by: "Dipersembahkan oleh",
    privacy: "Kebijakan pribadi",
    term_of_use: "Syarat Penggunaan",
    shop_app_setting: "Pengaturan toko & GDPR",

    dialog_setting: {
      title: "Pengaturan Aplikasi Toko",
      app_list: "Daftar aplikasi",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Terjual habis",
    review_unit: "Tinjauan",
    not_original: "Tidak asli",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Saring",
    native: {
      title: "Masuk Aplikasi",
      message:
        "Aplikasi ini membutuhkan akses ke informasi akun toko Anda. Ini termasuk akses ke nama, nomor kontak, alamat, email, riwayat pesanan, pemesanan dan posting komentar di toko ini.",
      message_bold:
        "Pastikan untuk menggunakan aplikasi toko resmi untuk memasuki toko ini.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Sortir dengan",
    title_small: "Sortir dengan..",
    nothing: "Tidak ada apa-apa",
    most_views: "Tampilan terbanyak",
    most_likes: "Paling Populer",
    most_recent: "Terbaru",
    most_sell: "Penjualan terbaik",
    cheapest: "Termurah",
    most_expensive: "Paling mahal",
    only_available: "Tersedia",
    view_mode: {
      normal: "Normal",
      grid: "kisi-kisi",
      list: "Daftar",
      insta: "Gaya Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Palsu",
    action: "Lelang",
    compare_limit: "Batas 10 item",
    compare_add: "Tambahkan untuk membandingkan",
    compare_be_in_list: "Dalam daftar perbandingan",

    type: "Jenis",
    brand: "Merek",
    category: "Kategori",
    discount: "Diskon",
    track_price: "Lacak harga",
    waiting_for_auction: "Menunggu lelang?",
    inform_auction: "Ceritakan tentang lelang",
    return_in_days: "{days} Hari Garansi Pengembalian",
    support24h7: "Dukungan 24 jam 7 hari",
    support_normal: "Dukungan jam kerja",
    original_guarantee: "Garansi asli",
    cod_payment: "Dukungan uang tunai pada pengiriman",

    pros: "kelebihan",
    cons: "Kontra",

    external_link: "Baca selengkapnya",
    notifications: {
      congratulation: "Selamat",
      waiting_list_add_success:
        "Kami akan memberi tahu Anda saat produk ini dilelang.",
      waiting_list_delete_success: "Anda keluar dari daftar tunggu lelang.",
    },

    offer_message: "Beli {min_quantity} Dapatkan diskon {percent}% untuk item ini",
    up_to: "Hingga {per_order}x per pesanan",
    get_free: "MENDAPATKAN GRATIS",
    get_off: "DAPATKAN DISKON {percent}%",
    select_a_vendor_message: "Pilih vendor.",
    product_description_header: "Memperkenalkan {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Jumlah yang ditagih · {count} {unit}",
    estimated_total: "Perkiraan total",
    enter_area: "Masukkan lebar dan panjang",
    enter_volume: "Masukkan lebar, panjang, dan tinggi",
    check_dimensions: "Periksa ukuran yang ditandai",
    minimum_size: "Minimum penagihan · {count} {unit}",
    invalid_dimension: "Masukkan {range} {unit}",
    min_dimension: "Minimal {min} {unit}",
    max_dimension: "Maksimal {max} {unit}",
    size_unavailable: "Ukuran ini di luar jumlah yang tersedia. Periksa ukurannya.",
    update_size: "Perbarui ukuran di keranjang",
    waiting_for_availability: "Menunggu ketersediaan",
    inform_me_when_available: "Menunggu ini?",
    pay_buy: "Bayar & Beli",
    quantity: "Menghitung",
    quantity_in_basket: "Barang di keranjang",
    count_unit: "x",
    remove: "Menghapus",
    add_to_basket: "Masukkan ke keranjang",
    buy: "Membeli",
    subscribe_now: "Berlangganan sekarang",
    unsubscribe: "Berhenti berlangganan",
    select_a_subscription_plan: "Pilih paket terlebih dahulu!",
    manage_subscriptions: "Kelola langganan",
    notifications: {
      inform_add_success: "Kami akan memberi tahu Anda jika sudah tersedia.",
      inform_remove_success: "Anda telah dikeluarkan dari daftar tunggu.",
    },
    zip_pin_input: "Kode Pos / PIN",
    zip_pin_not_available_msg: "Tidak tersedia di lokasi ini!",
    zip_pin_placeholder: "Pilih Kode Pos/PIN...",
    sales_location: "Anda membeli dari mana?",
    sales_location_country: "Negara",
    sales_location_state: "Provinsi atau wilayah",
    sales_location_postal: "Kode pos",
    sales_location_use: "Gunakan lokasi ini",
    sales_location_saved: "Lokasi dipilih",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Tinjauan",
    spec: "spesifikasi",
    comments: "Komentar",
    price: "Harga",
    rate: "Kecepatan",
    comment: "Komentar",
    warranty: "Jaminan",
    return_policy: "Kebijakan pengembalian",
    guide: "Memandu",
    shipping: "Pengiriman",
    related_products_title: "Produk-produk terkait",
    related_categories_title: "Temukan dalam koleksi",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Riwayat Pesanan",
      profile: "Profil saya",
      favorites: "Barang Favorit",
      gift_cards: "Kartu hadiah",
      return_requests: "Pesanan yang Dikembalikan",
      basket: "Kereta Belanja",
    },
    user_menu: {
      my_shops: "Toko Saya",
      go_to_admin: "Kelola {shop_name}",
      exit_from: "Keluar {shop_name}",
      logout_failed: "Gagal keluar. Silakan coba lagi.",
      chips: "{chips} token",
    },
    login_to_shop: "Masuk ke Toko",
    login_to_shop_short: "Gabung",
    item_in_basket_message: "{count} barang ini ada di keranjang Anda.",
    search_title: "Telusuri di toko {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Keranjang",
    basket_is_empty: "Keranjang Anda kosong.",
    total_price: "Total",
    view_basket: "Keranjang Anda",
    more: "Lagi ...",
    accept_and_pay: "Periksa",
    items: "Barang",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Ditolak",
    table: {
      code: "Kode pemesanan",
      reserved: "Tanggal",
      delivery_state: "Status pengiriman",
      price: "Total harga",
      status: "Status pembayaran",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Kode pemesanan",
      items: "item",
      reserved: "Tanggal",
      delivery_state: "Status terakhir",
      price: "Total harga",
      status: "Status pembayaran",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Kartu ucapan",
      comments: "Komentar",
      favorites: "Favorit",
      return_requests: "Kembali",
      addresses: "Alamat",
      profile: "Profil",
      orders: "Pesanan",
      wallets: "Dompet",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Dompet saya",
    subtitle: "Jika memenuhi syarat dan program cashback aktif, sebagian dari pesanan Anda akan dikreditkan ke dompet Anda. Dana ini dapat Anda gunakan pada pembelian berikutnya."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Saldo dompet saya',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Memesan",

    hero: {
      placed: "Dipesan {date}",
      items: "{count} barang | {count} barang",
      track: "Lacak paket",
      cancel_countdown: "Sisa waktu sebelum pesanan ini dibatalkan:",
      pay: { title: "Selesaikan pembayaran Anda", lead: "Pesanan Anda telah disimpan. Bayar sekarang dan kami akan meneruskannya ke penjual." },
      review: { title: "Pesanan diterima", lead: "Penjual sedang meninjau pesanan Anda dan akan segera mengonfirmasinya." },
      confirmed: { title: "Pesanan dikonfirmasi", lead: "Penjual telah mengonfirmasi pesanan Anda dan akan mulai menyiapkannya." },
      preparing: { title: "Pesanan Anda sedang disiapkan", lead: "Penjual sedang menyiapkan pesanan Anda." },
      sent: { title: "Dalam perjalanan ke Anda", lead: "Pesanan Anda telah dikirim. Pantau dengan detail pelacakan di bawah." },
      pickup: { title: "Siap diambil", lead: "Pesanan Anda menunggu di titik pengambilan." },
      pickup_action: "Detail pengambilan",
      delivered: {
        title: "Terkirim",
        lead: "Pesanan Anda selesai. Terima kasih atas pembelian Anda.",
        lead_dated: "Pesanan Anda telah sampai pada {date}.",
        lead_return: "Barang yang memenuhi syarat dapat dikembalikan hingga {date}.",
      },
      cancelled: { title: "Pesanan dibatalkan", lead: "Pesanan ini telah dibatalkan." },
    },

    credit_notes: {
      title: "Nota kredit",
      invoice: "Faktur asli",
      issued: "Diterbitkan {date}",
      full: "Pengembalian dana penuh",
      partial: "Pengembalian dana sebagian",
      preview: "Lihat PDF",
      preview_named: "Lihat PDF nota kredit {number}",
      download: "Unduh PDF",
      download_named: "Unduh PDF nota kredit {number}",
      unavailable: "Nota kredit tidak dapat dimuat.",
      denied: "Nota kredit tidak tersedia dengan akses pesanan ini.",
      pdf_unavailable: "PDF ini tidak dapat dibuka. Coba lagi.",
      retry: "Coba lagi",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Pembayaran",
      payment_waiting: "menunggu pembayaran",
      payment_completed: "Dibayar",
      table: {
        title: "Judul",
        amount: "Jumlah",
        description: "Keterangan",
      },
      total_payment: "Jumlah yang dibayarkan",
      discount: "Diskon",
      discount_code: "Kode diskon",
      delivery_fee: "Biaya pengiriman",
      delivery_fee_after: "Tidak ada pengiriman yang dibayar",

      total_price: "Total Harga Barang",
      total_items_discount: "Diskon barang",
      total_price_after_offers: "Total setelah menerapkan penawaran",
      total_order_price_before_tax: "Harga Total sebelum pajak",

      buyer_payment: "Jumlah pembayaran pembeli",

      payment_is_in_require_capture_message:
        "Kami telah menerima pembayaran Anda, tetapi belum diambil.",
      settle_the_earlier_bill_first: "Lunasi dulu tagihan sebelumnya!",
      total: "Total",
      invoice_pdf: "Unduh faktur (PDF)",
      details: "Detail pembayaran",
      subscribed: "Langganan aktif",
      unsubscribed: "Langganan dibatalkan",
      not_paid_yet: "Belum dibayar",
      cash_review_pending: "Pembayaran tunai sedang diperiksa",
      by_subscription: "Melalui langganan",
      portal: "Kelola langganan",
      portal_note: "Riwayat tagihan, paket saat ini, dan metode pembayaran tersimpan.",
    },
    billing: {
      title: "Detail penagihan",
      tax_id: "Nomor pajak",
    },
    chat: {
      empty: "Ada pertanyaan tentang pesanan ini? Kirim pesan ke penjual di sini.",
      placeholder: "Tulis pesan untuk penjual",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Pelanggan tidak hadir",
      your_timezone: "Zona waktu Anda",
      provider_time: "Waktu penyedia layanan",
      add_to_calendar: "Tambahkan ke kalender",
      appointment_reminder: "Kirim email kepada saya satu jam sebelum janji temu",
      title: "Progres layanan",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Permintaan pengembalian",
    },
    files: {
      scan_note: "Pindai file yang diunduh dengan antivirus sebelum membukanya.",
      count: "{count} file | {count} file",
      contact: "Hubungi toko",
      paused: "Unduhan dijeda.",
      paused_until: "Unduhan dijeda hingga {date}.",
      paused_note: "File Anda aman dan pesanan Anda tetap ada di akun Anda. Hubungi toko.",
      paused_until_note: "Kuota unduhan toko habis untuk saat ini. File Anda aman dan pesanan Anda tetap ada di akun Anda. Hubungi toko jika Anda memerlukan file lebih cepat.",
      paused_list_note: "Hubungi toko jika Anda memerlukan file lebih cepat.",
      gone: "File ini tidak lagi tersedia.",
      gone_note: "Hubungi toko. Pesanan Anda dan tanda terimanya tetap ada di akun Anda.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Penarikan pesanan",
      withdrawn: "Pesanan ini telah ditarik.",
      until: "Anda dapat menarik pesanan ini hingga {date}.",
      expired: "Masa penarikan untuk pesanan ini telah berakhir.",
      expired_on: "Masa penarikan untuk pesanan ini berakhir pada {date}.",
      no_auto_refund:
        "Pengembalian dana otomatis tidak didukung untuk metode pembayaran ini. Silakan hubungi penjual.",
      action: "Tarik pesanan",
      confirm_title: "Konfirmasi penarikan pesanan",
      confirm_message:
        "Tindakan ini meminta pengembalian dana penuh secara otomatis untuk jumlah yang telah dibayar. Jika pesanan belum dikirim, pesanan akan dibatalkan secara otomatis.",
      confirm_check:
        "Saya mengonfirmasi bahwa saya ingin menarik pesanan ini dan meminta pengembalian dana penuh.",
      confirm_action: "Konfirmasi penarikan",
      submitted: "Penarikan pesanan telah diajukan.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Pengiriman",
      subtitle: "informasi pembeli",
      confirm_received_action: "Konfirmasi Penerimaan Produk",
      confirm_received_info:
        "Klik tombol konfirmasi jika Anda menerima pesanan. Jika diperlukan, Anda akan dapat mengirimkan rujukan jika Anda menerima konfirmasi.",
      confirm_title: "Sudah menerima pesanan Anda?",
      confirm_pickup_title: "Sudah mengambil pesanan Anda?",
      confirm_auto: "Jika tidak, pesanan akan selesai otomatis {when}.",
      Recipient: "Penerima",
      bill: "Faktur",
      name: "Nama",
      tel: "Telepon",
      email: "Surel",
      country: "Negara",
      state: "Negara",
      city: "Kota",
      address: "Alamat",
      building_no: "Nomor gedung",
      unit_no: "Nomor unit",
      postal_code: "Kode Pos",
      description: "Keterangan",
      order_delivered: "Pesanan sudah diantar.",
      delivery_time: "Waktu pengiriman",
      tracking_code: "Kode lacak",
      tracking_url: "URL Pelacakan",
      copy: "Salin",
      copied: "Disalin",
      track_carrier: "Lacak di situs kurir",
      delivered_on: "Terkirim {date}.",
      picked_up_on: "Diambil {date}.",
      cancelled_before_ship:
        "Pesanan ini dibatalkan sebelum dikirim. Tidak ada yang akan dikirimkan.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Pembaruan pengiriman",
        pickup_title: "Pembaruan pengambilan",
        carrier: "Dikirim dengan",
        service: "Layanan pengiriman",
        courier: "Kurir toko",
        store: "Pengiriman oleh toko",
        call_courier: "Telepon kurir",
        waiting: "Pembaruan pelacakan akan muncul di sini setelah pesanan dikirim.",
        waiting_pickup:
          "Anda akan melihat di sini saat pesanan Anda siap diambil.",
        placed: "Pesanan dibuat",
        scheduled: "Penjemputan oleh kurir dijadwalkan",
        sent_service: "Diserahkan ke {carrier}",
        sent_courier: "Diserahkan ke kurir",
        sent_store: "Dikirim oleh {seller}",
        ready: "Siap diambil",
        ready_note: "Pesanan Anda menunggu di titik pengambilan.",
        transit: "Dalam perjalanan",
        transit_service:
          "{carrier} sedang membawa paket Anda. Pemindaian terbaru dari kurir akan muncul di sini.",
        transit_courier: "{carrier} sedang dalam perjalanan membawa pesanan Anda.",
        transit_store:
          "{seller} mengantarkan pesanan ini sendiri. Metode ini tidak memiliki pelacakan langsung.",
        scan: "Pembaruan kurir",
        cod_paid: "Pembayaran diterima saat pengantaran",
        delivered: "Terkirim",
        delivered_note: "Diserahkan kepada penerima",
        picked_up: "Diambil",
        picked_up_note: "Diambil di titik pengambilan",
        returned: "Dikembalikan ke penjual",
        returned_note: "Paket dikirim kembali dan tidak sampai kepada Anda.",
        canceled: "Pengiriman dibatalkan",
        canceled_note: "Penjual atau kurir membatalkan pengiriman ini.",
        next_delivery: "Pengantaran",
        next_pickup: "Pengambilan",
      },

      notifications: {
        confirm_delivery: "Pesanan Anda telah dikonfirmasi.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Jaminan keaslian barang",
      return: "Kembali",
      return_item: "Kembalikan barang",
      customized: "Disesuaikan",
      waiting_confirm: "Menunggu penjual mengonfirmasi barang ini",
      returnable_until: "Dapat dikembalikan hingga {date}",
      return_requested: "Pengembalian diminta",
      view_request: "Lihat permintaan",
      table: {
        product: "Nama Produk",
        count: "Menghitung",
        unit_price: "Patokan harga",
        total_price: "Total harga",
        discount: "Diskon",
        final_price: "harga akhir",
        returned: "Kembali",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Kembali",
    count_input: "Jumlah item yang dikembalikan",
    count_input_message: "Berapa banyak barang yang Anda kembalikan?",
    reason_input: "alasan untuk kembali",
    reason_input_message: "Pilih alasan pengembalian item ini.",
    note_input: "Keterangan",
    note_input_hint: "Jelaskan alasan pengembalian..",
    note_input_message:
      "Jelaskan alasan pengembalian barang ini jika diperlukan.",
    media_message:
      "Anda dapat mengunggah gambar, audio atau video produk di sini untuk mendapatkan dukungan yang lebih baik untuk informasi status produk. Memilih file akan secara otomatis mengirim dan mengkonfirmasi.",
    video: "Video",
    voice: "Suara",
    add_action: "Kirim permintaan pengembalian",
    notifications: "Permintaan pengembalian Anda telah berhasil didaftarkan.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Memesan",
    info: {
      title: "Produk Virtual yang Dibeli",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Informasi Pribadi Saya",
    name: "Nama",
    email: "Surel",
    tel: "Telp",
    identity: "Autentikasi",
    success_kyc: "KYC terverifikasi",
    no_kyc: "Tidak ada KYC",
    club: "Tingkat Pengguna",
    subscription: "Langganan berita",
    leave_shop: "Tinggalkan toko ini dan hapus semua level pelanggan",
    leave_shop_action: "Tinggalkan toko",
    edit_personal_info: "Edit info pribadi",
    leave_dialog: {
      title: "Tinggalkan toko",
      message:
        "Berhenti berlangganan ke toko ini tidak akan menghapus informasi dan catatan pesanan Anda.",
      action: "Meninggalkan",
    },
    notifications: {
      leave_success: "Tinggalkan toko",
    },
    club_table: {
      discount: "Diskon",
      limit: "Membatasi",
      currency: "Mata uang",
      free_shipping: "Bebas biaya kirim",
    },

    my_profile: {
      title: "Profil saya",
      subtitle: "Ini adalah informasi profil pelanggan saya untuk toko.",
      edit_action: "Edit profil"
    },
    subscribe_status: {
      subscribed: "Saya berlangganan untuk menerima berita dan promosi terbaru melalui email.",
      unsubscribed: "Saya tidak berlangganan untuk menerima berita atau promosi melalui email."
    },
    my_club: {
      subtitle: "Level klub saya dan manfaatnya."
    },
    kyc: {
      subtitle: "Ini adalah informasi identifikasi global saya."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Uang muka reservasi",
    deposit_preview: {
      now: "Uang muka sekarang",
      confirms: "Penjual mengonfirmasi",
      manual: "Tanpa penagihan otomatis",
      later: "Bayar setelah konfirmasi",
      note: "Uang muka mengurangi total tagihan. Bayar sisanya di halaman pesanan Anda.",
      refunds: "Pengembalian uang muka",
      rate: "{percent}% dari uang muka Anda",
      kept: "Bagian penjual",
    },
    service_balance: "Sisa pembayaran setelah penjual mengonfirmasi",
    service_cancel_refund: "Pengembalian dana jika Anda membatalkan",
    service_no_show_refund: "Pengembalian dana jika Anda tidak hadir",
    service_other_refund: "Semua pembayaran lainnya dikembalikan penuh.",
    service_deposit_separate: "Pesan secara terpisah layanan yang memerlukan uang muka.",
    vendor_service_contact_notice: "Penjual yang menangani pesanan ini dapat melihat alamat email Anda serta nama atau nomor telepon yang Anda masukkan.",
    order_summary: "Ringkasan pesanan",
    bill_unavailable: "Kami tidak dapat menghitung total Anda.",
    retry_bill: "Coba lagi",
    title: "Kereta Belanja",
    total_price: "Jumlah total",
    shipping: "Biaya pengiriman",
    free_shipping: "Bebas biaya kirim",
    shipping_not_pay: "Tidak termasuk",
    total_discount: "Total diskon",
    customer_club: "Anggota Klub Klien",
    customer_club_discount: "Diskon Anggota",
    final_price: "Pembayaran terakhir",
    lead_time: "Waktu persiapan",
    lead_time_unit: "Jam",
    receive_time: "Waktu pengiriman yang diinginkan",
    select_time: "Pilih Waktu Pengiriman",
    no_select_time: "Secepat mungkin",
    transportation_type: "Jenis pengiriman",
    days_input: "hari pengiriman",
    days_input_label: "hari",
    days_input_no_data: "Pilih setidaknya satu hari",
    time_input: "Waktu pengiriman",
    time_input_label: "Pengiriman di",
    time_input_label_no_data: "Pilih setidaknya satu interval waktu",
    support_cod: "Bayar di tempat",
    not_support_cod: "Tidak dapat membayar secara lokal!",
    final_confirm_action: "Konfirmasi pesanan akhir",
    pay_and_complete_action: "Bayar sekarang",
    pre_confirm_service: "Kirim permintaan",
    cross_selling_discount: "Diskon koleksi",

    errors: {
      no_address: "Pilih alamat tujuan pengiriman pesanan Anda.",
      no_phone: "Masukkan nomor kontak untuk mengkoordinasikan penerimaan barang.",
      select_billing_country: "Pilih negara penagihan Anda",
      select_billing_state: "Pilih wilayah pajak Anda",
    },
    same_billing_address: "Info penagihan sama dengan info Penerima",
    invoice_recipient: "Penerima faktur",
    same_billing_address_desc:
      "Alamat penagihan sama dengan alamat pengiriman.",
    custom_billing_info: "Info penagihan berbeda",
    custom_billing_info_desc:
      "Anda dapat memasukkan nomor PAJAK Anda dan menetapkan alamat yang berbeda untuk penagihan.",
    basket_empty: "Keranjang kosong",
    browse_products: "Lanjut belanja",
    extra_shipping_count: "Anda akan menerima {count} paket.",
    select_location_error:
      "Temukan tempat penerimaan kiriman di peta dan klik indikator di tengah peta untuk menentukan alamat penerima yang tepat.",

    billing_business_desc: "Ini adalah akun bisnis dengan nomor PAJAK.",
    billing_personal_desc: "Itu akun pribadi.",
    business_vat: {
      enter_details: "Masukkan detail penagihan",
      street_address: "Alamat jalan",
      number_hint: "Untuk verifikasi PPN UE, sertakan awalan kode negara.",
      verification_details:
        "Verifikasi akan mengirim nomor PPN dan detail bisnis Anda ke Sistem Pertukaran Informasi PPN UE (VIES).",
      verify: "Verifikasi nomor PPN",
      complete_details: "Masukkan nama bisnis terdaftar dan alamat penagihan lengkap Anda untuk verifikasi.",
      verified: "Nomor PPN dan detail bisnis terverifikasi. Aturan pajak standar berlaku untuk pesanan ini.",
      reverse_charge: "PPN terverifikasi. Mekanisme reverse charge berlaku untuk barang yang memenuhi syarat dalam pesanan ini.",
      invalid: "Nomor PPN tidak dapat divalidasi. Periksa nomor dan negaranya. Aturan pajak standar berlaku.",
      unavailable: "Verifikasi PPN sedang tidak tersedia. Aturan pajak standar berlaku.",
      identity_unconfirmed: "VIES tidak dapat mengonfirmasi detail bisnis ini. Periksa nama dan alamat terdaftar Anda. Aturan pajak standar berlaku.",
      not_eligible: "Pesanan ini tidak memenuhi syarat untuk verifikasi PPN UE. Aturan pajak standar berlaku.",
      save_failed: "Perubahan penagihan Anda tidak dapat disimpan.",
      retry_save: "Coba simpan lagi",
    },
    removed_items: {
      title: "Tidak termasuk dalam pesanan ini",
      hint: "Anda tetap bisa membeli barang lain di keranjang. Jika lokasi atau alamat Anda salah, perbaiki dan barang tersebut akan kembali ke keranjang.",
    },

    no_billing_title: "Tidak ada penagihan",
    no_billing_desc: "Kosongkan alamat penagihan.",

    can_pay_cod_message:"Anda dapat membayar pesanan ini secara tunai saat pengiriman.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Jam",
    count_input: "Menghitung",
    edit_add_ons: "Ubah tambahan",

    price_changed: "Harga telah berubah. harga baru:",
    offer: "Dapatkan {count}x item dengan diskon {percent}%",
    offer_free: "Dapatkan {count}x gratis",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Alamat saya",
    subtitle:"Lihat alamat tersimpan Anda di sini dan tambahkan alamat baru dengan mudah.",
    new_action: "Alamat baru",
    receiver: "Penerima",
    address: "Alamat",
    building_no: "pelat",
    building_unit: "satuan",
    postcode: "Kode Pos",
    tel: "Telp",
    description: "Catatan",

    map: {
      title: "Alamat saya",
      confirm: "Alamat pendaftaran",
      address_type: "Alamat",
      receptor_type: "Penerima",
    },
    add_dialog: {
      title: "Nama Alamat Baru",
      message: "Masukkan judul untuk alamat baru.",
      address_name_input: "Alamat (wajib)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Permintaan pengembalian",
    subtitle:"Lihat permintaan pengembalian Anda di sini. Untuk item dengan kebijakan pengembalian, Anda dapat mengirim permintaan pengembalian di halaman pesanan.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Daftar Keinginan",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Komentar Saya",
    first_post: "Pos pertama",
    last_edit: "editan terakhir",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Kartu Hadiah Saya",
    add_action: "Tambahkan kartu",
    add_card_dialog: {
      title: "Tambahkan Kartu Hadiah",
      message:
        "Masukkan nomor kartu dan kode keamanan. Kartu hadiah akan ditambahkan ke akun Anda.",
      card_number_input: "Nomor kartu",
      info: "Catatan: Saat membeli dari toko, Anda akan diperlihatkan pilihan untuk membayar dengan kartu hadiah. Dengan memilih opsi ini, jumlah saldo isi ulang Anda akan dipotong dari jumlah pesanan.",
      add_action: "Pendaftaran Kartu",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Bandingkan Produk",
    action_button: "Membandingkan",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Tidak ada produk yang ditambahkan ke daftar perbandingan.",
      price: "Harga",
      type: "Jenis",
      brand: "Merek",
      warranty: "Jaminan",
      variants_comparison: "Bandingkan varian produk",
      spec: "Spesifikasi teknis",
      pros: "kelebihan",
      cons: "Kontra",
      user_review: "Komentar pengguna",
      rating: "Peringkat",
      rating_count: "Jumlah ulasan",
      info: "Anda dapat membagikan tabel perbandingan produk ini kepada teman-teman Anda dengan mengirimkan tautan berikut, atau mengaksesnya nanti dengan menyimpan tautan ini.",
      copy_action: "Salin Tautan Perbandingan",
      check_list: ["Ya", "Memiliki"],
      cross_list: ["Tidak", "belum"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Hanya yang asli",
    only_has_discount: "Hanya diskon",
    price_range: "Kisaran harga",
    brands: "Merek",
    main_shop_page: "Halaman utama toko",
    home: "Rumah",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Yth. {user}, Anda telah membeli produk ini. Apa pendapat Anda tentang produk ini?",
    notification: {
      title: "Selamat",
      message: "Komentar Anda telah direkam.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Blog",
    add_new_blog: "Blog Baru",
    popular: "Populer",
    topics: "Topik",
    suggestions: "Saran",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Tentang kami",
    terms: "Syarat Penggunaan",
    privacy: "Kebijakan pribadi",
    contact_us: "Hubungi kami",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Hubungi kami formulir",
    name: "Nama",
    email: "Surel",
    phone: "Telepon",
    message: "Pesan",
    notifications: {
      success: "Pesan Anda telah dikirim.",
    },
    submitted_title: "Terima Kasih Telah Menghubungi Kami!",
    submitted_message:
      "Kami menghargai waktu Anda menghubungi kami. Pesan Anda telah diterima dan tim kami sedang meninjaunya. Kami akan merespons sesegera mungkin, dan kami berterima kasih atas kesabaran Anda selama ini. Minat dan masukan Anda penting bagi kami, dan kami berkomitmen untuk memberikan dukungan terbaik kepada Anda.",
  },
  store_chat: {
    title: "Chat",
    open_chat: "Chat dengan kami",
    close: "Tutup chat",
    write: "Tulis pesan",
    photo: "Tambah foto",
    photo_sign_in: "Masuk untuk menambah foto",
    photo_invalid: "Pilih foto PNG, JPEG, atau WebP maksimal 5 MB.",
    photo_label: "Foto",
    remove_photo: "Hapus foto",
    emoji: "Emoji",
    hello: "Hai {name},",
    hello_guest: "Halo,",
    help: "ada yang bisa kami bantu?",
    open: "Sedang buka",
    open_until: "Sedang buka, sampai {time}",
    closed: "Sedang tutup",
    closed_until: "Tutup, buka {time}",
    back_at: "Kembali {time}",
    day_time: "{day} pukul {time}",
    answer_minutes: "Biasanya membalas dalam beberapa menit",
    answer_hours: "Biasanya membalas dalam satu jam | Biasanya membalas dalam {count} jam",
    answer_days: "Biasanya membalas dalam sehari | Biasanya membalas dalam {count} hari",
    answer_morning: "Kami akan membalas pagi hari",
    answer_open: "Kami akan membalas saat buka lagi",
    team: "{names} menjawab di sini | {names} menjawab di sini",
    answered: "{name} sudah membalas Anda",
    typing: "Sedang mengetik…",
    from: "{name} dari {shop}",
    about: "Tentang {name}",
    this_product: "Produk ini",
    order: "Pesanan {code}",
    quick: "Jawaban cepat",
    conversations: "Percakapan Anda",
    sign_in: "Masuk",
    sign_in_help: "Lihat percakapan dan pesanan Anda",
    fresh: "Percakapan baru",
    start: "Mulai percakapan baru",
    end: "Akhiri percakapan",
    ended: "Percakapan berakhir {day}",
    rate: "Bagaimana pelayanan kami?",
    rate_help: "{name} dan tim akan melihat penilaian Anda.",
    rate_help_team: "Tim kami akan melihat penilaian Anda.",
    thanks: "Terima kasih!",
    rate_1: "Buruk",
    rate_2: "Kurang",
    rate_3: "Cukup",
    rate_4: "Bagus",
    rate_5: "Hebat",
    where: "Ke mana kami harus membalas?",
    where_help: "Balasan kami dikirim di sini dan lewat email.",
    name: "Nama Anda",
    send_message: "Kirim pesan",
    sent_title: "Pesan terkirim",
    away: "Kami sedang tutup. Balasan kami juga dikirim lewat email.",
    away_until: "Kami sedang tutup dan buka {time}. Balasan kami juga dikirim lewat email.",
    sent: "Terkirim",
    not_sent: "Tidak terkirim",
    retry: "Coba lagi",
    copy_code: "Salin kode",
    off: "diskon",
    use_in_cart: "Pakai di keranjang",
    used: "Dipakai di keranjang Anda",
    cart_empty: "Tambahkan barang ke keranjang dulu, lalu pakai kode ini.",
    from_price: "Min. {price}",
    up_to: "Hingga {price}",
    until: "sampai {date}",
    gift_card: "Kartu hadiah",
    gift_added: "Ditambahkan ke akun Anda",
    gift_cards: "Lihat kartu hadiah saya",
    in_cart: "Ada di keranjang Anda",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Konfirmasi pembayaran",
      payment_success: "Pembayaran selesai.",
      buy_title: "Membeli",
      pay_by_giftcards: "Pesanan Anda telah dibayar dengan kartu hadiah.",
      free_order: "Pesanan Anda gratis.",
      pay_by_cod: "Pesanan Anda telah ditambahkan sebagai pembayaran di tempat.",
      pay_by_dir:
        "Pesanan Anda telah berhasil ditambahkan. Sekarang Anda dapat membayar dengan transfer uang langsung dan kemudian mengunggah tanda terima pembayaran di halaman pesanan.",
      pay_title: "Pembayaran",
      qr_code_payment: "Alamat kode QR pembayaran dibuat.",
      connecting_to_online_gateway: "Menghubungkan ke gateway pembayaran online.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Tetap ke awal",
    title_between_start_end: "Tetap sampai akhir",
    title_after_end: "Selesai",
    title_no_start_end: "Tanpa jangka waktu!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Anda dapat menerima satu hadiah per pesanan.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Pilih kupon",
    coupon_code: "Kode Kupon",
    add_coupon: "Tambahkan kupon",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Formulir alpukat tidak diaktifkan!",
    last_update: "Pembaharuan Terakhir:",
    step1:
      "1. Masukkan nama dan detail produk yang ingin Anda pesan dan klik tombol Tambah.",
    title_plc: "Masukkan nama produk.",
    description_plc: "Apakah Anda memiliki lebih banyak deskripsi produk?",
    link_plc: "Apakah Anda memiliki tautan ke produk?",
    image: "gambar produk",
    image_msg: "Anda dapat mengirim gambar produk jika diperlukan.",
    add_item: "Tambahkan Barang",
    items_list: "Daftar produk yang diminta",
    currency_msg: "Anda harus membayar jumlah pesanan ini dengan mata uang ini.",
    step2:
      "2. Setelah menambahkan semua item yang diinginkan, klik tombol permintaan peninjauan pesanan. Pada tahap ini, kami akan meninjau pesanan dan memberi tahu Anda tentang harganya. Dengan mengklik tautan ini, Anda akan dapat melihat tautan harga dan pembayaran.",
    order_action: "Pendaftaran pesanan",
    show_all: "Tunjukkan semua",
    show_accepted: "Tampilkan barang yang dikonfirmasi",
    last_orders: "Daftar pesanan terbaru Anda",
    pending_status: "sedang ditinjau",
    check_now: "Periksa pesanan",
    add_new_order: "Buat Pesanan Baru",
    pay_online: "Bayar online",
    pricing_not_completed_message:
      "Pesanan Anda sedang ditinjau. Pesanan Anda akan segera ditinjau dan diberi harga dan Anda akan dapat membayar pesanan.",

    select_address_message:
      "Silakan masukkan alamat Anda, dan kemudian Anda dapat mengirimkan pesanan.",

    delete_item_dialog: {
      title: "Hapus item dari keranjang belanja",
      message: "Apakah Anda ingin menghapus item ini dari keranjang?",
      action: "Ya, hapus",
    },

    notifications: {
      order_success: "Pesanan Anda berhasil dilakukan.",
      delete_success: "Barang dihapus.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Pembuatan pesanan",
    message:
      "Buat daftar produk yang ingin Anda beli dengan memindai kode produk.",

    currency_msg: "Mata uang yang ingin Anda gunakan untuk membayar.",
    order_action: "Pembayaran",
    add_new_order: "Pesanan baru",
    continue_order: "Lanjutkan pesanan",

    delete_item_dialog: {
      title: "Hapus item dari keranjang belanja",
      message: "Apakah Anda ingin menghapus item ini dari keranjang?",
      action: "Ya, hapus",
    },
    notifications: {
      order_success: "Pesanan Anda berhasil dilakukan.",
      delete_success: "Barang dihapus.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Unggah gambar tanda terima pembayaran.",
    upload_payment_receipt_done:
      "Anda sudah mengupload gambar resi, tunggu persetujuan kami. Jika Anda perlu mengubah, Anda dapat mengganti gambar sebelumnya dengan yang baru.",
    public_form_title: "Informasi rekening untuk transfer uang",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Daftar yang harus dilakukan",
      message: "Tentukan judul pekerjaan yang ingin Anda lakukan dan beri tahu pembeli seberapa jauh kemajuannya.",
    },
    booking: {
      title: "Pemesanan / Reservasi",
      message: "Pesanan ini akan diproses pada waktu yang ditentukan, pelanggan telah memilih periode yang diinginkan, jika Anda ingin melakukan perubahan pada periode yang dipilih, beri tahu pelanggan.",

      selected_checkin: "Check-in yang dipilih oleh pelanggan",
      selected_checkout: "Check-out yang dipilih oleh pelanggan",
      change_days_question:
        "Apakah Anda perlu mengubah selama hari yang dipilih pelanggan?",
      show_calendar: "Tampilkan Kalender Pesanan",
    },
    pricing: {
      title: "harga",
      message: "Berapa biaya yang Anda kenakan untuk layanan ini?",
    },
    subscription: {
      title: "Berlangganan",
      message:
        "Anda dapat memilih periode berlangganan dengan membeli layanan ini setiap hari. Beri tahu pembeli jika Anda ingin mengubah nilai default yang telah Anda masukkan.",
      duration: "Periode berlangganan",
    },
    charge: {
      title: "Mengenakan biaya",
      message:
        "Anda telah menetapkan biaya untuk item ini. Anda dapat mengubah jumlah tagihan untuk barang yang dibeli oleh pelanggan.",
      charge: "Mengenakan biaya",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Menunggu untuk memeriksa akses...",
    no_access_message:
      "Sayangnya, Anda tidak memiliki akses ke toko kami.<br/> Silahkan hubungi kami.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Bagikan pesanan",
    title: "Bagikan pesanan ini dengan orang lain.",
    message:
      "Ini adalah tautan yang aman, hanya bagikan dengan orang yang Anda kenal. Semua orang yang memiliki tautan ini dapat menduplikasi pesanan Anda dan melihat alamat yang dipilih. Ini akan berisi informasi tentang keranjang Anda saat ini.",
    valid_period: "Tautan ini akan kedaluwarsa setelah 48 jam.",
    import_order_action: "Impor pesanan",
    retrieve_dialog_title: "Ambil pesanan eksternal",
    address_included: "Bagikan item keranjang + Alamat",
    address_excluded: "Bagikan hanya item keranjang",
    shared_cart_title: "Keranjang yang dibagikan kepada Anda",
    shared_cart_help: "Tinjau produk ini dan tambahkan ke keranjang Anda saat sudah siap.",
    shared_cart_quantity: "Jumlah: {count}",
    shared_cart_action: "Tambahkan ke keranjang saya",
    shared_cart_added: "Barang ditambahkan ke keranjang Anda",
    shared_cart_add_failed: "Barang tidak dapat ditambahkan. Silakan coba lagi.",
    shared_cart_unavailable: "Tautan keranjang ini tidak tersedia. Minta toko mengirimkan tautan baru.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Harga",
    inventory: "Inventaris",
    discount: "Diskon",
  },

  rating: {
    product_rating_message:
      "Produk ini telah menerima peringkat {rate} dari 5 bintang dan dinilai oleh {rate_count} orang.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Mengeksplorasi!",
      same_tags_subtitle: "Temukan item terkait yang lebih luar biasa.",
      same_category_subtitle: "Temukan item yang lebih luar biasa dalam kategori ini.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Pesan {product} dengan",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Lihat toko {vendor}",
  },

  login: {
    welcome: "Selamat datang",
  },


};
