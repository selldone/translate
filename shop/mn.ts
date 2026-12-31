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
    buy_in_store: "Дэлгүүрээс худалдан авах",
    buy_handoff: "Худалдан авалтаа дуусгахын тулд дэлгүүр рүү шилжинэ үү.",
    open_image: "Барааны зургийг нээх",
    select_media: "Медиа сонгох: {number}",
    previous_media: "Өмнөх медиа",
    next_media: "Дараагийн медиа",
    price_unavailable: "Үнэ тодорхойгүй",
    price_unavailable_help: "Энэ сонголтын үнэ тодорхойгүй байна. Одоогийн үнийг шалгахын тулд дэлгүүрийг нээнэ үү.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Нэн ядуу", "Хөөрхий", "Ердийн", "Сайн байна", "Маш сайн"],

  /** @see SFooterSection **/
  footer: {
    map: "Газрын зураг",
    email: "Имэйл",
    phone: "Утас",
    address: "Хаяг",

    copyright:
      "Контентыг зөвхөн арилжааны бус зорилгоор ашиглах, эх сурвалжийг лавлах ({shop_title}-тай холбоос). Бүх эрх {shop_title}-д хадгалагдана.",
    powered_by: "Дэмжсэн",
    privacy: "Нууцлалын бодлого",
    term_of_use: "Хэрэглэх нөхцөл",
    shop_app_setting: "Дэлгүүрийн тохиргоо ба GDPR",

    dialog_setting: {
      title: "Дэлгүүрийн програмын тохиргоо",
      app_list: "Хэрэглээний жагсаалт",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Борлуулсан",
    review_unit: "Шүүмж",
    not_original: "Жинхэнэ биш",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Шүүлтүүр",
    native: {
      title: "Програмд нэвтрэх",
      message:
        "Энэ апп нь таны дэлгүүрийн бүртгэлийн мэдээлэлд хандах шаардлагатай. Үүнд нэр, холбоо барих дугаар, хаяг, имэйл, захиалгын түүх, энэ дэлгүүрт захиалга өгөх, сэтгэгдэл бичих зэрэг орно.",
      message_bold:
        "Энэ дэлгүүрт орохын тулд албан ёсны дэлгүүрийн програмыг ашиглахаа мартуузай.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Эрэмбэлэх",
    title_small: "Эрэмбэлэх..",
    nothing: "Юу ч биш",
    most_views: "Хамгийн их үзсэн",
    most_likes: "Хамгийн алдартай",
    most_recent: "Хамгийн шинэ",
    most_sell: "Хамгийн сайн борлуулалттай",
    cheapest: "Хамгийн хямд",
    most_expensive: "Хамгийн үнэтэй",
    only_available: "Боломжтой",
    view_mode: {
      normal: "Ердийн",
      grid: "Сүлжээ",
      list: "Жагсаалт",
      insta: "Инста",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Хуурамч",
    action: "Дуудлага худалдаа",
    compare_limit: "10 зүйлийн хязгаар",
    compare_add: "Харьцуулахын тулд нэмнэ үү",
    compare_be_in_list: "Харьцуулах жагсаалтад",

    type: "Төрөл",
    brand: "Брэнд",
    category: "Ангилал",
    discount: "Хөнгөлөлт",
    track_price: "Үнэ хянах",
    waiting_for_auction: "Дуудлага худалдааг хүлээж байна уу?",
    inform_auction: "Дуудлага худалдааны талаар надад хэлээч",
    return_in_days: "{days} хоногийн баталгаат хугацаа",
    support24h7: "7 хоногийн 24 цагийн турш дэмжинэ",
    support_normal: "Ажлын цагийн дэмжлэг",
    original_guarantee: "Жинхэнэ баталгаа",
    cod_payment: "Хүргэлтийн бэлэн мөнгөний дэмжлэг",

    pros: "Давуу тал",
    cons: "Сул талууд",

    external_link: "Цааш унших",
    notifications: {
      congratulation: "Баяр хүргэе",
      waiting_list_add_success:
        "Энэ бүтээгдэхүүнийг дуудлага худалдаанд оруулахад бид танд мэдэгдэх болно.",
      waiting_list_delete_success: "Та дуудлага худалдааны хүлээлгийн жагсаалтаас гарлаа.",
    },

    offer_message: "{min_quantity}-г худалдаж аваарай, эдгээр барааг {percent}%-н хямдруулж аваарай",
    up_to: "Захиалга бүрт {per_order}x хүртэл",
    get_free: "ҮНЭГҮЙ АВАХ",
    get_off: "{percent}% ХЯМДРАЛ АВАХ",
    select_a_vendor_message: "Худалдагчийг сонгоно уу.",
    product_description_header: "{product}-г танилцуулж байна",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Тооцох хэмжээ · {count} {unit}",
    estimated_total: "Тооцоолсон нийт дүн",
    enter_area: "Өргөн болон уртыг оруулна уу",
    enter_volume: "Өргөн, урт болон өндрийг оруулна уу",
    check_dimensions: "Тэмдэглэсэн хэмжээсүүдийг шалгана уу",
    minimum_size: "Хамгийн бага тооцоо · {count} {unit}",
    invalid_dimension: "{range} {unit} оруулна уу",
    min_dimension: "Хамгийн багадаа {min} {unit}",
    max_dimension: "Хамгийн ихдээ {max} {unit}",
    size_unavailable: "Энэ хэмжээ боломжит тооноос хэтэрсэн байна. Хэмжээсүүдийг шалгана уу.",
    update_size: "Сагсан дахь хэмжээг шинэчлэх",
    waiting_for_availability: "Боломжтой байхыг хүлээж байна",
    inform_me_when_available: "Үүнийг хүлээж байна уу?",
    pay_buy: "Төл & Худалдан авах",
    quantity: "Тоол",
    quantity_in_basket: "Сагсанд байгаа зүйлс",
    count_unit: "х",
    remove: "Устгах",
    add_to_basket: "Картанд нэмэх",
    buy: "Худалдан авах",
    subscribe_now: "Одоо бүртгүүлээрэй",
    unsubscribe: "Бүртгэлээ цуцлах",
    select_a_subscription_plan: "Эхлээд төлөвлөгөө сонго!",
    manage_subscriptions: "Захиалга удирдах",
    notifications: {
      inform_add_success: "Үүнийг бэлэн болсон үед бид танд мэдэгдэх болно.",
      inform_remove_success: "Таныг хүлээлгийн жагсаалтаас хаслаа.",
    },
    zip_pin_input: "ZIP / PIN",
    zip_pin_not_available_msg: "Энэ байршилд боломжгүй!",
    zip_pin_placeholder: "ZIP/PIN код сонгоно уу...",
    sales_location: "Та хаанаас худалдан авч байна вэ?",
    sales_location_country: "Улс",
    sales_location_state: "Муж эсвэл бүс",
    sales_location_postal: "Шуудангийн код",
    sales_location_use: "Энэ байршлыг ашиглах",
    sales_location_saved: "Байршил сонгогдлоо",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Шүүмж",
    spec: "Үзүүлэлт",
    comments: "Сэтгэгдэл",
    price: "Үнэ",
    rate: "Үнэлгээ",
    comment: "Сэтгэгдэл",
    warranty: "Баталгаат хугацаа",
    return_policy: "Буцаах бодлого",
    guide: "Хөтөч",
    shipping: "Хүргэлт",
    related_products_title: "Холбоотой бүтээгдэхүүн",
    related_categories_title: "Цуглуулгаас олж мэдээрэй",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Захиалгын түүх",
      profile: "Миний намтар",
      favorites: "Дуртай зүйлс",
      gift_cards: "Бэлгийн карт",
      return_requests: "Буцаагдсан захиалга",
      basket: "Дэлгүүрийн түрдэг тэрэг",
    },
    user_menu: {
      my_shops: "Миний дэлгүүрүүд",
      go_to_admin: "{shop_name}-г удирдах",
      exit_from: "Гарах {shop_name}",
      logout_failed: "Гарч чадсангүй. Дахин оролдоно уу.",
      chips: "{chips} Чипс",
    },
    login_to_shop: "Дэлгүүрт нэвтэрнэ үү",
    login_to_shop_short: "нэвтрэх",
    item_in_basket_message: "{count} Энэ зүйл таны сагсанд байна.",
    search_title: "{shop_name} дэлгүүрээс хайх",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Сагс",
    basket_is_empty: "Таны карт хоосон байна.",
    total_price: "Нийт",
    view_basket: "Таны сагсанд",
    more: "Илүү ...",
    accept_and_pay: "Тооцоо хийх",
    items: "Зүйлс(үүд)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Татгалзсан",
    table: {
      code: "Захиалгын код",
      reserved: "Огноо",
      delivery_state: "Хүргэлтийн байдал",
      price: "Нийт үнэ",
      status: "Төлбөрийн төлөв",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Захиалгын код",
      items: "Эд зүйлс",
      reserved: "Огноо",
      delivery_state: "Сүүлийн статус",
      price: "Нийт үнэ",
      status: "Төлбөрийн төлөв",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Бэлгийн карт",
      comments: "Сэтгэгдэл",
      favorites: "Дуртай",
      return_requests: "Буцах",
      addresses: "Хаяг",
      profile: "профайл",
      orders: "Захиалга",
      wallets: "Түрийвчнүүд",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Миний түрийвчнүүд",
    subtitle: "Хэрэв та эрхтэй бөгөөд кэшбэк хөтөлбөр идэвхтэй бол таны захиалгын нэг хэсэг түрийвч рүү тань орно. Та энэ мөнгийг дараагийн худалдан авалтадаа ашиглаж болно."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Миний түрийвчний үлдэгдэл",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Захиалга",

    hero: {
      placed: "Захиалсан: {date}",
      items: "{count} бараа | {count} бараа",
      track: "Илгээмжийг хянах",
      cancel_countdown: "Энэ захиалга цуцлагдах хүртэл үлдсэн хугацаа:",
      pay: { title: "Төлбөрөө төлж дуусгана уу", lead: "Таны захиалга хадгалагдсан. Одоо төлбөрөө төлбөл бид үүнийг худалдагч руу илгээнэ." },
      review: { title: "Захиалга хүлээн авлаа", lead: "Худалдагч таны захиалгыг хянаж байгаа бөгөөд удахгүй баталгаажуулна." },
      confirmed: { title: "Захиалга баталгаажлаа", lead: "Худалдагч таны захиалгыг баталгаажуулсан бөгөөд бэлтгэж эхэлнэ." },
      preparing: { title: "Таны захиалгыг бэлтгэж байна", lead: "Худалдагч таны захиалгыг бэлэн болгож байна." },
      sent: { title: "Танд хүрэх замдаа", lead: "Таны захиалга илгээгдлээ. Доорх хяналтын мэдээллээр явцыг нь хянаарай." },
      pickup: { title: "Авахад бэлэн", lead: "Таны захиалга авах цэг дээр таныг хүлээж байна." },
      pickup_action: "Авах цэгийн мэдээлэл",
      delivered: {
        title: "Хүргэгдсэн",
        lead: "Таны захиалга дууссан. Худалдан авалт хийсэнд баярлалаа.",
        lead_dated: "Таны захиалга хүргэгдсэн огноо: {date}.",
        lead_return: "Буцаах боломжтой барааг {date} хүртэл буцааж болно.",
      },
      cancelled: { title: "Захиалга цуцлагдсан", lead: "Энэ захиалга цуцлагдсан." },
    },

    credit_notes: {
      title: "Буцаалтын нэхэмжлэхүүд",
      invoice: "Анхны нэхэмжлэх",
      issued: "Олгосон: {date}",
      full: "Бүрэн буцаан олголт",
      partial: "Хэсэгчилсэн буцаан олголт",
      preview: "PDF харах",
      preview_named: "{number} дугаартай буцаалтын нэхэмжлэхийн PDF харах",
      download: "PDF татах",
      download_named: "{number} дугаартай буцаалтын нэхэмжлэхийн PDF татах",
      unavailable: "Буцаалтын нэхэмжлэхүүдийг ачаалж чадсангүй.",
      denied: "Захиалгын энэ хандалтаар буцаалтын нэхэмжлэх харах боломжгүй.",
      pdf_unavailable: "Энэ PDF-ийг нээж чадсангүй. Дахин оролдоно уу.",
      retry: "Дахин оролдох",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Төлбөр",
      payment_waiting: "Төлбөрийг хүлээж байна",
      payment_completed: "Төлбөртэй",
      table: {
        title: "Гарчиг",
        amount: "Дүн",
        description: "Тодорхойлолт",
      },
      total_payment: "Төлсөн дүн",
      discount: "Хөнгөлөлт",
      discount_code: "Хөнгөлөлтийн код",
      delivery_fee: "Хүргэлтийн үнэ",
      delivery_fee_after: "Хүргэлтийн төлбөр байхгүй",

      total_price: "Нийт барааны үнэ",
      total_items_discount: "Барааны хөнгөлөлт",
      total_price_after_offers: "Саналыг хэрэглэсний дараа нийт",
      total_order_price_before_tax: "Татварын өмнөх нийт үнэ",

      buyer_payment: "Худалдан авагчийн төлбөрийн хэмжээ",

      payment_is_in_require_capture_message:
        "Бид таны төлбөрийг хүлээн авсан боловч хараахан баталгаажуулаагүй байна.",
      settle_the_earlier_bill_first: "Өмнөх төлбөрийг эхлээд барагдуулна уу!",
      total: "Нийт",
      invoice_pdf: "Нэхэмжлэх татах (PDF)",
      details: "Төлбөрийн дэлгэрэнгүй",
      subscribed: "Тогтмол захиалга идэвхтэй",
      unsubscribed: "Тогтмол захиалга цуцлагдсан",
      not_paid_yet: "Хараахан төлөгдөөгүй",
      cash_review_pending: "Бэлэн мөнгөөр хийсэн төлбөрийг шалгаж байна",
      by_subscription: "Тогтмол захиалгаар",
      portal: "Тогтмол захиалгаа удирдах",
      portal_note: "Төлбөрийн түүх, одоогийн багцууд болон хадгалсан төлбөрийн аргууд.",
    },
    billing: {
      title: "Нэхэмжлэлийн мэдээлэл",
      tax_id: "Татвар төлөгчийн дугаар",
    },
    chat: {
      empty: "Энэ захиалгын талаар асуулт байна уу? Худалдагчид эндээс бичээрэй.",
      placeholder: "Худалдагчид мессеж бичих",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Үйлчлүүлэгч ирээгүй",
      your_timezone: "Таны цагийн бүс",
      provider_time: "Үйлчилгээ үзүүлэгчийн цаг",
      add_to_calendar: "Хуанлид нэмэх",
      appointment_reminder: "Уулзалтаас нэг цагийн өмнө надад имэйл илгээх",
      title: "Үйлчилгээний явц",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Буцаалтын хүсэлтүүд",
    },
    files: {
      scan_note: "Татаж авсан файлуудыг нээхээсээ өмнө вирусны эсрэг программаар шалгана уу.",
      count: "{count} файл | {count} файл",
      contact: "Дэлгүүртэй холбогдох",
      paused: "Татан авалт түр зогссон.",
      paused_until: "Татан авалт {date} хүртэл түр зогссон.",
      paused_note: "Таны файл аюулгүй бөгөөд захиалга бүртгэлд тань үлдэнэ. Дэлгүүртэй холбогдоно уу.",
      paused_until_note: "Дэлгүүрийн татан авалтын эрх одоогоор дууссан. Таны файл аюулгүй бөгөөд захиалга бүртгэлд тань үлдэнэ. Файл эрт хэрэгтэй бол дэлгүүртэй холбогдоно уу.",
      paused_list_note: "Файл эрт хэрэгтэй бол дэлгүүртэй холбогдоно уу.",
      gone: "Энэ файл цаашид боломжгүй болсон.",
      gone_note: "Дэлгүүртэй холбогдоно уу. Таны захиалга болон баримт бүртгэлд тань үлдэнэ.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Захиалгаас татгалзах",
      withdrawn: "Энэ захиалгаас татгалзсан.",
      until: "Та энэ захиалгаас {date} хүртэл татгалзах боломжтой.",
      expired: "Энэ захиалгаас татгалзах хугацаа дууссан.",
      expired_on: "Энэ захиалгаас татгалзах хугацаа дууссан: {date}.",
      no_auto_refund:
        "Энэ төлбөрийн аргаар автомат буцаан олголт хийх боломжгүй. Худалдагчтай холбогдоно уу.",
      action: "Захиалгаас татгалзах",
      confirm_title: "Захиалгаас татгалзахыг баталгаажуулах",
      confirm_message:
        "Энэ үйлдлээр төлсөн дүнг бүрэн автоматаар буцаан олгохыг хүснэ. Захиалга илгээгдээгүй бол автоматаар цуцлагдана.",
      confirm_check:
        "Би энэ захиалгаас татгалзаж, төлбөрийг бүрэн буцаан авахыг хүсэж байгаагаа баталж байна.",
      confirm_action: "Татгалзахыг баталгаажуулах",
      submitted: "Захиалгаас татгалзах хүсэлт илгээгдлээ.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Хүргэлт",
      subtitle: "Худалдан авагчийн мэдээлэл",
      confirm_received_action: "Бүтээгдэхүүний хүлээн авалтыг баталгаажуулна уу",
      confirm_received_info:
        "Хэрэв та захиалга хүлээн авсан бол баталгаажуулах товчийг дарна уу. Шаардлагатай бол та баталгаажуулалтыг хүлээн авбал лавлагаа илгээх боломжтой.",
      confirm_title: "Захиалгаа хүлээн авсан уу?",
      confirm_pickup_title: "Захиалгаа авсан уу?",
      confirm_auto: "Эс бөгөөс {when} автоматаар дуусна.",
      Recipient: "Хүлээн авагч",
      bill: "Нэхэмжлэх",
      name: "Нэр",
      tel: "Утас",
      email: "Имэйл",
      country: "Улс",
      state: "муж",
      city: "Хот",
      address: "Хаяг",
      building_no: "Барилгын дугаар",
      unit_no: "Нэгжийн дугаар",
      postal_code: "Шуудангийн код",
      description: "Тодорхойлолт",
      order_delivered: "Захиалгыг хүргэлээ.",
      delivery_time: "Хүргэгдэх хугацаа",
      tracking_code: "Хяналтын код",
      tracking_url: "Хяналтын URL",
      copy: "Хуулах",
      copied: "Хуулсан",
      track_carrier: "Тээвэрлэгчийн сайтаас хянах",
      delivered_on: "Хүргэсэн: {date}.",
      picked_up_on: "Авсан: {date}.",
      cancelled_before_ship:
        "Энэ захиалга илгээгдэхээс өмнө цуцлагдсан. Юу ч хүргэгдэхгүй.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Илгээмжийн мэдээлэл",
        pickup_title: "Авах цэгийн мэдээлэл",
        carrier: "Тээвэрлэгч",
        service: "Хүргэлтийн үйлчилгээ",
        courier: "Дэлгүүрийн хүргэгч",
        store: "Дэлгүүрийн хүргэлт",
        call_courier: "Хүргэгч рүү залгах",
        waiting: "Захиалга илгээгдсэний дараа хяналтын мэдээлэл энд харагдана.",
        waiting_pickup:
          "Захиалга тань авахад бэлэн болоход энд харагдана.",
        placed: "Захиалга өгсөн",
        scheduled: "Тээвэрлэгч авахаар төлөвлөгдсөн",
        sent_service: "Хүлээлгэн өгсөн: {carrier}",
        sent_courier: "Хүргэгчид хүлээлгэн өгсөн",
        sent_store: "Илгээсэн: {seller}",
        ready: "Авахад бэлэн",
        ready_note: "Таны захиалга авах цэг дээр таныг хүлээж байна.",
        transit: "Замдаа яваа",
        transit_service:
          "{carrier} таны илгээмжийг тээвэрлэж байна. Тээвэрлэгчийн шинэ мэдээлэл энд харагдана.",
        transit_courier: "{carrier} таны захиалгыг авч замдаа явж байна.",
        transit_store:
          "{seller} энэ захиалгыг өөрөө хүргэдэг. Энэ аргад шууд хяналт байхгүй.",
        scan: "Тээвэрлэгчийн мэдээлэл",
        cod_paid: "Хүргэлтийн үед төлбөр авсан",
        delivered: "Хүргэгдсэн",
        delivered_note: "Хүлээн авагчид хүлээлгэн өгсөн",
        picked_up: "Авсан",
        picked_up_note: "Авах цэгээс авсан",
        returned: "Худалдагч руу буцаасан",
        returned_note: "Илгээмж буцаагдсан бөгөөд танд хүрээгүй.",
        canceled: "Илгээмж цуцлагдсан",
        canceled_note: "Худалдагч эсвэл тээвэрлэгч энэ илгээмжийг цуцалсан.",
        next_delivery: "Хүргэлт",
        next_pickup: "Авах",
      },

      notifications: {
        confirm_delivery: "Таны захиалга баталгаажлаа.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Барааны оригинал байдлын баталгаа",
      return: "Буцах",
      return_item: "Барааг буцаах",
      customized: "Тохируулсан",
      waiting_confirm: "Худалдагч энэ барааг баталгаажуулахыг хүлээж байна",
      returnable_until: "{date} хүртэл буцаах боломжтой",
      return_requested: "Буцаалт хүссэн",
      view_request: "Хүсэлтийг харах",
      table: {
        product: "Бүтээгдэхүүний нэр",
        count: "Тоол",
        unit_price: "Нэгжийн үнэ",
        total_price: "Нийт үнэ",
        discount: "Хөнгөлөлт",
        final_price: "Эцсийн үнэ",
        returned: "Буцсан",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Буцах",
    count_input: "Буцаагдсан зүйлийн тоо",
    count_input_message: "Та хэдэн зүйлийг буцааж өгөх вэ?",
    reason_input: "Буцах шалтгаан",
    reason_input_message: "Энэ зүйлийг буцааж өгөх шалтгааныг сонгоно уу.",
    note_input: "Тодорхойлолт",
    note_input_hint: "Буцах болсон шалтгааныг тайлбарлана уу..",
    note_input_message:
      "Шаардлагатай бол энэ зүйлийг буцааж өгөх шалтгааныг тайлбарлана уу.",
    media_message:
      "Та бүтээгдэхүүний төлөв байдлын мэдээллийг илүү сайн дэмжихийн тулд бүтээгдэхүүний зураг, аудио эсвэл видеог энд байршуулж болно. Файлыг сонгосноор автоматаар илгээж, баталгаажуулна.",
    video: "Видео",
    voice: "Дуу хоолой",
    add_action: "Буцаах хүсэлт илгээх",
    notifications: "Таны буцаах хүсэлт амжилттай бүртгэгдлээ.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Захиалга",
    info: {
      title: "Виртуал бүтээгдэхүүн худалдаж авсан",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Миний хувийн мэдээлэл",
    name: "Нэр",
    email: "Имэйл",
    tel: "Утас",
    identity: "Баталгаажуулалт",
    success_kyc: "Баталгаажсан KYC",
    no_kyc: "KYC байхгүй",
    club: "Хэрэглэгчийн түвшин",
    subscription: "Мэдээний захиалга",
    leave_shop: "Энэ дэлгүүрийг орхиж, бүх харилцагчийн түвшинг хас",
    leave_shop_action: "Дэлгүүрээс гар",
    edit_personal_info: "Хувийн мэдээллийг засах",
    leave_dialog: {
      title: "Дэлгүүрээс гар",
      message:
        "Энэ дэлгүүрийн бүртгэлийг цуцалснаар таны захиалгын мэдээлэл, бүртгэл устахгүй.",
      action: "Гарах",
    },
    notifications: {
      leave_success: "Дэлгүүрээс гар",
    },
    club_table: {
      discount: "Хөнгөлөлт",
      limit: "Хязгаар",
      currency: "Валют",
      free_shipping: "Хүргэлт үнэгүй",
    },

    my_profile: {
      title: "Миний профайл",
      subtitle: "Энэ бол дэлгүүрт зориулсан миний хэрэглэгчийн профайлын мэдээлэл.",
      edit_action: "Профайл засах"
    },
    subscribe_status: {
      subscribed: "Би хамгийн сүүлийн мэдээ болон урамшууллыг имэйлээр авах захиалгатай.",
      unsubscribed: "Би мэдээ эсвэл урамшууллыг имэйлээр авах захиалгагүй."
    },
    my_club: {
      subtitle: "Миний клубын түвшин ба түүний давуу талууд."
    },
    kyc: {
      subtitle: "Энэ бол миний дэлхийн хэмжээнд таних мэдээлэл."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Захиалгын урьдчилгаа",
    deposit_preview: {
      now: "Одоо төлөх урьдчилгаа",
      confirms: "Худалдагч баталгаажуулна",
      manual: "Автоматаар суутгахгүй",
      later: "Баталгаажсаны дараа төлнө",
      note: "Урьдчилгааг нийт дүнгээс хасна. Үлдэгдлийг захиалгын хуудаснаасаа төлнө үү.",
      refunds: "Урьдчилгааны буцаан олголт",
      rate: "Урьдчилгааны {percent}%",
      kept: "Худалдагчид үлдэх дүн",
    },
    service_balance: "Худалдагч баталгаажуулсны дараа төлөх үлдэгдэл",
    service_cancel_refund: "Цуцалсан тохиолдолд буцаах дүн",
    service_no_show_refund: "Ирээгүй тохиолдолд буцаах дүн",
    service_other_refund: "Бусад бүх төлбөрийг бүрэн буцаана.",
    service_deposit_separate: "Урьдчилгаа шаарддаг үйлчилгээг тусад нь захиална уу.",
    vendor_service_contact_notice: "Энэ захиалгыг гүйцэтгэх борлуулагчид таны цахим шуудангийн хаяг болон оруулсан нэр эсвэл утасны дугаарыг харах боломжтой.",
    order_summary: "Захиалгын хураангуй",
    bill_unavailable: "Бид таны нийт дүнг тооцоолж чадсангүй.",
    retry_bill: "Дахин оролдох",
    title: "Дэлгүүрийн түрдэг тэрэг",
    total_price: "Нийт дүн",
    shipping: "Хүргэлтийн үнэ",
    free_shipping: "Хүргэлт үнэгүй",
    shipping_not_pay: "Ороогүй",
    total_discount: "Нийт хөнгөлөлт",
    customer_club: "Үйлчлүүлэгч клубын гишүүн",
    customer_club_discount: "Гишүүний хөнгөлөлт",
    final_price: "Эцсийн төлбөр",
    lead_time: "Бэлтгэл хийх хугацаа",
    lead_time_unit: "Цаг",
    receive_time: "Хүргэлтийн тохиромжтой цаг",
    select_time: "Хүргэлтийн хугацааг сонгоно уу",
    no_select_time: "Аль болох түргэн",
    transportation_type: "Хүргэлтийн төрөл",
    days_input: "Хүргэлтийн өдрүүд",
    days_input_label: "Өдөр",
    days_input_no_data: "Дор хаяж нэг өдөр сонго",
    time_input: "Хүргэгдэх хугацаа",
    time_input_label: "Хүргэлтийн цаг",
    time_input_label_no_data: "Дор хаяж нэг хугацааны интервалыг сонгоно уу",
    support_cod: "Бэлэн мөнгө Хүргэлт",
    not_support_cod: "Орон нутагт төлөх боломжгүй!",
    final_confirm_action: "Эцсийн захиалгын баталгаажуулалт",
    pay_and_complete_action: "Одоо төл",
    pre_confirm_service: "Хүсэлт илгээх",
    cross_selling_discount: "Цуглуулгын хямдрал",

    errors: {
      no_address: "Захиалгаа илгээхийг хүссэн хаягаа сонгоно уу.",
      no_phone: "Бараа хүлээн авалтыг зохицуулахын тулд холбоо барих дугаараа оруулна уу.",
      select_billing_country: "Тооцоо хийх улсаа сонгоно уу",
      select_billing_state: "Татварын бүсээ сонгоно уу",
    },
    same_billing_address: "Тооцооны мэдээлэл нь хүлээн авагчийн мэдээлэлтэй ижил",
    invoice_recipient: "Нэхэмжлэх хүлээн авагч",
    same_billing_address_desc:
      "Төлбөрийн хаяг нь хүргэлтийн хаягтай ижил байна.",
    custom_billing_info: "Өөр өөр тооцооны мэдээлэл",
    custom_billing_info_desc:
      "Та татварын дугаараа оруулж, төлбөрийн өөр хаяг тохируулж болно.",
    basket_empty: "Сагс хоосон байна",
    browse_products: "Худалдан авалтаа үргэлжлүүлэх",
    extra_shipping_count: "Та {count} багц хүлээн авах болно.",
    select_location_error:
      "Ачаа хүлээн авсан газрыг газрын зураг дээрээс олж, газрын зургийн дунд байрлах заагч дээр дарж хүлээн авагчийн яг хаягийг тодорхойлно.",

    billing_business_desc: "Энэ нь татварын дугаартай бизнесийн данс юм.",
    billing_personal_desc: "Энэ бол хувийн данс.",
    business_vat: {
      enter_details: "Нэхэмжлэлийн мэдээллээ оруулна уу",
      street_address: "Гудамжны хаяг",
      number_hint: "ЕХ-ны НӨАТ-ын баталгаажуулалтад улсын угтварыг оруулна уу.",
      verification_details:
        "Баталгаажуулах үед таны НӨАТ-ын дугаар болон бизнесийн мэдээлэл ЕХ-ны НӨАТ-ын мэдээлэл солилцооны системд (VIES) илгээгдэнэ.",
      verify: "НӨАТ-ын дугаар баталгаажуулах",
      complete_details: "Баталгаажуулахын тулд бүртгэлтэй бизнесийн нэр болон нэхэмжлэлийн бүтэн хаягаа оруулна уу.",
      verified: "НӨАТ-ын дугаар болон бизнесийн мэдээлэл баталгаажлаа. Энэ захиалгад татварын стандарт дүрэм үйлчилнэ.",
      reverse_charge: "НӨАТ баталгаажлаа. Энэ захиалгын шаардлага хангасан бараанд урвуу татварын журам үйлчилнэ.",
      invalid: "НӨАТ-ын дугаарыг баталгаажуулж чадсангүй. Дугаар болон улсаа шалгана уу. Татварын стандарт дүрэм үйлчилнэ.",
      unavailable: "НӨАТ-ын баталгаажуулалт түр ажиллахгүй байна. Татварын стандарт дүрэм үйлчилнэ.",
      identity_unconfirmed: "VIES эдгээр бизнесийн мэдээллийг баталгаажуулж чадсангүй. Бүртгэлтэй нэр, хаягаа шалгана уу. Татварын стандарт дүрэм үйлчилнэ.",
      not_eligible: "Энэ захиалга ЕХ-ны НӨАТ-ын баталгаажуулалтад хамаарахгүй. Татварын стандарт дүрэм үйлчилнэ.",
      save_failed: "Нэхэмжлэлийн өөрчлөлтийг хадгалж чадсангүй.",
      retry_save: "Дахин хадгалах",
    },
    removed_items: {
      title: "Энэ захиалгад багтаагүй",
      hint: "Та сагсандаа байгаа бусад барааг худалдан авах боломжтой хэвээр байна. Хэрэв таны байршил эсвэл хаяг буруу бол засаарай, тэгвэл бараа сагсанд буцаж орно.",
    },

    no_billing_title: "Тооцоо байхгүй",
    no_billing_desc: "Төлбөрийн хаягийг хоосон орхи.",

    can_pay_cod_message:"Та энэ захиалгыг хүргэлтийн үед бэлнээр төлж болно.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "х",
    lead_unit: "Цаг",
    count_input: "Тоол",
    edit_add_ons: "Нэмэлтүүдийг засах",

    price_changed: "Үнэ өөрчлөгдсөн. шинэ үнэ:",
    offer: "{count}x барааг {percent}%-н хямдруулаарай",
    offer_free: "{count}x үнэгүй аваарай",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Миний хаягууд",
    subtitle:"Хадгалсан хаягуудаа эндээс харж, шинэ хаяг хялбархан нэмнэ үү.",
    new_action: "Шинэ хаяг",
    receiver: "Хүлээн авагч",
    address: "Хаяг",
    building_no: "машины улсын дугаар",
    building_unit: "нэгж",
    postcode: "Шуудангийн код",
    tel: "Утас",
    description: "Анхаарна уу",

    map: {
      title: "Миний хаягууд",
      confirm: "Хаягийн бүртгэл",
      address_type: "Хаяг",
      receptor_type: "Хүлээн авагч",
    },
    add_dialog: {
      title: "Шинэ хаягийн нэр",
      message: "Шинэ хаягийн гарчиг оруулна уу.",
      address_name_input: "Хаяг (шаардлагатай)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Буцаах хүсэлтүүд",
    subtitle:"Буцаалтын хүсэлтүүдээ эндээс харна уу. Буцаалтын бодлоготой бараанд та захиалгын хуудсан дээр буцаалтын хүсэлт илгээж болно.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Хүслийн жагсаалт",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Миний сэтгэгдэл",
    first_post: "Эхний бичлэг",
    last_edit: "Сүүлийн засвар",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Миний бэлгийн картууд",
    add_action: "Карт нэмнэ үү",
    add_card_dialog: {
      title: "Бэлгийн карт нэмнэ үү",
      message:
        "Картын дугаар болон хамгаалалтын кодыг оруулна уу. Бэлгийн карт таны дансанд нэмэгдэх болно.",
      card_number_input: "Картны дугаар",
      info: "Жич: Дэлгүүрээс худалдан авалт хийхдээ бэлгийн картаар төлөх сонголтыг харуулах болно. Энэ сонголтыг сонгосноор таны цэнэглэх үлдэгдэл захиалгын дүнгээс хасагдах болно.",
      add_action: "Картын бүртгэл",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Бүтээгдэхүүнийг харьцуулах",
    action_button: "Харьцуулах",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Харьцуулсан жагсаалтад бүтээгдэхүүн нэмээгүй.",
      price: "Үнэ",
      type: "Төрөл",
      brand: "Брэнд",
      warranty: "Баталгаат хугацаа",
      variants_comparison: "Бүтээгдэхүүний хувилбаруудыг харьцуулах",
      spec: "Техникийн үзүүлэлт",
      pros: "Давуу тал",
      cons: "Сул талууд",
      user_review: "Хэрэглэгчийн сэтгэгдэл",
      rating: "Үнэлгээ",
      rating_count: "Шүүмжийн тоо",
      info: "Та энэхүү бүтээгдэхүүний харьцуулсан хүснэгтийг дараах линкийг илгээж найзуудтайгаа хуваалцах эсвэл дараа нь энэ холбоосыг хадгалан үзэх боломжтой.",
      copy_action: "Харьцуулах холбоосыг хуулах",
      check_list: ["Тиймээ", "Байна"],
      cross_list: ["Үгүй", "Байгаагүй"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Зөвхөн эх хувь",
    only_has_discount: "Зөвхөн хямдралтай",
    price_range: "Үнийн хүрээ",
    brands: "Брэнд",
    main_shop_page: "Дэлгүүрийн үндсэн хуудас",
    home: "Гэр",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Эрхэм {user}, Та энэ бүтээгдэхүүнийг худалдаж авлаа. Та энэ бүтээгдэхүүний талаар юу гэж бодож байна вэ?",
    notification: {
      title: "Баяр хүргэе",
      message: "Таны сэтгэгдэл бичигдсэн байна.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Блог",
    add_new_blog: "Шинэ блог",
    popular: "Алдартай",
    topics: "Сэдвүүд",
    suggestions: "Саналууд",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Бидний тухай",
    terms: "Хэрэглэх нөхцөл",
    privacy: "Нууцлалын бодлого",
    contact_us: "Бидэнтэй холбоо барина уу",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Бидэнтэй холбоо барих маягт",
    name: "Нэр",
    email: "Имэйл",
    phone: "Утас",
    message: "Мессеж",
    notifications: {
      success: "Таны зурвас илгээгдлээ.",
    },
    submitted_title: "Бидэнд хандсанд баярлалаа!",
    submitted_message:
      "Бидэнтэй холбогдох цаг гаргаж байгаад талархаж байна. Таны мессежийг хүлээн авсан бөгөөд манай баг одоогоор үүнийг хянаж байна. Бид аль болох хурдан хариу өгөх бөгөөд энэ хугацаанд тэвчээртэй байсан танд баярлалаа. Таны сонирхол, санал хүсэлт бидэнд чухал бөгөөд бид танд хамгийн сайн дэмжлэг үзүүлэхийг эрмэлздэг.",
  },
  store_chat: {
    title: "Чат",
    open_chat: "Бидэнтэй чатлах",
    close: "Чатыг хаах",
    write: "Мессеж бичих",
    photo: "Зураг нэмэх",
    photo_sign_in: "Зураг нэмэхийн тулд нэвтэрнэ үү",
    photo_invalid: "5 MB хүртэлх PNG, JPEG эсвэл WebP зураг сонгоно уу.",
    photo_label: "Зураг",
    remove_photo: "Зургийг хасах",
    emoji: "Эможи",
    hello: "Сайн байна уу, {name},",
    hello_guest: "Сайн байна уу,",
    help: "танд юугаар туслах вэ?",
    open: "Одоо нээлттэй",
    open_until: "Одоо нээлттэй, хаах цаг: {time}",
    closed: "Одоо хаалттай",
    closed_until: "Хаалттай, нээх цаг: {time}",
    back_at: "Эргэн ирэх цаг: {time}",
    day_time: "{day} {time} цагт",
    answer_minutes: "Ихэвчлэн хэдхэн минутын дотор хариулдаг",
    answer_hours: "Ихэвчлэн нэг цагийн дотор хариулдаг | Ихэвчлэн {count} цагийн дотор хариулдаг",
    answer_days: "Ихэвчлэн нэг өдрийн дотор хариулдаг | Ихэвчлэн {count} өдрийн дотор хариулдаг",
    answer_morning: "Бид өглөө хариулна",
    answer_open: "Бид дахин нээхдээ хариулна",
    team: "Энд хариулах хүн: {names} | Энд хариулах хүмүүс: {names}",
    answered: "{name} танд хариуллаа",
    typing: "Бичиж байна…",
    from: "{shop}, {name}",
    about: "Сэдэв: {name}",
    this_product: "Энэ бүтээгдэхүүн",
    order: "Захиалга {code}",
    quick: "Шуурхай хариулт",
    conversations: "Таны яриа",
    sign_in: "Нэвтрэх",
    sign_in_help: "Өөрийн яриа, захиалгуудаа үзээрэй",
    fresh: "Шинэ яриа",
    start: "Шинэ яриа эхлүүлэх",
    end: "Яриаг дуусгах",
    ended: "Яриа дууссан: {day}",
    rate: "Бидний үйлчилгээ ямар байсан бэ?",
    rate_help: "Таны үнэлгээг {name} болон манай баг харна.",
    rate_help_team: "Таны үнэлгээг манай баг харна.",
    thanks: "Баярлалаа!",
    rate_1: "Муу",
    rate_2: "Тааруу",
    rate_3: "Дунд зэрэг",
    rate_4: "Сайн",
    rate_5: "Маш сайн",
    where: "Хариуг хаашаа илгээх вэ?",
    where_help: "Бид хариуг энд болон имэйлээр илгээнэ.",
    name: "Таны нэр",
    send_message: "Мессеж илгээх",
    sent_title: "Мессеж илгээгдлээ",
    away: "Бид одоо хаалттай байна. Хариуг имэйлээр мөн илгээнэ.",
    away_until: "Бид одоо хаалттай байна, нээх цаг: {time}. Хариуг имэйлээр мөн илгээнэ.",
    sent: "Илгээсэн",
    not_sent: "Илгээгдээгүй",
    retry: "Дахин оролдох",
    copy_code: "Кодыг хуулах",
    off: "хямдрал",
    use_in_cart: "Сагсанд ашиглах",
    used: "Таны сагсанд ашигласан",
    cart_empty: "Эхлээд сагсандаа бараа нэмээд, дараа нь энэ кодыг ашиглана уу.",
    from_price: "{price}-с дээш",
    up_to: "{price} хүртэл",
    until: "{date} хүртэл",
    gift_card: "Бэлгийн карт",
    gift_added: "Таны бүртгэлд нэмэгдлээ",
    gift_cards: "Миний бэлгийн картуудыг үзэх",
    in_cart: "Таны сагсанд байна",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Төлбөрийн баталгаа",
      payment_success: "Төлбөр дууссан.",
      buy_title: "Худалдан авах",
      pay_by_giftcards: "Таны захиалгыг бэлгийн картаар төлсөн.",
      free_order: "Таны захиалга үнэгүй.",
      pay_by_cod: "Таны захиалгыг хүргэлтийн бэлэн мөнгөөр нэмлээ.",
      pay_by_dir:
        "Таны захиалгыг амжилттай нэмлээ. Одоо та шууд мөнгө шилжүүлэх замаар төлбөрөө хийж, төлбөрийн баримтаа захиалгын хуудсанд байршуулах боломжтой.",
      pay_title: "Төлбөр",
      qr_code_payment: "Төлбөрийн QR кодын хаяг үүсгэсэн.",
      connecting_to_online_gateway: "Онлайн төлбөрийн гарцтай холбогдож байна.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Эхлэл хүртэл үлдсэн",
    title_between_start_end: "Эцсээ хүртэл үлдсэн",
    title_after_end: "Дууслаа",
    title_no_start_end: "Хугацаагүйгээр!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Захиалга бүрт нэг бэлэг авах боломжтой.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Купон сонгох",
    coupon_code: "Купон код",
    add_coupon: "Купон нэмнэ үү",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Авокадо хэлбэрийг идэвхжүүлээгүй байна!",
    last_update: "Сүүлийн шинэчлэлт:",
    step1:
      "1. Захиалах барааныхаа нэр, дэлгэрэнгүй мэдээллийг оруулаад нэмэх товчийг дарна уу.",
    title_plc: "Бүтээгдэхүүний нэрийг оруулна уу.",
    description_plc: "Танд илүү олон бүтээгдэхүүний тайлбар бий юу?",
    link_plc: "Танд бүтээгдэхүүний холбоос байна уу?",
    image: "Бүтээгдэхүүний зураг",
    image_msg: "Шаардлагатай бол та бүтээгдэхүүний зургийг илгээж болно.",
    add_item: "Зүйл нэмэх",
    items_list: "Хүссэн бүтээгдэхүүний жагсаалт",
    currency_msg: "Та энэ захиалгын дүнг энэ валютаар төлөх ёстой.",
    step2:
      "2. Хүссэн бүх зүйлээ нэмсний дараа захиалга шалгах хүсэлтийн товчийг дарна уу. Энэ үе шатанд бид захиалгыг хянаж үзээд үнийн талаар танд мэдэгдэх болно. Энэ холбоос дээр дарснаар та үнэ болон төлбөрийн холбоосыг харах боломжтой болно.",
    order_action: "Захиалгын бүртгэл",
    show_all: "Бүгдийг харуулах",
    show_accepted: "Баталгаажсан зүйлсийг харуулах",
    last_orders: "Таны саяхны захиалгын жагсаалт",
    pending_status: "хянагдаж байна",
    check_now: "Захиалга шалгах",
    add_new_order: "Шинэ захиалга хийх",
    pay_online: "Онлайнаар төлнө",
    pricing_not_completed_message:
      "Таны захиалгыг хянаж байна. Удахгүй таны захиалгыг хянаж үнэ тогтоох ба та захиалгаа төлөх боломжтой болно.",

    select_address_message:
      "Та хаягаа оруулаад захиалгаа өгөх боломжтой.",

    delete_item_dialog: {
      title: "Худалдааны сагсанд байгаа зүйлийг устгана уу",
      message: "Та энэ зүйлийг сагсаас устгахыг хүсэж байна уу?",
      action: "Тийм ээ, устга",
    },

    notifications: {
      order_success: "Таны захиалгыг амжилттай байршууллаа.",
      delete_success: "Зүйлийг устгасан.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Захиалга үүсгэх",
    message:
      "Бүтээгдэхүүний кодыг сканнердаж худалдан авахыг хүсч буй бүтээгдэхүүнийхээ жагсаалтыг гарга.",

    currency_msg: "Таны төлөхийг хүсч буй валют.",
    order_action: "Төлбөр",
    add_new_order: "Шинэ захиалга",
    continue_order: "Захиалгыг үргэлжлүүлээрэй",

    delete_item_dialog: {
      title: "Худалдааны сагсанд байгаа зүйлийг устгана уу",
      message: "Та энэ зүйлийг сагсаас устгахыг хүсэж байна уу?",
      action: "Тийм ээ, устга",
    },
    notifications: {
      order_success: "Таны захиалгыг амжилттай байршууллаа.",
      delete_success: "Зүйлийг устгасан.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Төлбөрийн баримтын зургийг байршуулна уу.",
    upload_payment_receipt_done:
      "✔ Та төлбөрийн баримтын зургийг аль хэдийн байршуулсан тул бидний зөвшөөрлийг хүлээнэ үү. Хэрэв та өөрчлөх шаардлагатай бол өмнөх зургийг шинээр сольж болно.",
    public_form_title: "Мөнгө шилжүүлэх дансны мэдээлэл",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Хийх зүйлсийн жагсаалт",
      message: "Хийхийг хүсч буй ажлынхаа нэрийг зааж өгөөд, хэр зэрэг ахиц дэвшсэнийг худалдан авагчид мэдэгдээрэй.",
    },
    booking: {
      title: "Захиалга / Захиалга",
      message: "Энэ захиалгыг заасан хугацаанд боловсруулах болно, үйлчлүүлэгч хүссэн хугацааг сонгосон, хэрэв та сонгосон хугацаанд ямар нэгэн өөрчлөлт хийхийг хүсвэл үйлчлүүлэгчид мэдэгдээрэй.",

      selected_checkin: "Үйлчлүүлэгчийн сонгосон бүртгэл",
      selected_checkout: "Үйлчлүүлэгчийн сонгосон бүртгэл",
      change_days_question:
        "Та үйлчлүүлэгчийн сонгосон өдрүүдэд солих шаардлагатай юу?",
      show_calendar: "Захиалгын хуанли харуулах",
    },
    pricing: {
      title: "Үнэ тогтоох",
      message: "Та энэ үйлчилгээнд хэдэн төгрөг төлдөг вэ?",
    },
    subscription: {
      title: "Захиалга",
      message:
        "Та энэ үйлчилгээг өдөр бүр худалдан авснаар захиалгын хугацааг сонгох боломжтой. Та аль хэдийн оруулсан өгөгдмөл утгуудаа өөрчлөхийг хүсвэл худалдан авагчид мэдэгдээрэй.",
      duration: "Захиалгын хугацаа",
    },
    charge: {
      title: "Цэнэглэх",
      message:
        "Та энэ зүйлийн төлбөрийг тодорхойлсон. Хэрэглэгчийн худалдан авсан барааны төлбөрийн хэмжээг өөрчлөх боломжтой.",
      charge: "Цэнэглэх",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Хандалтыг шалгахыг хүлээж байна...",
    no_access_message:
      "Харамсалтай нь та манай дэлгүүрт нэвтрэх эрхгүй байна.<br/> Бидэнтэй холбоо барина уу.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Захиалга хуваалцах",
    title: "Энэ захиалгыг бусадтай хуваалцаарай.",
    message:
      "Энэ бол найдвартай холбоос бөгөөд зөвхөн таньдаг хүмүүстэйгээ хуваалцаарай. Энэ холбоостой хүн бүр таны захиалгыг хуулбарлаж, сонгосон хаягийг харах боломжтой. Энэ нь таны одоогийн тэрэгний талаарх мэдээллийг агуулна.",
    valid_period: "Энэ холбоос 48 цагийн дараа хүчингүй болно.",
    import_order_action: "Импортын захиалга",
    retrieve_dialog_title: "Гадаад захиалгыг авах",
    address_included: "Сагстай зүйлс + Хаяг хуваалцах",
    address_excluded: "Зөвхөн сагсны зүйлсийг хуваалцаарай",
    shared_cart_title: "Танд хуваалцсан сагс",
    shared_cart_help: "Эдгээр барааг хянаж үзээд бэлэн болсон үедээ сагсандаа нэмээрэй.",
    shared_cart_quantity: "Тоо ширхэг: {count}",
    shared_cart_action: "Миний сагсанд нэмэх",
    shared_cart_added: "Бараанууд таны сагсанд нэмэгдлээ",
    shared_cart_add_failed: "Барааг нэмж чадсангүй. Дахин оролдоно уу.",
    shared_cart_unavailable: "Энэ сагсны холбоос ажиллахгүй байна. Дэлгүүрээс шинэ холбоос илгээхийг хүснэ үү.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Үнэ",
    inventory: "Бараа материал",
    discount: "Хөнгөлөлт",
  },

  rating: {
    product_rating_message:
      "Энэ бүтээгдэхүүн нь 5 одноос {rate} үнэлгээ авсан бөгөөд {rate_count} хүнээр үнэлсэн.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Судлаарай!",
      same_tags_subtitle: "Илүү гайхалтай холбоотой зүйлсийг олоорой.",
      same_category_subtitle: "Энэ ангилалд илүү гайхалтай зүйлсийг олоорой.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product}-г хамт захиалах",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "{vendor}-ийн дэлгүүрийг харах",
  },

  login: {
    welcome: "Тавтай морилно уу",
  },


};
