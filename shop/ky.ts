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
    buy_in_store: "Дүкөндөн сатып алуу",
    buy_handoff: "Сатып алууну аяктоо үчүн дүкөнгө өтүңүз.",
    open_image: "Товардын сүрөтүн ачуу",
    select_media: "{number}-медианы тандоо",
    previous_media: "Мурунку медиа",
    next_media: "Кийинки медиа",
    price_unavailable: "Баасы жеткиликсиз",
    price_unavailable_help: "Бул тандоонун баасы жеткиликсиз. Учурдагы бааны билүү үчүн дүкөндү ачыңыз.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Абдан кедей", "Байкуш", "Кадимки", "Жакшы", "Мыкты"],

  /** @see SFooterSection **/
  footer: {
    map: "Карта",
    email: "Эл. почта",
    phone: "Телефон",
    address: "Дарек",

    copyright:
      "Мазмунду коммерциялык эмес максаттарда жана булакка шилтеме менен колдонуу ({shop_title} менен шилтеме). Бардык укуктар {shop_title} үчүн корголгон.",
    powered_by: "Камсыздаган",
    privacy: "Купуялык саясаты",
    term_of_use: "Пайдалануу шарттары",
    shop_app_setting: "Дүкөндү жөндөө жана GDPR",

    dialog_setting: {
      title: "Дүкөн колдонмолорунун жөндөөлөрү",
      app_list: "Тиркемелердин тизмеси",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Сатылган",
    review_unit: "карап чыгуу",
    not_original: "Оригиналдуу эмес",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Фильтр",
    native: {
      title: "Колдонмо кирүү",
      message:
        "Бул колдонмо дүкөнүңүздүн каттоо эсебинин маалыматына кирүү мүмкүнчүлүгүн талап кылат. Бул дүкөндө аты-жөнү, байланыш номери, дареги, электрондук почтасы, заказ тарыхы, буйрутма берүү жана комментарийлерге кирүү мүмкүнчүлүгүн камтыйт.",
      message_bold:
        "Бул дүкөнгө кирүү үчүн расмий дүкөн колдонмосун колдонууну унутпаңыз.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Иреттөө",
    title_small: "Иреттөө..",
    nothing: "Эч нерсе",
    most_views: "Эң көп көрүүлөр",
    most_likes: "Эң Популярдуу",
    most_recent: "Эң жаңы",
    most_sell: "Эң көп сатылган",
    cheapest: "Эң арзан",
    most_expensive: "Эң кымбат",
    only_available: "жеткиликтүү",
    view_mode: {
      normal: "Кадимки",
      grid: "Тор",
      list: "Тизме",
      insta: "Insta стили",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Жасалма",
    action: "Аукцион",
    compare_limit: "10 нерсе чеги",
    compare_add: "Салыштырууга кошуу",
    compare_be_in_list: "Салыштыруу тизмесинде",

    type: "Түр",
    brand: "Бренд",
    category: "Категория",
    discount: "Арзандатуу",
    track_price: "Бааны көзөмөлдөө",
    waiting_for_auction: "Аукционду күтүп жатасызбы?",
    inform_auction: "Аукцион тууралуу айтып бериңизчи",
    return_in_days: "{days} күн Кепилдик кайтаруу",
    support24h7: "24 саат 7 күн колдоо",
    support_normal: "Жумуш убактысын колдоо",
    original_guarantee: "Оригиналдуу кепилдик",
    cod_payment: "Жеткирүү боюнча накталай акча",

    pros: "Артыкчылыктар",
    cons: "Кемчиликтери",

    external_link: "Кененирээк окуу",
    notifications: {
      congratulation: "Куттуктайбыз",
      waiting_list_add_success:
        "Бул продукт аукционго коюлганда сизге кабарлайбыз.",
      waiting_list_delete_success: "Сиз аукциондун күтүү тизмесинен чыктыңыз.",
    },

    offer_message: "{min_quantity} сатып алыңыз, бул нерселерге {percent}% арзандатуу алыңыз",
    up_to: "Ар бир буйрутма үчүн {per_order}x чейин",
    get_free: "АКЫСЫЗ АЛУУ",
    get_off: "{percent}% АЛУУ",
    select_a_vendor_message: "Сатуучуну тандаңыз.",
    product_description_header: "{product} менен тааныштыруу",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Төлөнүүчү көлөм · {count} {unit}",
    estimated_total: "Болжолдуу жалпы сумма",
    enter_area: "Туурасын жана узундугун киргизиңиз",
    enter_volume: "Туурасын, узундугун жана бийиктигин киргизиңиз",
    check_dimensions: "Белгиленген өлчөмдөрдү текшериңиз",
    minimum_size: "Эң аз төлөнүүчү көлөм · {count} {unit}",
    invalid_dimension: "{range} {unit} киргизиңиз",
    min_dimension: "Кеминде {min} {unit}",
    max_dimension: "Эң көп дегенде {max} {unit}",
    size_unavailable: "Бул өлчөм жеткиликтүү сандан тышкары. Өлчөмдөрдү текшериңиз.",
    update_size: "Себеттеги өлчөмдү жаңыртуу",
    waiting_for_availability: "Жеткиликтүүлүк күтүүдө",
    inform_me_when_available: "Муну күтүп жатасызбы?",
    pay_buy: "Төлө & Сатып алуу",
    quantity: "Сан",
    quantity_in_basket: "Себеттеги буюмдар",
    count_unit: "x",
    remove: "Алып салуу",
    add_to_basket: "Себетке кошуу",
    buy: "Сатып алуу",
    subscribe_now: "Азыр жазылыңыз",
    unsubscribe: "Жазылууну токтотуу",
    select_a_subscription_plan: "Биринчи планды тандаңыз!",
    manage_subscriptions: "Жазылууну башкаруу",
    notifications: {
      inform_add_success: "Ал жеткиликтүү болгондо сизге кабарлайбыз.",
      inform_remove_success: "Сиз күтүү тизмесинен чыгарылдыңыз.",
    },
    zip_pin_input: "Почта индекси / PIN",
    zip_pin_not_available_msg: "Бул жерде жеткиликтүү эмес!",
    zip_pin_placeholder: "Почта индекси/PIN кодун тандаңыз...",
    sales_location: "Кайсы жерден сатып аласыз?",
    sales_location_country: "Өлкө",
    sales_location_state: "Облус же аймак",
    sales_location_postal: "Почта индекси",
    sales_location_use: "Бул жерди колдонуу",
    sales_location_saved: "Жайгашкан жер тандалды",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "карап чыгуу",
    spec: "Мүнөздөмө",
    comments: "Комментарийлер",
    price: "Баасы",
    rate: "Баа",
    comment: "Комментарий",
    warranty: "Кепилдик",
    return_policy: "Кайтаруу саясаты",
    guide: "Гид",
    shipping: "Жеткирүү",
    related_products_title: "Тектеш продуктылар",
    related_categories_title: "Коллекциялардан табуу",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Заказдардын тарыхы",
      profile: "Менин профилим",
      favorites: "Сүйүктүү товарлар",
      gift_cards: "Белек карталары",
      return_requests: "Кайтарылган Заказдар",
      basket: "Соода корзинасы",
    },
    user_menu: {
      my_shops: "Менин дүкөндөрүм",
      go_to_admin: "{shop_name} башкаруу",
      exit_from: "Чыгуу {shop_name}",
      logout_failed: "Чыгуу мүмкүн болгон жок. Кайра аракет кылыңыз.",
      chips: "{chips} Чипсы",
    },
    login_to_shop: "Дүкөнгө кириңиз",
    login_to_shop_short: "кирүү",
    item_in_basket_message: "{count} Бул нерсе арабаңда.",
    search_title: "{shop_name} дүкөнүнөн издөө",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Араба",
    basket_is_empty: "Арабаңыз бош.",
    total_price: "Бардыгы",
    view_basket: "Сиздин Араба",
    more: "Дагы ...",
    accept_and_pay: "Текшерүү",
    items: "Нерсе(лер)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Четке кагылды",
    table: {
      code: "Заказ коду",
      reserved: "Дата",
      delivery_state: "Жеткирүү абалы",
      price: "Жалпы баасы",
      status: "Төлөм абалы",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Заказ коду",
      items: "Товарлар",
      reserved: "Дата",
      delivery_state: "Акыркы абалы",
      price: "Жалпы баасы",
      status: "Төлөм абалы",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Белек картасы",
      comments: "Комментарийлер",
      favorites: "Сүйүктүүлөр",
      return_requests: "Кайра берет",
      addresses: "Даректер",
      profile: "профиль",
      orders: "Заказдар",
      wallets: "Капчыктар",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Менин капчыктарым",
    subtitle: "Эгер сиз талаптарга жооп берсеңиз жана кэшбэк программасы активдүү болсо, буйрутмаңыздын бир бөлүгү капчыгыңызга түшөт. Бул каражатты кийинки сатып алууда колдоно аласыз."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Менин капчыгымдын балансы',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Заказ",

    hero: {
      placed: "Берилген күнү: {date}",
      items: "{count} товар | {count} товар",
      track: "Посылкага көз салуу",
      cancel_countdown: "Бул буйрутма жокко чыгарылганга чейин калган убакыт:",
      pay: { title: "Төлөмдү аяктаңыз", lead: "Буйрутмаңыз сакталды. Азыр төлөңүз, биз аны сатуучуга жөнөтөбүз." },
      review: { title: "Буйрутма кабыл алынды", lead: "Сатуучу буйрутмаңызды карап жатат жана жакында ырастайт." },
      confirmed: { title: "Буйрутма ырасталды", lead: "Сатуучу буйрутмаңызды ырастады жана аны даярдай баштайт." },
      preparing: { title: "Буйрутмаңыз даярдалууда", lead: "Сатуучу буйрутмаңызды даярдап жатат." },
      sent: { title: "Сизге жолдо", lead: "Буйрутмаңыз жөнөтүлдү. Ага төмөндөгү көз салуу маалыматы аркылуу байкоо жүргүзүңүз." },
      pickup: { title: "Алып кетүүгө даяр", lead: "Буйрутмаңыз алып кетүү пунктунда сизди күтүп турат." },
      pickup_action: "Алып кетүү маалыматы",
      delivered: {
        title: "Жеткирилди",
        lead: "Буйрутмаңыз аяктады. Сатып алганыңыз үчүн рахмат.",
        lead_dated: "Буйрутмаңыздын жеткирилген күнү: {date}.",
        lead_return: "Талапка жооп берген товарларды кайтаруунун акыркы күнү: {date}.",
      },
      cancelled: { title: "Буйрутма жокко чыгарылды", lead: "Бул буйрутма жокко чыгарылды." },
    },

    credit_notes: {
      title: "Кредиттик ноталар",
      invoice: "Баштапкы эсеп-фактура",
      issued: "Берилди: {date}",
      full: "Толук кайтаруу",
      partial: "Жарым-жартылай кайтаруу",
      preview: "PDF көрүү",
      preview_named: "{number} кредиттик нотасынын PDF файлын көрүү",
      download: "PDF жүктөп алуу",
      download_named: "{number} кредиттик нотасынын PDF файлын жүктөп алуу",
      unavailable: "Кредиттик ноталарды жүктөө мүмкүн болгон жок.",
      denied: "Буйрутмага мындай кирүү укугу менен кредиттик ноталар жеткиликсиз.",
      pdf_unavailable: "Бул PDF файлды ачуу мүмкүн болгон жок. Кайра аракет кылыңыз.",
      retry: "Кайталоо",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Төлөм",
      payment_waiting: "Төлөмдү күтүүдө",
      payment_completed: "Төлөндү",
      table: {
        title: "Аталышы",
        amount: "Суммасы",
        description: "Сүрөттөмө",
      },
      total_payment: "Төлөнгөн сумма",
      discount: "Арзандатуу",
      discount_code: "Арзандатуу коду",
      delivery_fee: "Жеткирүү баасы",
      delivery_fee_after: "Жеткирүү төлөнбөйт",

      total_price: "Жалпы буюмдардын баасы",
      total_items_discount: "буюмдар арзандатуу",
      total_price_after_offers: "Сунуштарды колдонгондон кийин бардыгы",
      total_order_price_before_tax: "Салык салынганга чейинки жалпы баа",

      buyer_payment: "Сатып алуучунун төлөм суммасы",

      payment_is_in_require_capture_message:
        "Төлөмүңүздү алдык, бирок ал азырынча акыркы түрдө кармала элек.",
      settle_the_earlier_bill_first: "Адегенде мурунку эсепти төлөңүз!",
      total: "Жалпы",
      invoice_pdf: "Эсеп-фактураны жүктөп алуу (PDF)",
      details: "Төлөм маалыматы",
      subscribed: "Жазылуу активдүү",
      unsubscribed: "Жазылуу жокко чыгарылды",
      not_paid_yet: "Азырынча төлөнгөн жок",
      cash_review_pending: "Накталай төлөм текшерилүүдө",
      by_subscription: "Жазылуу аркылуу",
      portal: "Жазылууну башкаруу",
      portal_note: "Төлөм тарыхы, учурдагы пландар жана сакталган төлөм ыкмалары.",
    },
    billing: {
      title: "Эсеп маалыматы",
      tax_id: "Салык номери",
    },
    chat: {
      empty: "Бул буйрутма боюнча сурооңуз барбы? Сатуучуга ушул жерден жазыңыз.",
      placeholder: "Сатуучуга билдирүү жазыңыз",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Кардар келген жок",
      your_timezone: "Сиздин убакыт алкагыңыз",
      provider_time: "Кызмат көрсөтүүчүнүн убактысы",
      add_to_calendar: "Жылнаамага кошуу",
      appointment_reminder: "Жолугушууга бир саат калганда мага электрондук кат жөнөтүңүз",
      title: "Кызматтын жүрүшү",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Кайтаруу өтүнүчтөрү",
    },
    files: {
      scan_note: "Жүктөлгөн файлдарды ачуудан мурун антивирус менен текшериңиз.",
      count: "{count} файл | {count} файл",
      contact: "Дүкөнгө кайрылуу",
      paused: "Жүктөп алуу токтотулду.",
      paused_until: "Жүктөп алуу {date} күнүнө чейин токтотулду.",
      paused_note: "Файлыңыз сакталуу, буйрутмаңыз каттоо эсебиңизде калат. Дүкөнгө кайрылыңыз.",
      paused_until_note: "Дүкөндүн жүктөө чеги азырынча түгөндү. Файлыңыз сакталуу, буйрутмаңыз каттоо эсебиңизде калат. Файл эртерээк керек болсо, дүкөнгө кайрылыңыз.",
      paused_list_note: "Файл эртерээк керек болсо, дүкөнгө кайрылыңыз.",
      gone: "Бул файл мындан ары жеткиликтүү эмес.",
      gone_note: "Дүкөнгө кайрылыңыз. Буйрутмаңыз жана анын квитанциясы каттоо эсебиңизде калат.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Буйрутмадан баш тартуу",
      withdrawn: "Бул буйрутмадан баш тартылды.",
      until: "Бул буйрутмадан баш тартуунун акыркы күнү: {date}.",
      expired: "Бул буйрутмадан баш тартуу мөөнөтү өтүп кетти.",
      expired_on: "Бул буйрутмадан баш тартуу мөөнөтү аяктады: {date}.",
      no_auto_refund:
        "Бул төлөм ыкмасы үчүн акчаны автоматтык түрдө кайтаруу колдоого алынбайт. Сатуучуга кайрылыңыз.",
      action: "Буйрутмадан баш тартуу",
      confirm_title: "Буйрутмадан баш тартууну ырастоо",
      confirm_message:
        "Бул аракет төлөнгөн сумманы толугу менен автоматтык түрдө кайтарууну суранат. Эгер буйрутма али жөнөтүлө элек болсо, ал автоматтык түрдө жокко чыгарылат.",
      confirm_check:
        "Бул буйрутмадан баш тартып, акчаны толук кайтарууну сурай турганымды ырастайм.",
      confirm_action: "Баш тартууну ырастоо",
      submitted: "Буйрутмадан баш тартуу өтүнүчү жөнөтүлдү.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Жеткирүү",
      subtitle: "Сатып алуучу маалымат",
      confirm_received_action: "Продукттун кабыл алынышын ырастаңыз",
      confirm_received_info:
        "Эгер сиз заказ алган болсоңуз, ырастоо баскычын басыңыз. Зарыл болсо, ырастоо алсаңыз, жолдомо бере аласыз.",
      confirm_title: "Буйрутмаңызды алдыңызбы?",
      confirm_pickup_title: "Буйрутмаңызды алып кеттиңизби?",
      confirm_auto: "Болбосо ал {when} автоматтык түрдө аяктайт.",
      Recipient: "Алуучу",
      bill: "Эсеп-фактура",
      name: "аты",
      tel: "Телефон",
      email: "Эл. почта",
      country: "Өлкө",
      state: "Мамлекет",
      city: "Шаар",
      address: "Дарек",
      building_no: "Имарат номери",
      unit_no: "Бирдиктин номери",
      postal_code: "Почта индекси",
      description: "Сүрөттөмө",
      order_delivered: "Заказ жеткирилди.",
      delivery_time: "Жеткирүү убактысы",
      tracking_code: "Көз салуу коду",
      tracking_url: "Көзөмөлдөө шилтемеси",
      copy: "Көчүрүү",
      copied: "Көчүрүлдү",
      track_carrier: "Ташуучунун сайтынан көз салуу",
      delivered_on: "Жеткирилди: {date}.",
      picked_up_on: "Алып кетилди: {date}.",
      cancelled_before_ship:
        "Бул буйрутма жөнөтүлгөнгө чейин жокко чыгарылды. Эч нерсе жеткирилбейт.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Жөнөтмөнүн жүрүшү",
        pickup_title: "Алып кетүүнүн жүрүшү",
        carrier: "Ташуучу",
        service: "Жеткирүү кызматы",
        courier: "Дүкөндүн курьери",
        store: "Дүкөндүн өз жеткирүүсү",
        call_courier: "Курьерге чалуу",
        waiting: "Буйрутма жөнөтүлгөндөн кийин көз салуу маалыматы ушул жерде көрүнөт.",
        waiting_pickup:
          "Буйрутмаңыз алып кетүүгө даяр болгондо, муну ушул жерден көрөсүз.",
        placed: "Буйрутма берилди",
        scheduled: "Ташуучунун алып кетүүсү пландалды",
        sent_service: "{carrier} кызматына тапшырылды",
        sent_courier: "Курьерге тапшырылды",
        sent_store: "Жөнөткөн: {seller}",
        ready: "Алып кетүүгө даяр",
        ready_note: "Буйрутмаңыз алып кетүү пунктунда сизди күтүп турат.",
        transit: "Жолдо",
        transit_service:
          "{carrier} посылкаңызды жеткирип келе жатат. Ташуучунун жаңы белгилери ушул жерде көрүнөт.",
        transit_courier: "{carrier} буйрутмаңыз менен жолдо.",
        transit_store:
          "{seller} бул буйрутманы өзү жеткирет. Бул ыкмада түз көз салуу жок.",
        scan: "Ташуучудан жаңыртуу",
        cod_paid: "Төлөм жеткирүүдө алынды",
        delivered: "Жеткирилди",
        delivered_note: "Алуучуга тапшырылды",
        picked_up: "Алып кетилди",
        picked_up_note: "Алып кетүү пунктунан алынды",
        returned: "Сатуучуга кайтарылды",
        returned_note: "Посылка кайра жөнөтүлдү жана сизге жеткен жок.",
        canceled: "Жөнөтмө жокко чыгарылды",
        canceled_note: "Сатуучу же ташуучу бул жөнөтмөнү жокко чыгарды.",
        next_delivery: "Жеткирүү",
        next_pickup: "Алып кетүү",
      },

      notifications: {
        confirm_delivery: "Буйрутмаңыз ырасталды.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Товардын оригиналдуулугуна кепилдик",
      return: "Кайтуу",
      return_item: "Товарды кайтаруу",
      customized: "Жекелештирилген",
      waiting_confirm: "Сатуучунун бул товарды ырастоосу күтүлүүдө",
      returnable_until: "Кайтаруунун акыркы күнү: {date}",
      return_requested: "Кайтаруу суралды",
      view_request: "Өтүнүчтү көрүү",
      table: {
        product: "Продукт аты",
        count: "Сан",
        unit_price: "Бирдик баасы",
        total_price: "Жалпы баасы",
        discount: "Арзандатуу",
        final_price: "Акыркы баа",
        returned: "Кайтып келди",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Кайтуу",
    count_input: "Кайтарылган буюмдардын саны",
    count_input_message: "Канча буюмду кайтарып бересиз?",
    reason_input: "Кайтаруунун себеби",
    reason_input_message: "Бул нерсени кайтаруунун себебин тандаңыз.",
    note_input: "Сүрөттөмө",
    note_input_hint: "Кайтаруунун себебин айтып бер..",
    note_input_message:
      "Зарыл болсо, бул нерсени кайтаруунун себебин сүрөттөп бериңиз.",
    media_message:
      "Продукттун статусу тууралуу маалыматты жакшыраак колдоо үчүн бул жерге буюмдун сүрөтүн, аудиосун же видеосун жүктөй аласыз. Файлды тандоо автоматтык түрдө жөнөтүлүп, ырасталат.",
    video: "Видео",
    voice: "Үн",
    add_action: "Кайтаруу өтүнүчүн жөнөтүү",
    notifications: "Кайтаруу өтүнүчүңүз ийгиликтүү катталды.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Заказ",
    info: {
      title: "Сатып алынган виртуалдык продукт",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Менин жеке маалыматым",
    name: "аты",
    email: "Эл. почта",
    tel: "Тел",
    identity: "Аутентификация",
    success_kyc: "Текшерилген KYC",
    no_kyc: "KYC жок",
    club: "Колдонуучу деңгээли",
    subscription: "Жаңылыктарга жазылуу",
    leave_shop: "Бул дүкөндөн чыгып, бардык кардарлардын деңгээлин алып салыңыз",
    leave_shop_action: "Дүкөндөн чык",
    edit_personal_info: "Жеке маалыматты түзөтүү",
    leave_dialog: {
      title: "Дүкөндөн чык",
      message:
        "Бул дүкөнгө жазылууну токтотуу буйрутмаңыздын маалыматын жана жазууларын жок кылбайт.",
      action: "кет",
    },
    notifications: {
      leave_success: "Дүкөндөн чык",
    },
    club_table: {
      discount: "Арзандатуу",
      limit: "Чек",
      currency: "Валюта",
      free_shipping: "Эркин жеткирүү",
    },

    my_profile: {
      title: "Менин профилим",
      subtitle: "Бул дүкөн үчүн менин кардар профилимдин маалыматы.",
      edit_action: "Профилди түзөтүү"
    },
    subscribe_status: {
      subscribed: "Мен акыркы жаңылыктарды жана акцияларды эл. почта аркылуу алууга жазылганмын.",
      unsubscribed: "Мен жаңылыктарды же акцияларды эл. почта аркылуу алууга жазылган эмесмин."
    },
    my_club: {
      subtitle: "Менин клуб деңгээлим жана анын артыкчылыктары."
    },
    kyc: {
      subtitle: "Бул менин глобалдык идентификация маалыматым."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Ээлеп коюу үчүн алдын ала төлөм",
    deposit_preview: {
      now: "Азыр алдын ала төлөө",
      confirms: "Сатуучу ырастайт",
      manual: "Акча автоматтык түрдө алынбайт",
      later: "Ырасталгандан кийин төлөңүз",
      note: "Алдын ала төлөм жалпы суммадан алынат. Калганын буйрутма барагынан төлөңүз.",
      refunds: "Алдын ала төлөмдү кайтаруу",
      rate: "Алдын ала төлөмүңүздүн {percent}%ы",
      kept: "Сатуучуда калат",
    },
    service_balance: "Сатуучу ырастагандан кийинки калдык",
    service_cancel_refund: "Баш тартканда кайтарылуучу сумма",
    service_no_show_refund: "Келбей калганда кайтарылуучу сумма",
    service_other_refund: "Калган төлөмдөр толугу менен кайтарылат.",
    service_deposit_separate: "Алдын ала төлөм талап кылган кызматтарга өзүнчө буйрутма бериңиз.",
    vendor_service_contact_notice: "Бул буйрутманы аткарган сатуучулар электрондук почта дарегиңизди жана сиз киргизген ысымды же телефон номерин көрө алышат.",
    order_summary: "Буйрутманын жыйынтыгы",
    bill_unavailable: "Жалпы сумманы эсептей алган жокпуз.",
    retry_bill: "Кайра аракет кылуу",
    title: "Соода корзинасы",
    total_price: "Жалпы суммасы",
    shipping: "Жеткирүү баасы",
    free_shipping: "Эркин жеткирүү",
    shipping_not_pay: "Кирбейт",
    total_discount: "Жалпы арзандатуу",
    customer_club: "Кардар клубунун мүчөсү",
    customer_club_discount: "Мүчө арзандатуу",
    final_price: "Акыркы төлөм",
    lead_time: "Даярдоо убактысы",
    lead_time_unit: "Саат",
    receive_time: "Артыкчылыктуу жеткирүү убактысы",
    select_time: "Жеткирүү убактысын тандаңыз",
    no_select_time: "Эң кыска мөөнөттө",
    transportation_type: "Жеткирүү түрү",
    days_input: "Жеткирүү күндөрү",
    days_input_label: "күндөр",
    days_input_no_data: "Жок дегенде бир күндү тандаңыз",
    time_input: "Жеткирүү убактысы",
    time_input_label: "Жеткирүү сааты",
    time_input_label_no_data: "Жок дегенде бир убакыт аралыгын тандаңыз",
    support_cod: "Жеткирүү боюнча накталай акча",
    not_support_cod: "Жергиликтүү төлөм мүмкүн эмес!",
    final_confirm_action: "Акыркы буйрук ырастоо",
    pay_and_complete_action: "Азыр төлөө",
    pre_confirm_service: "Өтүнүч тапшыруу",
    cross_selling_discount: "Коллекция арзандатуу",

    errors: {
      no_address: "Буйрутмаңызды жөнөтүүнү каалаган даректи тандаңыз.",
      no_phone: "Товарларды кабыл алууну координациялоо үчүн байланыш номерин киргизиңиз.",
      select_billing_country: "Эсептөө өлкөңүздү тандаңыз",
      select_billing_state: "Салык аймагыңызды тандаңыз",
    },
    same_billing_address: "Эсеп коюу маалыматы Алуучунун маалыматына окшош",
    invoice_recipient: "Эсеп-фактураны алуучу",
    same_billing_address_desc:
      "Биллинг дареги жеткирүү дареги менен бирдей.",
    custom_billing_info: "Башка эсеп-кысап маалыматы",
    custom_billing_info_desc:
      "Сиз САЛЫК номериңизди киргизип, эсеп коюу үчүн башка даректи коё аласыз.",
    basket_empty: "Себет бош",
    browse_products: "Сатып алууну улантуу",
    extra_shipping_count: "Сиз {count} топтом аласыз.",
    select_location_error:
      "Картадан жүктү алган жерди табыңыз жана алуучунун так дарегин аныктоо үчүн картанын ортосундагы индикаторду басыңыз.",

    billing_business_desc: "Бул салык номери бар бизнес эсеби.",
    billing_personal_desc: "Бул жеке эсеп.",
    business_vat: {
      enter_details: "Эсеп маалыматын киргизиңиз",
      street_address: "Көчөнүн дареги",
      number_hint: "ЕБ КНС текшерүүсү үчүн өлкөнүн префиксин кошуңуз.",
      verification_details:
        "Текшерүүдө КНС номериңиз жана компаниянын маалыматы ЕБдин КНС маалымат алмашуу системасына (VIES) жөнөтүлөт.",
      verify: "КНС номерин текшерүү",
      complete_details: "Текшерүү үчүн компаниянын катталган аталышын жана толук эсеп дарегин киргизиңиз.",
      verified: "КНС номери жана компаниянын маалыматы ырасталды. Бул буйрутмага стандарттык салык эрежелери колдонулат.",
      reverse_charge: "КНС ырасталды. Бул буйрутмадагы талапка жооп берген товарларга КНСти тескери эсептөө колдонулат.",
      invalid: "КНС номерин ырастоо мүмкүн болгон жок. Номерди жана өлкөнү текшериңиз. Стандарттык салык эрежелери колдонулат.",
      unavailable: "КНС текшерүүсү убактылуу жеткиликсиз. Стандарттык салык эрежелери колдонулат.",
      identity_unconfirmed: "VIES бул компаниянын маалыматын ырастай алган жок. Катталган аталышты жана даректи текшериңиз. Стандарттык салык эрежелери колдонулат.",
      not_eligible: "Бул буйрутма ЕБ КНС текшерүүсүнө туура келбейт. Стандарттык салык эрежелери колдонулат.",
      save_failed: "Эсеп маалыматындагы өзгөртүүлөр сакталган жок.",
      retry_save: "Кайра сактоо",
    },
    removed_items: {
      title: "Бул буйрутмага кирген жок",
      hint: "Себетиңиздеги калган товарларды дагы эле сатып ала аласыз. Жайгашкан жериңиз же дарегиңиз туура эмес болсо, аны оңдоңуз, ошондо товар себетке кайтып келет.",
    },

    no_billing_title: "Эсеп коюу жок",
    no_billing_desc: "Эсеп коюу дарегин бош калтырыңыз.",

    can_pay_cod_message:"Бул буйрутма үчүн жеткирүүдө накталай төлөй аласыз.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Саат",
    count_input: "Сан",
    edit_add_ons: "Кошумчаларды түзөтүү",

    price_changed: "Баасы өзгөрдү. жаңы баасы:",
    offer: "{count}x нерсеге {percent}% арзандатуу алыңыз",
    offer_free: "{count}x акысыз алыңыз",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Менин даректерим",
    subtitle:"Сакталган даректериңизди бул жерден көрүп, жаңысын оңой кошуңуз.",
    new_action: "Жаңы дарек",
    receiver: "Алуучу",
    address: "Дарек",
    building_no: "номер",
    building_unit: "бирдиги",
    postcode: "Почта индекси",
    tel: "Тел",
    description: "Эскертүү",

    map: {
      title: "Менин даректерим",
      confirm: "Дарек каттоо",
      address_type: "Дарек",
      receptor_type: "Алуучу",
    },
    add_dialog: {
      title: "Жаңы дарек аты",
      message: "Жаңы даректин аталышын киргизиңиз.",
      address_name_input: "Дарек (талап кылынат)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Сурамдарды кайтаруу",
    subtitle:"Кайтаруу өтүнүчтөрүңүздү бул жерден көрүңүз. Кайтаруу саясаты бар товарлар үчүн өтүнүчтү буйрутма барагында жөнөтө аласыз.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Каалоо тизмеси",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Менин комментарийлерим",
    first_post: "Биринчи пост",
    last_edit: "Акыркы түзөтүү",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Менин Белек карталарым",
    add_action: "Карта кошуу",
    add_card_dialog: {
      title: "Белек картасын кошуу",
      message:
        "Картанын номерин жана коопсуздук кодун киргизиңиз. Белек картасы аккаунтуңузга кошулат.",
      card_number_input: "Картанын номери",
      info: "Эскертүү: Дүкөндөн сатып алууда сизге белек карталары менен төлөө мүмкүнчүлүгү көрсөтүлөт. Бул опцияны тандоо менен, толуктоо балансыңыздын суммасы заказдын суммасынан алынып салынат.",
      add_action: "Картаны каттоо",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Продукт салыштыруу",
    action_button: "Салыштыруу",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Салыштыруу тизмесине эч кандай продукт кошулган жок.",
      price: "Баасы",
      type: "Түр",
      brand: "Бренд",
      warranty: "Кепилдик",
      variants_comparison: "Продукциянын варианттарын салыштырыңыз",
      spec: "Техникалык мүнөздөмө",
      pros: "Артыкчылыктар",
      cons: "Кемчиликтери",
      user_review: "Колдонуучунун комментарийлери",
      rating: "Рейтинг",
      rating_count: "Сын-пикирлердин саны",
      info: "Төмөнкү шилтемени жөнөтүү менен бул продуктту салыштыруу таблицасын досторуңуз менен бөлүшө аласыз, же бул шилтемени сактоо менен кийинчерээк кире аласыз.",
      copy_action: "Салыштыруу шилтемесин көчүрүү",
      check_list: ["Ооба", "бар"],
      cross_list: ["Жок", "жок"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Оригиналдар гана",
    only_has_discount: "Жөн гана арзандатуу",
    price_range: "Баа диапазону",
    brands: "Бренд",
    main_shop_page: "Дүкөндүн башкы бети",
    home: "Үй",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Урматтуу {user}, сиз бул өнүмдү сатып алдыңыз. Бул продукт жөнүндө эмне деп ойлойсуз?",
    notification: {
      title: "куттуктоо",
      message: "Сиздин комментарий жазылды.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Блог",
    add_new_blog: "Жаңы блог",
    popular: "Популярдуу",
    topics: "Темалар",
    suggestions: "Сунуштар",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Биз жөнүндө",
    terms: "Пайдалануу шарттары",
    privacy: "Купуялык саясаты",
    contact_us: "Биз менен байланыш",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Биз менен байланыш формасы",
    name: "аты",
    email: "Эл. почта",
    phone: "Телефон",
    message: "Кабар",
    notifications: {
      success: "Сиздин билдирүүңүз жөнөтүлдү.",
    },
    submitted_title: "Бизге кайрылганыңыз үчүн рахмат!",
    submitted_message:
      "Биз менен байланышканыңызга ыраазыбыз. Сиздин билдирүү кабыл алынды жана биздин команда учурда аны карап жатат. Биз мүмкүн болушунча тезирээк жооп беребиз жана ушул убакыттын ичинде чыдамкайлыгыңар үчүн рахмат. Сиздин кызыгууңуз жана пикириңиз биз үчүн маанилүү жана биз сизге эң жакшы колдоо көрсөтүүгө милдеттүүбүз.",
  },
  store_chat: {
    title: "Чат",
    open_chat: "Бизге жазыңыз",
    close: "Чатты жабуу",
    write: "Билдирүү жазыңыз",
    photo: "Сүрөт кошуу",
    photo_sign_in: "Сүрөт кошуу үчүн кириңиз",
    photo_invalid: "5 MB чейинки PNG, JPEG же WebP сүрөтүн тандаңыз.",
    photo_label: "Сүрөт",
    remove_photo: "Сүрөттү алып салуу",
    emoji: "Эмодзи",
    hello: "Саламатсызбы, {name},",
    hello_guest: "Саламатсызбы,",
    help: "кантип жардам бере алабыз?",
    open: "Азыр ачык",
    open_until: "Азыр ачык, жабылуу убактысы: {time}",
    closed: "Азыр жабык",
    closed_until: "Жабык, ачылышы: {time}",
    back_at: "Кайтабыз: {time}",
    day_time: "{day}, саат {time}",
    answer_minutes: "Адатта бир нече мүнөттө жооп беребиз",
    answer_hours: "Адатта бир саат ичинде жооп беребиз | Адатта {count} саат ичинде жооп беребиз",
    answer_days: "Адатта бир күн ичинде жооп беребиз | Адатта {count} күн ичинде жооп беребиз",
    answer_morning: "Эртең менен жооп беребиз",
    answer_open: "Кайра ачылганда жооп беребиз",
    team: "Бул жерде жооп берет: {names} | Бул жерде жооп беришет: {names}",
    answered: "{name} сизге жооп берди",
    typing: "Жазып жатат…",
    from: "{name}, {shop}",
    about: "Темасы: {name}",
    this_product: "Ушул товар",
    order: "Буйрутма {code}",
    quick: "Тез жооптор",
    conversations: "Сиздин баарлашуулар",
    sign_in: "Кирүү",
    sign_in_help: "Баарлашуу жана буйрутмаларыңызды көрүңүз",
    fresh: "Жаңы баарлашуу",
    start: "Жаңы баарлашуу баштоо",
    end: "Баарлашууну аяктоо",
    ended: "Баарлашуу аяктады: {day}",
    rate: "Кызматыбыз кандай болду?",
    rate_help: "Бааңызды {name} жана команда көрөт.",
    rate_help_team: "Бааңызды биздин команда көрөт.",
    thanks: "Рахмат!",
    rate_1: "Жаман",
    rate_2: "Начар",
    rate_3: "Орточо",
    rate_4: "Жакшы",
    rate_5: "Эң жакшы",
    where: "Жоопту кайда жөнөтөлү?",
    where_help: "Жообубуз ушул жерге жана электрондук почтага келет.",
    name: "Атыңыз",
    send_message: "Билдирүү жөнөтүү",
    sent_title: "Билдирүү жөнөтүлдү",
    away: "Азыр жабыкпыз. Жообубуз электрондук почтага да келет.",
    away_until: "Азыр жабыкпыз, ачылышы: {time}. Жообубуз электрондук почтага да келет.",
    sent: "Жөнөтүлдү",
    not_sent: "Жөнөтүлгөн жок",
    retry: "Кайра аракет кылуу",
    copy_code: "Кодду көчүрүү",
    off: "арзандатуу",
    use_in_cart: "Себетте колдонуу",
    used: "Себетиңизде колдонулду",
    cart_empty: "Адегенде себетке товар кошуңуз, анан бул кодду колдонуңуз.",
    from_price: "Кеминде {price}",
    up_to: "Эң көп {price}",
    until: "акыркы мөөнөтү: {date}",
    gift_card: "Белек картасы",
    gift_added: "Аккаунтуңузга кошулду",
    gift_cards: "Белек карталарымды көрүү",
    in_cart: "Себетиңизде",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Төлөмдү ырастоо",
      payment_success: "Төлөм бүттү.",
      buy_title: "Сатып алуу",
      pay_by_giftcards: "Буйрутмаңыз белек картасы менен төлөндү.",
      free_order: "Буйрутмаңыз бекер.",
      pay_by_cod: "Буйрутмаңыз жеткирүү боюнча накталай акча катары кошулду.",
      pay_by_dir:
        "Буйрутмаңыз ийгиликтүү кошулду. Эми сиз түз акча которуу жолу менен төлөп, андан кийин төлөм дүмүрчөгүн буйрутма бетине жүктөй аласыз.",
      pay_title: "Төлөм",
      qr_code_payment: "Төлөм QR кодунун дареги түзүлдү.",
      connecting_to_online_gateway: "Онлайн төлөм шлюзуна туташуу.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Башына чейин калды",
    title_between_start_end: "Аягына чейин калды",
    title_after_end: "Бүттү",
    title_no_start_end: "Убакытсыз!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Ар бир заказга бир белек ала аласыз.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Купон тандоо",
    coupon_code: "Арзандатуу коду",
    add_coupon: "Купон кошуу",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Авокадо формасы иштетилген эмес!",
    last_update: "Акыркы жаңыртуу:",
    step1:
      "1. Заказ кылгыңыз келген буюмдун атын жана чоо-жайын киргизип, Кошуу баскычын басыңыз.",
    title_plc: "Продукттун атын киргизиңиз.",
    description_plc: "Сизде көбүрөөк продукт сүрөттөмөлөрү барбы?",
    link_plc: "Сизде продуктка шилтеме барбы?",
    image: "Продукт сүрөтү",
    image_msg: "Керек болсо продуктунун сүрөтүн жөнөтө аласыз.",
    add_item: "Элемент кошуу",
    items_list: "Суралган буюмдардын тизмеси",
    currency_msg: "Бул буйруктун суммасын ушул валюта менен төлөшүңүз керек.",
    step2:
      "2. Керектүү нерселердин бардыгын кошкондон кийин, буйрутманы карап чыгуу өтүнүчүн чыкылдатыңыз. Бул этапта биз буйрутманы карап чыгып, сизге бааны билдиребиз. Бул шилтемени басуу менен сиз бааны жана төлөм шилтемесин көрө аласыз.",
    order_action: "Заказ регистрация",
    show_all: "Баарын көрсөтүү",
    show_accepted: "Ырасталган нерселерди көрсөтүү",
    last_orders: "Акыркы буйрутмаларыңыздын тизмеси",
    pending_status: "каралып жатат",
    check_now: "Тартипти текшерүү",
    add_new_order: "Жаңы заказ кылуу",
    pay_online: "Онлайн төлө",
    pricing_not_completed_message:
      "Буйрутмаңыз каралууда. Буйрутмаңыз жакында каралып, баасы коюлуп, буйрутманы төлөй аласыз.",

    select_address_message:
      "Сураныч, дарегиңизди киргизиңиз, андан кийин заказды тапшырсаңыз болот.",

    delete_item_dialog: {
      title: "Корзинага нерсени алып салыңыз",
      message: "Бул нерсени арабага жок кылгыңыз келеби?",
      action: "Ооба, жок кылуу",
    },

    notifications: {
      order_success: "Буйрутмаңыз ийгиликтүү жайгаштырылды.",
      delete_success: "Элемент жок кылынды.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Заказ түзүү",
    message:
      "Продукт кодун сканерлөө менен сатып алууну каалаган өнүмдөрдүн тизмесин түзүңүз.",

    currency_msg: "Сиз төлөгүңүз келген валюта.",
    order_action: "Төлөм",
    add_new_order: "Жаңы тартип",
    continue_order: "Заказды улантыңыз",

    delete_item_dialog: {
      title: "Корзинага нерсени алып салыңыз",
      message: "Бул нерсени арабага жок кылгыңыз келеби?",
      action: "Ооба, жок кылуу",
    },
    notifications: {
      order_success: "Буйрутмаңыз ийгиликтүү жайгаштырылды.",
      delete_success: "Элемент жок кылынды.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Төлөм дүмүрчөгүнүн сүрөтүн жүктөө.",
    upload_payment_receipt_done:
      "✔ Сиз квитанциянын сүрөтүн жүктөдүңүз, биздин жактырууну күтүңүз. Эгер өзгөртүү керек болсо, мурунку сүрөттү жаңысына алмаштыра аласыз.",
    public_form_title: "Акча которуу үчүн эсеп маалыматы",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Эмне кылуу тизмеси",
      message: "Жасагыңыз келген иштин аталыштарын тактаңыз жана ал канчалык деңгээлде алга жылгандыгын сатып алуучуга билдириңиз.",
    },
    booking: {
      title: "Брондоо / Брондоо",
      message: "Бул буйрутма белгиленген убакытта иштетилет, кардар каалаган мөөнөттү тандап алды, эгер сиз тандалган мөөнөттө кандайдыр бир өзгөртүүлөрдү киргизгиңиз келсе, кардарга кабарлаңыз.",

      selected_checkin: "Кардар тарабынан тандалган текшерүү",
      selected_checkout: "Кардар тарабынан тандалган текшерүү",
      change_days_question:
        "Сиз кардар тандаган күндөрү өзгөртүү керекпи?",
      show_calendar: "Заказдардын календарын көрсөтүү",
    },
    pricing: {
      title: "Баа коюу",
      message: "Бул кызмат үчүн сиз канча төлөйсүз?",
    },
    subscription: {
      title: "Жазылуу",
      message:
        "Бул кызматты күн сайын сатып алуу менен жазылуу мөөнөтүн тандай аласыз. Сиз буга чейин киргизген демейки маанилерди өзгөртүүнү кааласаңыз, сатып алуучуга кабарлаңыз.",
      duration: "Жазылуу мөөнөтү",
    },
    charge: {
      title: "Заряддоо",
      message:
        "Сиз бул нерсе үчүн төлөмдү белгиледиңиз. Сиз кардар сатып алган буюм үчүн төлөмдүн суммасын өзгөртө аласыз.",
      charge: "Заряддоо",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Кирүү мүмкүнчүлүгүн текшерүү күтүлүүдө...",
    no_access_message:
      "Тилекке каршы, биздин дүкөнгө кире албайсыз.<br/> Сураныч, биз менен байланышыңыз.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Тартип бөлүшүү",
    title: "Бул буйрукту башкалар менен бөлүшүңүз.",
    message:
      "Бул коопсуз шилтеме, аны билгендериңиз менен гана бөлүшүңүз. Бул шилтемеси бар ар бир адам буйрутмаңыздын көчүрмөсүн жасап, тандалган даректи көрө алат. Ал учурдагы арабаң тууралуу маалыматты камтыйт.",
    valid_period: "Бул шилтеме 48 сааттан кийин бүтөт.",
    import_order_action: "Импорттук заказ",
    retrieve_dialog_title: "Тышкы тартипти алуу",
    address_included: "Себет буюмдарын бөлүшүү + Дарек",
    address_excluded: "Себет буюмдарын гана бөлүшүңүз",
    shared_cart_title: "Сиз менен бөлүшүлгөн себет",
    shared_cart_help: "Бул товарларды карап чыгып, даяр болгондо себетиңизге кошуңуз.",
    shared_cart_quantity: "Саны: {count}",
    shared_cart_action: "Менин себетиме кошуу",
    shared_cart_added: "Товарлар себетиңизге кошулду",
    shared_cart_add_failed: "Товарларды кошуу мүмкүн болгон жок. Кайра аракет кылыңыз.",
    shared_cart_unavailable: "Бул себеттин шилтемеси жеткиликсиз. Дүкөндөн жаңы шилтеме жөнөтүүсүн сураныңыз.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Баалар",
    inventory: "Инвентаризация",
    discount: "Арзандатуу",
  },

  rating: {
    product_rating_message:
      "Бул продукт 5 жылдыздын ичинен {rate} рейтингине ээ жана {rate_count} адам тарабынан бааланган.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Изилдөө!",
      same_tags_subtitle: "Көбүрөөк окшош нерселерди табыңыз.",
      same_category_subtitle: "Бул категориядагы эң сонун нерселерди табыңыз.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product} менен бирге буйрутма бериңиз",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "{vendor} дүкөнүн көрүү",
  },

  login: {
    welcome: "Кош келиңиз",
  },


};
