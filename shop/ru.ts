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
    buy_in_store: "Купить в магазине",
    buy_handoff: "Перейдите в магазин, чтобы завершить покупку.",
    open_image: "Открыть изображение товара",
    select_media: "Выбрать медиафайл {number}",
    previous_media: "Предыдущий медиафайл",
    next_media: "Следующий медиафайл",
    price_unavailable: "Цена недоступна",
    price_unavailable_help: "Цена для этого варианта недоступна. Откройте магазин, чтобы узнать актуальную цену.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Очень бедный", "Бедных", "Нормальный", "Хорошо", "Превосходно"],

  /** @see SFooterSection **/
  footer: {
    map: "карта",
    email: "Эл. адрес",
    phone: "Телефон",
    address: "Адрес",

    copyright:
      "Использование контента только в некоммерческих целях и со ссылкой на источник (ссылка с {shop_title}). Все права принадлежат {shop_title}.",
    powered_by: "Питаться от",
    privacy: "Политика конфиденциальности",
    term_of_use: "Условия эксплуатации",
    shop_app_setting: "Настройка магазина и GDPR",

    dialog_setting: {
      title: "Настройка приложений магазина",
      app_list: "Список приложений",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Распроданный",
    review_unit: "Рассмотрение",
    not_original: "Не оригинальная",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Фильтр",
    native: {
      title: "Вход в приложение",
      message:
        "Это приложение требует доступа к информации об учетной записи вашего магазина. Это включает в себя доступ к имени, контактному номеру, адресу, электронной почте, истории заказов, заказам и публикации комментариев в этом магазине.",
      message_bold:
        "Обязательно используйте официальное приложение магазина, чтобы войти в этот магазин.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Сортировать по",
    title_small: "Сортировать по..",
    nothing: "Ничего",
    most_views: "Большинство просмотров",
    most_likes: "Самый популярный",
    most_recent: "Новейшие",
    most_sell: "Бестселлер",
    cheapest: "Самый дешевый",
    most_expensive: "Самый дорогой",
    only_available: "Имеется в наличии",
    view_mode: {
      normal: "Нормальный",
      grid: "Сетка",
      list: "Список",
      insta: "Инста",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Не настоящие",
    action: "Аукцион",
    compare_limit: "10 предметов лимит",
    compare_add: "Добавить к сравнению",
    compare_be_in_list: "В списке сравнения",

    type: "Тип",
    brand: "Бренд",
    category: "Категория",
    discount: "Скидка",
    track_price: "Отследить цену",
    waiting_for_auction: "В ожидании аукциона?",
    inform_auction: "Расскажите об аукционе",
    return_in_days: "{days} Дней Гарантия Возврат",
    support24h7: "Поддержка 24 часа 7 дней",
    support_normal: "Поддержка рабочего времени",
    original_guarantee: "Оригинальная гарантия",
    cod_payment: "Поддержка наложенным платежом",

    pros: "Плюсы",
    cons: "Минусы",

    external_link: "Прочитайте больше",
    notifications: {
      congratulation: "Поздравления",
      waiting_list_add_success:
        "Мы сообщим вам, когда этот товар будет продан с аукциона.",
      waiting_list_delete_success: "Вы вышли из списка ожидания аукциона.",
    },

    offer_message: "Купите {min_quantity} и получите скидку {percent}% на эти товары",
    up_to: "До {per_order}x за заказ",
    get_free: "ПОЛУЧИТЬ БЕСПЛАТНО",
    get_off: "ПОЛУЧИТЕ СКИДКУ {percent}%",
    select_a_vendor_message: "Выберите поставщика.",
    product_description_header: "Представляем {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Оплачиваемое количество · {count} {unit}",
    estimated_total: "Предварительная сумма",
    enter_area: "Введите ширину и длину",
    enter_volume: "Введите ширину, длину и высоту",
    check_dimensions: "Проверьте отмеченные размеры",
    minimum_size: "Минимум к оплате · {count} {unit}",
    invalid_dimension: "Введите {range} {unit}",
    min_dimension: "Не менее {min} {unit}",
    max_dimension: "Не более {max} {unit}",
    size_unavailable: "Этот размер выходит за пределы доступного количества. Проверьте размеры.",
    update_size: "Обновить размер в корзине",
    waiting_for_availability: "Ожидание доступности",
    inform_me_when_available: "Ждать этого?",
    pay_buy: "Оплатить и купить",
    quantity: "Считать",
    quantity_in_basket: "Товары в корзине",
    count_unit: "Икс",
    remove: "Удалять",
    add_to_basket: "Добавить в корзину",
    buy: "Купить",
    subscribe_now: "Подпишись сейчас",
    unsubscribe: "Отписаться",
    select_a_subscription_plan: "Сначала выберите план!",
    manage_subscriptions: "Управление подписками",
    notifications: {
      inform_add_success: "Мы сообщим вам, когда он будет доступен.",
      inform_remove_success: "Вы были исключены из списка ожидания.",
    },
    zip_pin_input: "Индекс / PIN",
    zip_pin_not_available_msg: "Недоступно в этом регионе!",
    zip_pin_placeholder: "Выберите ZIP/PIN-код...",
    sales_location: "Откуда вы покупаете?",
    sales_location_country: "Страна",
    sales_location_state: "Регион или область",
    sales_location_postal: "Почтовый индекс",
    sales_location_use: "Использовать это местоположение",
    sales_location_saved: "Местоположение выбрано",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Рассмотрение",
    spec: "Спецификация",
    comments: "Комментарии",
    price: "Цена",
    rate: "Показатель",
    comment: "Комментарий",
    warranty: "Гарантия",
    return_policy: "Политика возврата",
    guide: "Руководство",
    shipping: "Перевозки",
    related_products_title: "Сопутствующие товары",
    related_categories_title: "Откройте для себя в коллекциях",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "История заказов",
      profile: "Мой профайл",
      favorites: "Любимые предметы",
      gift_cards: "Подарочные карты",
      return_requests: "Возвращенные заказы",
      basket: "Корзина",
    },
    user_menu: {
      my_shops: "Мои магазины",
      go_to_admin: "Управление {shop_name}",
      exit_from: "Выйти {shop_name}",
      logout_failed: "Не удалось выйти. Попробуйте еще раз.",
      chips: "{chips} фишек",
    },
    login_to_shop: "Войти в магазин",
    login_to_shop_short: "Авторизоваться",
    item_in_basket_message: "{count} Этот товар в вашей корзине.",
    search_title: "Искать в магазине {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Корзина",
    basket_is_empty: "Ваша корзина пуста.",
    total_price: "Общее",
    view_basket: "Ваша корзина",
    more: "Более ...",
    accept_and_pay: "Проверить",
    items: "Предметы)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Отклоненный",
    table: {
      code: "Код заказа",
      reserved: "Дата",
      delivery_state: "О состоянии доставки",
      price: "Итоговая цена",
      status: "Статус платежа",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Код заказа",
      items: "Предметы",
      reserved: "Дата",
      delivery_state: "Последний статус",
      price: "Итоговая цена",
      status: "Статус платежа",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Подарочная карта",
      comments: "Комментарии",
      favorites: "Избранное",
      return_requests: "Возвращает",
      addresses: "Адреса",
      profile: "Профиль",
      orders: "Заказы",
      wallets: "Кошельки",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Мои кошельки",
    subtitle: "Если вы соответствуете условиям и программа кэшбэка активна, часть суммы заказа будет зачислена в ваш кошелек. Вы сможете использовать эти средства при следующей покупке."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Баланс моего кошелька",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "порядок",

    hero: {
      placed: "Оформлен {date}",
      items: "Товаров: {count} | Товаров: {count}",
      track: "Отследить посылку",
      cancel_countdown: "До отмены заказа осталось:",
      pay: { title: "Завершите оплату", lead: "Ваш заказ сохранен. Оплатите его сейчас, и мы передадим его продавцу." },
      review: { title: "Заказ получен", lead: "Продавец проверяет ваш заказ и скоро его подтвердит." },
      confirmed: { title: "Заказ подтвержден", lead: "Продавец подтвердил ваш заказ и приступит к его подготовке." },
      preparing: { title: "Ваш заказ готовится", lead: "Продавец собирает ваш заказ." },
      sent: { title: "Заказ в пути", lead: "Ваш заказ отправлен. Отслеживайте его по данным ниже." },
      pickup: { title: "Готов к выдаче", lead: "Ваш заказ ждет вас в пункте выдачи." },
      pickup_action: "Информация о получении",
      delivered: {
        title: "Доставлен",
        lead: "Ваш заказ выполнен. Спасибо за покупку.",
        lead_dated: "Ваш заказ доставлен {date}.",
        lead_return: "Товары, подлежащие возврату, можно вернуть до {date}.",
      },
      cancelled: { title: "Заказ отменен", lead: "Этот заказ был отменен." },
    },

    credit_notes: {
      title: "Корректировочные счета",
      invoice: "Исходный счет",
      issued: "Выставлен {date}",
      full: "Полный возврат",
      partial: "Частичный возврат",
      preview: "Просмотреть PDF",
      preview_named: "Просмотреть PDF корректировочного счета {number}",
      download: "Скачать PDF",
      download_named: "Скачать PDF корректировочного счета {number}",
      unavailable: "Не удалось загрузить корректировочные счета.",
      denied: "С таким доступом к заказу корректировочные счета недоступны.",
      pdf_unavailable: "Не удалось открыть этот PDF. Попробуйте еще раз.",
      retry: "Повторить",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Оплата",
      payment_waiting: "ожидается платеж",
      payment_completed: "Оплаченный",
      table: {
        title: "Заголовок",
        amount: "Количество",
        description: "Описание",
      },
      total_payment: "Выплаченная сумма",
      discount: "Скидка",
      discount_code: "Код скидки",
      delivery_fee: "Стоимость доставки",
      delivery_fee_after: "Доставка не оплачена",

      total_price: "Общая стоимость товаров",
      total_items_discount: "Скидка на товары",
      total_price_after_offers: "Итого после применения предложений",
      total_order_price_before_tax: "Общая стоимость до налогообложения",

      buyer_payment: "Сумма платежа покупателя",

      payment_is_in_require_capture_message:
        "Мы получили ваш платеж, но он еще не был подтвержден.",
      settle_the_earlier_bill_first: "Сначала оплатите предыдущий счет!",
      total: "Итого",
      invoice_pdf: "Скачать счет (PDF)",
      details: "Детали оплаты",
      subscribed: "Подписка активна",
      unsubscribed: "Подписка отменена",
      not_paid_yet: "Еще не оплачено",
      cash_review_pending: "Оплата наличными проверяется",
      by_subscription: "По подписке",
      portal: "Управление подпиской",
      portal_note: "История платежей, текущие тарифы и сохраненные способы оплаты.",
    },
    billing: {
      title: "Платежные данные",
      tax_id: "Налоговый номер",
    },
    chat: {
      empty: "Есть вопросы по заказу? Напишите продавцу здесь.",
      placeholder: "Напишите сообщение продавцу",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Клиент не явился",
      your_timezone: "Ваш часовой пояс",
      provider_time: "Время исполнителя",
      add_to_calendar: "Добавить в календарь",
      appointment_reminder: "Прислать мне письмо за час до встречи",
      title: "Ход выполнения услуги",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Запросы на возврат",
    },
    files: {
      scan_note: "Проверьте скачанные файлы антивирусом, прежде чем открывать их.",
      count: "Файлов: {count} | Файлов: {count}",
      contact: "Связаться с магазином",
      paused: "Скачивание приостановлено.",
      paused_until: "Скачивание приостановлено до {date}.",
      paused_note: "Ваш файл в сохранности, а заказ остаётся в вашем аккаунте. Свяжитесь с магазином.",
      paused_until_note: "Лимит скачиваний магазина пока исчерпан. Ваш файл в сохранности, а заказ остаётся в вашем аккаунте. Если файл нужен раньше, свяжитесь с магазином.",
      paused_list_note: "Если файл нужен раньше, свяжитесь с магазином.",
      gone: "Этот файл больше недоступен.",
      gone_note: "Свяжитесь с магазином. Заказ и чек остаются в вашем аккаунте.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Отказ от заказа",
      withdrawn: "Вы отказались от этого заказа.",
      until: "Вы можете отказаться от этого заказа до {date}.",
      expired: "Срок отказа от этого заказа истек.",
      expired_on: "Срок отказа от этого заказа истек {date}.",
      no_auto_refund:
        "Для этого способа оплаты автоматический возврат средств не поддерживается. Свяжитесь с продавцом.",
      action: "Отказаться от заказа",
      confirm_title: "Подтвердите отказ от заказа",
      confirm_message:
        "Будет запрошен полный автоматический возврат оплаченной суммы. Если заказ еще не отправлен, он будет отменен автоматически.",
      confirm_check:
        "Я подтверждаю, что хочу отказаться от этого заказа и запросить полный возврат средств.",
      confirm_action: "Подтвердить отказ",
      submitted: "Отказ от заказа отправлен.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Доставка",
      subtitle: "Информация о покупателе",
      confirm_received_action: "Подтвердите получение продукта",
      confirm_received_info:
        "Нажмите кнопку подтверждения, если вы получили заказ. При необходимости вы сможете отправить реферала, если получите подтверждение.",
      confirm_title: "Получили заказ?",
      confirm_pickup_title: "Забрали заказ?",
      confirm_auto: "Иначе заказ будет завершен автоматически {when}.",
      Recipient: "Получатель",
      bill: "Счет",
      name: "Имя",
      tel: "Телефон",
      email: "Эл. адрес",
      country: "Страна",
      state: "Состояние",
      city: "Город",
      address: "Адрес",
      building_no: "Номер здания",
      unit_no: "Номер блока",
      postal_code: "Почтовый индекс",
      description: "Описание",
      order_delivered: "Заказ доставлен.",
      delivery_time: "Срок поставки",
      tracking_code: "Код отслеживания",
      tracking_url: "URL отслеживания",
      copy: "Копировать",
      copied: "Скопировано",
      track_carrier: "Отследить на сайте перевозчика",
      delivered_on: "Доставлен {date}.",
      picked_up_on: "Получен {date}.",
      cancelled_before_ship:
        "Этот заказ был отменен до отправки. Доставки не будет.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Статус отправления",
        pickup_title: "Статус получения",
        carrier: "Перевозчик",
        service: "Служба доставки",
        courier: "Курьер магазина",
        store: "Доставка магазином",
        call_courier: "Позвонить курьеру",
        waiting: "Данные отслеживания появятся здесь после отправки заказа.",
        waiting_pickup:
          "Здесь появится отметка, когда заказ будет готов к выдаче.",
        placed: "Заказ оформлен",
        scheduled: "Забор перевозчиком запланирован",
        sent_service: "Передано перевозчику {carrier}",
        sent_courier: "Передано курьеру",
        sent_store: "Отправлено магазином {seller}",
        ready: "Готов к выдаче",
        ready_note: "Ваш заказ ждет вас в пункте выдачи.",
        transit: "В пути",
        transit_service:
          "{carrier} доставляет вашу посылку. Новые отметки перевозчика появятся здесь.",
        transit_courier: "{carrier} уже везет ваш заказ.",
        transit_store:
          "{seller} доставляет этот заказ самостоятельно. Для этого способа нет отслеживания в реальном времени.",
        scan: "Обновление от перевозчика",
        cod_paid: "Оплата получена при доставке",
        delivered: "Доставлено",
        delivered_note: "Вручено получателю",
        picked_up: "Получено",
        picked_up_note: "Получено в пункте выдачи",
        returned: "Возвращено продавцу",
        returned_note: "Посылка была отправлена обратно и не дошла до вас.",
        canceled: "Отправление отменено",
        canceled_note: "Продавец или перевозчик отменил это отправление.",
        next_delivery: "Доставка",
        next_pickup: "Выдача",
      },

      notifications: {
        confirm_delivery: "Ваш заказ подтвержден.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Гарантия оригинальности товара",
      return: "Возврат",
      return_item: "Вернуть товар",
      customized: "Персонализировано",
      waiting_confirm: "Ожидает подтверждения продавцом",
      returnable_until: "Можно вернуть до {date}",
      return_requested: "Запрошен возврат",
      view_request: "Посмотреть запрос",
      table: {
        product: "наименование товара",
        count: "Считать",
        unit_price: "Цена за единицу",
        total_price: "Итоговая цена",
        discount: "Скидка",
        final_price: "Окончательная цена",
        returned: "Вернулся",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Возврат",
    count_input: "Количество возвращенных товаров",
    count_input_message: "Сколько товаров вы возвращаете?",
    reason_input: "Причина возврата",
    reason_input_message: "Выберите причину возврата этого товара.",
    note_input: "Описание",
    note_input_hint: "Опишите причину возврата..",
    note_input_message:
      "При необходимости опишите причину возврата этого товара.",
    media_message:
      "Вы можете загрузить изображение, аудио или видео продукта здесь, чтобы получить лучшую поддержку информации о состоянии продукта. Выбор файла будет автоматически отправлен и подтвержден.",
    video: "видео",
    voice: "Голос",
    add_action: "Отправить запрос на возврат",
    notifications: "Ваш запрос на возврат успешно зарегистрирован.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "порядок",
    info: {
      title: "Приобретенный виртуальный продукт",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Моя личная информация",
    name: "Имя",
    email: "Эл. адрес",
    tel: "Тел.",
    identity: "Аутентификация",
    success_kyc: "Подтвержденный ЗСК",
    no_kyc: "Нет KYC",
    club: "Уровень пользователя",
    subscription: "Подписка на новости",
    leave_shop: "Покиньте этот магазин и удалите всех клиентов уровня",
    leave_shop_action: "Выйти из магазина",
    edit_personal_info: "Изменить личную информацию",
    leave_dialog: {
      title: "Выйти из магазина",
      message:
        "Отказ от подписки на этот магазин не приведет к удалению информации о вашем заказе и записей.",
      action: "Покинуть",
    },
    notifications: {
      leave_success: "Выйти из магазина",
    },
    club_table: {
      discount: "Скидка",
      limit: "Ограничение",
      currency: "Валюта",
      free_shipping: "Бесплатная доставка",
    },

    my_profile: {
      title: "Мой профиль",
      subtitle: "Это информация моего клиентского профиля для магазина.",
      edit_action: "Редактировать профиль"
    },
    subscribe_status: {
      subscribed: "Я подписан на получение последних новостей и акций по электронной почте.",
      unsubscribed: "Я не подписан на получение новостей или акций по электронной почте."
    },
    my_club: {
      subtitle: "Мой клубный уровень и его преимущества."
    },
    kyc: {
      subtitle: "Это моя глобальная идентификационная информация."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Предоплата за бронирование",
    deposit_preview: {
      now: "Предоплата сейчас",
      confirms: "Продавец подтверждает",
      manual: "Без автоматического списания",
      later: "Оплата после подтверждения",
      note: "Предоплата входит в общую сумму. Оплатите остаток на странице заказа.",
      refunds: "Возврат предоплаты",
      rate: "{percent}% от вашей предоплаты",
      kept: "Продавец удержит",
    },
    service_balance: "Остаток после подтверждения продавцом",
    service_cancel_refund: "Возврат при отмене",
    service_no_show_refund: "Возврат при неявке",
    service_other_refund: "Остальные платежи возвращаются полностью.",
    service_deposit_separate: "Оформите услуги с предоплатой отдельным заказом.",
    vendor_service_contact_notice: "Продавцы, которые выполняют этот заказ, видят ваш адрес электронной почты, а также имя и номер телефона, если вы их укажете.",
    order_summary: "Сводка заказа",
    bill_unavailable: "Не удалось рассчитать итоговую сумму.",
    retry_bill: "Попробовать снова",
    title: "Корзина",
    total_price: "Общая сумма",
    shipping: "Стоимость доставки",
    free_shipping: "Бесплатная доставка",
    shipping_not_pay: "Не включено",
    total_discount: "Общая скидка",
    customer_club: "Член Клуба Клиентов",
    customer_club_discount: "Скидка участника",
    final_price: "Последний платеж",
    lead_time: "Время подготовки",
    lead_time_unit: "Час",
    receive_time: "Предпочтительное время доставки",
    select_time: "Выберите время доставки",
    no_select_time: "Так скоро, как возможно",
    transportation_type: "Тип доставки",
    days_input: "Дни доставки",
    days_input_label: "Дней",
    days_input_no_data: "Выберите хотя бы один день",
    time_input: "Срок поставки",
    time_input_label: "Доставка в",
    time_input_label_no_data: "Выберите хотя бы один временной интервал",
    support_cod: "Оплата при доставке",
    not_support_cod: "Невозможно оплатить на месте!",
    final_confirm_action: "Окончательное подтверждение заказа",
    pay_and_complete_action: "Заплатить сейчас",
    pre_confirm_service: "Отправить запрос",
    cross_selling_discount: "Скидка на коллекцию",

    errors: {
      no_address: "Выберите адрес, на который вы хотите, чтобы ваш заказ был отправлен.",
      no_phone: "Введите контактный номер для согласования получения товара.",
      select_billing_country: "Выберите страну для выставления счетов",
      select_billing_state: "Выберите свой налоговый регион",
    },
    same_billing_address: "Платежная информация такая же, как и информация о получателе",
    invoice_recipient: "Получатель счета",
    same_billing_address_desc:
      "Платежный адрес совпадает с адресом доставки.",
    custom_billing_info: "Разная платежная информация",
    custom_billing_info_desc:
      "Вы можете ввести свой налоговый номер и указать другой адрес для выставления счетов.",
    basket_empty: "Корзина пуста",
    browse_products: "Продолжить покупки",
    extra_shipping_count: "Вы получите {count} посылок.",
    select_location_error:
      "Найдите на карте место получения отправления и нажмите на индикатор в середине карты, чтобы определить точный адрес получателя.",

    billing_business_desc: "Это бизнес-аккаунт с налоговым номером.",
    billing_personal_desc: "Это личный кабинет.",
    business_vat: {
      enter_details: "Введите платежные данные",
      street_address: "Улица и номер дома",
      number_hint: "Для проверки номера плательщика НДС в ЕС укажите префикс страны.",
      verification_details:
        "При проверке ваш номер плательщика НДС и данные компании передаются в систему обмена информацией о НДС ЕС (VIES).",
      verify: "Проверить номер НДС",
      complete_details: "Для проверки укажите зарегистрированное название компании и полный платежный адрес.",
      verified: "Номер НДС и данные компании подтверждены. К этому заказу применяются стандартные налоговые правила.",
      reverse_charge: "НДС подтвержден. К соответствующим товарам в этом заказе применяется механизм обратного начисления НДС.",
      invalid: "Не удалось подтвердить номер НДС. Проверьте номер и страну. Применяются стандартные налоговые правила.",
      unavailable: "Проверка НДС временно недоступна. Применяются стандартные налоговые правила.",
      identity_unconfirmed: "Системе VIES не удалось подтвердить данные компании. Проверьте зарегистрированное название и адрес. Применяются стандартные налоговые правила.",
      not_eligible: "Этот заказ не подлежит проверке НДС ЕС. Применяются стандартные налоговые правила.",
      save_failed: "Не удалось сохранить изменения платежных данных.",
      retry_save: "Повторить сохранение",
    },
    removed_items: {
      title: "Не включено в этот заказ",
      hint: "Остальные товары из корзины по-прежнему можно купить. Если ваше местоположение или адрес указаны неверно, исправьте их, и товар вернется в корзину.",
    },

    no_billing_title: "Без выставления счетов",
    no_billing_desc: "Оставьте платежный адрес пустым.",

    can_pay_cod_message:"Вы можете оплатить этот заказ наличными при доставке.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "Икс",
    lead_unit: "Час",
    count_input: "Считать",
    edit_add_ons: "Изменить дополнения",

    price_changed: "Цена изменилась. новая цена:",
    offer: "Получите {count}x товара со скидкой {percent}%",
    offer_free: "Получите {count}x бесплатно",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Мои адреса",
    subtitle:"Просматривайте сохраненные адреса здесь и легко добавляйте новый.",
    new_action: "Новый адрес",
    receiver: "Получатель",
    address: "Адрес",
    building_no: "Номерной знак",
    building_unit: "Ед. изм",
    postcode: "Почтовый индекс",
    tel: "Тел.",
    description: "Примечание",

    map: {
      title: "Мои адреса",
      confirm: "Адресная регистрация",
      address_type: "Адрес",
      receptor_type: "Получатель",
    },
    add_dialog: {
      title: "Имя нового адреса",
      message: "Введите название для нового адреса.",
      address_name_input: "Адрес (обязательно)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Запросы на возврат",
    subtitle:"Просматривайте здесь свои запросы на возврат. Для товаров с политикой возврата вы можете отправить запрос на возврат на странице заказа.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Список желаний",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Мои комментарии",
    first_post: "Первый пост",
    last_edit: "Последнее редактирование",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Мои подарочные карты",
    add_action: "Добавить карту",
    add_card_dialog: {
      title: "Добавить подарочную карту",
      message:
        "Введите номер карты и код безопасности. Подарочная карта будет добавлена к вашему аккаунту.",
      card_number_input: "Номер карты",
      info: "Примечание. При покупке в магазине вам будет показана возможность оплаты подарочными картами. При выборе этой опции сумма вашего баланса пополнения будет вычтена из суммы заказа.",
      add_action: "Регистрация карты",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Сравнить продукт",
    action_button: "Сравнивать",

    /** {@see SComparisonList} **/
    list: {
      no_data: "В список сравнения не было добавлено ни одного продукта.",
      price: "Цена",
      type: "Тип",
      brand: "Бренд",
      warranty: "Гарантия",
      variants_comparison: "Сравните варианты продукта",
      spec: "Технические характеристики",
      pros: "Плюсы",
      cons: "Минусы",
      user_review: "Комментарии пользователей",
      rating: "Рейтинг",
      rating_count: "Количество отзывов",
      info: "Вы можете поделиться этой таблицей сравнения продуктов со своими друзьями, отправив следующую ссылку, или получить к ней доступ позже, сохранив эту ссылку.",
      copy_action: "Скопировать ссылку для сравнения",
      check_list: ["Да", "Имеет"],
      cross_list: ["Нет", "не"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Только оригиналы",
    only_has_discount: "Только со скидкой",
    price_range: "Ценовой диапазон",
    brands: "Бренд",
    main_shop_page: "главная страница магазина",
    home: "Дом",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Уважаемый {user}, Вы приобрели этот продукт. Что вы думаете об этом продукте?",
    notification: {
      title: "Поздравление",
      message: "Ваш комментарий записан.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Блог",
    add_new_blog: "Новый блог",
    popular: "Популярный",
    topics: "Темы",
    suggestions: "Предложения",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "О нас",
    terms: "Условия эксплуатации",
    privacy: "Политика конфиденциальности",
    contact_us: "Связаться с нами",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Свяжитесь с нами через форму",
    name: "Имя",
    email: "Эл. адрес",
    phone: "Телефон",
    message: "Сообщение",
    notifications: {
      success: "Ваше сообщение отправлено.",
    },
    submitted_title: "Спасибо, что связались с нами!",
    submitted_message:
      "Мы ценим ваше время, потраченное на обращение к нам. Ваше сообщение получено, и наша команда в настоящее время его рассматривает. Мы ответим как можно скорее и благодарим вас за ваше терпение в течение этого времени. Ваш интерес и отзывы важны для нас, и мы стремимся предоставить вам максимально возможную поддержку.",
  },
  store_chat: {
    title: "Чат",
    open_chat: "Напишите нам",
    close: "Закрыть чат",
    write: "Напишите сообщение",
    photo: "Добавить фото",
    photo_sign_in: "Войдите, чтобы добавить фото",
    photo_invalid: "Выберите фото PNG, JPEG или WebP размером до 5 МБ.",
    photo_label: "Фото",
    remove_photo: "Удалить фото",
    emoji: "Эмодзи",
    hello: "Здравствуйте, {name}!",
    hello_guest: "Здравствуйте!",
    help: "чем вам помочь?",
    open: "Сейчас открыто",
    open_until: "Сейчас открыто, до {time}",
    closed: "Сейчас закрыто",
    closed_until: "Закрыто, открытие: {time}",
    back_at: "Вернёмся: {time}",
    day_time: "{day} в {time}",
    answer_minutes: "Обычно отвечаем за несколько минут",
    answer_hours: "Обычно отвечаем в течение часа | Обычно отвечаем в течение {count} ч",
    answer_days: "Обычно отвечаем в течение дня | Обычно отвечаем в течение {count} дн.",
    answer_morning: "Ответим утром",
    answer_open: "Ответим, когда снова откроемся",
    team: "{names} отвечает здесь | {names} отвечают здесь",
    answered: "Новый ответ от {name}",
    typing: "Печатает…",
    from: "{name} из {shop}",
    about: "Тема: {name}",
    this_product: "Этот товар",
    order: "Заказ {code}",
    quick: "Быстрые ответы",
    conversations: "Ваши диалоги",
    sign_in: "Войти",
    sign_in_help: "Ваши диалоги и заказы",
    fresh: "Новый диалог",
    start: "Начать новый диалог",
    end: "Завершить диалог",
    ended: "Диалог завершён: {day}",
    rate: "Как мы справились?",
    rate_help: "Вашу оценку увидят {name} и команда.",
    rate_help_team: "Вашу оценку увидит наша команда.",
    thanks: "Спасибо!",
    rate_1: "Плохо",
    rate_2: "Так себе",
    rate_3: "Нормально",
    rate_4: "Хорошо",
    rate_5: "Отлично",
    where: "Куда вам ответить?",
    where_help: "Ответ придёт сюда и на эл. почту.",
    name: "Ваше имя",
    send_message: "Отправить сообщение",
    sent_title: "Сообщение отправлено",
    away: "Сейчас мы закрыты. Ответ также придёт на эл. почту.",
    away_until: "Сейчас мы закрыты, открытие: {time}. Ответ также придёт на эл. почту.",
    sent: "Отправлено",
    not_sent: "Не отправлено",
    retry: "Повторить",
    copy_code: "Скопировать код",
    off: "скидка",
    use_in_cart: "Применить в корзине",
    used: "Применён в вашей корзине",
    cart_empty: "Сначала добавьте товар в корзину, затем примените этот код.",
    from_price: "От {price}",
    up_to: "До {price}",
    until: "до {date}",
    gift_card: "Подарочная карта",
    gift_added: "Добавлена в ваш аккаунт",
    gift_cards: "Мои подарочные карты",
    in_cart: "В вашей корзине",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Подтверждение оплаты",
      payment_success: "Оплата завершена.",
      buy_title: "Купить",
      pay_by_giftcards: "Ваш заказ был оплачен подарочной картой.",
      free_order: "Ваш заказ бесплатный.",
      pay_by_cod: "Ваш заказ был добавлен как наложенный платеж.",
      pay_by_dir:
        "Ваш заказ успешно добавлен. Теперь вы можете оплатить прямым денежным переводом, а затем загрузить квитанцию об оплате на странице заказа.",
      pay_title: "Оплата",
      qr_code_payment: "Создан платежный адрес с QR-кодом.",
      connecting_to_online_gateway: "Подключение к шлюзу онлайн-платежей.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Осталось до начала",
    title_between_start_end: "Остался до конца",
    title_after_end: "Законченный",
    title_no_start_end: "Без срока!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Вы можете получить один подарок за один заказ.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Выбрать купон",
    coupon_code: "Код купона",
    add_coupon: "Добавить купон",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Форма авокадо не включена!",
    last_update: "Последнее обновление:",
    step1:
      "1. Введите название и сведения о продукте, который хотите заказать, и нажмите кнопку «Добавить».",
    title_plc: "Введите название продукта.",
    description_plc: "У вас есть больше описаний продуктов?",
    link_plc: "У вас есть ссылка на товар?",
    image: "Изображение продукта",
    image_msg: "При необходимости вы можете отправить изображение продукта.",
    add_item: "Добавить элемент",
    items_list: "Список запрашиваемых продуктов",
    currency_msg: "Вы должны оплатить сумму этого заказа в этой валюте.",
    step2:
      "2. После добавления всех нужных товаров нажмите кнопку запроса на просмотр заказа. На этом этапе мы рассмотрим заказ и сообщим вам о цене. Нажав на эту ссылку, вы сможете увидеть цену и ссылку для оплаты.",
    order_action: "Оформление заказа",
    show_all: "Показать все",
    show_accepted: "Показать подтвержденные товары",
    last_orders: "Список ваших последних заказов",
    pending_status: "на рассмотрении",
    check_now: "Проверить заказ",
    add_new_order: "Сделать новый заказ",
    pay_online: "Оплатить онлайн",
    pricing_not_completed_message:
      "Ваш заказ находится на рассмотрении. Ваш заказ будет рассмотрен и оценен в ближайшее время, и вы сможете оплатить заказ.",

    select_address_message:
      "Пожалуйста, введите свой адрес, а затем вы можете отправить заказ.",

    delete_item_dialog: {
      title: "Удалить товар из корзины",
      message: "Вы хотите удалить этот товар из корзины?",
      action: "Да, удалить",
    },

    notifications: {
      order_success: "Ваш заказ успешно размещен.",
      delete_success: "Элемент удален.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Создание заказа",
    message:
      "Создайте список продуктов, которые вы хотите купить, отсканировав код продукта.",

    currency_msg: "Валюта, которой вы хотите расплачиваться.",
    order_action: "Оплата",
    add_new_order: "Новый порядок",
    continue_order: "Продолжить заказ",

    delete_item_dialog: {
      title: "Удалить товар из корзины",
      message: "Вы хотите удалить этот товар из корзины?",
      action: "Да, удалить",
    },
    notifications: {
      order_success: "Ваш заказ успешно размещен.",
      delete_success: "Элемент удален.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Загрузите изображение квитанции об оплате.",
    upload_payment_receipt_done:
      "✔ Вы уже загрузили изображение чека, дождитесь нашего одобрения. Если вам нужно изменить, вы можете заменить предыдущее изображение на новое.",
    public_form_title: "Информация о счете для перевода денег",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Список дел",
      message: "Укажите названия работы, которую вы хотите сделать, и сообщите покупателю, как далеко она продвинулась.",
    },
    booking: {
      title: "Бронирование / Бронирование",
      message: "Этот заказ будет обработан в указанное время, клиент выбрал желаемый период, если вы хотите внести какие-либо изменения в выбранный период, сообщите клиенту.",

      selected_checkin: "Выбранная регистрация клиентом",
      selected_checkout: "Выбранный чек-аут клиентом",
      change_days_question:
        "Вам нужно изменить в течение выбранных клиентом дней?",
      show_calendar: "Показать календарь заказов",
    },
    pricing: {
      title: "Цены",
      message: "Сколько вы берете за эту услугу?",
    },
    subscription: {
      title: "Подписка",
      message:
        "Вы можете выбрать период подписки, приобретая эту услугу ежедневно. Сообщите покупателю, если вы хотите изменить значения по умолчанию, которые вы уже ввели.",
      duration: "Период подписки",
    },
    charge: {
      title: "Заряд",
      message:
        "Вы указали стоимость этого товара. Вы можете изменить сумму оплаты за товар, приобретенный клиентом.",
      charge: "Заряд",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Ожидание проверки доступа...",
    no_access_message:
      "К сожалению, у вас нет доступа к нашему магазину.<br/> Пожалуйста свяжитесь с нами.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Поделиться заказом",
    title: "Поделитесь этим заказом с другими.",
    message:
      "Это безопасная ссылка, делитесь ею только с теми, кого знаете. Все, у кого есть эта ссылка, могут продублировать ваш заказ и увидеть выбранный адрес. Он будет содержать информацию о вашей текущей корзине.",
    valid_period: "Срок действия этой ссылки истекает через 48 часов.",
    import_order_action: "Заказ на импорт",
    retrieve_dialog_title: "Получить внешний заказ",
    address_included: "Поделиться элементами корзины + Адрес",
    address_excluded: "Поделиться только элементами корзины",
    shared_cart_title: "Корзина, которой с вами поделились",
    shared_cart_help: "Просмотрите эти товары и добавьте их в свою корзину, когда будете готовы.",
    shared_cart_quantity: "Количество: {count}",
    shared_cart_action: "Добавить в мою корзину",
    shared_cart_added: "Товары добавлены в корзину",
    shared_cart_add_failed: "Не удалось добавить товары. Попробуйте еще раз.",
    shared_cart_unavailable: "Эта ссылка на корзину недоступна. Попросите магазин прислать новую ссылку.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Цены",
    inventory: "Инвентарь",
    discount: "Скидка",
  },

  rating: {
    product_rating_message:
      "Этот продукт получил оценку {rate} из 5 звезд и оценили {rate_count} человек.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Исследовать!",
      same_tags_subtitle: "Найдите более замечательные сопутствующие товары.",
      same_category_subtitle: "Найдите больше замечательных предметов в этой категории.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Заказать {product} вместе с",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Посмотреть магазин {vendor}",
  },

  login: {
    welcome: "Добро пожаловать",
  },


};
