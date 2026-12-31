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
    buy_in_store: "Купіць у краме",
    buy_handoff: "Перайдзіце ў краму, каб завяршыць пакупку.",
    open_image: "Адкрыць выяву тавару",
    select_media: "Выбраць медыяфайл {number}",
    previous_media: "Папярэдні медыяфайл",
    next_media: "Наступны медыяфайл",
    price_unavailable: "Цана недаступная",
    price_unavailable_help: "Цана для гэтага варыянта недаступная. Адкрыйце краму, каб праверыць актуальную цану.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Вельмі дрэннае", "Бедны", "Нармальны", "Добра", "Выдатна"],

  /** @see SFooterSection **/
  footer: {
    map: "Карта",
    email: "Электронная пошта",
    phone: "Тэлефон",
    address: "Адрас",

    copyright:
      "Выкарыстанне кантэнту толькі ў некамерцыйных мэтах і са спасылкай на крыніцу (спасылка з {shop_title}). Усе правы захаваны за {shop_title}.",
    powered_by: "Працуе на",
    privacy: "Палітыка прыватнасці",
    term_of_use: "Умовы выкарыстання",
    shop_app_setting: "Налада крамы і GDPR",

    dialog_setting: {
      title: "Налада прыкладанняў для крамы",
      app_list: "Спіс прыкладанняў",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Прададзена",
    review_unit: "Агляд",
    not_original: "Не арыгінальны",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Фільтр",
    native: {
      title: "Уваход у дадатак",
      message:
        "Гэта дадатак патрабуе доступу да інфармацыі вашага ўліковага запісу крамы. Гэта ўключае ў сябе доступ да імя, кантактнага нумара, адраса, электроннай пошты, гісторыі заказаў, заказаў і размяшчэння каментароў у гэтай краме.",
      message_bold:
        "Абавязкова выкарыстоўвайце афіцыйнае прыкладанне крамы, каб увайсці ў гэтую краму.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Сартаваць па",
    title_small: "Сартаваць па..",
    nothing: "Нічога",
    most_views: "Большасць праглядаў",
    most_likes: "Самы папулярны",
    most_recent: "Найноўшы",
    most_sell: "Бэстсэлер",
    cheapest: "Самы танны",
    most_expensive: "Самы дарагі",
    only_available: "Даступны",
    view_mode: {
      normal: "Нармальны",
      grid: "Сетка",
      list: "Спіс",
      insta: "Insta",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Падробка",
    action: "Аўкцыён",
    compare_limit: "Ліміт 10 прадметаў",
    compare_add: "Дадаць у параўнанне",
    compare_be_in_list: "У спісе параўнання",

    type: "Тып",
    brand: "Марка",
    category: "Катэгорыя",
    discount: "Зніжка",
    track_price: "Адсочваць цану",
    waiting_for_auction: "Чакаеце аўкцыёну?",
    inform_auction: "Раскажыце пра аўкцыён",
    return_in_days: "Вяртанне гарантыі: {days} дзён",
    support24h7: "Падтрымка 24 гадзіны 7 дзён",
    support_normal: "Падтрымка ў працоўны час",
    original_guarantee: "Арыгінальная гарантыя",
    cod_payment: "Падтрымка накладзеным плацяжом",

    pros: "Плюсы",
    cons: "Мінусы",

    external_link: "Чытаць далей",
    notifications: {
      congratulation: "Віншую!",
      waiting_list_add_success:
        "Мы паведамім вам, калі гэты прадукт будзе выстаўлены на аўкцыён.",
      waiting_list_delete_success: "Вы выйшлі са спісу чакання аўкцыёну.",
    },

    offer_message: "Купіце {min_quantity}. Атрымайце скідку {percent}% на гэтыя тавары",
    up_to: "Да {per_order}x за заказ",
    get_free: "ВЫЗВАЛЯЦЦА",
    get_off: "АТРЫМАЙЦЕ {percent}% скідкі",
    select_a_vendor_message: "Выберыце пастаўшчыка.",
    product_description_header: "Прадстаўляем {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Колькасць да аплаты · {count} {unit}",
    estimated_total: "Арыенцірная сума",
    enter_area: "Увядзіце шырыню і даўжыню",
    enter_volume: "Увядзіце шырыню, даўжыню і вышыню",
    check_dimensions: "Праверце пазначаныя памеры",
    minimum_size: "Мінімум да аплаты · {count} {unit}",
    invalid_dimension: "Увядзіце {range} {unit}",
    min_dimension: "Не менш за {min} {unit}",
    max_dimension: "Не больш за {max} {unit}",
    size_unavailable: "Гэты памер выходзіць за межы даступнай колькасці. Праверце памеры.",
    update_size: "Абнавіць памер у кошыку",
    waiting_for_availability: "Чакаем даступнасці",
    inform_me_when_available: "Чакаеш гэтага?",
    pay_buy: "Плаці і купляй",
    quantity: "Граф",
    quantity_in_basket: "Прадметы ў кошыку",
    count_unit: "х",
    remove: "Выдаліць",
    add_to_basket: "Дадаць у кошык",
    buy: "Купіць",
    subscribe_now: "Падпішыцеся зараз",
    unsubscribe: "Адпісацца",
    select_a_subscription_plan: "Спачатку абярыце план!",
    manage_subscriptions: "Кіраванне падпіскамі",
    notifications: {
      inform_add_success: "Мы паведамім вам, калі ён будзе даступны.",
      inform_remove_success: "Вас выдалілі са спісу чакання.",
    },
    zip_pin_input: "Паштовы код / PIN",
    zip_pin_not_available_msg: "Недаступна ў гэтым месцы!",
    zip_pin_placeholder: "Выберыце паштовы код/PIN...",
    sales_location: "Адкуль вы купляеце?",
    sales_location_country: "Краіна",
    sales_location_state: "Вобласць або рэгіён",
    sales_location_postal: "Паштовы індэкс",
    sales_location_use: "Выкарыстаць гэта месцазнаходжанне",
    sales_location_saved: "Месцазнаходжанне выбрана",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Апісанне",
    spec: "Характарыстыкі",
    comments: "Водгукі",
    price: "Кошт",
    rate: "Рэйтынг",
    comment: "Каментарый",
    warranty: "Гарантыя",
    return_policy: "Палітыка вяртання",
    guide: "Кіраўніцтва",
    shipping: "Дастаўка",
    related_products_title: "Вам таксама можа спадабацца",
    related_categories_title: "Адкрыйце для сябе ў калекцыях",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Гісторыя заказаў",
      profile: "Мой профіль",
      favorites: "Любімыя прадметы",
      gift_cards: "Падарункавыя карты",
      return_requests: "Вернутыя заказы",
      basket: "Кошык",
    },
    user_menu: {
      my_shops: "Мае крамы",
      go_to_admin: "Кіраваць {shop_name}",
      exit_from: "Выйсці з крамы {shop_name}",
      logout_failed: "Не ўдалося выйсці. Паспрабуйце яшчэ раз.",
      chips: "{chips} Фішкі",
    },
    login_to_shop: "Увайдзіце ў краму",
    login_to_shop_short: "увайсці",
    item_in_basket_message: "{count} Гэты тавар у вашым кошыку.",
    search_title: "Шукаць у краме {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Кошык",
    basket_is_empty: "Ваш кошык пусты.",
    total_price: "Усяго",
    view_basket: "Ваш кошык",
    more: "Больш...",
    accept_and_pay: "Разлік",
    items: "Пункт (ы)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Адхілена",
    table: {
      code: "Код замовы",
      reserved: "Дата",
      delivery_state: "Стан дастаўкі",
      price: "Агульная цана",
      status: "Статус аплаты",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Код замовы",
      items: "Прадметы",
      reserved: "Дата",
      delivery_state: "Апошні статус",
      price: "Агульная цана",
      status: "Статус аплаты",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Падарункавая карта",
      comments: "Каментары",
      favorites: "Выбранае",
      return_requests: "Вяртае",
      addresses: "Адрасы",
      profile: "профіль",
      orders: "Замовы",
      wallets: "Кашалькі",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Мае кашалькі",
    subtitle: "Калі вы адпавядаеце ўмовам і праграма вяртання сродкаў актыўная, частка сумы вашага заказу будзе залічана на ваш кашалёк. Вы можаце выкарыстаць гэтыя сродкі пры наступнай пакупцы."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Баланс майго кашалька",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Парадак",

    hero: {
      placed: "Аформлена {date}",
      items: "{count} тавар | Тавараў: {count}",
      track: "Адсачыць пасылку",
      cancel_countdown: "Час да адмены гэтай замовы:",
      pay: { title: "Завяршыце аплату", lead: "Ваша замова захавана. Аплаціце яе зараз, і мы перададзім яе прадаўцу." },
      review: { title: "Замова атрымана", lead: "Прадавец правярае вашу замову і хутка яе пацвердзіць." },
      confirmed: { title: "Замова пацверджана", lead: "Прадавец пацвердзіў вашу замову і пачне яе рыхтаваць." },
      preparing: { title: "Ваша замова рыхтуецца", lead: "Прадавец рыхтуе вашу замову." },
      sent: { title: "Ужо ў дарозе да вас", lead: "Ваша замова адпраўлена. Сачыце за ёй па даных адсочвання ніжэй." },
      pickup: { title: "Гатова да выдачы", lead: "Ваша замова чакае вас у пункце выдачы." },
      pickup_action: "Падрабязнасці атрымання",
      delivered: {
        title: "Дастаўлена",
        lead: "Ваша замова выканана. Дзякуй за пакупку.",
        lead_dated: "Ваша замова дастаўлена {date}.",
        lead_return: "Тавары, якія падлягаюць вяртанню, можна вярнуць да {date}.",
      },
      cancelled: { title: "Замова адменена", lead: "Гэта замова адменена." },
    },

    credit_notes: {
      title: "Крэдыт-ноты",
      invoice: "Першапачатковы рахунак",
      issued: "Выстаўлена {date}",
      full: "Поўнае вяртанне сродкаў",
      partial: "Частковае вяртанне сродкаў",
      preview: "Праглядзець PDF",
      preview_named: "Праглядзець PDF крэдыт-ноты {number}",
      download: "Спампаваць PDF",
      download_named: "Спампаваць PDF крэдыт-ноты {number}",
      unavailable: "Не ўдалося загрузіць крэдыт-ноты.",
      denied: "Крэдыт-ноты недаступныя з такім доступам да замовы.",
      pdf_unavailable: "Не ўдалося адкрыць гэты PDF. Паспрабуйце яшчэ раз.",
      retry: "Паўтарыць",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Аплата",
      payment_waiting: "Чаканне аплаты",
      payment_completed: "Платныя",
      table: {
        title: "Загаловак",
        amount: "Сума",
        description: "Апісанне",
      },
      total_payment: "Выплачаная сума",
      discount: "Зніжка",
      discount_code: "Код зніжкі",
      delivery_fee: "Кошт дастаўкі",
      delivery_fee_after: "Дастаўка не аплачваецца",

      total_price: "Агульная цана прадметаў",
      total_items_discount: "Зніжка на тавары",
      total_price_after_offers: "Усяго пасля прымянення прапаноў",
      total_order_price_before_tax: "Агульная цана без уліку падаткаў",

      buyer_payment: "Сума аплаты пакупніка",

      payment_is_in_require_capture_message:
        "Мы атрымалі ваш плацёж, але ён яшчэ не быў зафіксаваны.",
      settle_the_earlier_bill_first: "Спачатку аплаціце папярэдні рахунак!",
      total: "Усяго",
      invoice_pdf: "Спампаваць рахунак (PDF)",
      details: "Падрабязнасці аплаты",
      subscribed: "Падпіска актыўная",
      unsubscribed: "Падпіска скасавана",
      not_paid_yet: "Яшчэ не аплачана",
      cash_review_pending: "Аплата наяўнымі правяраецца",
      by_subscription: "Па падпісцы",
      portal: "Кіраваць падпіскай",
      portal_note: "Гісторыя плацяжоў, бягучыя планы і захаваныя спосабы аплаты.",
    },
    billing: {
      title: "Плацежныя даныя",
      tax_id: "Падатковы нумар",
    },
    chat: {
      empty: "Ёсць пытанні пра гэту замову? Напішыце прадаўцу тут.",
      placeholder: "Напішыце паведамленне прадаўцу",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Кліент не з’явіўся",
      your_timezone: "Ваш гадзінны пояс",
      provider_time: "Час выканаўцы",
      add_to_calendar: "Дадаць у каляндар",
      appointment_reminder: "Даслаць мне ліст за гадзіну да сустрэчы",
      title: "Ход выканання паслугі",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Запыты на вяртанне",
    },
    files: {
      scan_note: "Праверце спампаваныя файлы антывірусам, перш чым іх адкрываць.",
      count: "{count} файл | Файлаў: {count}",
      contact: "Звязацца з крамай",
      paused: "Спампоўванне прыпынена.",
      paused_until: "Спампоўванне прыпынена да {date}.",
      paused_note: "Ваш файл у бяспецы, а заказ застаецца ў вашым уліковым запісе. Звяжыцеся з крамай.",
      paused_until_note: "Ліміт спампоўвання крамы пакуль вычарпаны. Ваш файл у бяспецы, а заказ застаецца ў вашым уліковым запісе. Звяжыцеся з крамай, калі файл патрэбны вам раней.",
      paused_list_note: "Звяжыцеся з крамай, калі файл патрэбны вам раней.",
      gone: "Гэты файл больш недаступны.",
      gone_note: "Звяжыцеся з крамай. Ваш заказ і квітанцыя застаюцца ў вашым уліковым запісе.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Адмова ад замовы",
      withdrawn: "Вы адмовіліся ад гэтай замовы.",
      until: "Вы можаце адмовіцца ад гэтай замовы да {date}.",
      expired: "Тэрмін адмовы ад гэтай замовы мінуў.",
      expired_on: "Тэрмін адмовы ад гэтай замовы скончыўся {date}.",
      no_auto_refund:
        "Для гэтага спосабу аплаты аўтаматычнае вяртанне сродкаў не падтрымліваецца. Звярніцеся да прадаўца.",
      action: "Адмовіцца ад замовы",
      confirm_title: "Пацвердзіце адмову ад замовы",
      confirm_message:
        "Гэта дзеянне стварае запыт на поўнае аўтаматычнае вяртанне аплачанай сумы. Калі замова яшчэ не адпраўлена, яна будзе адменена аўтаматычна.",
      confirm_check:
        "Я пацвярджаю, што хачу адмовіцца ад гэтай замовы і атрымаць поўнае вяртанне сродкаў.",
      confirm_action: "Пацвердзіць адмову",
      submitted: "Адмова ад замовы адпраўлена.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Дастаўка",
      subtitle: "Інфармацыя пра пакупніка",
      confirm_received_action: "Пацвердзіце атрыманне прадукту",
      confirm_received_info:
        "Націсніце кнопку пацверджання, калі вы атрымалі заказ. Пры неабходнасці вы зможаце адправіць накіраванне, калі атрымаеце пацверджанне.",
      confirm_title: "Атрымалі замову?",
      confirm_pickup_title: "Забралі замову?",
      confirm_auto: "Інакш яна будзе завершана аўтаматычна {when}.",
      Recipient: "Атрымальнік",
      bill: "Рахунак-фактура",
      name: "Імя",
      tel: "Тэлефон",
      email: "Электронная пошта",
      country: "Краіна",
      state: "Дзяржава",
      city: "Горад",
      address: "Адрас",
      building_no: "Нумар будынка",
      unit_no: "Нумар адзінкі",
      postal_code: "Паштовы індэкс",
      description: "Апісанне",
      order_delivered: "Заказ дастаўлены.",
      delivery_time: "Час дастаўкі",
      tracking_code: "Код адсочвання",
      tracking_url: "URL адсочвання",
      copy: "Капіяваць",
      copied: "Скапіявана",
      track_carrier: "Адсачыць на сайце перавозчыка",
      delivered_on: "Дастаўлена {date}.",
      picked_up_on: "Атрымана {date}.",
      cancelled_before_ship:
        "Гэта замова адменена да адпраўкі. Нічога не будзе дастаўлена.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Абнаўленні адпраўкі",
        pickup_title: "Абнаўленні атрымання",
        carrier: "Адпраўлена праз",
        service: "Служба дастаўкі",
        courier: "Кур’ер крамы",
        store: "Дастаўка крамай",
        call_courier: "Патэлефанаваць кур’еру",
        waiting: "Даныя адсочвання з’явяцца тут пасля адпраўкі замовы.",
        waiting_pickup:
          "Тут з’явіцца паведамленне, калі замова будзе гатовая да выдачы.",
        placed: "Замова аформлена",
        scheduled: "Перавозчык запланаваў забор",
        sent_service: "Перададзена перавозчыку {carrier}",
        sent_courier: "Перададзена кур’еру",
        sent_store: "Адпраўлена прадаўцом {seller}",
        ready: "Гатова да выдачы",
        ready_note: "Ваша замова чакае вас у пункце выдачы.",
        transit: "У дарозе",
        transit_service:
          "Пасылку вязе {carrier}. Новыя абнаўленні ад перавозчыка будуць з’яўляцца тут.",
        transit_courier: "Кур’ер {carrier} ужо вязе вашу замову.",
        transit_store:
          "{seller} дастаўляе гэту замову самастойна. Для гэтага спосабу няма адсочвання ў рэальным часе.",
        scan: "Абнаўленне ад перавозчыка",
        cod_paid: "Аплата атрымана пры дастаўцы",
        delivered: "Дастаўлена",
        delivered_note: "Перададзена атрымальніку",
        picked_up: "Атрымана",
        picked_up_note: "Атрымана ў пункце выдачы",
        returned: "Вернута прадаўцу",
        returned_note: "Пасылка была адпраўлена назад і не дайшла да вас.",
        canceled: "Адпраўка адменена",
        canceled_note: "Прадавец або перавозчык адмяніў гэту адпраўку.",
        next_delivery: "Дастаўка",
        next_pickup: "Атрыманне",
      },

      notifications: {
        confirm_delivery: "Ваш заказ пацверджаны.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Гарантыя арыгінальнасці тавару",
      return: "Вяртанне",
      return_item: "Вярнуць тавар",
      customized: "Персаналізавана",
      waiting_confirm: "Чакае пацверджання прадаўцом",
      returnable_until: "Можна вярнуць да {date}",
      return_requested: "Запыт на вяртанне адпраўлены",
      view_request: "Праглядзець запыт",
      table: {
        product: "Назва прадукту",
        count: "Граф",
        unit_price: "Цана за адзінку",
        total_price: "Агульная цана",
        discount: "Зніжка",
        final_price: "Канчатковая цана",
        returned: "Вярнуўся",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Вяртанне",
    count_input: "Колькасць вернутых тавараў",
    count_input_message: "Колькі прадметаў вы вяртаеце?",
    reason_input: "Прычына вяртання",
    reason_input_message: "Выберыце прычыну вяртання гэтага тавару.",
    note_input: "Апісанне",
    note_input_hint: "Апішыце прычыну вяртання ..",
    note_input_message:
      "Апішыце прычыну вяртання гэтага тавару, калі гэта неабходна.",
    media_message:
      "Вы можаце загрузіць малюнак, аўдыё або відэа прадукту тут, каб атрымаць лепшую падтрымку інфармацыі аб стане прадукту. Выбар файла будзе аўтаматычна адпраўлены і пацверджаны.",
    video: "Відэа",
    voice: "Голас",
    add_action: "Адправіць запыт на вяртанне",
    notifications: "Ваш запыт на вяртанне быў паспяхова зарэгістраваны.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Парадак",
    info: {
      title: "Набыты віртуальны прадукт",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Мая асабістая інфармацыя",
    name: "Імя",
    email: "Электронная пошта",
    tel: "Тэл",
    identity: "Аўтэнтыфікацыя",
    success_kyc: "Правераны KYC",
    no_kyc: "Няма KYC",
    club: "Узровень карыстальніка",
    subscription: "Падпіска на навіны",
    leave_shop: "Пакіньце гэтую краму і выдаліце ўсіх кліентаў на ўзроўні",
    leave_shop_action: "Пакіньце краму",
    edit_personal_info: "Рэдагаваць асабістую інфармацыю",
    leave_dialog: {
      title: "Пакіньце краму",
      message:
        "Адмова ад падпіскі на гэтую краму не прывядзе да выдалення інфармацыі і запісаў аб вашым заказе.",
      action: "Пакіньце",
    },
    notifications: {
      leave_success: "Пакіньце краму",
    },
    club_table: {
      discount: "Зніжка",
      limit: "Ліміт",
      currency: "Валюта",
      free_shipping: "Бясплатная дастаўка",
    },

    my_profile: {
      title: "Мой профіль",
      subtitle: "Гэта інфармацыя майго кліенцкага профілю для крамы.",
      edit_action: "Рэдагаваць профіль"
    },
    subscribe_status: {
      subscribed: "Я падпісаны на атрыманне апошніх навін і акцый па электроннай пошце.",
      unsubscribed: "Я не падпісаны на атрыманне навін або акцый па электроннай пошце."
    },
    my_club: {
      subtitle: "Мой клубны ўзровень і яго перавагі."
    },
    kyc: {
      subtitle: "Гэта мая глабальная ідэнтыфікацыйная інфармацыя."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Перадаплата за браніраванне",
    deposit_preview: {
      now: "Перадаплата цяпер",
      confirms: "Прадавец пацвярджае",
      manual: "Без аўтаматычнага спісання",
      later: "Аплата пасля пацвярджэння",
      note: "Перадаплата ўваходзіць у агульную суму. Аплаціце рэшту на старонцы замовы.",
      refunds: "Вяртанне перадаплаты",
      rate: "{percent}% вашай перадаплаты",
      kept: "Застаецца ў прадаўца",
    },
    service_balance: "Рэшта пасля пацвярджэння прадаўцом",
    service_cancel_refund: "Вяртанне пры скасаванні",
    service_no_show_refund: "Вяртанне пры няяўцы",
    service_other_refund: "Астатнія плацяжы вяртаюцца цалкам.",
    service_deposit_separate: "Замоўце паслугі з перадаплатай асобна.",
    vendor_service_contact_notice: "Прадаўцы, якія выконваюць гэты заказ, бачаць ваш адрас электроннай пошты, а таксама імя і нумар тэлефона, калі вы іх укажаце.",
    order_summary: "Зводка замовы",
    bill_unavailable: "Не ўдалося разлічыць суму.",
    retry_bill: "Паспрабаваць яшчэ раз",
    title: "Кошык",
    total_price: "Агульная колькасць",
    shipping: "Кошт дастаўкі",
    free_shipping: "Бясплатная дастаўка",
    shipping_not_pay: "Не ўваходзіць",
    total_discount: "Поўная зніжка",
    customer_club: "Член Клуба кліентаў",
    customer_club_discount: "Зніжка для членаў",
    final_price: "Канчатковы плацёж",
    lead_time: "Час падрыхтоўкі",
    lead_time_unit: "Гадзіна",
    receive_time: "Пераважны час дастаўкі",
    select_time: "Выберыце Час дастаўкі",
    no_select_time: "Як мага хутчэй",
    transportation_type: "Тып дастаўкі",
    days_input: "Дні дастаўкі",
    days_input_label: "Дні",
    days_input_no_data: "Выберыце хаця б адзін дзень",
    time_input: "Час дастаўкі",
    time_input_label: "Дастаўка ў",
    time_input_label_no_data: "Выберыце хаця б адзін інтэрвал часу",
    support_cod: "Накладзены плацёж пры дастаўцы",
    not_support_cod: "Немагчыма заплаціць на месцы!",
    final_confirm_action: "Канчатковае пацвярджэнне замовы",
    pay_and_complete_action: "Плаціце зараз",
    pre_confirm_service: "Адправіць запыт",
    cross_selling_discount: "Зніжка на калекцыю",

    errors: {
      no_address: "Выберыце адрас, на які вы хочаце адправіць заказ.",
      no_phone: "Увядзіце кантактны нумар для каардынацыі паступлення тавару.",
      select_billing_country: "Выберыце краіну для выстаўлення рахункаў",
      select_billing_state: "Выберыце свой падатковы рэгіён",
    },
    same_billing_address: "Разліковая інфармацыя такая ж, як інфармацыя атрымальніка",
    invoice_recipient: "Атрымальнік рахунку",
    same_billing_address_desc:
      "Адрас выстаўлення рахункаў супадае з адрасам дастаўкі.",
    custom_billing_info: "Розная плацежная інфармацыя",
    custom_billing_info_desc:
      "Вы можаце ўвесці свой падатковы нумар і ўсталяваць іншы адрас для выстаўлення рахункаў.",
    basket_empty: "Кошык пусты",
    browse_products: "Працягнуць пакупкі",
    extra_shipping_count: "Вы атрымаеце {count} пакетаў.",
    select_location_error:
      "Знайдзіце на карце месца атрымання адпраўлення і націсніце на індыкатар у сярэдзіне карты, каб вызначыць дакладны адрас атрымальніка.",

    billing_business_desc: "Гэта бізнес-рахунак з падатковым нумарам.",
    billing_personal_desc: "Гэта асабісты рахунак.",
    business_vat: {
      enter_details: "Увядзіце плацежныя даныя",
      street_address: "Вуліца і нумар дома",
      number_hint: "Для праверкі ПДВ ЕС укажыце прэфікс краіны.",
      verification_details:
        "Пры праверцы ваш нумар плацельшчыка ПДВ і даныя кампаніі адпраўляюцца ў сістэму абмену інфармацыяй аб ПДВ ЕС (VIES).",
      verify: "Праверыць нумар плацельшчыка ПДВ",
      complete_details: "Для праверкі ўвядзіце зарэгістраваную назву кампаніі і поўны плацежны адрас.",
      verified: "Нумар плацельшчыка ПДВ і даныя кампаніі правераны. Да гэтай замовы прымяняюцца стандартныя падатковыя правілы.",
      reverse_charge: "ПДВ правераны. Да адпаведных тавараў у гэтай замове прымяняецца механізм зваротнага налічэння ПДВ.",
      invalid: "Не ўдалося пацвердзіць нумар плацельшчыка ПДВ. Праверце нумар і краіну. Прымяняюцца стандартныя падатковыя правілы.",
      unavailable: "Праверка ПДВ часова недаступная. Прымяняюцца стандартныя падатковыя правілы.",
      identity_unconfirmed: "VIES не змагла пацвердзіць гэтыя даныя кампаніі. Праверце зарэгістраваную назву і адрас. Прымяняюцца стандартныя падатковыя правілы.",
      not_eligible: "Гэта замова не падлягае праверцы ПДВ ЕС. Прымяняюцца стандартныя падатковыя правілы.",
      save_failed: "Не ўдалося захаваць змены плацежных даных.",
      retry_save: "Паспрабаваць захаваць яшчэ раз",
    },
    removed_items: {
      title: "Не ўключана ў гэту замову",
      hint: "Вы па-ранейшаму можаце купіць астатнія тавары з кошыка. Калі ваша месцазнаходжанне або адрас указаны няправільна, выпраўце іх, і тавар вернецца ў кошык.",
    },

    no_billing_title: "Без выстаўлення рахункаў",
    no_billing_desc: "Пакіньце плацежны адрас пустым.",

    can_pay_cod_message:"Вы можаце аплаціць гэты заказ наяўнымі пры дастаўцы.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "х",
    lead_unit: "Гадзіна",
    count_input: "Граф",
    edit_add_ons: "Змяніць дапаўненні",

    price_changed: "Кошт змяніўся. новая цана:",
    offer: "Атрымайце {count}x тавар са зніжкай на {percent}%.",
    offer_free: "Атрымайце {count}x бясплатна",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Мае адрасы",
    subtitle:"Праглядзіце свае захаваныя адрасы тут і лёгка дадайце новы.",
    new_action: "Новы адрас",
    receiver: "Атрымальнік",
    address: "Адрас",
    building_no: "нумар будынка",
    building_unit: "адзінка",
    postcode: "Паштовы індэкс",
    tel: "Тэл",
    description: "Нататка",

    map: {
      title: "Мае адрасы",
      confirm: "Адрасная рэгістрацыя",
      address_type: "Адрас",
      receptor_type: "Атрымальнік",
    },
    add_dialog: {
      title: "Новае імя адраса",
      message: "Увядзіце назву для новага адраса.",
      address_name_input: "Адрас (абавязкова)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Запыты на вяртанне",
    subtitle:"Праглядзіце свае запыты на вяртанне тут. Для тавараў з палітыкай вяртання вы можаце адправіць запыт на вяртанне на старонцы заказу.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Спіс жаданняў",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Мае каментарыі",
    first_post: "Першы пост",
    last_edit: "Апошняе рэдагаванне",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Мае падарункавыя карты",
    add_action: "Дадаць картку",
    add_card_dialog: {
      title: "Дадаць падарункавую карту",
      message:
        "Увядзіце нумар карты і код бяспекі. Да вашага рахунку будзе дададзена падарункавая карта.",
      card_number_input: "Нумар карты",
      info: "Заўвага: пры куплі ў краме вам будзе паказана магчымасць аплаты падарункавымі картамі. Пры выбары гэтай опцыі сума вашага балансу папаўнення будзе вылічана з сумы замовы.",
      add_action: "Рэгістрацыя карты",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Параўнайце прадукт",
    action_button: "Параўнайце",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Ні адзін прадукт не быў дададзены ў спіс параўнання.",
      price: "Кошт",
      type: "Тып",
      brand: "Марка",
      warranty: "Гарантыя",
      variants_comparison: "Параўнайце варыянты вырабаў",
      spec: "Тэхнічныя характарыстыкі",
      pros: "Плюсы",
      cons: "Мінусы",
      user_review: "Каментары карыстальнікаў",
      rating: "Рэйтынг",
      rating_count: "Колькасць рэцэнзій",
      info: "Вы можаце падзяліцца гэтай табліцай параўнання прадуктаў са сваімі сябрамі, даслаўшы наступную спасылку, або атрымаць доступ да яе пазней, захаваўшы гэтую спасылку.",
      copy_action: "Скапіруйце спасылку на параўнанне",
      check_list: ["Так", "Мае"],
      cross_list: ["не", "Не мае"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Толькі арыгіналы",
    only_has_discount: "Толькі са зніжкай",
    price_range: "Дыяпазон цэн",
    brands: "Марка",
    main_shop_page: "Галоўная старонка крамы",
    home: "Дадому",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Паважаны {user}, Вы набылі гэты прадукт. Што вы думаеце пра гэты прадукт?",
    notification: {
      title: "Віншуем",
      message: "Ваш каментар быў запісаны.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Блог",
    add_new_blog: "Новы блог",
    popular: "Папулярны",
    topics: "Тэмы",
    suggestions: "Прапановы",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "Пра нас",
    terms: "Умовы выкарыстання",
    privacy: "Палітыка прыватнасці",
    contact_us: "Звяжыцеся з намі",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Звязацца з намі форма",
    name: "Імя",
    email: "Электронная пошта",
    phone: "Тэлефон",
    message: "Паведамленне",
    notifications: {
      success: "Ваша паведамленне было адпраўлена.",
    },
    submitted_title: "Дзякуй, што звярнуліся да нас!",
    submitted_message:
      "Мы цэнім час, які вы звязаліся з намі. Ваша паведамленне было атрымана, і наша каманда зараз разглядае яго. Мы адкажам як мага хутчэй і дзякуем вам за цярпенне на працягу гэтага часу. Ваша зацікаўленасць і водгукі важныя для нас, і мы імкнемся забяспечыць вам найлепшую падтрымку.",
  },
  store_chat: {
    title: "Чат",
    open_chat: "Напішыце нам",
    close: "Закрыць чат",
    write: "Напішыце паведамленне",
    photo: "Дадаць фота",
    photo_sign_in: "Увайдзіце, каб дадаць фота",
    photo_invalid: "Выберыце фота PNG, JPEG або WebP памерам да 5 МБ.",
    photo_label: "Фота",
    remove_photo: "Выдаліць фота",
    emoji: "Эмодзі",
    hello: "Вітаем, {name}!",
    hello_guest: "Вітаем!",
    help: "чым вам дапамагчы?",
    open: "Зараз адчынена",
    open_until: "Зараз адчынена, да {time}",
    closed: "Зараз зачынена",
    closed_until: "Зачынена, адкрыццё: {time}",
    back_at: "Вернемся: {time}",
    day_time: "{day} а {time}",
    answer_minutes: "Звычайна адказваем за некалькі хвілін",
    answer_hours: "Звычайна адказваем на працягу гадзіны | Звычайна адказваем на працягу {count} гадз",
    answer_days: "Звычайна адказваем на працягу дня | Звычайна адказваем на працягу {count} дз.",
    answer_morning: "Адкажам раніцай",
    answer_open: "Адкажам, калі зноў адчынімся",
    team: "{names} адказвае тут | {names} адказваюць тут",
    answered: "Новы адказ ад {name}",
    typing: "Піша…",
    from: "{name} з {shop}",
    about: "Тэма: {name}",
    this_product: "Гэты тавар",
    order: "Заказ {code}",
    quick: "Хуткія адказы",
    conversations: "Вашы размовы",
    sign_in: "Увайсці",
    sign_in_help: "Вашы размовы і заказы",
    fresh: "Новая размова",
    start: "Пачаць новую размову",
    end: "Завяршыць размову",
    ended: "Размова завершана: {day}",
    rate: "Як мы справіліся?",
    rate_help: "Вашу ацэнку ўбачаць {name} і каманда.",
    rate_help_team: "Вашу ацэнку ўбачыць наша каманда.",
    thanks: "Дзякуй!",
    rate_1: "Дрэнна",
    rate_2: "Так сабе",
    rate_3: "Нармальна",
    rate_4: "Добра",
    rate_5: "Выдатна",
    where: "Куды вам адказаць?",
    where_help: "Адказ прыйдзе сюды і на эл. пошту.",
    name: "Ваша імя",
    send_message: "Адправіць паведамленне",
    sent_title: "Паведамленне адпраўлена",
    away: "Зараз мы зачыненыя. Адказ таксама прыйдзе на эл. пошту.",
    away_until: "Зараз мы зачыненыя, адкрыццё: {time}. Адказ таксама прыйдзе на эл. пошту.",
    sent: "Адпраўлена",
    not_sent: "Не адпраўлена",
    retry: "Паўтарыць",
    copy_code: "Скапіяваць код",
    off: "зніжка",
    use_in_cart: "Ужыць у кошыку",
    used: "Ужыты ў вашым кошыку",
    cart_empty: "Спачатку дадайце тавар у кошык, а потым скарыстайце гэты код.",
    from_price: "Ад {price}",
    up_to: "Да {price}",
    until: "да {date}",
    gift_card: "Падарункавая карта",
    gift_added: "Дададзена ў ваш уліковы запіс",
    gift_cards: "Мае падарункавыя карты",
    in_cart: "У вашым кошыку",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Пацвярджэнне аплаты",
      payment_success: "Аплата завершана.",
      buy_title: "Купіць",
      pay_by_giftcards: "Ваш заказ быў аплочаны падарункавай картай.",
      free_order: "Ваш заказ бясплатны.",
      pay_by_cod: "Ваш заказ быў дададзены як накладзены плацёж.",
      pay_by_dir:
        "Ваш заказ быў паспяхова дададзены. Цяпер вы можаце аплаціць прамым грашовым пераводам, а затым загрузіць квітанцыю аб аплаце на старонцы замовы.",
      pay_title: "Аплата",
      qr_code_payment: "Створаны плацежны QR-код.",
      connecting_to_online_gateway: "Падключэнне да інтэрнэт-плацежнага шлюзу.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Засталася да пачатку",
    title_between_start_end: "Засталася да канца",
    title_after_end: "Скончаны",
    title_no_start_end: "Без перыяду часу!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Вы можаце атрымаць адзін падарунак за заказ.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Выбраць купон",
    coupon_code: "Зніжкавы Код",
    add_coupon: "Дадаць купон",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Форма авакада не ўключана!",
    last_update: "Апошняе абнаўленне",
    step1:
      "1. Увядзіце назву і дэталі прадукту, які вы хочаце замовіць, і націсніце кнопку Дадаць.",
    title_plc: "Увядзіце назву прадукту.",
    description_plc: "Ці ёсць у вас больш апісанняў прадуктаў?",
    link_plc: "У вас ёсць спасылка на прадукт?",
    image: "Выява прадукту",
    image_msg: "Вы можаце адправіць выяву прадукту, калі гэта неабходна.",
    add_item: "Дадаць элемент",
    items_list: "Спіс запытаных прадуктаў",
    currency_msg: "Вы павінны аплаціць суму гэтага замовы гэтай валютай.",
    step2:
      "2. Пасля дадання ўсіх жаданых элементаў націсніце на кнопку запыту на агляд замовы. На гэтым этапе мы разгледзім заказ і паведамім вам пра цану. Націснуўшы на гэтую спасылку, вы зможаце ўбачыць цану і спасылку на аплату.",
    order_action: "Афармленне замовы",
    show_all: "Паказаць усё",
    show_accepted: "Паказаць пацверджаныя тавары",
    last_orders: "Спіс вашых апошніх заказаў",
    pending_status: "разглядаецца",
    check_now: "Праверыць парадак",
    add_new_order: "Зрабіце новы парадак",
    pay_online: "Аплаціць онлайн",
    pricing_not_completed_message:
      "Ваш заказ разглядаецца. Ваш заказ будзе разгледжаны і ацэнены ў бліжэйшы час, і вы зможаце аплаціць заказ.",

    select_address_message:
      "Калі ласка, увядзіце свой адрас, пасля чаго вы зможаце адправіць заказ.",

    delete_item_dialog: {
      title: "Выдаліце тавар з кошыка",
      message: "Вы хочаце выдаліць гэты тавар з кошыка?",
      action: "Так, выдаліць",
    },

    notifications: {
      order_success: "Ваш заказ быў паспяхова размешчаны.",
      delete_success: "Элемент выдалены.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Стварэнне замовы",
    message:
      "Стварыце спіс прадуктаў, якія вы хочаце купіць, адсканіруючы код прадукту.",

    currency_msg: "Валюта, якой вы хочаце аплаціць.",
    order_action: "Аплата",
    add_new_order: "Новы парадак",
    continue_order: "Працягвайце заказ",

    delete_item_dialog: {
      title: "Выдаліце тавар з кошыка",
      message: "Вы хочаце выдаліць гэты тавар з кошыка?",
      action: "Так, выдаліць",
    },
    notifications: {
      order_success: "Ваш заказ быў паспяхова размешчаны.",
      delete_success: "Элемент выдалены.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Спампаваць малюнак квітанцыі аб аплаце.",
    upload_payment_receipt_done:
      "✔ Вы ўжо загрузілі выяву квітанцыі, чакайце нашага зацвярджэння. Калі вам трэба змяніць, вы можаце замяніць папярэдні малюнак на новы.",
    public_form_title: "Інфармацыя аб акаўнце для пераводу грошай",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Спіс спраў",
      message: "Укажыце назвы працы, якую вы хочаце выканаць, і паведаміце пакупніку, наколькі яна прасунулася.",
    },
    booking: {
      title: "Браніраванне / браніраванне",
      message: "Гэты заказ будзе апрацаваны ў вызначаны час, кліент выбраў жаданы перыяд, калі вы хочаце ўнесці змены ў абраны перыяд, паведаміце кліенту.",

      selected_checkin: "Выбрана рэгістрацыя кліентам",
      selected_checkout: "Абраны выезд кліентам",
      change_days_question:
        "Ці трэба змяняць у дні, выбраныя кліентам?",
      show_calendar: "Паказаць каляндар заказаў",
    },
    pricing: {
      title: "Цэнаўтварэнне",
      message: "Колькі вы бярэце за гэтую паслугу?",
    },
    subscription: {
      title: "Падпіска",
      message:
        "Вы можаце выбраць перыяд падпіскі, штодня набываючы гэтую паслугу. Паведаміце пакупніку, калі вы хочаце змяніць значэнні па змаўчанні, якія вы ўжо ўвялі.",
      duration: "Тэрмін падпіскі",
    },
    charge: {
      title: "Зарадка",
      message:
        "Вы ўказалі плату за гэты тавар. Вы можаце змяніць суму аплаты за тавар, набыты кліентам.",
      charge: "Зарадка",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Чаканне праверкі доступу...",
    no_access_message:
      "На жаль, у вас няма доступу да нашай крамы.<br/> Калі ласка, звяжыцеся з намі.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Парадак долі",
    title: "Падзяліцеся гэтым парадкам з іншымі.",
    message:
      "Гэта бяспечная спасылка, дзяліцеся ёю толькі з тымі, каго ведаеце. Кожны, хто мае гэтую спасылку, можа дубляваць ваш заказ і бачыць выбраны адрас. Ён будзе ўтрымліваць інфармацыю аб вашай бягучай кошыку.",
    valid_period: "Дзеянне гэтай спасылкі скончыцца праз 48 гадзін.",
    import_order_action: "Імпартны заказ",
    retrieve_dialog_title: "Атрымаць знешні парадак",
    address_included: "Абагуліць тавары ў кошыку + адрас",
    address_excluded: "Падзяліцеся толькі прадметамі кошыка",
    shared_cart_title: "Кошык, якім з вамі падзяліліся",
    shared_cart_help: "Праглядзіце гэтыя тавары і дадайце іх у свой кошык, калі будзеце гатовыя.",
    shared_cart_quantity: "Колькасць: {count}",
    shared_cart_action: "Дадаць у мой кошык",
    shared_cart_added: "Тавары дададзены ў ваш кошык",
    shared_cart_add_failed: "Не ўдалося дадаць тавары. Паспрабуйце яшчэ раз.",
    shared_cart_unavailable: "Гэта спасылка на кошык недаступная. Папрасіце краму даслаць новую спасылку.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Цэны",
    inventory: "Інвентарызацыя",
    discount: "Зніжка",
  },

  rating: {
    product_rating_message:
      "Гэты прадукт атрымаў рэйтынг {rate} з 5 зорак і ацанілі {rate_count} чалавек.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Дасьледуйце!",
      same_tags_subtitle: "Знайдзіце больш выдатных звязаных прадметаў.",
      same_category_subtitle: "Знайдзіце больш выдатных прадметаў у гэтай катэгорыі.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Заказаць {product} разам з",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Праглядзець краму {vendor}",
  },

  login: {
    welcome: "Вітаем",
  },


};
