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
    buy_in_store: "Дүкеннен сатып алу",
    buy_handoff: "Сатып алуды аяқтау үшін дүкенге өтіңіз.",
    open_image: "Тауар суретін ашу",
    select_media: "{number}-медианы таңдау",
    previous_media: "Алдыңғы медиа",
    next_media: "Келесі медиа",
    price_unavailable: "Баға қолжетімсіз",
    price_unavailable_help: "Бұл таңдаудың бағасы қолжетімсіз. Ағымдағы бағаны білу үшін дүкенді ашыңыз.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Өте кедей", "Кедей", "Қалыпты", "Жақсы", "Өте жақсы"],

  /** @see SFooterSection **/
  footer: {
    map: "Карта",
    email: "Электрондық пошта",
    phone: "Телефон",
    address: "Мекенжай",

    copyright:
      "Мазмұнды тек коммерциялық емес мақсаттарда және дереккөзге сілтеме жасау арқылы пайдалану ({shop_title} сілтемесі). Барлық құқықтар {shop_title} үшін қорғалған.",
    powered_by: "Көмегімен",
    privacy: "Құпиялылық саясаты",
    term_of_use: "Қолдану ережелері",
    shop_app_setting: "Дүкен параметрі және GDPR",

    dialog_setting: {
      title: "Дүкен қолданбаларының параметрі",
      app_list: "Қолданбалар тізімі",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Сатылған",
    review_unit: "Қарау",
    not_original: "Түпнұсқа емес",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Сүзгі",
    native: {
      title: "Қолданбаға кіру",
      message:
        "Бұл қолданба дүкен тіркелгі ақпаратына кіруді қажет етеді. Бұған аты-жөні, байланыс нөмірі, мекен-жайы, электрондық поштасы, тапсырыстар тарихы, осы дүкенге тапсырыс беру және пікірлерді жариялау кіреді.",
      message_bold:
        "Бұл дүкенге кіру үшін ресми дүкен қолданбасын пайдалануды ұмытпаңыз.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Бойынша сұрыптау",
    title_small: "Бойынша сұрыптау..",
    nothing: "Ештеңе",
    most_views: "Ең көп көру",
    most_likes: "Ең танымал",
    most_recent: "Ең жаңасы",
    most_sell: "Бестселлер",
    cheapest: "Ең арзан",
    most_expensive: "Ең қымбат",
    only_available: "Қол жетімді",
    view_mode: {
      normal: "Қалыпты",
      grid: "Тор",
      list: "Тізім",
      insta: "Insta стилі",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Жалған",
    action: "Аукцион",
    compare_limit: "10 элемент шектеуі",
    compare_add: "Салыстыруға қосыңыз",
    compare_be_in_list: "Салыстыру тізімінде",

    type: "Түр",
    brand: "Бренд",
    category: "Санат",
    discount: "Жеңілдік",
    track_price: "Бағаны қадағалау",
    waiting_for_auction: "Аукционды күтіп жүрсіз бе?",
    inform_auction: "Аукцион туралы айтып беріңізші",
    return_in_days: "{days} күн кепілдік қайтару",
    support24h7: "Қолдау 24 сағат 7 күн",
    support_normal: "Жұмыс уақытын қолдау",
    original_guarantee: "Түпнұсқа кепілдік",
    cod_payment: "Жеткізу кезінде қолма-қол ақшаны қолдау",

    pros: "Артықшылықтары",
    cons: "Кемшіліктері",

    external_link: "Ары қарай оқу",
    notifications: {
      congratulation: "Құттықтаймыз",
      waiting_list_add_success:
        "Бұл өнім аукционға қойылған кезде сізге хабарлаймыз.",
      waiting_list_delete_success: "Сіз аукциондағы күту тізімінен шықтыңыз.",
    },

    offer_message: "{min_quantity} сатып алыңыз. Осы тауарларға {percent}% жеңілдік алыңыз",
    up_to: "Тапсырыс үшін {per_order}x дейін",
    get_free: "ТЕГІН АЛУ",
    get_off: "{percent}% ЖЕҢІЛДІКТІ АЛУ",
    select_a_vendor_message: "Сатушыны таңдаңыз.",
    product_description_header: "{product} таныстыру",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Төленетін мөлшер · {count} {unit}",
    estimated_total: "Болжамды жалпы сома",
    enter_area: "Ені мен ұзындығын енгізіңіз",
    enter_volume: "Енін, ұзындығын және биіктігін енгізіңіз",
    check_dimensions: "Белгіленген өлшемдерді тексеріңіз",
    minimum_size: "Ең аз төленетін мөлшер · {count} {unit}",
    invalid_dimension: "{range} {unit} енгізіңіз",
    min_dimension: "Кемінде {min} {unit}",
    max_dimension: "Көп дегенде {max} {unit}",
    size_unavailable: "Бұл өлшем қолжетімді мөлшерден тыс. Өлшемдерді тексеріңіз.",
    update_size: "Себеттегі өлшемді жаңарту",
    waiting_for_availability: "Қолжетімділік күтілуде",
    inform_me_when_available: "Осыны күтіп жүрсіз бе?",
    pay_buy: "Төлеу және сатып алу",
    quantity: "Санау",
    quantity_in_basket: "Себеттегі заттар",
    count_unit: "x",
    remove: "Жою",
    add_to_basket: "Себетке қосу",
    buy: "Сатып алу",
    subscribe_now: "Қазір жазылыңыз",
    unsubscribe: "Жазылымнан бас тарту",
    select_a_subscription_plan: "Алдымен жоспарды таңдаңыз!",
    manage_subscriptions: "Жазылымдарды басқару",
    notifications: {
      inform_add_success: "Ол қолжетімді болғанда сізге хабарлаймыз.",
      inform_remove_success: "Сіз күту тізімінен жойылдыңыз.",
    },
    zip_pin_input: "Пошта индексі / PIN",
    zip_pin_not_available_msg: "Бұл жерде қолжетімді емес!",
    zip_pin_placeholder: "Пошта индексі/PIN кодын таңдаңыз...",
    sales_location: "Қай жерден сатып аласыз?",
    sales_location_country: "Ел",
    sales_location_state: "Облыс немесе аймақ",
    sales_location_postal: "Пошта индексі",
    sales_location_use: "Осы орынды пайдалану",
    sales_location_saved: "Орын таңдалды",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Қарау",
    spec: "спец",
    comments: "Пікірлер",
    price: "Бағасы",
    rate: "Бағалау",
    comment: "Пікір",
    warranty: "Кепілдік",
    return_policy: "ТАУАРДЫ ҚАЙТАРУ ШАРТТАРЫ",
    guide: "Гид",
    shipping: "Жүк тасу",
    related_products_title: "Қосымша тауарлар",
    related_categories_title: "Жинақтарда ашыңыз",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Тапсырыстар тарихы",
      profile: "Менің профилім",
      favorites: "Таңдаулы заттар",
      gift_cards: "Сыйлық карталары",
      return_requests: "Қайтарылған тапсырыстар",
      basket: "Кәрзеңке",
    },
    user_menu: {
      my_shops: "Менің дүкендерім",
      go_to_admin: "{shop_name} басқару",
      exit_from: "Шығу {shop_name}",
      logout_failed: "Шығу мүмкін болмады. Қайталап көріңіз.",
      chips: "{chips} Чипсы",
    },
    login_to_shop: "Дүкенге кіріңіз",
    login_to_shop_short: "кіру",
    item_in_basket_message: "{count} Бұл зат себетіңізде.",
    search_title: "{shop_name} дүкенінен іздеу",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Арба",
    basket_is_empty: "Сіздің арбаңыз бос.",
    total_price: "Барлығы",
    view_basket: "Сіздің арбаңыз",
    more: "Көбірек ...",
    accept_and_pay: "Шығу",
    items: "Элемент(тер)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Қабылданбады",
    table: {
      code: "Тапсырыс коды",
      reserved: "Күн",
      delivery_state: "Жеткізу күйі",
      price: "Жалпы баға",
      status: "Төлем күйі",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Тапсырыс коды",
      items: "Элементтер",
      reserved: "Күн",
      delivery_state: "Соңғы күй",
      price: "Жалпы баға",
      status: "Төлем күйі",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Сыйлық картасы",
      comments: "Пікірлер",
      favorites: "Таңдаулылар",
      return_requests: "Қайтарады",
      addresses: "Мекенжайлар",
      profile: "профиль",
      orders: "Тапсырыстар",
      wallets: "Әмияндар",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Менің әмияндарым",
    subtitle: "Егер сіз талаптарға сай болсаңыз және кэшбэк бағдарламасы белсенді болса, тапсырысыңыздың бір бөлігі әмияныңызға аударылады. Бұл қаражатты келесі сатып алуда пайдалана аласыз."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Менің әмиянымның балансы',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Тапсырыс",

    hero: {
      placed: "Рәсімделді: {date}",
      items: "{count} тауар | {count} тауар",
      track: "Сәлемдемені бақылау",
      cancel_countdown: "Бұл тапсырыстың күші жойылғанға дейін қалған уақыт:",
      pay: { title: "Төлемді аяқтаңыз", lead: "Тапсырысыңыз сақталды. Қазір төлеңіз, біз оны сатушыға жібереміз." },
      review: { title: "Тапсырыс қабылданды", lead: "Сатушы тапсырысыңызды қарап жатыр және жақын арада растайды." },
      confirmed: { title: "Тапсырыс расталды", lead: "Сатушы тапсырысыңызды растады және оны дайындауды бастайды." },
      preparing: { title: "Тапсырысыңыз дайындалуда", lead: "Сатушы тапсырысыңызды дайындап жатыр." },
      sent: { title: "Сізге жолда", lead: "Тапсырысыңыз жөнелтілді. Оны төмендегі бақылау мәліметтері арқылы қадағалаңыз." },
      pickup: { title: "Алып кетуге дайын", lead: "Тапсырысыңыз беру пунктінде сізді күтіп тұр." },
      pickup_action: "Алып кету мәліметтері",
      delivered: {
        title: "Жеткізілді",
        lead: "Тапсырысыңыз аяқталды. Сатып алғаныңыз үшін рақмет.",
        lead_dated: "Тапсырысыңыздың жеткізілген күні: {date}.",
        lead_return: "Талапқа сай тауарларды қайтарудың соңғы күні: {date}.",
      },
      cancelled: { title: "Тапсырыстың күші жойылды", lead: "Бұл тапсырыстың күші жойылды." },
    },

    credit_notes: {
      title: "Кредиттік ноталар",
      invoice: "Бастапқы шот-фактура",
      issued: "Берілді: {date}",
      full: "Толық қайтарым",
      partial: "Ішінара қайтарым",
      preview: "PDF көру",
      preview_named: "{number} кредиттік нотасының PDF файлын көру",
      download: "PDF жүктеп алу",
      download_named: "{number} кредиттік нотасының PDF файлын жүктеп алу",
      unavailable: "Кредиттік ноталарды жүктеу мүмкін болмады.",
      denied: "Тапсырысқа осы кіру құқығымен кредиттік ноталар қолжетімсіз.",
      pdf_unavailable: "Бұл PDF файлын ашу мүмкін болмады. Қайталап көріңіз.",
      retry: "Қайталау",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Төлем",
      payment_waiting: "Төлем күтілуде",
      payment_completed: "Ақылы",
      table: {
        title: "Тақырып",
        amount: "Сома",
        description: "Сипаттама",
      },
      total_payment: "Төленген сома",
      discount: "Жеңілдік",
      discount_code: "Жеңілдік коды",
      delivery_fee: "Жеткізу құны",
      delivery_fee_after: "Жеткізу төлемі жоқ",

      total_price: "Заттардың жалпы бағасы",
      total_items_discount: "Заттарға жеңілдік",
      total_price_after_offers: "Ұсыныстарды қолданғаннан кейін барлығы",
      total_order_price_before_tax: "Салық салуға дейінгі жалпы баға",

      buyer_payment: "Сатып алушының төлем сомасы",

      payment_is_in_require_capture_message:
        "Төлеміңізді алдық, бірақ ол әлі түпкілікті ұсталған жоқ.",
      settle_the_earlier_bill_first: "Алдымен бұрынғы шотты төлеңіз!",
      total: "Барлығы",
      invoice_pdf: "Шот-фактураны жүктеп алу (PDF)",
      details: "Төлем мәліметтері",
      subscribed: "Жазылым белсенді",
      unsubscribed: "Жазылымның күші жойылды",
      not_paid_yet: "Әлі төленбеген",
      cash_review_pending: "Қолма-қол төлем тексеріліп жатыр",
      by_subscription: "Жазылым арқылы",
      portal: "Жазылымды басқару",
      portal_note: "Төлем тарихы, ағымдағы жоспарлар және сақталған төлем әдістері.",
    },
    billing: {
      title: "Шот деректері",
      tax_id: "Салық нөмірі",
    },
    chat: {
      empty: "Бұл тапсырыс бойынша сұрағыңыз бар ма? Сатушыға осы жерден жазыңыз.",
      placeholder: "Сатушыға хабарлама жазыңыз",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Клиент келмеді",
      your_timezone: "Сіздің уақыт белдеуіңіз",
      provider_time: "Қызмет көрсетушінің уақыты",
      add_to_calendar: "Күнтізбеге қосу",
      appointment_reminder: "Кездесуден бір сағат бұрын маған электрондық хат жіберіңіз",
      title: "Қызмет барысы",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Қайтару сұраулары",
    },
    files: {
      scan_note: "Жүктелген файлдарды ашпас бұрын антивируспен тексеріңіз.",
      count: "{count} файл | {count} файл",
      contact: "Дүкенге хабарласу",
      paused: "Жүктеп алу тоқтатылды.",
      paused_until: "Жүктеп алу {date} күніне дейін тоқтатылды.",
      paused_note: "Файлыңыз сақтаулы, тапсырысыңыз есептік жазбаңызда қалады. Дүкенге хабарласыңыз.",
      paused_until_note: "Дүкеннің жүктеу лимиті әзірге таусылды. Файлыңыз сақтаулы, тапсырысыңыз есептік жазбаңызда қалады. Файл ертерек керек болса, дүкенге хабарласыңыз.",
      paused_list_note: "Файл ертерек керек болса, дүкенге хабарласыңыз.",
      gone: "Бұл файл енді қолжетімді емес.",
      gone_note: "Дүкенге хабарласыңыз. Тапсырысыңыз бен түбіртегі есептік жазбаңызда қалады.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Тапсырыстан бас тарту",
      withdrawn: "Бұл тапсырыстан бас тартылды.",
      until: "Бұл тапсырыстан бас тартудың соңғы күні: {date}.",
      expired: "Бұл тапсырыстан бас тарту мерзімі өтіп кетті.",
      expired_on: "Бұл тапсырыстан бас тарту мерзімі аяқталды: {date}.",
      no_auto_refund:
        "Бұл төлем әдісі үшін ақшаны автоматты түрде қайтаруға қолдау көрсетілмейді. Сатушыға хабарласыңыз.",
      action: "Тапсырыстан бас тарту",
      confirm_title: "Тапсырыстан бас тартуды растау",
      confirm_message:
        "Бұл әрекет төленген соманы толық әрі автоматты түрде қайтаруды сұрайды. Тапсырыс әлі жөнелтілмеген болса, оның күші автоматты түрде жойылады.",
      confirm_check:
        "Осы тапсырыстан бас тартып, ақшаны толық қайтаруды сұрайтынымды растаймын.",
      confirm_action: "Бас тартуды растау",
      submitted: "Тапсырыстан бас тарту туралы өтініш жіберілді.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Жеткізу",
      subtitle: "Сатып алушы туралы ақпарат",
      confirm_received_action: "Өнімді қабылдауды растаңыз",
      confirm_received_info:
        "Тапсырысты алсаңыз, растау түймесін басыңыз. Қажет болса, растауды алсаңыз, жолдаманы жібере аласыз.",
      confirm_title: "Тапсырысыңызды алдыңыз ба?",
      confirm_pickup_title: "Тапсырысыңызды алып кеттіңіз бе?",
      confirm_auto: "Әйтпесе ол {when} автоматты түрде аяқталады.",
      Recipient: "Алушы",
      bill: "Шот-фактура",
      name: "Аты",
      tel: "Телефон",
      email: "Электрондық пошта",
      country: "Ел",
      state: "Мемлекет",
      city: "Қала",
      address: "Мекенжай",
      building_no: "Ғимарат нөмірі",
      unit_no: "Бірлік нөмірі",
      postal_code: "Пошта индексі",
      description: "Сипаттама",
      order_delivered: "Тапсырыс жеткізілді.",
      delivery_time: "Жеткізілім мерзімі",
      tracking_code: "Бақылау коды",
      tracking_url: "Бақылау URL мекенжайы",
      copy: "Көшіру",
      copied: "Көшірілді",
      track_carrier: "Тасымалдаушы сайтында бақылау",
      delivered_on: "Жеткізілді: {date}.",
      picked_up_on: "Алып кетілді: {date}.",
      cancelled_before_ship:
        "Бұл тапсырыстың күші жөнелтілмей тұрып жойылды. Ештеңе жеткізілмейді.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Жөнелтілім барысы",
        pickup_title: "Алып кету барысы",
        carrier: "Тасымалдаушы",
        service: "Жеткізу қызметі",
        courier: "Дүкен курьері",
        store: "Дүкеннің өз жеткізуі",
        call_courier: "Курьерге қоңырау шалу",
        waiting: "Тапсырыс жөнелтілгеннен кейін бақылау мәліметтері осы жерде көрсетіледі.",
        waiting_pickup:
          "Тапсырысыңыз алып кетуге дайын болғанда, мұны осы жерден көресіз.",
        placed: "Тапсырыс рәсімделді",
        scheduled: "Тасымалдаушының алып кетуі жоспарланды",
        sent_service: "{carrier} қызметіне тапсырылды",
        sent_courier: "Курьерге тапсырылды",
        sent_store: "Жөнелткен: {seller}",
        ready: "Алып кетуге дайын",
        ready_note: "Тапсырысыңыз беру пунктінде сізді күтіп тұр.",
        transit: "Жолда",
        transit_service:
          "{carrier} сәлемдемеңізді жеткізіп келеді. Тасымалдаушының жаңа белгілері осы жерде көрсетіледі.",
        transit_courier: "{carrier} тапсырысыңызбен жолда.",
        transit_store:
          "{seller} бұл тапсырысты өзі жеткізеді. Бұл әдісте тікелей бақылау жоқ.",
        scan: "Тасымалдаушы жаңартуы",
        cod_paid: "Төлем жеткізу кезінде алынды",
        delivered: "Жеткізілді",
        delivered_note: "Алушыға тапсырылды",
        picked_up: "Алып кетілді",
        picked_up_note: "Беру пунктінен алынды",
        returned: "Сатушыға қайтарылды",
        returned_note: "Сәлемдеме кері жіберілді және сізге жетпеді.",
        canceled: "Жөнелтілімнің күші жойылды",
        canceled_note: "Сатушы немесе тасымалдаушы бұл жөнелтілімнің күшін жойды.",
        next_delivery: "Жеткізу",
        next_pickup: "Алып кету",
      },

      notifications: {
        confirm_delivery: "Тапсырысыңыз расталды.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Тауардың түпнұсқалығына кепілдік",
      return: "Қайту",
      return_item: "Тауарды қайтару",
      customized: "Жекелендірілген",
      waiting_confirm: "Сатушының осы тауарды растауы күтілуде",
      returnable_until: "Қайтарудың соңғы күні: {date}",
      return_requested: "Қайтару сұралды",
      view_request: "Сұрауды көру",
      table: {
        product: "Өнім атауы",
        count: "Санау",
        unit_price: "Тауар өлшемінің бағасы",
        total_price: "Жалпы баға",
        discount: "Жеңілдік",
        final_price: "Соңғы баға",
        returned: "Қайтарылды",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Қайту",
    count_input: "Қайтарылған элементтердің саны",
    count_input_message: "Сіз қанша затты қайтарасыз?",
    reason_input: "Қайтару себебі",
    reason_input_message: "Бұл элементті қайтару себебін таңдаңыз.",
    note_input: "Сипаттама",
    note_input_hint: "Қайтару себебін сипаттаңыз ..",
    note_input_message:
      "Қажет болса, бұл элементті қайтару себебін сипаттаңыз.",
    media_message:
      "Өнім күйі туралы ақпаратқа жақсырақ қолдау алу үшін өнімнің суретін, аудиосын немесе бейнесін осы жерге жүктеп салуға болады. Файлды таңдау автоматты түрде жіберіледі және расталады.",
    video: "Бейне",
    voice: "Дауыс",
    add_action: "Қайтару сұрауын жіберу",
    notifications: "Қайтару сұрауыңыз сәтті тіркелді.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Тапсырыс",
    info: {
      title: "Сатып алынған виртуалды өнім",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Менің жеке ақпаратым",
    name: "Аты",
    email: "Электрондық пошта",
    tel: "Тел",
    identity: "Аутентификация",
    success_kyc: "Тексерілген KYC",
    no_kyc: "KYC жоқ",
    club: "Пайдаланушы деңгейі",
    subscription: "Жаңалықтарға жазылу",
    leave_shop: "Бұл дүкеннен шығып, барлық тұтынушылар деңгейін алып тастаңыз",
    leave_shop_action: "Дүкеннен шығыңыз",
    edit_personal_info: "Жеке ақпаратты өңдеу",
    leave_dialog: {
      title: "Дүкеннен шығыңыз",
      message:
        "Бұл дүкенге жазылудан бас тартсаңыз, тапсырыс ақпаратыңыз бен жазбаларыңыз жойылмайды.",
      action: "Кетіңіз",
    },
    notifications: {
      leave_success: "Дүкеннен шығыңыз",
    },
    club_table: {
      discount: "Жеңілдік",
      limit: "Шектеу",
      currency: "Валюта",
      free_shipping: "Тегін жеткізілім",
    },

    my_profile: {
      title: "Менің профилім",
      subtitle: "Бұл дүкенге арналған менің клиенттік профилім туралы ақпарат.",
      edit_action: "Профильді өңдеу"
    },
    subscribe_status: {
      subscribed: "Мен соңғы жаңалықтар мен акцияларды электрондық пошта арқылы алуға жазылғанмын.",
      unsubscribed: "Мен жаңалықтар немесе акцияларды электрондық пошта арқылы алуға жазылмағанмын."
    },
    my_club: {
      subtitle: "Менің клуб деңгейім және оның артықшылықтары."
    },
    kyc: {
      subtitle: "Бұл менің жаһандық сәйкестендіру ақпаратым."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Брондау үшін алдын ала төлем",
    deposit_preview: {
      now: "Қазір алдын ала төлеу",
      confirms: "Сатушы растайды",
      manual: "Ақша автоматты түрде алынбайды",
      later: "Расталғаннан кейін төлеңіз",
      note: "Алдын ала төлем жалпы сомадан шегеріледі. Қалған соманы тапсырыс бетінен төлеңіз.",
      refunds: "Алдын ала төлемді қайтару",
      rate: "Алдын ала төлемнің {percent}%-ы",
      kept: "Сатушыда қалады",
    },
    service_balance: "Сатушы растағаннан кейінгі қалдық",
    service_cancel_refund: "Бас тартқандағы қайтарым",
    service_no_show_refund: "Келмегендегі қайтарым",
    service_other_refund: "Қалған төлемдер толық қайтарылады.",
    service_deposit_separate: "Алдын ала төлемді қажет ететін қызметтерге бөлек тапсырыс беріңіз.",
    vendor_service_contact_notice: "Осы тапсырысты орындайтын сатушылар электрондық пошта мекенжайыңызды және енгізген атыңызды немесе телефон нөміріңізді көре алады.",
    order_summary: "Тапсырыс қорытындысы",
    bill_unavailable: "Жалпы соманы есептей алмадық.",
    retry_bill: "Қайталап көру",
    title: "Кәрзеңке",
    total_price: "Жалпы сома",
    shipping: "Жеткізу құны",
    free_shipping: "Тегін жеткізілім",
    shipping_not_pay: "Қосылмаған",
    total_discount: "Жалпы жеңілдік",
    customer_club: "Клиенттер клубының мүшесі",
    customer_club_discount: "Мүшелік жеңілдік",
    final_price: "Соңғы төлем",
    lead_time: "Дайындық уақыты",
    lead_time_unit: "Сағат",
    receive_time: "Таңдаулы жеткізу уақыты",
    select_time: "Жеткізу уақытын таңдаңыз",
    no_select_time: "Мүмкіндігінше тезірек",
    transportation_type: "Жеткізу түрі",
    days_input: "Жеткізу күндері",
    days_input_label: "Күндер",
    days_input_no_data: "Кем дегенде бір күнді таңдаңыз",
    time_input: "Жеткізілім мерзімі",
    time_input_label: "Жеткізу уақыты",
    time_input_label_no_data: "Кем дегенде бір уақыт аралығын таңдаңыз",
    support_cod: "Жеткізу кезіндегі қолма-қол ақша",
    not_support_cod: "Жергілікті жерде төлеу мүмкін емес!",
    final_confirm_action: "Соңғы тапсырысты растау",
    pay_and_complete_action: "Қазір төлеңіз",
    pre_confirm_service: "Өтінім жіберу",
    cross_selling_discount: "Коллекцияға жеңілдік",

    errors: {
      no_address: "Тапсырысыңыз жөнелтілетін мекенжайды таңдаңыз.",
      no_phone: "Тауарларды қабылдауды үйлестіру үшін байланыс нөмірін енгізіңіз.",
      select_billing_country: "Төлем елін таңдаңыз",
      select_billing_state: "Салық аймағыңызды таңдаңыз",
    },
    same_billing_address: "Төлем ақпараты алушы туралы ақпаратпен бірдей",
    invoice_recipient: "Шот алушы",
    same_billing_address_desc:
      "Төлем мекенжайы жеткізу мекенжайымен бірдей.",
    custom_billing_info: "Төлем туралы әртүрлі ақпарат",
    custom_billing_info_desc:
      "САЛЫҚ нөмірін енгізіп, шот жіберу үшін басқа мекенжай орнатуға болады.",
    basket_empty: "Себет бос",
    browse_products: "Сатып алуды жалғастыру",
    extra_shipping_count: "Сіз {count} пакет аласыз.",
    select_location_error:
      "Картадан жөнелтілімді қабылдау орнын тауып, картаның ортасындағы индикаторды басып, алушының нақты мекенжайын анықтаңыз.",

    billing_business_desc: "Бұл САЛЫҚ нөмірі бар бизнес шоты.",
    billing_personal_desc: "Бұл жеке шот.",
    business_vat: {
      enter_details: "Шот деректерін енгізіңіз",
      street_address: "Көше мекенжайы",
      number_hint: "ЕО ҚҚС тексеруі үшін ел префиксін қосыңыз.",
      verification_details:
        "Тексеру кезінде ҚҚС нөміріңіз бен компания деректері ЕО ҚҚС ақпарат алмасу жүйесіне (VIES) жіберіледі.",
      verify: "ҚҚС нөмірін тексеру",
      complete_details: "Тексеру үшін компанияның тіркелген атауын және толық шот мекенжайын енгізіңіз.",
      verified: "ҚҚС нөмірі мен компания деректері расталды. Бұл тапсырысқа стандартты салық ережелері қолданылады.",
      reverse_charge: "ҚҚС расталды. Бұл тапсырыстағы талапқа сай тауарларға ҚҚС-ты кері есептеу қолданылады.",
      invalid: "ҚҚС нөмірін растау мүмкін болмады. Нөмір мен елді тексеріңіз. Стандартты салық ережелері қолданылады.",
      unavailable: "ҚҚС тексеруі уақытша қолжетімсіз. Стандартты салық ережелері қолданылады.",
      identity_unconfirmed: "VIES бұл компания деректерін растай алмады. Тіркелген атау мен мекенжайды тексеріңіз. Стандартты салық ережелері қолданылады.",
      not_eligible: "Бұл тапсырыс ЕО ҚҚС тексеруіне жатпайды. Стандартты салық ережелері қолданылады.",
      save_failed: "Шот деректеріндегі өзгерістер сақталмады.",
      retry_save: "Қайта сақтау",
    },
    removed_items: {
      title: "Бұл тапсырысқа кірмейді",
      hint: "Себетіңіздегі қалған тауарларды бәрібір сатып ала аласыз. Орналасқан жеріңіз немесе мекенжайыңыз қате болса, түзетіңіз, сонда тауар себетке қайта оралады.",
    },

    no_billing_title: "Есепшот жоқ",
    no_billing_desc: "Төлем мекенжайын бос қалдырыңыз.",

    can_pay_cod_message:"Бұл тапсырыс үшін жеткізу кезінде қолма-қол төлей аласыз.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Сағат",
    count_input: "Санау",
    edit_add_ons: "Қосымшаларды өңдеу",

    price_changed: "Бағасы өзгерді. жаңа баға:",
    offer: "{count}x тауарды {percent}% жеңілдікпен алыңыз",
    offer_free: "{count}x тегін алыңыз",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Менің мекенжайларым",
    subtitle:"Сақталған мекенжайларыңызды осы жерден қарап, жаңасын оңай қосыңыз.",
    new_action: "Жаңа мекенжай",
    receiver: "Алушы",
    address: "Мекенжай",
    building_no: "нөмір",
    building_unit: "бірлік",
    postcode: "Пошта индексі",
    tel: "Тел",
    description: "Ескерту",

    map: {
      title: "Менің мекенжайларым",
      confirm: "Мекенжайды тіркеу",
      address_type: "Мекенжай",
      receptor_type: "Алушы",
    },
    add_dialog: {
      title: "Жаңа мекенжай атауы",
      message: "Жаңа мекенжайға тақырып енгізіңіз.",
      address_name_input: "Мекенжай (міндетті)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Қайтару сұраулары",
    subtitle:"Қайтару сұрауларыңызды осы жерден көріңіз. Қайтару саясаты бар тауарлар үшін қайтару сұрауын тапсырыс бетінде жібере аласыз.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Қалаулар тізімі",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Менің пікірлерім",
    first_post: "Бірінші пост",
    last_edit: "Соңғы өңдеу",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Менің сыйлық карталарым",
    add_action: "Картаны қосыңыз",
    add_card_dialog: {
      title: "Сыйлық картасын қосыңыз",
      message:
        "Карта нөмірін және қауіпсіздік кодын енгізіңіз. Тіркелгіңізге сыйлық картасы қосылады.",
      card_number_input: "Карточка нөмірі",
      info: "Ескертпе: Дүкеннен сатып алу кезінде сізге сыйлық карталарымен төлеу опциясы көрсетіледі. Бұл опцияны таңдау арқылы толтыру теңгерімінің сомасы тапсырыс сомасынан шегеріледі.",
      add_action: "Картаны тіркеу",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Өнімді салыстыру",
    action_button: "Салыстыру",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Салыстыру тізіміне ешбір өнім қосылмаған.",
      price: "Бағасы",
      type: "Түр",
      brand: "Бренд",
      warranty: "Кепілдік",
      variants_comparison: "Өнім нұсқаларын салыстырыңыз",
      spec: "Техникалық сипаттамалар",
      pros: "Артықшылықтары",
      cons: "Кемшіліктері",
      user_review: "Пайдаланушы пікірлері",
      rating: "Рейтинг",
      rating_count: "Пікірлер саны",
      info: "Сіз бұл өнімді салыстыру кестесін достарыңызбен келесі сілтемені жіберу арқылы бөлісе аласыз немесе осы сілтемені сақтау арқылы оған кейінірек қол жеткізе аласыз.",
      copy_action: "Салыстыру сілтемесін көшіріңіз",
      check_list: ["Иә", "Бар"],
      cross_list: ["Жоқ", "Болмады"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Тек түпнұсқалар",
    only_has_discount: "Тек жеңілдікпен",
    price_range: "Баға диапазоны",
    brands: "Бренд",
    main_shop_page: "Негізгі бетті сақтау",
    home: "Үй",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Құрметті {user}, сіз бұл өнімді сатып алдыңыз. Бұл өнім туралы не ойлайсыз?",
    notification: {
      title: "Құттықтаймыз",
      message: "Пікіріңіз жазылды.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Блог",
    add_new_blog: "Жаңа блог",
    popular: "Танымал",
    topics: "Тақырыптар",
    suggestions: "Ұсыныстар",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Біз туралы",
    terms: "Қолдану ережелері",
    privacy: "Құпиялылық саясаты",
    contact_us: "Бізбен хабарласыңы",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Бізбен байланыс формасы",
    name: "Аты",
    email: "Электрондық пошта",
    phone: "Телефон",
    message: "Хабар",
    notifications: {
      success: "Сіздің хабарламаңыз жіберілді.",
    },
    submitted_title: "Бізге хабарласқаныңыз үшін рахмет!",
    submitted_message:
      "Бізбен байланысқан уақытыңызды бағалаймыз. Сіздің хабарламаңыз алынды және біздің топ қазір оны қарап жатыр. Біз мүмкіндігінше тезірек жауап береміз және осы уақыт ішінде шыдамдылық танытқаныңыз үшін алғыс айтамыз. Сіздің қызығушылығыңыз бен пікіріңіз біз үшін маңызды және біз сізге барынша қолдау көрсетуге дайынбыз.",
  },
  store_chat: {
    title: "Чат",
    open_chat: "Бізге жазыңыз",
    close: "Чатты жабу",
    write: "Хабарлама жазыңыз",
    photo: "Фото қосу",
    photo_sign_in: "Фото қосу үшін кіріңіз",
    photo_invalid: "5 MB-тан аспайтын PNG, JPEG немесе WebP фотосын таңдаңыз.",
    photo_label: "Фото",
    remove_photo: "Фотоны алып тастау",
    emoji: "Эмодзи",
    hello: "Сәлеметсіз бе, {name},",
    hello_guest: "Сәлеметсіз бе,",
    help: "қалай көмектесе аламыз?",
    open: "Қазір ашық",
    open_until: "Қазір ашық, жабылу уақыты: {time}",
    closed: "Қазір жабық",
    closed_until: "Жабық, ашылуы: {time}",
    back_at: "Ораламыз: {time}",
    day_time: "{day}, сағат {time}",
    answer_minutes: "Әдетте бірнеше минутта жауап береміз",
    answer_hours: "Әдетте бір сағат ішінде жауап береміз | Әдетте {count} сағат ішінде жауап береміз",
    answer_days: "Әдетте бір күн ішінде жауап береміз | Әдетте {count} күн ішінде жауап береміз",
    answer_morning: "Таңертең жауап береміз",
    answer_open: "Қайта ашылғанда жауап береміз",
    team: "Мұнда жауап береді: {names} | Мұнда жауап береді: {names}",
    answered: "{name} сізге жауап берді",
    typing: "Жазып жатыр…",
    from: "{name}, {shop}",
    about: "Тақырып: {name}",
    this_product: "Осы тауар",
    order: "Тапсырыс {code}",
    quick: "Жылдам жауаптар",
    conversations: "Сіздің сұхбаттарыңыз",
    sign_in: "Кіру",
    sign_in_help: "Сұхбаттар мен тапсырыстарыңызды көріңіз",
    fresh: "Жаңа сұхбат",
    start: "Жаңа сұхбат бастау",
    end: "Сұхбатты аяқтау",
    ended: "Сұхбат аяқталды: {day}",
    rate: "Қызметіміз қалай болды?",
    rate_help: "Бағаңызды {name} және команда көреді.",
    rate_help_team: "Бағаңызды біздің команда көреді.",
    thanks: "Рахмет!",
    rate_1: "Нашар",
    rate_2: "Әлсіз",
    rate_3: "Орташа",
    rate_4: "Жақсы",
    rate_5: "Тамаша",
    where: "Жауапты қайда жіберейік?",
    where_help: "Жауабымыз осында және электрондық поштаға келеді.",
    name: "Атыңыз",
    send_message: "Хабарлама жіберу",
    sent_title: "Хабарлама жіберілді",
    away: "Қазір жабықпыз. Жауабымыз электрондық поштаға да келеді.",
    away_until: "Қазір жабықпыз, ашылуы: {time}. Жауабымыз электрондық поштаға да келеді.",
    sent: "Жіберілді",
    not_sent: "Жіберілмеді",
    retry: "Қайталап көру",
    copy_code: "Кодты көшіру",
    off: "жеңілдік",
    use_in_cart: "Себетте қолдану",
    used: "Себетіңізде қолданылды",
    cart_empty: "Алдымен себетке тауар қосыңыз, содан кейін осы кодты қолданыңыз.",
    from_price: "Кемінде {price}",
    up_to: "Ең көбі {price}",
    until: "соңғы мерзімі: {date}",
    gift_card: "Сыйлық картасы",
    gift_added: "Аккаунтыңызға қосылды",
    gift_cards: "Сыйлық карталарымды көру",
    in_cart: "Себетіңізде",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Төлемді растау",
      payment_success: "Төлем аяқталды.",
      buy_title: "Сатып алу",
      pay_by_giftcards: "Тапсырысыңыз сыйлық картасымен төленді.",
      free_order: "Тапсырысыңыз тегін.",
      pay_by_cod: "Тапсырысыңыз жеткізу кезінде қолма-қол ақша ретінде қосылды.",
      pay_by_dir:
        "Тапсырысыңыз сәтті қосылды. Енді сіз тікелей ақша аудару арқылы төлей аласыз, содан кейін төлем түбіртегін тапсырыс бетіне жүктей аласыз.",
      pay_title: "Төлем",
      qr_code_payment: "Төлем QR кодының мекенжайы жасалды.",
      connecting_to_online_gateway: "Онлайн төлем шлюзіне қосылу.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Басына қалды",
    title_between_start_end: "Соңына дейін қалды",
    title_after_end: "Аяқталды",
    title_no_start_end: "Уақытсыз!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Бір тапсырысқа бір сыйлық алуға болады.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Купонды таңдау",
    coupon_code: "Купон коды",
    add_coupon: "Купон қосыңыз",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Авокадо пішіні қосылмаған!",
    last_update: "Соңғы жаңарту:",
    step1:
      "1. Тапсырыс бергіңіз келетін өнімнің атауы мен мәліметтерін енгізіп, Қосу түймесін басыңыз.",
    title_plc: "Өнімнің атын енгізіңіз.",
    description_plc: "Сізде көбірек өнім сипаттамалары бар ма?",
    link_plc: "Сізде өнімге сілтеме бар ма?",
    image: "Өнім суреті",
    image_msg: "Қажет болса, өнімнің суретін жіберуге болады.",
    add_item: "Элементті қосу",
    items_list: "Сұралған өнімдердің тізімі",
    currency_msg: "Бұл тапсырыс сомасын осы валютамен төлеуіңіз керек.",
    step2:
      "2. Барлық қажетті элементтерді қосқаннан кейін тапсырысты қарау сұрауы түймесін басыңыз. Бұл кезеңде біз тапсырысты қарап шығып, сізге баға туралы хабарлаймыз. Осы сілтемені басу арқылы сіз баға мен төлем сілтемесін көре аласыз.",
    order_action: "Тапсырысты тіркеу",
    show_all: "Барлығын көрсету",
    show_accepted: "Расталған элементтерді көрсету",
    last_orders: "Соңғы тапсырыстарыңыздың тізімі",
    pending_status: "қарауда",
    check_now: "Тапсырысты тексеру",
    add_new_order: "Жаңа тапсырыс жасаңыз",
    pay_online: "Онлайн төлеу",
    pricing_not_completed_message:
      "Тапсырысыңыз тексерілуде. Тапсырысыңыз жақын арада қаралып, бағасы анықталады және сіз тапсырысты төлей аласыз.",

    select_address_message:
      "Мекенжайыңызды енгізіңіз, содан кейін тапсырысты жібере аласыз.",

    delete_item_dialog: {
      title: "Сатып алу себетінен элементті алып тастаңыз",
      message: "Бұл элементті себеттен жойғыңыз келе ме?",
      action: "Иә, жою",
    },

    notifications: {
      order_success: "Тапсырысыңыз сәтті орналастырылды.",
      delete_success: "Элемент жойылды.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Тапсырысты құру",
    message:
      "Өнім кодын сканерлеу арқылы сатып алғыңыз келетін өнімдердің тізімін жасаңыз.",

    currency_msg: "Сіз төлегіңіз келетін валюта.",
    order_action: "Төлем",
    add_new_order: "Жаңа тапсырыс",
    continue_order: "Тапсырысты жалғастырыңыз",

    delete_item_dialog: {
      title: "Сатып алу себетінен элементті алып тастаңыз",
      message: "Бұл элементті себеттен жойғыңыз келе ме?",
      action: "Иә, жою",
    },
    notifications: {
      order_success: "Тапсырысыңыз сәтті орналастырылды.",
      delete_success: "Элемент жойылды.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Төлем түбіртегінің суретін жүктеп салыңыз.",
    upload_payment_receipt_done:
      "✔ Сіз түбіртек суретін жүктеп салып қойғансыз, біздің мақұлдауымызды күтіңіз. Өзгерту қажет болса, алдыңғы суретті жаңасымен ауыстыруға болады.",
    public_form_title: "Ақша аударуға арналған шот туралы ақпарат",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Тізім жасау",
      message: "Жасағыңыз келетін жұмыстың тақырыптарын көрсетіңіз және сатып алушыға оның қаншалықты алға жылжығанын хабарлаңыз.",
    },
    booking: {
      title: "Брондау / Брондау",
      message: "Бұл тапсырыс белгіленген уақытта өңделеді, тұтынушы қажетті кезеңді таңдады, егер таңдалған кезеңде қандай да бір өзгерістер енгізгіңіз келсе, тұтынушыға хабарлаңыз.",

      selected_checkin: "Клиент таңдаған тіркелу",
      selected_checkout: "Тапсырыс беруші таңдаған шығу",
      change_days_question:
        "Тұтынушы таңдаған күндерде өзгерту қажет пе?",
      show_calendar: "Тапсырыстар күнтізбесін көрсету",
    },
    pricing: {
      title: "Баға белгілеу",
      message: "Бұл қызмет үшін қанша ақы аласыз?",
    },
    subscription: {
      title: "Жазылым",
      message:
        "Бұл қызметті күнделікті сатып алу арқылы жазылу мерзімін таңдауға болады. Енгізілген әдепкі мәндерді өзгерткіңіз келсе, сатып алушыға хабарлаңыз.",
      duration: "Жазылым мерзімі",
    },
    charge: {
      title: "Зарядтау",
      message:
        "Сіз бұл элемент үшін төлемді белгіледіңіз. Тұтынушы сатып алған зат үшін төлем сомасын өзгертуге болады.",
      charge: "Зарядтау",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Кіру рұқсатын тексеру күтілуде...",
    no_access_message:
      "Өкінішке орай, сіз біздің дүкенге кіре алмайсыз.<br/> Бізге хабарласыңыз.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Тапсырысты бөлісу",
    title: "Бұл тапсырысты басқалармен бөлісіңіз.",
    message:
      "Бұл қауіпсіз сілтеме, оны тек таныстарыңызбен бөлісіңіз. Осы сілтемесі бар кез келген адам тапсырысыңыздың көшірмесін жасап, таңдалған мекенжайды көре алады. Ол сіздің ағымдағы себетіңіз туралы ақпаратты қамтиды.",
    valid_period: "Бұл сілтеме 48 сағаттан кейін аяқталады.",
    import_order_action: "Импортқа тапсырыс",
    retrieve_dialog_title: "Сыртқы тапсырысты шығарып алыңыз",
    address_included: "Себет элементтерін бөлісіңіз + Мекенжай",
    address_excluded: "Тек себет элементтерін бөлісіңіз",
    shared_cart_title: "Сізбен бөлісілген себет",
    shared_cart_help: "Осы тауарларды қарап шығып, дайын болғанда себетіңізге қосыңыз.",
    shared_cart_quantity: "Саны: {count}",
    shared_cart_action: "Менің себетіме қосу",
    shared_cart_added: "Тауарлар себетіңізге қосылды",
    shared_cart_add_failed: "Тауарларды қосу мүмкін болмады. Қайталап көріңіз.",
    shared_cart_unavailable: "Бұл себет сілтемесі қолжетімсіз. Дүкеннен жаңа сілтеме жіберуін сұраңыз.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Бағалар",
    inventory: "Түгендеу",
    discount: "Жеңілдік",
  },

  rating: {
    product_rating_message:
      "Бұл өнім 5 жұлдыздан {rate} бағасын алды және оны {rate_count} адам бағалады.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Зерттеу!",
      same_tags_subtitle: "Тағы да маңызды қатысты элементтерді табыңыз.",
      same_category_subtitle: "Осы санаттағы басқа да қызықты заттарды табыңыз.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "{product} өнімін бірге тапсырыңыз",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "{vendor} дүкенін көру",
  },

  login: {
    welcome: "Қош келдіңіз",
  },


};
