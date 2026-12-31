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
    buy_in_store: "Купете в магазина",
    buy_handoff: "Продължете към магазина, за да завършите покупката.",
    open_image: "Отваряне на изображението на продукта",
    select_media: "Избор на медия {number}",
    previous_media: "Предишна медия",
    next_media: "Следваща медия",
    price_unavailable: "Няма налична цена",
    price_unavailable_help: "Цената за този избор не е налична. Отворете магазина, за да проверите актуалната цена.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Много зле", "Зле", "Нормално", "Добре", "Отлично"],

  /** @see SFooterSection **/
  footer: {
    map: "Карта",
    email: "Електронна поща",
    phone: "Телефон",
    address: "Адрес",

    copyright:
      "Използването на съдържание само за некомерсиални цели и с препратка към източника (връзка с {shop_title}). Всички права запазени за {shop_title}.",
    powered_by: "С подкрепата на",
    privacy: "Политика за поверителност",
    term_of_use: "Условия за ползване",
    shop_app_setting: "Настройки на магазина и GDPR",

    dialog_setting: {
      title: "Настройка на приложения за пазаруване",
      app_list: "Списък с приложения",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Продадено",
    review_unit: "Преглед",
    not_original: "Не оригинално",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Филтър",
    native: {
      title: "Вход в приложението",
      message:
        "Това приложение изисква достъп до информацията за профила Ви в магазина. Това включва достъп до име, номер за контакт, адрес, имейл, история на поръчките, поръчка и публикуване на коментари в този магазин.",
      message_bold:
        "Не забравяйте да използвате официалното приложение, за да влезете в този магазин.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Подреждане по",
    title_small: "Подреждане по..",
    nothing: "Нищо",
    most_views: "Най-разглеждани",
    most_likes: "Най-харесвани",
    most_recent: "Най-нови",
    most_sell: "Най-продавани",
    cheapest: "Най-евтини",
    most_expensive: "Най-скъпи",
    only_available: "В наличност",
    view_mode: {
      normal: "Изглед Едри ",
      grid: "Изглед Средни",
      list: "Изглед Списък",
      insta: "Изглед Малки ",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Фалшив",
    action: "Търг",
    compare_limit: "Ограничение от 10 продукта",
    compare_add: "Добавяне за сравнение",
    compare_be_in_list: "В списъка за сравнение",

    type: "Вид",
    brand: "Бранд",
    category: "Категория",
    discount: "Отстъпка",
    track_price: "Проследяване на цената",
    waiting_for_auction: "В очакване на търг?",
    inform_auction: "Разкажи ми за търга",
    return_in_days: "{days} дни право на връщане",
    support24h7: "Поддръжка 24 часа/ 7 дни",
    support_normal: "Работно време за поддръжка",
    original_guarantee: "Оригинална гаранция",
    cod_payment: "Платена поддръжка",

    pros: "Предимства",
    cons: "Недостатъци",

    external_link: "Прочетете още",
    notifications: {
      congratulation: "Честито",
      waiting_list_add_success:
        "Ще Ви уведомим, когато този продукт бъде пуснат на търг.",
      waiting_list_delete_success: "Излязохте от списъка с чакащи за търга.",
    },

    offer_message: "Купете {min_quantity} продукт(а) и вземете {percent}% отстъпка за тези продукти",
    up_to: "Може да използвате до {per_order} пъти в една поръчка",
    get_free: "ПОЛУЧЕТЕ БЕЗПЛАТНО",
    get_off: "ВЗЕМЕТЕ {percent}% ОТСТЪПКА",
    select_a_vendor_message: "Моля, изберете доставчик.",
    product_description_header: "Представяме ви {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Количество за плащане · {count} {unit}",
    estimated_total: "Приблизителна обща сума",
    enter_area: "Въведете ширина и дължина",
    enter_volume: "Въведете ширина, дължина и височина",
    check_dimensions: "Проверете отбелязаните размери",
    minimum_size: "Минимум за плащане · {count} {unit}",
    invalid_dimension: "Въведете {range} {unit}",
    min_dimension: "Поне {min} {unit}",
    max_dimension: "Най-много {max} {unit}",
    size_unavailable: "Този размер е извън наличното количество. Проверете размерите.",
    update_size: "Обновете размера в кошницата",
    waiting_for_availability: "В очакване на наличност",
    inform_me_when_available: "Уведомете ме, когато има наличност",
    pay_buy: "Платете и купете",
    quantity: "бр.",
    quantity_in_basket: "Продукти в кошницата",
    count_unit: "х",
    remove: "Премахване",
    add_to_basket: "Добави в кошницата",
    buy: "Купи",
    subscribe_now: "Абонирай се сега",
    unsubscribe: "Отписване",
    select_a_subscription_plan: "Първо изберете план!",
    manage_subscriptions: "Управление на абонаменти",
    notifications: {
      inform_add_success: "Ще Ви уведомим, когато бъде наличен.",
      inform_remove_success: "Премахнат сте от списъка на чакащите.",
    },
    zip_pin_input: "Пощенски код / PIN",
    zip_pin_not_available_msg: "Не е налично за това местоположение!",
    zip_pin_placeholder: "Изберете пощенски/PIN код...",
    sales_location: "Откъде пазарувате?",
    sales_location_country: "Държава",
    sales_location_state: "Област или регион",
    sales_location_postal: "Пощенски код",
    sales_location_use: "Използвай това местоположение",
    sales_location_saved: "Местоположението е избрано",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Описание",
    spec: "Спецификации",
    comments: "Отзиви",
    price: "Цена",
    rate: "Рейтинг",
    comment: "Коментар",
    warranty: "Гаранция",
    return_policy: "Условия за връщане",
    guide: "Ръководство",
    shipping: "Доставка",
    related_products_title: "Може да харесате още",
    related_categories_title: "Други категории",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "История на поръчките",
      profile: "Моят профил",
      favorites: "Любими продукти",
      gift_cards: "Подаръчни карти",
      return_requests: "Върнати поръчки",
      basket: "Кошница",
    },
    user_menu: {
      my_shops: "Моите магазини",
      go_to_admin: "Управление на {shop_name}",
      exit_from: "Изход {shop_name}",
      logout_failed: "Излизането не бе успешно. Моля, опитайте отново.",
      chips: "{chips} Чипове",
    },
    login_to_shop: "Влезте в магазина",
    login_to_shop_short: "Влизане",
    item_in_basket_message: "{count} продукт(а) във Вашата кошница.",
    search_title: "Търсете в магазин {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Кошница",
    basket_is_empty: "Вашата кошница е празна.",
    total_price: "Обща сума на продуктите",
    view_basket: "Вашата кошница",
    more: "Повече",
    accept_and_pay: "КУПИ",
    items: "продукт(а)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Отхвърлено",
    table: {
      code: "Код за поръчка",
      reserved: "Дата",
      delivery_state: "Състояние на доставката",
      price: "Обща Цена",
      status: "Състояние на плащането",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Код за поръчка",
      items: "Продукти",
      reserved: "Дата",
      delivery_state: "Последно състояние",
      price: "Обща цена",
      status: "Състояние на плащането",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Карта за подарък",
      comments: "Отзиви",
      favorites: "Любими",
      return_requests: "Заявки за връщане",
      addresses: "Адреси",
      profile: "Профил",
      orders: "Поръчки",
      wallets: "Портфейли",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Моите портфейли",
    subtitle: "Ако отговаряте на условията и е активна програма за кешбек, част от сумата на поръчката ви ще бъде кредитирана в портфейла ви. Можете да използвате тези средства при следващата си покупка."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Баланс на моя портфейл",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Поръчка",

    hero: {
      placed: "Направена на {date}",
      items: "{count} продукт | {count} продукта",
      track: "Проследяване на пратката",
      cancel_countdown: "Оставащо време до анулиране на поръчката:",
      pay: { title: "Завършете плащането", lead: "Поръчката Ви е запазена. Платете сега и ще я изпратим на продавача." },
      review: { title: "Поръчката е получена", lead: "Продавачът преглежда поръчката Ви и скоро ще я потвърди." },
      confirmed: { title: "Поръчката е потвърдена", lead: "Продавачът потвърди поръчката Ви и ще започне да я подготвя." },
      preparing: { title: "Поръчката Ви се подготвя", lead: "Продавачът подготвя поръчката Ви." },
      sent: { title: "На път към Вас", lead: "Поръчката Ви е изпратена. Следете я с данните за проследяване по-долу." },
      pickup: { title: "Готова за получаване", lead: "Поръчката Ви чака в пункта за получаване." },
      pickup_action: "Данни за получаване",
      delivered: {
        title: "Доставена",
        lead: "Поръчката Ви е изпълнена. Благодарим Ви за покупката.",
        lead_dated: "Поръчката Ви беше доставена на {date}.",
        lead_return: "Подходящите продукти могат да бъдат върнати до {date}.",
      },
      cancelled: { title: "Поръчката е анулирана", lead: "Тази поръчка беше анулирана." },
    },

    credit_notes: {
      title: "Кредитни известия",
      invoice: "Оригинална фактура",
      issued: "Издадено на {date}",
      full: "Пълно възстановяване",
      partial: "Частично възстановяване",
      preview: "Преглед на PDF",
      preview_named: "Преглед на PDF на кредитно известие {number}",
      download: "Изтегляне на PDF",
      download_named: "Изтегляне на PDF на кредитно известие {number}",
      unavailable: "Кредитните известия не можаха да бъдат заредени.",
      denied: "Кредитните известия не са достъпни с този достъп до поръчката.",
      pdf_unavailable: "Този PDF не можа да бъде отворен. Опитайте отново.",
      retry: "Опитай отново",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Плащане",
      payment_waiting: "В очакване на плащане",
      payment_completed: "Платено",
      table: {
        title: "Заглавие",
        amount: "Количество",
        description: "Описание",
      },
      total_payment: "Платено количество",
      discount: "Отстъпка",
      discount_code: "ПРОМО КОД",
      delivery_fee: "Цена за доставка",
      delivery_fee_after: "Доставка не е платена",

      total_price: "Обща цена на продукт",
      total_items_discount: "Отстъпка за продукти",
      total_price_after_offers: "Сума след прилагане на отстъпка",
      total_order_price_before_tax: "Обща цена преди облагане",

      buyer_payment: "Сума за плащане",

      payment_is_in_require_capture_message:
        "Получихме плащането ви, но то все още не е потвърдено.",
      settle_the_earlier_bill_first: "Първо уредете предишната сметка!",
      total: "Общо",
      invoice_pdf: "Изтегляне на фактура (PDF)",
      details: "Данни за плащането",
      subscribed: "Абонаментът е активен",
      unsubscribed: "Абонаментът е прекратен",
      not_paid_yet: "Все още не е платено",
      cash_review_pending: "Плащането в брой се проверява",
      by_subscription: "С абонамент",
      portal: "Управление на абонамента",
      portal_note: "История на плащанията, текущи планове и запазени методи на плащане.",
    },
    billing: {
      title: "Данни за фактуриране",
      tax_id: "Данъчен номер",
    },
    chat: {
      empty: "Имате въпроси за тази поръчка? Пишете на продавача тук.",
      placeholder: "Напишете съобщение до продавача",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Клиентът не се яви",
      your_timezone: "Вашата часова зона",
      provider_time: "Час при доставчика",
      add_to_calendar: "Добавяне в календара",
      appointment_reminder: "Изпратете ми имейл един час преди часа на срещата",
      title: "Напредък на услугата",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Заявки за връщане",
    },
    files: {
      scan_note: "Сканирайте изтеглените файлове с антивирусна програма, преди да ги отворите.",
      count: "{count} файл | {count} файла",
      contact: "Свържете се с магазина",
      paused: "Изтеглянията са спрени временно.",
      paused_until: "Изтеглянията са спрени до {date}.",
      paused_note: "Файлът ви е запазен и поръчката остава в профила ви. Свържете се с магазина.",
      paused_until_note: "Изтеглянията на магазина са изчерпани засега. Файлът ви е запазен и поръчката остава в профила ви. Свържете се с магазина, ако файлът ви трябва по-рано.",
      paused_list_note: "Свържете се с магазина, ако файлът ви трябва по-рано.",
      gone: "Този файл вече не е наличен.",
      gone_note: "Свържете се с магазина. Поръчката ви и разписката остават в профила ви.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Отказ от поръчката",
      withdrawn: "Отказахте се от тази поръчка.",
      until: "Можете да се откажете от тази поръчка до {date}.",
      expired: "Срокът за отказ от тази поръчка е изтекъл.",
      expired_on: "Срокът за отказ от тази поръчка изтече на {date}.",
      no_auto_refund:
        "Автоматичното възстановяване на сумата не се поддържа за този метод на плащане. Моля, свържете се с продавача.",
      action: "Отказ от поръчката",
      confirm_title: "Потвърдете отказа от поръчката",
      confirm_message:
        "С това действие се заявява пълно автоматично възстановяване на платената сума. Ако поръчката все още не е изпратена, тя ще бъде анулирана автоматично.",
      confirm_check:
        "Потвърждавам, че искам да се откажа от тази поръчка и да поискам пълно възстановяване на сумата.",
      confirm_action: "Потвърдете отказа",
      submitted: "Отказът от поръчката е изпратен.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Доставка",
      subtitle: "Информация за купувача",
      confirm_received_action: "Потвърдете получаването на продукта",
      confirm_received_info:
        "Щракнете върху бутона за потвърждение, ако сте получили поръчката. Благодаря! ",
      confirm_title: "Получихте ли поръчката си?",
      confirm_pickup_title: "Взехте ли поръчката си?",
      confirm_auto: "В противен случай тя ще бъде завършена автоматично {when}.",
      Recipient: "Получател",
      bill: "Фактура",
      name: "Име",
      tel: "Телефон",
      email: "Електронна поща",
      country: "Държава",
      state: "Област",
      city: "Град",
      address: "Адрес",
      building_no: "Номер на сградата",
      unit_no: "Етаж",
      postal_code: "Пощенски код",
      description: "Описание",
      order_delivered: "Поръчката е доставена.",
      delivery_time: "Време за доставка",
      tracking_code: "Проследяващ код",
      tracking_url: "Проследяващ URL адрес",
      copy: "Копирай",
      copied: "Копирано",
      track_carrier: "Проследяване на сайта на превозвача",
      delivered_on: "Доставена на {date}.",
      picked_up_on: "Получена на {date}.",
      cancelled_before_ship:
        "Тази поръчка беше анулирана преди изпращане. Нищо няма да бъде доставено.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Актуализации на пратката",
        pickup_title: "Актуализации за получаването",
        carrier: "Изпратена с",
        service: "Куриерска услуга",
        courier: "Куриер на магазина",
        store: "Доставка от магазина",
        call_courier: "Обадете се на куриера",
        waiting: "Актуализациите за проследяване ще се появят тук, след като поръчката бъде изпратена.",
        waiting_pickup:
          "Тук ще видите, когато поръчката Ви е готова за получаване.",
        placed: "Поръчката е направена",
        scheduled: "Насрочено вземане от превозвача",
        sent_service: "Предадена на {carrier}",
        sent_courier: "Предадена на куриера",
        sent_store: "Изпратена от {seller}",
        ready: "Готова за получаване",
        ready_note: "Поръчката Ви чака в пункта за получаване.",
        transit: "На път",
        transit_service:
          "{carrier} превозва пратката Ви. Новите сканирания от превозвача ще се появяват тук.",
        transit_courier: "{carrier} е на път с поръчката Ви.",
        transit_store:
          "{seller} доставя тази поръчка самостоятелно. Този метод няма проследяване в реално време.",
        scan: "Актуализация от превозвача",
        cod_paid: "Плащането е събрано при доставка",
        delivered: "Доставена",
        delivered_note: "Предадена на получателя",
        picked_up: "Получена",
        picked_up_note: "Взета от пункта за получаване",
        returned: "Върната на продавача",
        returned_note: "Пратката беше върната и не стигна до Вас.",
        canceled: "Пратката е анулирана",
        canceled_note: "Продавачът или превозвачът анулира тази пратка.",
        next_delivery: "Доставка",
        next_pickup: "Получаване",
      },

      notifications: {
        confirm_delivery: "Вашата поръчка е потвърдена.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Гаранция за оригиналност на стоките",
      return: "Връщане",
      return_item: "Връщане на продукта",
      customized: "Персонализиран",
      waiting_confirm: "Очаква потвърждение от продавача",
      returnable_until: "Може да се върне до {date}",
      return_requested: "Заявено връщане",
      view_request: "Преглед на заявката",
      table: {
        product: "Име на продукта",
        count: "бр.",
        unit_price: "Единична цена",
        total_price: "Обща цена",
        discount: "Отстъпка",
        final_price: "Крайна цена",
        returned: "Сума за връщане",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Връщане",
    count_input: "Брой върнати продукти",
    count_input_message: "Колко продукта връщате?",
    reason_input: "Причина за връщане",
    reason_input_message: "Изберете причината за връщането на този продукт.",
    note_input: "Описание",
    note_input_hint: "Опишете причината за връщането",
    note_input_message:
      "Опишете причината за връщането на този продукт, ако е необходимо.",
    media_message:
      "Можете да качите изображение, аудио или видео на продукта тук, за да получим по-добра информация за състоянието на продукта. Изборът на файла автоматично ще бъде изпратен и потвърден.",
    video: "Видео",
    voice: "Аудио",
    add_action: "Изпратете заявка за връщане",
    notifications: "Вашата заявка за връщане е регистрирана успешно.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Поръчка",
    info: {
      title: "Закупен виртуален продукт",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Моята лична информация",
    name: "Име",
    email: "Електронна поща",
    tel: "Телефон",
    identity: "Удостоверяване",
    success_kyc: "Потвърден KYC",
    no_kyc: "Няма KYC",
    club: "Потребителско ниво",
    subscription: "Абонамент за новини",
    leave_shop: "Напуснете този магазин и премахнете всички нива на клиента",
    leave_shop_action: "Напуснете магазина",
    edit_personal_info: "Редактиране на лична информация",
    leave_dialog: {
      title: "Напуснете магазина",
      message:
        "Прекратяването на абонамента за този магазин няма да изтрие информацията и записите за Вашата поръчка.",
      action: "напусни",
    },
    notifications: {
      leave_success: "Напуснете магазина",
    },
    club_table: {
      discount: "Отстъпка",
      limit: "Лимит",
      currency: "Валута",
      free_shipping: "Безплатна доставка",
    },

    my_profile: {
      title: "Моят профил",
      subtitle: "Това е информацията за моя клиентски профил за магазина.",
      edit_action: "Редактиране на профила"
    },
    subscribe_status: {
      subscribed: "Абониран съм да получавам най-новите новини и промоции по имейл.",
      unsubscribed: "Не съм абониран да получавам новини или промоции по имейл."
    },
    my_club: {
      subtitle: "Моето клубно ниво и неговите предимства."
    },
    kyc: {
      subtitle: "Това е моята глобална идентификационна информация."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Аванс за резервация",
    deposit_preview: {
      now: "Аванс сега",
      confirms: "Продавачът потвърждава",
      manual: "Без автоматично таксуване",
      later: "Платете след потвърждение",
      note: "Авансът се приспада от общата сума. Платете остатъка от страницата на поръчката.",
      refunds: "Възстановяване на аванса",
      rate: "{percent}% от аванса ви",
      kept: "Остава за продавача",
    },
    service_balance: "Остатък след потвърждение от продавача",
    service_cancel_refund: "Възстановяване при отказ",
    service_no_show_refund: "Възстановяване при неявяване",
    service_other_refund: "Останалите плащания се възстановяват изцяло.",
    service_deposit_separate: "Поръчайте услугите с аванс отделно.",
    vendor_service_contact_notice: "Продавачите, които изпълняват тази поръчка, виждат имейла ви и всяко име или телефонен номер, които въведете.",
    order_summary: "Обобщение на поръчката",
    bill_unavailable: "Не успяхме да изчислим общата сума.",
    retry_bill: "Опитайте отново",
    title: "Продължете с пазаруването",
    total_price: "Обща сума за продуктите",
    shipping: "Цена за доставка",
    free_shipping: "Безплатна доставка",
    shipping_not_pay: "Доставката не е включена",
    total_discount: "Пълна отстъпка",
    customer_club: "Член на клиентския клуб",
    customer_club_discount: "Членска отстъпка",
    final_price: "Общо за плащане",
    lead_time: "Време за подготовка",
    lead_time_unit: "часа",
    receive_time: "Предпочитано време за доставка",
    select_time: "Изберете време за доставка",
    no_select_time: "Възможно най-скоро",
    transportation_type: "Вид доставка",
    days_input: "Дни на доставка",
    days_input_label: "Дни",
    days_input_no_data: "Изберете поне един ден",
    time_input: "Време за доставка",
    time_input_label: "Доставка в",
    time_input_label_no_data: "Изберете поне един интервал от време",
    support_cod: "Наложен платеж",
    not_support_cod: "Невъзможност за плащане на място!",
    final_confirm_action: "Окончателно потвърждение на поръчката",
    pay_and_complete_action: "ПЛАЩАНЕ",
    pre_confirm_service: "ИЗПРАЩАНЕ НА ПОРЪЧКАТА",
    cross_selling_discount: "Колекционна отстъпка",

    errors: {
      no_address: "Въведете офис на Спиди или личен адрес, до който искате да бъде изпратена поръчката Ви.",
      no_phone: "Въведете номер за връзка с Вас",
      select_billing_country: "Изберете държава",
      select_billing_state: "Изберете област",
    },
    same_billing_address: "Информацията за фактуриране е същата като информацията за доставка",
    invoice_recipient: "Получател на фактурата",
    same_billing_address_desc:
      "Адресът за фактуриране е същият като адреса за доставка.",
    custom_billing_info: "Различна информация за фактуриране",
    custom_billing_info_desc:
      "Можете да въведете своя данъчен номер и да зададете различен адрес за фактуриране.",
    basket_empty: "Кошницата е празна",
    browse_products: "Продължете с пазаруването",
    extra_shipping_count: "Ще получите {count} пакета.",
    select_location_error:
      "Намерете мястото на получаване на пратката на картата и кликнете върху индикатора в средата на картата, за да определите точния адрес на получателя.",

    billing_business_desc: "Това е бизнес акаунт с данъчен номер.",
    billing_personal_desc: "Това е личен акаунт.",
    business_vat: {
      enter_details: "Въведете данни за фактуриране",
      street_address: "Улица и номер",
      number_hint: "За проверка на ДДС в ЕС включете префикса на държавата.",
      verification_details:
        "При проверката Вашият ДДС номер и фирмените данни се изпращат към Системата за обмен на информация за ДДС в ЕС (VIES).",
      verify: "Проверка на ДДС номера",
      complete_details: "За проверка въведете регистрираното име на фирмата и пълния адрес за фактуриране.",
      verified: "ДДС номерът и фирмените данни са проверени. За тази поръчка се прилагат стандартните данъчни правила.",
      reverse_charge: "ДДС номерът е проверен. За допустимите продукти в тази поръчка се прилага обратно начисляване.",
      invalid: "ДДС номерът не можа да бъде валидиран. Проверете номера и държавата. Прилагат се стандартните данъчни правила.",
      unavailable: "Проверката на ДДС временно не е налична. Прилагат се стандартните данъчни правила.",
      identity_unconfirmed: "VIES не можа да потвърди тези фирмени данни. Проверете регистрираното име и адрес. Прилагат се стандартните данъчни правила.",
      not_eligible: "Тази поръчка не отговаря на условията за проверка на ДДС в ЕС. Прилагат се стандартните данъчни правила.",
      save_failed: "Промените в данните за фактуриране не можаха да бъдат запазени.",
      retry_save: "Опитайте да запазите отново",
    },
    removed_items: {
      title: "Не е включено в тази поръчка",
      hint: "Все още можете да купите останалите продукти в кошницата си. Ако местоположението или адресът Ви е грешен, коригирайте го и продуктът ще се върне в кошницата.",
    },

    no_billing_title: "Без таксуване",
    no_billing_desc: "Оставете адреса за фактуриране празен.",

    can_pay_cod_message:"Можете да платите тази поръчка в брой при доставка.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "х",
    lead_unit: "часа",
    count_input: "бр.",
    edit_add_ons: "Редактиране на добавките",

    price_changed: "Цената се промени. Нова цена:",
    offer: "Вземете {count}x продукт(а) с {percent}% отстъпка",
    offer_free: "Вземете {count}x безплатно",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Моите адреси",
    subtitle:"Прегледайте запазените си адреси тук и лесно добавете нов.",
    new_action: "Нов адрес",
    receiver: "Получател",
    address: "Адрес",
    building_no: "Номер на сградата",
    building_unit: "Етаж",
    postcode: "Пощенски код",
    tel: "Телефон",
    description: "Забележка към поръчката",

    map: {
      title: "Моите адреси",
      confirm: "Адресна регистрация",
      address_type: "Адрес",
      receptor_type: "Получател",
    },
    add_dialog: {
      title: "Нов адрес",
      message: "Въведете нов адрес.",
      address_name_input: "Адрес (задължително)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Заявки за връщане",
    subtitle:"Прегледайте заявките си за връщане тук. За артикули с политика за връщане можете да подадете заявка за връщане от страницата на поръчката.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Списък с любими продукти",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Моите отзиви",
    first_post: "Първи отзив",
    last_edit: "Последно обновяване",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Моите карти за подарък",
    add_action: "Добавете карта",
    add_card_dialog: {
      title: "Добавете карта за подарък",
      message:
        "Въведете номера на картата и кода за сигурност. Карта за подарък ще бъде добавена към Вашия профил.",
      card_number_input: "Номер на карта",
      info: "Забележка: При покупка от магазина ще Ви бъде показана възможност за плащане с карта за подарък. Избирайки тази възможност, сумата от картата за подарък ще бъде приспадната от сумата на поръчката.",
      add_action: "Регистрация на карта",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Сравнете продукта",
    action_button: "Сравнете",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Няма добавени продукти към списъка за сравнение.",
      price: "Цена",
      type: "Вид",
      brand: "Бранд",
      warranty: "Гаранция",
      variants_comparison: "Сравнете вариантите на продукта",
      spec: "Технически спецификации",
      pros: "Предимства",
      cons: "Недостатъци",
      user_review: "Потребителски отзиви",
      rating: "Оценяване",
      rating_count: "Брой отзиви",
      info: "Можете да споделите тази таблица за сравнение на продуктите с приятелите си, като изпратите следната връзка или да получите достъп до нея по-късно, като запазите връзката.",
      copy_action: "Копиране на връзката за сравнение",
      check_list: ["да", "Има"],
      cross_list: ["Не", "не е"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Авторски дизайни",
    only_has_discount: "Продукти с отстъпка",
    price_range: "Цена",
    brands: "Брандове",
    main_shop_page: "Главна страница на магазина",
    home: "Начало",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Уважаеми {user}, Вие закупихте този продукт. Доволни ли сте от продукта?",
    notification: {
      title: "Поздравления",
      message: "Вашият отзив е записан.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Новини",
    add_new_blog: "Нова статия",
    popular: "Най-четени",
    topics: "Теми",
    suggestions: "Предложения",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "За нас",
    terms: "Условия за ползване",
    privacy: "Политика за поверителност",
    contact_us: "Свържете се с нас",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "За връзка с нас",
    name: "Име",
    email: "Електронна поща",
    phone: "Телефон",
    message: "Съобщение",
    notifications: {
      success: "Вашето съобщение е изпратено.",
    },
    submitted_title: "Благодарим ви, че се свързахте с нас!",
    submitted_message:
      "Оценяваме отделеното време за връзка с нас. Вашето съобщение е получено и в момента нашият екип го преглежда. Ние ще отговорим възможно най-скоро и ви благодарим за търпението ви през това време. Вашият интерес и обратна връзка са важни за нас и ние се ангажираме да ви предоставим възможно най-добрата поддръжка.",
  },
  store_chat: {
    title: "Чат",
    open_chat: "Пишете ни",
    close: "Затваряне на чата",
    write: "Напишете съобщение",
    photo: "Добавяне на снимка",
    photo_sign_in: "Влезте, за да добавите снимка",
    photo_invalid: "Изберете снимка PNG, JPEG или WebP до 5 MB.",
    photo_label: "Снимка",
    remove_photo: "Премахване на снимката",
    emoji: "Емоджи",
    hello: "Здравейте, {name},",
    hello_guest: "Здравейте,",
    help: "с какво да помогнем?",
    open: "Отворено сега",
    open_until: "Отворено сега, до {time}",
    closed: "Затворено сега",
    closed_until: "Затворено, отваряме: {time}",
    back_at: "Ще се върнем: {time}",
    day_time: "{day} в {time}",
    answer_minutes: "Обикновено отговаряме до няколко минути",
    answer_hours: "Обикновено отговаряме до един час | Обикновено отговаряме до {count} часа",
    answer_days: "Обикновено отговаряме до един ден | Обикновено отговаряме до {count} дни",
    answer_morning: "Ще отговорим сутринта",
    answer_open: "Ще отговорим, когато отворим отново",
    team: "{names} отговаря тук | {names} отговарят тук",
    answered: "Нов отговор от {name}",
    typing: "Пише…",
    from: "{name} от {shop}",
    about: "Тема: {name}",
    this_product: "Този продукт",
    order: "Поръчка {code}",
    quick: "Бързи отговори",
    conversations: "Вашите разговори",
    sign_in: "Вход",
    sign_in_help: "Вижте разговорите и поръчките си",
    fresh: "Нов разговор",
    start: "Започнете нов разговор",
    end: "Край на разговора",
    ended: "Разговорът приключи: {day}",
    rate: "Как се справихме?",
    rate_help: "{name} и екипът виждат оценката ви.",
    rate_help_team: "Нашият екип вижда оценката ви.",
    thanks: "Благодарим ви!",
    rate_1: "Лошо",
    rate_2: "Слабо",
    rate_3: "Добре",
    rate_4: "Много добре",
    rate_5: "Отлично",
    where: "Къде да ви отговорим?",
    where_help: "Отговорът ни идва тук и по имейл.",
    name: "Вашето име",
    send_message: "Изпращане на съобщение",
    sent_title: "Съобщението е изпратено",
    away: "В момента сме затворени. Отговорът ни идва и по имейл.",
    away_until: "В момента сме затворени, отваряме: {time}. Отговорът ни идва и по имейл.",
    sent: "Изпратено",
    not_sent: "Неизпратено",
    retry: "Опитайте пак",
    copy_code: "Копиране на кода",
    off: "отстъпка",
    use_in_cart: "Ползвай в кошницата",
    used: "Приложен в кошницата ви",
    cart_empty: "Първо добавете продукт в кошницата, след това използвайте кода.",
    from_price: "От {price}",
    up_to: "До {price}",
    until: "до {date}",
    gift_card: "Карта за подарък",
    gift_added: "Добавена към профила ви",
    gift_cards: "Моите карти за подарък",
    in_cart: "В кошницата ви",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Потвърждение за плащането",
      payment_success: "Плащането е завършено.",
      buy_title: "Купи",
      pay_by_giftcards: "Поръчката Ви е платена с карта за подарък.",
      free_order: "Вашата поръчка е безплатна.",
      pay_by_cod: "Вашата поръчка е добавена с наложен платеж.",
      pay_by_dir:
        "Вашата поръчка е добавена успешно. Сега можете да платите чрез банков превод и след това да качите разписката за плащане на страницата за поръчка.",
      pay_title: "Плащане",
      qr_code_payment: "Създаден е адрес за QR код за плащане.",
      connecting_to_online_gateway: "Свързване към онлайн плащане.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Остана до началото",
    title_between_start_end: "Остана до края",
    title_after_end: "Готово",
    title_no_start_end: "Няма зададен период",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Можете да получите един подарък на поръчка.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Изберете купон",
    coupon_code: "КАРТА С ОТСТЪПКА",
    add_coupon: "Добавете кода от КАРТАТА С ОТСТЪПКА",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Формулярът за авокадо не е активиран!",
    last_update: "Последна актуализация:",
    step1:
      "1. Въведете името и детайлите на продукта, който искате да поръчате и натиснете бутона Добавяне.",
    title_plc: "Въведете името на продукта.",
    description_plc: "Имате ли още описания на продукти?",
    link_plc: "Имате ли връзка към продукта?",
    image: "Изображение на продукта",
    image_msg: "Можете да изпратите изображението на продукта, ако е необходимо.",
    add_item: "Добавете артикул",
    items_list: "Списък на заявените продукти",
    currency_msg: "Трябва да платите сумата на тази поръчка с тази валута.",
    step2:
      "2. След като добавите всички желани артикули, щракнете върху бутона за заявка за преглед на поръчката. На този етап ще прегледаме поръчката и ще Ви уведомим за цената. Като кликнете върху тази връзка, ще можете да видите връзката за цена и плащане.",
    order_action: "Регистрация на поръчка",
    show_all: "Покажи всички",
    show_accepted: "Показване на потвърдени артикули",
    last_orders: "Списък с последните ви поръчки",
    pending_status: "в процес на преразглеждане",
    check_now: "Проверете поръчката",
    add_new_order: "Направете нова поръчка",
    pay_online: "Платете онлайн",
    pricing_not_completed_message:
      "Вашата поръчка се преглежда. Вашата поръчка ще бъде прегледана и оценена скоро и ще можете да платите поръчката.",

    select_address_message:
      "Моля, въведете адрес и след това можете да изпратите поръчката.",

    delete_item_dialog: {
      title: "Премахнете артикула от пазарската количка",
      message: "Искате ли да изтриете този артикул от количката?",
      action: "Да, изтрий",
    },

    notifications: {
      order_success: "Вашата поръчка беше успешно изпратена.",
      delete_success: "Елементът е изтрит.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Създаване на поръчка",
    message:
      "Създайте списък с продукти, които искате да закупите, като сканирате продуктовия код.",

    currency_msg: "Валутата, с която искате да платите.",
    order_action: "Плащане",
    add_new_order: "Нова поръчка",
    continue_order: "Продължете поръчката",

    delete_item_dialog: {
      title: "Премахнете продукта от кошницата",
      message: "Искате ли да изтриете този продукт от кошницата?",
      action: "ИЗТРИВАНЕ",
    },
    notifications: {
      order_success: "Вашата поръчка беше успешно изпратена.",
      delete_success: "Елементът е изтрит.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Качете изображение на разписката за плащане.",
    upload_payment_receipt_done:
      "✔ Вече сте качили изображението на разписката, изчакайте нашето одобрение. Ако трябва да промените, можете да замените предишното изображение с ново.",
    public_form_title: "Информация за сметката за превод на пари",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Списък със задачи",
      message: "Посочете заглавията на работата, която искате да свършите, и уведомете купувача докъде е напреднала.",
    },
    booking: {
      title: "Резервация/Резервация",
      message: "Тази поръчка ще бъде обработена в определено време, клиентът е избрал желания период, ако желаете да направите промени в избрания период, уведомете клиента.",

      selected_checkin: "Избрано настаняване от клиента",
      selected_checkout: "Избрано напускане от клиента",
      change_days_question:
        "Трябва ли да промените през избраните от клиента дни?",
      show_calendar: "Показване на календар на поръчките",
    },
    pricing: {
      title: "Ценообразуване",
      message: "Колко таксувате за тази услуга?",
    },
    subscription: {
      title: "Абонамент",
      message:
        "Можете да изберете периода на абонамент, като закупувате тази услуга ежедневно. Уведомете купувача, ако искате да промените стойностите по подразбиране, които вече сте въвели.",
      duration: "Период на абонамент",
    },
    charge: {
      title: "Зареждане",
      message:
        "Вие сте посочили такса за този продукт. Можете да промените размера на таксата за закупения от клиента продукт.",
      charge: "Зареждане",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Изчаква се проверка на достъпа...",
    no_access_message:
      "За съжаление нямате достъп до нашия магазин.<br/> Моля, свържете се с нас.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Ред за споделяне",
    title: "Споделете тази поръчка с други.",
    message:
      "Това е защитена връзка, споделяйте я само с тези, които познавате. Всеки с този линк може да дублира вашата поръчка и да види избрания адрес. Той ще съдържа информация за текущата ви количка.",
    valid_period: "Тази връзка ще изтече след 48 часа.",
    import_order_action: "Поръчка за импортиране",
    retrieve_dialog_title: "Извличане на външна поръчка",
    address_included: "Споделете артикули от кошницата + Адрес",
    address_excluded: "Споделяйте само елементи от кошницата",
    shared_cart_title: "Споделена с Вас кошница",
    shared_cart_help: "Прегледайте тези продукти и ги добавете в кошницата си, когато сте готови.",
    shared_cart_quantity: "Количество: {count}",
    shared_cart_action: "Добави в моята кошница",
    shared_cart_added: "Продуктите са добавени в кошницата Ви",
    shared_cart_add_failed: "Продуктите не можаха да бъдат добавени. Моля, опитайте отново.",
    shared_cart_unavailable: "Тази връзка към кошница не е налична. Помолете магазина да Ви изпрати нова връзка.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Цени",
    inventory: "Складова наличност",
    discount: "Отстъпка",
  },

  rating: {
    product_rating_message:
      "Този продукт е получил оценка {rate} от 5 звезди и е оценен от {rate_count} души.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Разгледайте!",
      same_tags_subtitle: "Намерете още забележителни свързани елементи.",
      same_category_subtitle: "Намерете още забележителни предмети в тази категория.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Поръчайте {product} с",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Преглед на магазина на {vendor}",
  },

  login: {
    welcome: "Добре дошли",
  },


};
