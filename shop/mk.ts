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
    buy_in_store: "Купи во продавницата",
    buy_handoff: "Продолжете кон продавницата за да ја завршите куповината.",
    open_image: "Отвори ја сликата на производот",
    select_media: "Избери медиум {number}",
    previous_media: "Претходен медиум",
    next_media: "Следен медиум",
    price_unavailable: "Цената не е достапна",
    price_unavailable_help: "Цената за овој избор не е достапна. Отворете ја продавницата за да ја проверите актуелната цена.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Многу лош", "Сиромашните", "Нормално", "Добро", "Одлично"],

  /** @see SFooterSection **/
  footer: {
    map: "Карта",
    email: "Е-пошта",
    phone: "Телефон",
    address: "Адреса",

    copyright:
      "Употребата на содржината само за некомерцијални цели и со повикување на изворот (врска со {shop_title}). Сите права се задржани на {shop_title}.",
    powered_by: "Поддржано од",
    privacy: "Политика за приватност",
    term_of_use: "Услови за користење",
    shop_app_setting: "Поставки за продавница и GDPR",

    dialog_setting: {
      title: "Поставување на апликации за купување",
      app_list: "Список на апликации",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Продадено",
    review_unit: "Преглед",
    not_original: "Не оригинален",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Филтер",
    native: {
      title: "Најава за апликација",
      message:
        "Оваа апликација бара пристап до информациите за сметката на продавницата. Ова вклучува пристап до име, број за контакт, адреса, е-пошта, историја на нарачки, нарачки и објавување коментари на оваа продавница.",
      message_bold:
        "Не заборавајте да ја користите официјалната апликација за продавница за да влезете во оваа продавница.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Сортирај по",
    title_small: "Сортирај по..",
    nothing: "Ништо",
    most_views: "Најмногу прегледи",
    most_likes: "Најпопуларни",
    most_recent: "Најнова",
    most_sell: "Најпродавана",
    cheapest: "Најевтино",
    most_expensive: "Најскапиот",
    only_available: "Достапно",
    view_mode: {
      normal: "Нормално",
      grid: "Мрежа",
      list: "Список",
      insta: "Insta стил",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Лажни",
    action: "Аукција",
    compare_limit: "Ограничување на 10 ставки",
    compare_add: "Додај во споредба",
    compare_be_in_list: "Во споредбена листа",

    type: "Тип",
    brand: "Бренд",
    category: "Категорија",
    discount: "Попуст",
    track_price: "Следете ја цената",
    waiting_for_auction: "Ја чекате аукцијата?",
    inform_auction: "Кажи ми за аукцијата",
    return_in_days: "{days} дена гаранција враќање",
    support24h7: "Поддршка 24 часа 7 дена",
    support_normal: "Поддршка за работно време",
    original_guarantee: "Оригинална гаранција",
    cod_payment: "Поддршка за готовина при испорака",

    pros: "Добрите",
    cons: "Конс",

    external_link: "Прочитај повеќе",
    notifications: {
      congratulation: "Секоја чест",
      waiting_list_add_success:
        "Ќе ве известиме кога овој производ ќе се најде на аукција.",
      waiting_list_delete_success: "Излеговте од листата на чекање на аукцијата.",
    },

    offer_message: "Купете {min_quantity} Добијте {percent}% попуст за овие артикли",
    up_to: "До {per_order}x по нарачка",
    get_free: "СЕ ДОБИЕ БЕСПЛАТНО",
    get_off: "ДОБИЈ {percent}% ПОПУСТ",
    select_a_vendor_message: "Изберете продавач.",
    product_description_header: "Ви го претставуваме {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Количина за наплата · {count} {unit}",
    estimated_total: "Проценет вкупен износ",
    enter_area: "Внесете ширина и должина",
    enter_volume: "Внесете ширина, должина и висина",
    check_dimensions: "Проверете ги означените димензии",
    minimum_size: "Минимум за наплата · {count} {unit}",
    invalid_dimension: "Внесете {range} {unit}",
    min_dimension: "Најмалку {min} {unit}",
    max_dimension: "Најмногу {max} {unit}",
    size_unavailable: "Оваа големина е надвор од достапната количина. Проверете ги димензиите.",
    update_size: "Ажурирај ја големината во кошничката",
    waiting_for_availability: "Се чека достапност",
    inform_me_when_available: "Го чекате ова?",
    pay_buy: "Плати и купи",
    quantity: "брои",
    quantity_in_basket: "Предмети во количка",
    count_unit: "x",
    remove: "Отстрани",
    add_to_basket: "Додади го во кошничка",
    buy: "Купи",
    subscribe_now: "Претплати се сега",
    unsubscribe: "Отпишете се",
    select_a_subscription_plan: "Прво изберете план!",
    manage_subscriptions: "Управувајте со претплати",
    notifications: {
      inform_add_success: "Ќе ве известиме кога ќе биде достапно.",
      inform_remove_success: "Отстранети сте од листата на чекање.",
    },
    zip_pin_input: "Поштенски код / PIN",
    zip_pin_not_available_msg: "Не е достапно на оваа локација!",
    zip_pin_placeholder: "Изберете поштенски/PIN код...",
    sales_location: "Од каде купувате?",
    sales_location_country: "Земја",
    sales_location_state: "Област или регион",
    sales_location_postal: "Поштенски број",
    sales_location_use: "Користи ја оваа локација",
    sales_location_saved: "Локацијата е избрана",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Преглед",
    spec: "Спец",
    comments: "Коментари",
    price: "Цена",
    rate: "Оцени",
    comment: "Коментар",
    warranty: "Гаранција",
    return_policy: "Политика за враќање",
    guide: "Водич",
    shipping: "Испорака",
    related_products_title: "Поврзани производи",
    related_categories_title: "Откријте во колекциите",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Историја на нарачки",
      profile: "Мој Профил",
      favorites: "Омилени артикли",
      gift_cards: "Картички за подароци",
      return_requests: "Вратени нарачки",
      basket: "Купувачка кошничка",
    },
    user_menu: {
      my_shops: "Мои продавници",
      go_to_admin: "Управувајте со {shop_name}",
      exit_from: "Одјавете се {shop_name}",
      logout_failed: "Одјавувањето не успеа. Обидете се повторно.",
      chips: "{chips} Чипови",
    },
    login_to_shop: "Најавете се во продавницата",
    login_to_shop_short: "Логирај Се",
    item_in_basket_message: "{count} Оваа ставка е во вашата кошничка.",
    search_title: "Пребарувајте во продавницата {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Количка",
    basket_is_empty: "Вашата количка е празна.",
    total_price: "Вкупно",
    view_basket: "Вашата кошничка",
    more: "Повеќе ...",
    accept_and_pay: "Исплата",
    items: "Ставки",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Одбиено",
    table: {
      code: "Код за нарачка",
      reserved: "Датум",
      delivery_state: "Статус на достава",
      price: "Вкупна цена",
      status: "Статус на плаќање",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Код за нарачка",
      items: "Предмети",
      reserved: "Датум",
      delivery_state: "Најновиот статус",
      price: "Вкупна цена",
      status: "Статус на плаќање",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Честитка",
      comments: "Коментари",
      favorites: "Омилени",
      return_requests: "Се враќа",
      addresses: "Адреси",
      profile: "профил",
      orders: "Нарачки",
      wallets: "Паричници",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Мои паричници",
    subtitle: "Ако ги исполнувате условите и е активна програма за поврат на средства, дел од вашата нарачка ќе биде префрлен во вашиот паричник. Овие средства можете да ги користите за следното купување."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'Салдо на мојот паричник',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Со цел",

    hero: {
      placed: "Нарачано на {date}",
      items: "{count} производ | {count} производи",
      track: "Следи ја пратката",
      cancel_countdown: "Преостанато време пред нарачката да биде откажана:",
      pay: { title: "Завршете го плаќањето", lead: "Вашата нарачка е зачувана. Платете сега и ќе ја испратиме до продавачот." },
      review: { title: "Нарачката е примена", lead: "Продавачот ја прегледува вашата нарачка и наскоро ќе ја потврди." },
      confirmed: { title: "Нарачката е потврдена", lead: "Продавачот ја потврди вашата нарачка и ќе почне да ја подготвува." },
      preparing: { title: "Вашата нарачка се подготвува", lead: "Продавачот ја подготвува вашата нарачка." },
      sent: { title: "На пат кон вас", lead: "Вашата нарачка е испратена. Следете ја со податоците за следење подолу." },
      pickup: { title: "Подготвена за подигање", lead: "Вашата нарачка ве чека на местото за подигање." },
      pickup_action: "Детали за подигање",
      delivered: {
        title: "Доставено",
        lead: "Вашата нарачка е завршена. Ви благодариме за купувањето.",
        lead_dated: "Вашата нарачка е доставена на {date}.",
        lead_return: "Производите што може да се вратат, можете да ги вратите до {date}.",
      },
      cancelled: { title: "Нарачката е откажана", lead: "Оваа нарачка е откажана." },
    },

    credit_notes: {
      title: "Книжни одобренија",
      invoice: "Оригинална фактура",
      issued: "Издадено на {date}",
      full: "Целосен поврат",
      partial: "Делумен поврат",
      preview: "Прегледај PDF",
      preview_named: "Прегледај PDF за книжно одобрение {number}",
      download: "Преземи PDF",
      download_named: "Преземи PDF за книжно одобрение {number}",
      unavailable: "Книжните одобренија не може да се вчитаат.",
      denied: "Книжните одобренија не се достапни со овој пристап до нарачката.",
      pdf_unavailable: "Овој PDF не може да се отвори. Обидете се повторно.",
      retry: "Обиди се повторно",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Плаќање",
      payment_waiting: "Се чека плаќање",
      payment_completed: "Платено",
      table: {
        title: "Наслов",
        amount: "износ",
        description: "Опис",
      },
      total_payment: "Износот платен",
      discount: "Попуст",
      discount_code: "Код за попуст",
      delivery_fee: "Трошоци за испорака",
      delivery_fee_after: "Не се плаќа испорака",

      total_price: "Вкупна цена на артиклите",
      total_items_discount: "Попуст на артикли",
      total_price_after_offers: "Вкупно по аплицирање понуди",
      total_order_price_before_tax: "Вкупна цена пред оданочување",

      buyer_payment: "Износ за плаќање на купувачот",

      payment_is_in_require_capture_message:
        "Ја примивме вашата уплата, но сè уште не е наплатена.",
      settle_the_earlier_bill_first: "Прво подмирете ја претходната сметка!",
      total: "Вкупно",
      invoice_pdf: "Преземи фактура (PDF)",
      details: "Детали за плаќањето",
      subscribed: "Претплатата е активна",
      unsubscribed: "Претплатата е откажана",
      not_paid_yet: "Сè уште не е платено",
      cash_review_pending: "Плаќањето во готово се проверува",
      by_subscription: "Со претплата",
      portal: "Управувај со претплатата",
      portal_note: "Историја на наплата, тековни планови и зачувани начини на плаќање.",
    },
    billing: {
      title: "Податоци за наплата",
      tax_id: "Даночен број",
    },
    chat: {
      empty: "Имате прашања за оваа нарачка? Пишете му на продавачот тука.",
      placeholder: "Напишете порака до продавачот",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Клиентот не се појави",
      your_timezone: "Вашата временска зона",
      provider_time: "Време на давателот на услугата",
      add_to_calendar: "Додај во календар",
      appointment_reminder: "Испратете ми е-пошта еден час пред терминот",
      title: "Напредок на услугата",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Барања за враќање",
    },
    files: {
      scan_note: "Скенирајте ги преземените датотеки со антивирус пред да ги отворите.",
      count: "{count} датотека | {count} датотеки",
      contact: "Контактирајте со продавницата",
      paused: "Преземањата се паузирани.",
      paused_until: "Преземањата се паузирани до {date}.",
      paused_note: "Вашата датотека е безбедна, а нарачката останува во вашата сметка. Контактирајте со продавницата.",
      paused_until_note: "Преземањата на продавницата се засега потрошени. Вашата датотека е безбедна, а нарачката останува во вашата сметка. Контактирајте со продавницата ако датотеката ви треба порано.",
      paused_list_note: "Контактирајте со продавницата ако датотеката ви треба порано.",
      gone: "Оваа датотека повеќе не е достапна.",
      gone_note: "Контактирајте со продавницата. Вашата нарачка и сметкопотврдата остануваат во вашата сметка.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Откажување од нарачката",
      withdrawn: "Се откажавте од оваа нарачка.",
      until: "Можете да се откажете од оваа нарачка до {date}.",
      expired: "Рокот за откажување од оваа нарачка истече.",
      expired_on: "Рокот за откажување од оваа нарачка истече на {date}.",
      no_auto_refund:
        "Автоматскиот поврат не е поддржан за овој начин на плаќање. Контактирајте со продавачот.",
      action: "Откажи се од нарачката",
      confirm_title: "Потврдете го откажувањето од нарачката",
      confirm_message:
        "Со ова дејство се бара целосен автоматски поврат на платениот износ. Ако нарачката сè уште не е испратена, таа ќе биде автоматски откажана.",
      confirm_check:
        "Потврдувам дека сакам да се откажам од оваа нарачка и да побарам целосен поврат.",
      confirm_action: "Потврди откажување",
      submitted: "Откажувањето од нарачката е поднесено.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Испорака",
      subtitle: "Информации за купувачот",
      confirm_received_action: "Потврдете го приемот на производот",
      confirm_received_info:
        "Кликнете на копчето за потврда доколку сте ја примиле нарачката. Доколку е потребно, ќе можете да поднесете упатување доколку добиете потврда.",
      confirm_title: "Ја добивте нарачката?",
      confirm_pickup_title: "Ја подигнавте нарачката?",
      confirm_auto: "Во спротивно, ќе заврши автоматски {when}.",
      Recipient: "Примател",
      bill: "Фактура",
      name: "Име",
      tel: "Телефон",
      email: "Е-пошта",
      country: "Земја",
      state: "држава",
      city: "Градот",
      address: "Адреса",
      building_no: "Број на зграда",
      unit_no: "Број на единица",
      postal_code: "Поштенски код",
      description: "Опис",
      order_delivered: "Нарачката е доставена.",
      delivery_time: "Време на испорака",
      tracking_code: "Код за следење",
      tracking_url: "УРЛ за следење",
      copy: "Копирај",
      copied: "Копирано",
      track_carrier: "Следи на страницата на превозникот",
      delivered_on: "Доставено на {date}.",
      picked_up_on: "Подигнато на {date}.",
      cancelled_before_ship:
        "Оваа нарачка е откажана пред да биде испратена. Ништо нема да биде доставено.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Ажурирања за пратката",
        pickup_title: "Ажурирања за подигањето",
        carrier: "Испратено со",
        service: "Услуга за испорака",
        courier: "Курир на продавницата",
        store: "Достава од продавницата",
        call_courier: "Јави се на курирот",
        waiting: "Ажурирањата за следење ќе се појават тука откако нарачката ќе биде испратена.",
        waiting_pickup:
          "Тука ќе видите кога вашата нарачка ќе биде подготвена за подигање.",
        placed: "Нарачката е направена",
        scheduled: "Закажано подигање од превозникот",
        sent_service: "Предадено на {carrier}",
        sent_courier: "Предадено на курирот",
        sent_store: "Испратено од {seller}",
        ready: "Подготвено за подигање",
        ready_note: "Вашата нарачка ве чека на местото за подигање.",
        transit: "Во транзит",
        transit_service:
          "{carrier} ја пренесува вашата пратка. Новите скенирања од превозникот ќе се појавуваат тука.",
        transit_courier: "{carrier} е на пат со вашата нарачка.",
        transit_store:
          "{seller} сам ја доставува оваа нарачка. Овој начин нема следење во живо.",
        scan: "Ажурирање од превозникот",
        cod_paid: "Плаќањето е наплатено при испорака",
        delivered: "Доставено",
        delivered_note: "Предадено на примачот",
        picked_up: "Подигнато",
        picked_up_note: "Подигнато на местото за подигање",
        returned: "Вратено кај продавачот",
        returned_note: "Пратката е вратена и не стигна до вас.",
        canceled: "Пратката е откажана",
        canceled_note: "Продавачот или превозникот ја откажа оваа пратка.",
        next_delivery: "Достава",
        next_pickup: "Подигање",
      },

      notifications: {
        confirm_delivery: "Вашата нарачка е потврдена.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Гаранција за оригиналност на стоката",
      return: "Врати се",
      return_item: "Врати го производот",
      customized: "Прилагодено",
      waiting_confirm: "Се чека продавачот да го потврди овој производ",
      returnable_until: "Може да се врати до {date}",
      return_requested: "Побарано враќање",
      view_request: "Прегледај го барањето",
      table: {
        product: "Име на производ",
        count: "брои",
        unit_price: "Единечната цена",
        total_price: "Вкупна цена",
        discount: "Попуст",
        final_price: "Конечна цена",
        returned: "Се врати",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Врати се",
    count_input: "Број на вратени предмети",
    count_input_message: "Колку предмети враќате?",
    reason_input: "Причина за враќање",
    reason_input_message: "Изберете ја причината за враќање на оваа ставка.",
    note_input: "Опис",
    note_input_hint: "Опишете ја причината за враќањето..",
    note_input_message:
      "Опишете ја причината за враќање на оваа ставка доколку е потребно.",
    media_message:
      "Можете да прикачите слика, аудио или видео од производот овде за да добиете подобра поддршка за информациите за статусот на производот. Избирањето на датотеката автоматски ќе се испрати и потврди.",
    video: "Видео",
    voice: "Глас",
    add_action: "Испрати барање за враќање",
    notifications: "Вашето барање за враќање е успешно регистрирано.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Со цел",
    info: {
      title: "Купен виртуелен производ",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Мои лични податоци",
    name: "Име",
    email: "Е-пошта",
    tel: "тел",
    identity: "Автентикација",
    success_kyc: "Потврден KYC",
    no_kyc: "Без KYC",
    club: "Корисничко ниво",
    subscription: "Претплата за вести",
    leave_shop: "Напуштете ја продавницата и отстранете ги сите клиенти на ниво",
    leave_shop_action: "Напуштете ја продавницата",
    edit_personal_info: "Уредете ги личните податоци",
    leave_dialog: {
      title: "Напуштете ја продавницата",
      message:
        "Отпишувањето на оваа продавница нема да ги избрише информациите и записите за вашата нарачка.",
      action: "Остави",
    },
    notifications: {
      leave_success: "Напуштете ја продавницата",
    },
    club_table: {
      discount: "Попуст",
      limit: "Граница",
      currency: "Валута",
      free_shipping: "Бесплатна испорака",
    },

    my_profile: {
      title: "Мој профил",
      subtitle: "Ова се информациите од мојот кориснички профил за продавницата.",
      edit_action: "Уреди профил"
    },
    subscribe_status: {
      subscribed: "Претплатен сум да ги добивам најновите вести и промоции преку е-пошта.",
      unsubscribed: "Не сум претплатен да добивам вести или промоции преку е-пошта."
    },
    my_club: {
      subtitle: "Моето клубско ниво и неговите придобивки."
    },
    kyc: {
      subtitle: "Ова се моите глобални информации за идентификација."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Аванс за резервација",
    deposit_preview: {
      now: "Аванс сега",
      confirms: "Продавачот потврдува",
      manual: "Без автоматска наплата",
      later: "Платете по потврдата",
      note: "Авансот се одзема од вкупниот износ. Платете го остатокот на страницата на нарачката.",
      refunds: "Враќање на авансот",
      rate: "{percent}% од вашиот аванс",
      kept: "Продавачот задржува",
    },
    service_balance: "Остаток по потврда од продавачот",
    service_cancel_refund: "Поврат при откажување",
    service_no_show_refund: "Поврат при недоаѓање",
    service_other_refund: "Сите други уплати се враќаат во целост.",
    service_deposit_separate: "Нарачајте ги одделно услугите за кои е потребен аванс.",
    vendor_service_contact_notice: "Продавачите што ја обработуваат оваа нарачка може да ја видат вашата е-пошта и името или телефонскиот број што ќе ги внесете.",
    order_summary: "Преглед на нарачката",
    bill_unavailable: "Не можевме да го пресметаме вкупниот износ.",
    retry_bill: "Обидете се повторно",
    title: "Купувачка кошничка",
    total_price: "Вкупна количина",
    shipping: "Трошоци за испорака",
    free_shipping: "Бесплатна испорака",
    shipping_not_pay: "Не се вклучени",
    total_discount: "Вкупен попуст",
    customer_club: "Член на клубот на клиенти",
    customer_club_discount: "Членски попуст",
    final_price: "Конечно плаќање",
    lead_time: "Време на подготовка",
    lead_time_unit: "Час",
    receive_time: "Претпочитано време за испорака",
    select_time: "Изберете Време на испорака",
    no_select_time: "Што е можно поскоро",
    transportation_type: "Тип на испорака",
    days_input: "Денови на испорака",
    days_input_label: "Денови",
    days_input_no_data: "Изберете барем еден ден",
    time_input: "Време на испорака",
    time_input_label: "Испорака на",
    time_input_label_no_data: "Изберете барем еден временски интервал",
    support_cod: "Готовина при испорака",
    not_support_cod: "Не можам да плаќам локално!",
    final_confirm_action: "Потврда за конечна нарачка",
    pay_and_complete_action: "Плати сега",
    pre_confirm_service: "Поднесете барање",
    cross_selling_discount: "Попуст за колекција",

    errors: {
      no_address: "Изберете ја адресата на која сакате да се испрати вашата нарачка.",
      no_phone: "Внесете број за контакт за да го координирате приемот на стоката.",
      select_billing_country: "Изберете ја вашата земја за наплата",
      select_billing_state: "Изберете го вашиот даночен регион",
    },
    same_billing_address: "Информации за наплата исто како и информации за примачот",
    invoice_recipient: "Примач на фактурата",
    same_billing_address_desc:
      "Адресата за наплата е иста како и адресата за испорака.",
    custom_billing_info: "Различни информации за наплата",
    custom_billing_info_desc:
      "Можете да го внесете вашиот ДАНОЧЕН број и да поставите друга адреса за наплата.",
    basket_empty: "Кошницата е празна",
    browse_products: "Продолжете со купување",
    extra_shipping_count: "Ќе добиете {count} пакети.",
    select_location_error:
      "Најдете го местото на прием на пратката на картата и кликнете на индикаторот во средината на картата за да ја одредите точната адреса на примачот.",

    billing_business_desc: "Тоа е деловна сметка со ДАНОЧЕН број.",
    billing_personal_desc: "Тоа е лична сметка.",
    business_vat: {
      enter_details: "Внесете податоци за наплата",
      street_address: "Улица и број",
      number_hint: "За проверка на ДДВ во ЕУ, вклучете го префиксот на земјата.",
      verification_details:
        "При проверката, вашиот ДДВ број и деловните податоци се испраќаат до Системот за размена на информации за ДДВ на ЕУ (VIES).",
      verify: "Провери го ДДВ бројот",
      complete_details: "За проверка, внесете го регистрираното име на фирмата и целосната адреса за наплата.",
      verified: "ДДВ бројот и деловните податоци се проверени. За оваа нарачка важат стандардните даночни правила.",
      reverse_charge: "ДДВ бројот е проверен. За подобните производи во оваа нарачка се применува пренесување на даночната обврска.",
      invalid: "ДДВ бројот не може да се потврди. Проверете го бројот и земјата. Важат стандардните даночни правила.",
      unavailable: "Проверката на ДДВ привремено не е достапна. Важат стандардните даночни правила.",
      identity_unconfirmed: "VIES не можеше да ги потврди овие деловни податоци. Проверете го регистрираното име и адреса. Важат стандардните даночни правила.",
      not_eligible: "Оваа нарачка не ги исполнува условите за проверка на ДДВ во ЕУ. Важат стандардните даночни правила.",
      save_failed: "Промените на податоците за наплата не може да се зачуваат.",
      retry_save: "Обиди се повторно да зачуваш",
    },
    removed_items: {
      title: "Не е вклучено во оваа нарачка",
      hint: "Сѐ уште можете да го купите остатокот од кошничката. Ако вашата локација или адреса е погрешна, исправете ја и производот ќе се врати во кошничката.",
    },

    no_billing_title: "Без наплата",
    no_billing_desc: "Оставете ја празна адресата за наплата.",

    can_pay_cod_message:"Можете да ја платите оваа нарачка во готово при испорака.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "x",
    lead_unit: "Час",
    count_input: "брои",
    edit_add_ons: "Уреди ги додатоците",

    price_changed: "Цената е променета. нова цена:",
    offer: "Добијте {count}x артикли со {percent}% попуст",
    offer_free: "Добијте {count}x бесплатно",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Мои адреси",
    subtitle:"Погледнете ги зачуваните адреси тука и лесно додајте нова.",
    new_action: "Нова адреса",
    receiver: "Примател",
    address: "Адреса",
    building_no: "регистарска табличка",
    building_unit: "единица",
    postcode: "Поштенски код",
    tel: "тел",
    description: "Забелешка",

    map: {
      title: "Мои адреси",
      confirm: "Регистрација на адреса",
      address_type: "Адреса",
      receptor_type: "Примател",
    },
    add_dialog: {
      title: "Име на нова адреса",
      message: "Внесете наслов за нова адреса.",
      address_name_input: "Адреса (задолжително)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Барања за враќање",
    subtitle:"Погледнете ги вашите барања за враќање тука. За артикли со политика за враќање, можете да поднесете барање на страницата на нарачката.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Листа на желби",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Мои коментари",
    first_post: "Прв пост",
    last_edit: "Последно уредување",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Мои картички за подароци",
    add_action: "Додадете картичка",
    add_card_dialog: {
      title: "Додадете картичка за подарок",
      message:
        "Внесете го бројот на картичката и безбедносната шифра. На вашата сметка ќе се додаде картичка за подарок.",
      card_number_input: "Број на картичка",
      info: "Напомена: При купување од продавница ќе ви биде прикажана опцијата за плаќање со подарок картички. Со избирање на оваа опција, износот на вашето салдо за надополнување ќе се одземе од износот на нарачката.",
      add_action: "Регистрација на картичка",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Споредете го производот",
    action_button: "Споредете",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Ниту еден производ не беше додаден на списокот за споредба.",
      price: "Цена",
      type: "Тип",
      brand: "Бренд",
      warranty: "Гаранција",
      variants_comparison: "Споредете ги варијантите на производите",
      spec: "Технички спецификации",
      pros: "Добрите",
      cons: "Конс",
      user_review: "Коментарите на корисниците",
      rating: "Рејтинг",
      rating_count: "Број на прегледи",
      info: "Можете да ја споделите оваа табела за споредба на производи со вашите пријатели со испраќање на следнава врска или да пристапите подоцна со зачувување на оваа врска.",
      copy_action: "Копирај врска за споредба",
      check_list: ["Да", "Има"],
      cross_list: ["бр", "Нема"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Само оригинали",
    only_has_discount: "Само со попуст",
    price_range: "Опсег на цени",
    brands: "Бренд",
    main_shop_page: "Чувајте ја главната страница",
    home: "Дома",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Почитуван {user}, го купивте овој производ. Што мислите за овој производ?",
    notification: {
      title: "Секоја чест",
      message: "Вашиот коментар е снимен.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Блог",
    add_new_blog: "Нов блог",
    popular: "Популарни",
    topics: "Теми",
    suggestions: "Предлози",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "За нас",
    terms: "Услови за користење",
    privacy: "Политика за приватност",
    contact_us: "Контактирајте не",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Формулар за контакт со нас",
    name: "Име",
    email: "Е-пошта",
    phone: "Телефон",
    message: "Порака",
    notifications: {
      success: "Твојата порака не е пратена.",
    },
    submitted_title: "Ви благодариме што допревте до нас!",
    submitted_message:
      "Го цениме вашето време за да не контактирате. Вашата порака е примена и нашиот тим моментално ја разгледува. Ќе одговориме што е можно поскоро и ви благодариме за трпението во ова време. Вашиот интерес и повратни информации се важни за нас, и ние сме посветени да ви ја обезбедиме најдобрата можна поддршка.",
  },
  store_chat: {
    title: "Разговор",
    open_chat: "Пишете ни",
    close: "Затвори го разговорот",
    write: "Напишете порака",
    photo: "Додај фотографија",
    photo_sign_in: "Најавете се за да додадете фотографија",
    photo_invalid: "Изберете фотографија PNG, JPEG или WebP до 5 MB.",
    photo_label: "Фотографија",
    remove_photo: "Отстрани ја фотографијата",
    emoji: "Емоџи",
    hello: "Здраво, {name},",
    hello_guest: "Здраво,",
    help: "како да ви помогнеме?",
    open: "Сега е отворено",
    open_until: "Сега е отворено, до {time}",
    closed: "Сега е затворено",
    closed_until: "Затворено, отвораме: {time}",
    back_at: "Се враќаме: {time}",
    day_time: "{day} во {time}",
    answer_minutes: "Обично одговараме за неколку минути",
    answer_hours: "Обично одговараме за еден час | Обично одговараме за {count} часа",
    answer_days: "Обично одговараме за еден ден | Обично одговараме за {count} дена",
    answer_morning: "Ќе одговориме наутро",
    answer_open: "Ќе одговориме кога повторно ќе отвориме",
    team: "{names} одговара тука | {names} одговараат тука",
    answered: "Нов одговор од {name}",
    typing: "Пишува…",
    from: "{name} од {shop}",
    about: "Тема: {name}",
    this_product: "Овој производ",
    order: "Нарачка {code}",
    quick: "Брзи одговори",
    conversations: "Вашите разговори",
    sign_in: "Најави се",
    sign_in_help: "Видете ги вашите разговори и нарачки",
    fresh: "Нов разговор",
    start: "Започни нов разговор",
    end: "Заврши го разговорот",
    ended: "Разговорот заврши: {day}",
    rate: "Како се снајдовме?",
    rate_help: "{name} и тимот ја гледаат вашата оценка.",
    rate_help_team: "Нашиот тим ја гледа вашата оценка.",
    thanks: "Ви благодариме!",
    rate_1: "Лошо",
    rate_2: "Слабо",
    rate_3: "Во ред",
    rate_4: "Добро",
    rate_5: "Одлично",
    where: "Каде да ви одговориме?",
    where_help: "Нашиот одговор стигнува тука и по е-пошта.",
    name: "Вашето име",
    send_message: "Испрати порака",
    sent_title: "Пораката е испратена",
    away: "Сега сме затворени. Нашиот одговор стигнува и по е-пошта.",
    away_until: "Сега сме затворени, отвораме: {time}. Нашиот одговор стигнува и по е-пошта.",
    sent: "Испратено",
    not_sent: "Не е испратено",
    retry: "Обиди се пак",
    copy_code: "Копирај го кодот",
    off: "попуст",
    use_in_cart: "Искористи во кошничката",
    used: "Применет во вашата кошничка",
    cart_empty: "Прво додајте производ во кошничката, па искористете го овој код.",
    from_price: "Од {price}",
    up_to: "До {price}",
    until: "до {date}",
    gift_card: "Картичка за подарок",
    gift_added: "Додадена на вашата сметка",
    gift_cards: "Моите картички за подароци",
    in_cart: "Во вашата кошничка",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Потврда за плаќање",
      payment_success: "Плаќањето е завршено.",
      buy_title: "Купи",
      pay_by_giftcards: "Вашата нарачка е платена со картичка за подарок.",
      free_order: "Вашата нарачка е бесплатна.",
      pay_by_cod: "Вашата нарачка е додадена како готовина при испорака.",
      pay_by_dir:
        "Вашата нарачка е успешно додадена. Сега можете да платите со директен трансфер на пари, а потоа да ја поставите потврдата за плаќање на страницата за нарачка.",
      pay_title: "Плаќање",
      qr_code_payment: "Создадена е адреса за QR код за плаќање.",
      connecting_to_online_gateway: "Поврзување на порталот за онлајн плаќање.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Остана до почеток",
    title_between_start_end: "Остана до крај",
    title_after_end: "Завршено",
    title_no_start_end: "Без временски период!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Можете да добиете еден подарок по нарачка.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Избери купон",
    coupon_code: "Код на купон",
    add_coupon: "Додадете купон",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Формата за авокадо не е овозможена!",
    last_update: "Последно ажурирање:",
    step1:
      "1. Внесете го името и деталите на производот што сакате да го нарачате и кликнете на копчето Додај.",
    title_plc: "Внесете го името на производот.",
    description_plc: "Дали имате повеќе описи на производи?",
    link_plc: "Дали имате линк до производот?",
    image: "Слика на производот",
    image_msg: "Ако е потребно, можете да ја испратите сликата на производот.",
    add_item: "Додадете ставка",
    items_list: "Список на барани производи",
    currency_msg: "Износот на оваа нарачка мора да го платите со оваа валута.",
    step2:
      "2. Откако ќе ги додадете сите сакани ставки, кликнете на копчето барање за преглед на нарачката. Во оваа фаза, ќе ја разгледаме нарачката и ќе ве известиме за цената. Со кликнување на овој линк, ќе можете да ја видите врската за цената и плаќањето.",
    order_action: "Регистрација на нарачка",
    show_all: "Покажи се",
    show_accepted: "Прикажи потврдени ставки",
    last_orders: "Список на вашите неодамнешни нарачки",
    pending_status: "под преглед",
    check_now: "Проверете го редот",
    add_new_order: "Направете нова нарачка",
    pay_online: "Плати онлајн",
    pricing_not_completed_message:
      "Вашата нарачка се разгледува. Вашата нарачка ќе биде прегледана и ќе се процени наскоро и ќе можете да ја платите нарачката.",

    select_address_message:
      "Ве молиме внесете ја вашата адреса, а потоа можете да ја поднесете нарачката.",

    delete_item_dialog: {
      title: "Отстранете ја ставката од количката",
      message: "Дали сакате да ја избришете оваа ставка од количката?",
      action: "Да, избришете",
    },

    notifications: {
      order_success: "Вашата нарачка беше успешно поставена.",
      delete_success: "Ставката е избришана.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Создавање нарачка",
    message:
      "Направете список на производи што сакате да ги купите со скенирање на кодот на производот.",

    currency_msg: "Валутата со која сакате да платите.",
    order_action: "Плаќање",
    add_new_order: "Нов поредок",
    continue_order: "Продолжете со нарачката",

    delete_item_dialog: {
      title: "Отстранете ја ставката од количката",
      message: "Дали сакате да ја избришете оваа ставка од количката?",
      action: "Да, избришете",
    },
    notifications: {
      order_success: "Вашата нарачка беше успешно поставена.",
      delete_success: "Ставката е избришана.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Поставете слика од потврдата за плаќање.",
    upload_payment_receipt_done:
      "✔ Веќе сте ја подигнале сликата од сметката, почекајте наше одобрување. Ако треба да промените, можете да ја замените претходната слика со нова.",
    public_form_title: "Информации за сметката за трансфер на пари",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Листа со обврски",
      message: "Наведете ги насловите на работата што сакате да ја работите и кажете му на купувачот до каде напредувала.",
    },
    booking: {
      title: "Резервација / резервација",
      message: "Оваа нарачка ќе биде обработена во одредено време, клиентот го избрал саканиот период, доколку сакате да направите какви било промени во избраниот период, известете го клиентот.",

      selected_checkin: "Избрано пријавување од клиент",
      selected_checkout: "Избрано одјавување од клиент",
      change_days_question:
        "Дали треба да се менувате за време на избраните денови од клиентот?",
      show_calendar: "Прикажи Календар на нарачки",
    },
    pricing: {
      title: "Цените",
      message: "Колку наплаќате за оваа услуга?",
    },
    subscription: {
      title: "Претплата",
      message:
        "Можете да го изберете периодот на претплата со купување на оваа услуга на дневна основа. Известете го купувачот дали сакате да ги промените стандардните вредности што веќе сте ги внеле.",
      duration: "Период на претплата",
    },
    charge: {
      title: "Полнење",
      message:
        "Наведовте наплата за оваа ставка. Можете да го промените износот на наплатата за предметот купен од клиентот.",
      charge: "Полнење",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Се чека да се провери пристапот...",
    no_access_message:
      "За жал, немате пристап до нашата продавница.<br/> Ве молиме контактирајте со нас.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Споделете нарачка",
    title: "Споделете ја оваа нарачка со други.",
    message:
      "Тоа е безбедна врска, споделете ја само со оние што ги познавате. Секој со оваа врска може да ја дуплира вашата нарачка и да ја види избраната адреса. Ќе содржи информации за вашата тековна количка.",
    valid_period: "Оваа врска ќе истече по 48 часа.",
    import_order_action: "Нарачка за увоз",
    retrieve_dialog_title: "Враќање на надворешна нарачка",
    address_included: "Споделете ставки од кошница + адреса",
    address_excluded: "Споделете само артикли од кошницата",
    shared_cart_title: "Споделена кошничка",
    shared_cart_help: "Прегледајте ги овие производи и додадете ги во вашата кошничка кога ќе бидете подготвени.",
    shared_cart_quantity: "Количина: {count}",
    shared_cart_action: "Додај во мојата кошничка",
    shared_cart_added: "Производите се додадени во вашата кошничка",
    shared_cart_add_failed: "Производите не може да се додадат. Обидете се повторно.",
    shared_cart_unavailable: "Оваа врска до кошничката не е достапна. Побарајте од продавницата да ви испрати нова врска.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Цените",
    inventory: "Инвентар",
    discount: "Попуст",
  },

  rating: {
    product_rating_message:
      "Овој производ доби оцена од {rate} од 5 ѕвезди и оценет од {rate_count} луѓе.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Истражува!",
      same_tags_subtitle: "Најдете повеќе значајни поврзани ставки.",
      same_category_subtitle: "Најдете повеќе значајни ставки во оваа категорија.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Нарачајте {product} со",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Погледнете ја продавницата на {vendor}",
  },

  login: {
    welcome: "Добредојдовте",
  },


};
