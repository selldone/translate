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
    buy_in_store: "Купи у продавници",
    buy_handoff: "Наставите у продавницу да бисте завршили куповину.",
    open_image: "Отвори слику производа",
    select_media: "Изабери медиј {number}",
    previous_media: "Претходни медиј",
    next_media: "Следећи медиј",
    price_unavailable: "Цена није доступна",
    price_unavailable_help: "Цена за овај избор није доступна. Отворите продавницу да проверите тренутну цену.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["Веома лоше", "Јадно", "Нормално", "Добро", "Одлично"],

  /** @see SFooterSection **/
  footer: {
    map: "Мапа",
    email: "Емаил",
    phone: "Телефон",
    address: "Адреса",

    copyright:
      "Коришћење садржаја само у некомерцијалне сврхе и са референцом на извор (линк са {shop_title}). Сва права задржана за {shop_title}.",
    powered_by: "Покреће га",
    privacy: "Правила о приватности",
    term_of_use: "Услови коришћења",
    shop_app_setting: "Подешавање продавнице и ГДПР",

    dialog_setting: {
      title: "Подешавање апликација за куповину",
      app_list: "Листа апликација",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "Распродато",
    review_unit: "Преглед",
    not_original: "Није оригинално",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "Филтер",
    native: {
      title: "Пријава апликације",
      message:
        "Ова апликација захтева приступ информацијама о налогу у вашој продавници. Ово укључује приступ имену, контакт броју, адреси, е-пошти, историји поруџбина, наручивању и постављању коментара у овој продавници.",
      message_bold:
        "Обавезно користите званичну апликацију продавнице да бисте ушли у ову продавницу.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "Сортирај по",
    title_small: "Сортирај по..",
    nothing: "Ништа",
    most_views: "Већина прегледа",
    most_likes: "Најпопуларнији",
    most_recent: "Најновије",
    most_sell: "Најпродаванији",
    cheapest: "Најјефтинији",
    most_expensive: "Најскупља",
    only_available: "На располагању",
    view_mode: {
      normal: "Нормално",
      grid: "Грид",
      list: "Листа",
      insta: "Инста",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "Фалсификат",
    action: "Аукција",
    compare_limit: "Ограничење од 10 ставки",
    compare_add: "Додај у поређење",
    compare_be_in_list: "На листи за поређење",

    type: "Тип",
    brand: "Марка",
    category: "Категорија",
    discount: "Попуст",
    track_price: "Пратите цену",
    waiting_for_auction: "Чекате аукцију?",
    inform_auction: "Причај ми о аукцији",
    return_in_days: "{days} дана повраћај гаранције",
    support24h7: "Подршка 24 сата 7 дана",
    support_normal: "Подршка за радно време",
    original_guarantee: "Оригинална гаранција",
    cod_payment: "Подршка поузећем",

    pros: "Прос",
    cons: "Цонс",

    external_link: "Опширније",
    notifications: {
      congratulation: "Честитам",
      waiting_list_add_success:
        "Обавестићемо вас када овај производ буде на аукцији.",
      waiting_list_delete_success: "Изашли сте са листе чекања за аукцију.",
    },

    offer_message: "Купите {min_quantity} Добијте {percent}% попуста за ове артикле",
    up_to: "До {per_order}к по поруџбини",
    get_free: "СЕ ОСЛОБОДИ",
    get_off: "ОСТВАРИТЕ {percent}% ПОПУСТА",
    select_a_vendor_message: "Изаберите продавца.",
    product_description_header: "Представљамо {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "Обрачунска количина · {count} {unit}",
    estimated_total: "Процењени укупан износ",
    enter_area: "Унесите ширину и дужину",
    enter_volume: "Унесите ширину, дужину и висину",
    check_dimensions: "Проверите означене димензије",
    minimum_size: "Минимална обрачунска количина · {count} {unit}",
    invalid_dimension: "Унесите {range} {unit}",
    min_dimension: "Најмање {min} {unit}",
    max_dimension: "Највише {max} {unit}",
    size_unavailable: "Ова величина је ван доступне количине. Проверите димензије.",
    update_size: "Ажурирај величину у корпи",
    waiting_for_availability: "Чека се доступност",
    inform_me_when_available: "Чекате ово?",
    pay_buy: "Плати и купи",
    quantity: "Цоунт",
    quantity_in_basket: "Артикли у корпи",
    count_unit: "Икс",
    remove: "Уклони",
    add_to_basket: "Додај у колица",
    buy: "Купи",
    subscribe_now: "Претплати се сада",
    unsubscribe: "Откажи претплату",
    select_a_subscription_plan: "Прво изаберите план!",
    manage_subscriptions: "Управљајте претплатама",
    notifications: {
      inform_add_success: "Обавестићемо вас када буде доступно.",
      inform_remove_success: "Уклоњени сте са листе чекања.",
    },
    zip_pin_input: "ZIP / PIN код",
    zip_pin_not_available_msg: "Није доступно на овој локацији!",
    zip_pin_placeholder: "Изаберите ZIP/PIN код...",
    sales_location: "Одакле купујете?",
    sales_location_country: "Држава",
    sales_location_state: "Покрајина или регион",
    sales_location_postal: "Поштански број",
    sales_location_use: "Користи ову локацију",
    sales_location_saved: "Локација изабрана",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "Преглед",
    spec: "Спец",
    comments: "Коментари",
    price: "Цена",
    rate: "Рате",
    comment: "Коментар",
    warranty: "Гаранција",
    return_policy: "Политика поврата",
    guide: "Водич",
    shipping: "поштарина",
    related_products_title: "Повезани производи",
    related_categories_title: "Откријте у колекцијама",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "Историја наруџби",
      profile: "Мој профил",
      favorites: "Фаворите Итемс",
      gift_cards: "Поклон картице",
      return_requests: "Ретурнед Ордерс",
      basket: "Колица за куповину",
    },
    user_menu: {
      my_shops: "Моје продавнице",
      go_to_admin: "Управљајте {shop_name}",
      exit_from: "Одјава {shop_name}",
      logout_failed: "Одјава није успела. Покушајте поново.",
      chips: "{chips} Чипс",
    },
    login_to_shop: "Пријавите се у продавницу",
    login_to_shop_short: "Пријавите се",
    item_in_basket_message: "{count} Овај артикал је у вашој корпи.",
    search_title: "Претражи у продавници {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "Царт",
    basket_is_empty: "Ваша колица су празна.",
    total_price: "Укупно",
    view_basket: "Ваша корпа",
    more: "Више ...",
    accept_and_pay: "Провери",
    items: "Ставка(е)",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "Одбијен",
    table: {
      code: "Код наруџбе",
      reserved: "Датум",
      delivery_state: "Статус испоруке",
      price: "Укупна цена",
      status: "Статус плаћање",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "Код наруџбе",
      items: "Предмети",
      reserved: "Датум",
      delivery_state: "Најновији статус",
      price: "Укупна цена",
      status: "Статус плаћање",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "Поклон картица",
      comments: "Коментари",
      favorites: "Фаворитес",
      return_requests: "Повратак",
      addresses: "Аддрессес",
      profile: "профил",
      orders: "Наређења",
      wallets: "Новчаници",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "Моји новчаници",
    subtitle: "Ако испуњавате услове и програм повраћаја новца је активан, део ваше поруџбине биће уплаћен у ваш новчаник. Та средства можете користити при следећој куповини."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:"Стање мог новчаника",
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "Ред",

    hero: {
      placed: "Наручено {date}",
      items: "{count} артикал | Артикли: {count}",
      track: "Прати пакет",
      cancel_countdown: "Преостало време до отказивања ове поруџбине:",
      pay: { title: "Завршите плаћање", lead: "Ваша поруџбина је сачувана. Платите сада и проследићемо је продавцу." },
      review: { title: "Поруџбина примљена", lead: "Продавац прегледа вашу поруџбину и ускоро ће је потврдити." },
      confirmed: { title: "Поруџбина потврђена", lead: "Продавац је потврдио вашу поруџбину и почеће да је припрема." },
      preparing: { title: "Ваша поруџбина се припрема", lead: "Продавац припрема вашу поруџбину." },
      sent: { title: "На путу до вас", lead: "Ваша поруџбина је послата. Пратите је помоћу података за праћење испод." },
      pickup: { title: "Спремно за преузимање", lead: "Ваша поруџбина вас чека на месту преузимања." },
      pickup_action: "Детаљи преузимања",
      delivered: {
        title: "Испоручено",
        lead: "Ваша поруџбина је завршена. Хвала на куповини.",
        lead_dated: "Ваша поруџбина је испоручена {date}.",
        lead_return: "Артикле који се могу вратити можете вратити до {date}.",
      },
      cancelled: { title: "Поруџбина отказана", lead: "Ова поруџбина је отказана." },
    },

    credit_notes: {
      title: "Књижна одобрења",
      invoice: "Оригинални рачун",
      issued: "Издато {date}",
      full: "Потпуни повраћај новца",
      partial: "Делимични повраћај новца",
      preview: "Погледај PDF",
      preview_named: "Погледај PDF књижног одобрења {number}",
      download: "Преузми PDF",
      download_named: "Преузми PDF књижног одобрења {number}",
      unavailable: "Књижна одобрења није могуће учитати.",
      denied: "Књижна одобрења нису доступна уз овај приступ поруџбини.",
      pdf_unavailable: "Овај PDF није могуће отворити. Покушајте поново.",
      retry: "Покушај поново",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "Плаћање",
      payment_waiting: "чекање исплате новца",
      payment_completed: "Плаћено",
      table: {
        title: "Наслов",
        amount: "Износ",
        description: "Опис",
      },
      total_payment: "Износ плаћен",
      discount: "Попуст",
      discount_code: "Код за попуст",
      delivery_fee: "Трошак отпремања",
      delivery_fee_after: "Није плаћена достава",

      total_price: "Укупна цена предмета",
      total_items_discount: "Попуст на артикле",
      total_price_after_offers: "Укупно након примене понуда",
      total_order_price_before_tax: "Укупна цена пре опорезивања",

      buyer_payment: "Износ плаћања купца",

      payment_is_in_require_capture_message:
        "Примили смо вашу уплату, али још није наплаћена.",
      settle_the_earlier_bill_first: "Прво измирите претходни рачун!",
      total: "Укупно",
      invoice_pdf: "Преузми рачун (PDF)",
      details: "Детаљи плаћања",
      subscribed: "Претплата активна",
      unsubscribed: "Претплата отказана",
      not_paid_yet: "Још није плаћено",
      cash_review_pending: "Плаћање готовином се проверава",
      by_subscription: "Путем претплате",
      portal: "Управљај претплатом",
      portal_note: "Историја наплате, тренутни пакети и сачувани начини плаћања.",
    },
    billing: {
      title: "Подаци за рачун",
      tax_id: "ПИБ",
    },
    chat: {
      empty: "Имате питања о овој поруџбини? Пошаљите поруку продавцу овде.",
      placeholder: "Напишите поруку продавцу",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "Купац се није појавио",
      your_timezone: "Ваша временска зона",
      provider_time: "Време пружаоца услуге",
      add_to_calendar: "Додај у календар",
      appointment_reminder: "Пошаљите ми имејл сат времена пре термина",
      title: "Напредак услуге",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "Захтеви за повраћај",
    },
    files: {
      scan_note: "Пре отварања скенирајте преузете датотеке антивирусним програмом.",
      count: "{count} фајл | Фајлови: {count}",
      contact: "Контактирајте продавницу",
      paused: "Преузимања су паузирана.",
      paused_until: "Преузимања су паузирана до {date}.",
      paused_note: "Ваш фајл је безбедан, а поруџбина остаје на вашем налогу. Контактирајте продавницу.",
      paused_until_note: "Преузимања продавнице су за сада потрошена. Ваш фајл је безбедан, а поруџбина остаје на вашем налогу. Контактирајте продавницу ако вам фајл треба раније.",
      paused_list_note: "Контактирајте продавницу ако вам фајл треба раније.",
      gone: "Овај фајл више није доступан.",
      gone_note: "Контактирајте продавницу. Ваша поруџбина и рачун за њу остају на вашем налогу.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "Одустанак од поруџбине",
      withdrawn: "Одустали сте од ове поруџбине.",
      until: "Од ове поруџбине можете одустати до {date}.",
      expired: "Рок за одустанак од ове поруџбине је истекао.",
      expired_on: "Рок за одустанак од ове поруџбине истекао је {date}.",
      no_auto_refund:
        "Аутоматски повраћај новца није подржан за овај начин плаћања. Обратите се продавцу.",
      action: "Одустани од поруџбине",
      confirm_title: "Потврдите одустанак од поруџбине",
      confirm_message:
        "Овом радњом тражите потпуни аутоматски повраћај плаћеног износа. Ако поруџбина још није послата, биће аутоматски отказана.",
      confirm_check:
        "Потврђујем да желим да одустанем од ове поруџбине и затражим потпуни повраћај новца.",
      confirm_action: "Потврди одустанак",
      submitted: "Одустанак од поруџбине је послат.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "Испорука",
      subtitle: "Информације о купцу",
      confirm_received_action: "Потврдите пријем производа",
      confirm_received_info:
        "Кликните на дугме за потврду ако сте примили поруџбину. Ако је потребно, моћи ћете да пошаљете упутницу ако добијете потврду.",
      confirm_title: "Да ли сте примили поруџбину?",
      confirm_pickup_title: "Да ли сте преузели поруџбину?",
      confirm_auto: "У супротном ће се аутоматски завршити {when}.",
      Recipient: "Прималац",
      bill: "Фактура",
      name: "Име",
      tel: "Телефон",
      email: "Емаил",
      country: "Држава",
      state: "Стање",
      city: "Град",
      address: "Адреса",
      building_no: "Број зграде",
      unit_no: "Број јединице",
      postal_code: "Поштански број",
      description: "Опис",
      order_delivered: "Наруџба је испоручена.",
      delivery_time: "Време испоруке",
      tracking_code: "Код за праћење",
      tracking_url: "УРЛ за праћење",
      copy: "Копирај",
      copied: "Копирано",
      track_carrier: "Прати на сајту превозника",
      delivered_on: "Испоручено {date}.",
      picked_up_on: "Преузето {date}.",
      cancelled_before_ship:
        "Ова поруџбина је отказана пре слања. Ништа неће бити испоручено.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "Статус пошиљке",
        pickup_title: "Статус преузимања",
        carrier: "Послато путем",
        service: "Курирска служба",
        courier: "Курир продавнице",
        store: "Достава продавнице",
        call_courier: "Позови курира",
        waiting: "Подаци о праћењу појавиће се овде када поруџбина буде послата.",
        waiting_pickup:
          "Овде ћете видети када ваша поруџбина буде спремна за преузимање.",
        placed: "Поруџбина креирана",
        scheduled: "Заказано преузимање пошиљке од превозника",
        sent_service: "Предато превознику {carrier}",
        sent_courier: "Предато куриру",
        sent_store: "Послала продавница {seller}",
        ready: "Спремно за преузимање",
        ready_note: "Ваша поруџбина вас чека на месту преузимања.",
        transit: "У транспорту",
        transit_service:
          "{carrier} превози ваш пакет. Нова скенирања превозника појавиће се овде.",
        transit_courier: "{carrier} је на путу са вашом поруџбином.",
        transit_store:
          "{seller} ову поруџбину доставља самостално. Овај начин нема праћење уживо.",
        scan: "Ажурирање превозника",
        cod_paid: "Наплаћено при испоруци",
        delivered: "Испоручено",
        delivered_note: "Предато примаоцу",
        picked_up: "Преузето",
        picked_up_note: "Преузето на месту преузимања",
        returned: "Враћено продавцу",
        returned_note: "Пакет је враћен и није стигао до вас.",
        canceled: "Пошиљка отказана",
        canceled_note: "Продавац или превозник је отказао ову пошиљку.",
        next_delivery: "Испорука",
        next_pickup: "Преузимање",
      },

      notifications: {
        confirm_delivery: "Ваша поруџбина је потврђена.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "Гаранција оригиналности робе",
      return: "Повратак",
      return_item: "Врати артикал",
      customized: "Прилагођено",
      waiting_confirm: "Чека се да продавац потврди овај артикал",
      returnable_until: "Повраћај могућ до {date}",
      return_requested: "Затражен повраћај",
      view_request: "Погледај захтев",
      table: {
        product: "Назив производа",
        count: "Цоунт",
        unit_price: "Цена по јединици",
        total_price: "Укупна цена",
        discount: "Попуст",
        final_price: "Коначна цена",
        returned: "Вратио се",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "Повратак",
    count_input: "Број враћених артикала",
    count_input_message: "Колико предмета враћате?",
    reason_input: "Разлог за повратак",
    reason_input_message: "Изаберите разлог за враћање овог артикла.",
    note_input: "Опис",
    note_input_hint: "Опишите разлог повратка..",
    note_input_message:
      "Опишите разлог за враћање овог артикла ако је потребно.",
    media_message:
      "Овде можете да отпремите слику, аудио или видео производа да бисте добили бољу подршку за информације о статусу производа. Избор датотеке ће се аутоматски послати и потврдити.",
    video: "Видео",
    voice: "Глас",
    add_action: "Пошаљите захтев за враћање",
    notifications: "Ваш захтев за поврат је успешно регистрован.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "Ред",
    info: {
      title: "Купљени виртуелни производ",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "Моји лични подаци",
    name: "Име",
    email: "Емаил",
    tel: "Тел",
    identity: "Аутентикација",
    success_kyc: "Верифиед КИЦ",
    no_kyc: "Нема KYC",
    club: "Усер Левел",
    subscription: "Претплата на вести",
    leave_shop: "Напустите ову продавницу и уклоните све нивое купаца",
    leave_shop_action: "Напусти радњу",
    edit_personal_info: "Уредите личне податке",
    leave_dialog: {
      title: "Напусти радњу",
      message:
        "Отказивањем претплате на ову продавницу неће се избрисати подаци о вашој поруџбини и записи.",
      action: "Одлази",
    },
    notifications: {
      leave_success: "Напусти радњу",
    },
    club_table: {
      discount: "Попуст",
      limit: "Лимит",
      currency: "Валута",
      free_shipping: "Бесплатна достава",
    },

    my_profile: {
      title: "Мој профил",
      subtitle: "Ово су информације мог корисничког профила за продавницу.",
      edit_action: "Измени профил"
    },
    subscribe_status: {
      subscribed: "Пријављен/а сам да е-поштом добијам најновије вести и промоције.",
      unsubscribed: "Нисам пријављен/а за добијање вести или промоција е-поштом."
    },
    my_club: {
      subtitle: "Мој ниво клуба и његове погодности."
    },
    kyc: {
      subtitle: "Ово су моје глобалне идентификационе информације."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "Аванс за резервацију",
    deposit_preview: {
      now: "Аванс сада",
      confirms: "Продавац потврђује",
      manual: "Без аутоматске наплате",
      later: "Платите након потврде",
      note: "Аванс се одбија од укупног износа. Остатак платите на страници поруџбине.",
      refunds: "Повраћај аванса",
      rate: "{percent}% вашег аванса",
      kept: "Продавац задржава",
    },
    service_balance: "Остатак након потврде продавца",
    service_cancel_refund: "Повраћај при отказивању",
    service_no_show_refund: "Повраћај у случају недоласка",
    service_other_refund: "Све остале уплате се враћају у целости.",
    service_deposit_separate: "Услуге за које је потребан аванс наручите засебно.",
    vendor_service_contact_notice: "Продавци који обрађују ову поруџбину могу да виде вашу имејл адресу и име или број телефона ако их унесете.",
    order_summary: "Преглед поруџбине",
    bill_unavailable: "Нисмо могли да израчунамо укупан износ.",
    retry_bill: "Покушај поново",
    title: "Колица за куповину",
    total_price: "Укупан износ",
    shipping: "Трошак отпремања",
    free_shipping: "Бесплатна достава",
    shipping_not_pay: "Није укључен",
    total_discount: "Тотални попуст",
    customer_club: "Члан Клуба клијената",
    customer_club_discount: "Попуст за чланове",
    final_price: "Коначна исплата",
    lead_time: "Време припреме",
    lead_time_unit: "Сат",
    receive_time: "Жељено време испоруке",
    select_time: "Изаберите Време испоруке",
    no_select_time: "Што пре",
    transportation_type: "Врста испоруке",
    days_input: "Дани испоруке",
    days_input_label: "Дани",
    days_input_no_data: "Изаберите најмање један дан",
    time_input: "Време испоруке",
    time_input_label: "Достава у",
    time_input_label_no_data: "Изаберите најмање један временски интервал",
    support_cod: "Плаћање поузећем",
    not_support_cod: "Није могуће платити локално!",
    final_confirm_action: "Коначна потврда поруџбине",
    pay_and_complete_action: "Платити сада",
    pre_confirm_service: "Потврди захтев",
    cross_selling_discount: "Попуст за колекцију",

    errors: {
      no_address: "Изаберите адресу на коју желите да ваша поруџбина буде послата.",
      no_phone: "Унесите контакт број за координацију пријема робе.",
      select_billing_country: "Изаберите земљу за обрачун",
      select_billing_state: "Изаберите свој порески регион",
    },
    same_billing_address: "Подаци за обрачун су исти као и подаци о примаоцу",
    invoice_recipient: "Прималац рачуна",
    same_billing_address_desc:
      "Адреса за обрачун је иста као и адреса за испоруку.",
    custom_billing_info: "Различите информације о обрачуну",
    custom_billing_info_desc:
      "Можете унети свој ПОРЕСКИ број и поставити другу адресу за наплату.",
    basket_empty: "Корпа је празна",
    browse_products: "Настави куповину",
    extra_shipping_count: "Добићете {count} пакета.",
    select_location_error:
      "Пронађите место пријема пошиљке на мапи и кликните на индикатор у средини карте да бисте утврдили тачну адресу примаоца.",

    billing_business_desc: "То је пословни рачун са ПОРЕСКИМ бројем.",
    billing_personal_desc: "То је лични рачун.",
    business_vat: {
      enter_details: "Унесите податке за рачун",
      street_address: "Улица и број",
      number_hint: "За проверу ПДВ броја у ЕУ наведите префикс државе.",
      verification_details:
        "Провером се ваш ПДВ број и подаци о фирми шаљу у систем размене информација о ПДВ-у у ЕУ (VIES).",
      verify: "Провери ПДВ број",
      complete_details: "За проверу унесите регистровани назив фирме и потпуну адресу за рачун.",
      verified: "ПДВ број и подаци о фирми су проверени. На ову поруџбину примењују се стандардна пореска правила.",
      reverse_charge: "ПДВ број је проверен. На одговарајуће артикле у овој поруџбини примењује се обрнуто обрачунавање ПДВ-а.",
      invalid: "ПДВ број није могуће потврдити. Проверите број и државу. Примењују се стандардна пореска правила.",
      unavailable: "Провера ПДВ броја тренутно није доступна. Примењују се стандардна пореска правила.",
      identity_unconfirmed: "Систем VIES није могао да потврди ове податке о фирми. Проверите регистровани назив и адресу. Примењују се стандардна пореска правила.",
      not_eligible: "Ова поруџбина не испуњава услове за проверу ПДВ броја у ЕУ. Примењују се стандардна пореска правила.",
      save_failed: "Измене података за рачун није могуће сачувати.",
      retry_save: "Поново покушај чување",
    },
    removed_items: {
      title: "Није укључено у ову поруџбину",
      hint: "И даље можете купити остатак корпе. Ако су ваша локација или адреса погрешне, исправите их и артикал ће се вратити у корпу.",
    },

    no_billing_title: "Нема наплате",
    no_billing_desc: "Оставите адресу за обрачун празну.",

    can_pay_cod_message:"Ову поруџбину можете платити готовином при испоруци.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "Икс",
    lead_unit: "Сат",
    count_input: "Цоунт",
    edit_add_ons: "Уреди додатке",

    price_changed: "Цена се променила. Нова ЦЕНА:",
    offer: "Добијте {count}к артикл за {percent}% попуста",
    offer_free: "Добијте {count}к бесплатно",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "Моје адресе",
    subtitle:"Овде погледајте сачуване адресе и лако додајте нову.",
    new_action: "Нова адреса",
    receiver: "Прималац",
    address: "Адреса",
    building_no: "регистарске таблице",
    building_unit: "јединица",
    postcode: "Поштански број",
    tel: "Тел",
    description: "Белешка",

    map: {
      title: "Моје адресе",
      confirm: "Регистрација адресе",
      address_type: "Адреса",
      receptor_type: "Прималац",
    },
    add_dialog: {
      title: "Ново име адресе",
      message: "Унесите наслов за нову адресу.",
      address_name_input: "Адреса (обавезно)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "Захтеви за враћање",
    subtitle:"Овде погледајте своје захтеве за повраћај. За артикле са политиком повраћаја можете послати захтев за повраћај на страници поруџбине.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "Листа жеља",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "Моји коментари",
    first_post: "Први пост",
    last_edit: "Последња измена",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "Моје поклон картице",
    add_action: "Додај картицу",
    add_card_dialog: {
      title: "Додајте поклон картицу",
      message:
        "Унесите број картице и сигурносни код. Поклон картица ће бити додата на ваш налог.",
      card_number_input: "Број картице",
      info: "Напомена: Када купујете у продавници, биће вам приказана опција плаћања поклон картицама. Одабиром ове опције, износ вашег допунског стања ће бити одбијен од износа поруџбине.",
      add_action: "Регистрација картице",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "Упоредите производ",
    action_button: "Упоредити",

    /** {@see SComparisonList} **/
    list: {
      no_data: "Ниједан производ није додат на листу за поређење.",
      price: "Цена",
      type: "Тип",
      brand: "Марка",
      warranty: "Гаранција",
      variants_comparison: "Упоредите варијанте производа",
      spec: "Техничке спецификације",
      pros: "Прос",
      cons: "Цонс",
      user_review: "Коментари корисника",
      rating: "Оцена",
      rating_count: "Број рецензија",
      info: "Ову табелу за поређење производа можете поделити са својим пријатељима тако што ћете послати следећу везу или јој приступити касније тако што ћете сачувати ову везу.",
      copy_action: "Копирај линк за поређење",
      check_list: ["да", "Има"],
      cross_list: ["Не", "Није"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "Само оригинали",
    only_has_discount: "Само снижено",
    price_range: "Распон цена",
    brands: "Марка",
    main_shop_page: "Главна страница продавнице",
    home: "Кућа",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "Поштовани {user}, купили сте овај производ. Шта мислите о овом производу?",
    notification: {
      title: "Честитам",
      message: "Ваш коментар је снимљен.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "Блог",
    add_new_blog: "Нови блог",
    popular: "Популарно",
    topics: "Теме",
    suggestions: "Предлози",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "О нама",
    terms: "Услови коришћења",
    privacy: "Правила о приватности",
    contact_us: "Контактирајте нас",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "Контактирајте нас образац",
    name: "Име",
    email: "Емаил",
    phone: "Телефон",
    message: "Порука",
    notifications: {
      success: "Ваша порука је послата.",
    },
    submitted_title: "Хвала вам што сте нам се обратили!",
    submitted_message:
      "Ценимо ваше време када сте нас контактирали. Ваша порука је примљена и наш тим је тренутно прегледа. Одговорићемо у најкраћем могућем року и захваљујемо вам се на стрпљењу током овог времена. Ваше интересовање и повратне информације су нам важни, а ми смо посвећени томе да вам пружимо најбољу могућу подршку.",
  },
  store_chat: {
    title: "Ћаскање",
    open_chat: "Пишите нам",
    close: "Затвори ћаскање",
    write: "Напишите поруку",
    photo: "Додај фотографију",
    photo_sign_in: "Пријавите се да додате фотографију",
    photo_invalid: "Изаберите PNG, JPEG или WebP фотографију до 5 MB.",
    photo_label: "Фотографија",
    remove_photo: "Уклони фотографију",
    emoji: "Емоџи",
    hello: "Здраво, {name},",
    hello_guest: "Здраво,",
    help: "како можемо да помогнемо?",
    open: "Сада је отворено",
    open_until: "Сада је отворено, до {time}",
    closed: "Сада је затворено",
    closed_until: "Затворено, отварамо: {time}",
    back_at: "Враћамо се: {time}",
    day_time: "{day} у {time}",
    answer_minutes: "Обично одговарамо за неколико минута",
    answer_hours: "Обично одговарамо за сат времена | Обично одговарамо у року од {count} h",
    answer_days: "Обично одговарамо за један дан | Обично одговарамо у року од {count} дана",
    answer_morning: "Одговорићемо ујутру",
    answer_open: "Одговорићемо кад поново отворимо",
    team: "{names} одговара овде | {names} одговарају овде",
    answered: "Нови одговор од: {name}",
    typing: "Пише…",
    from: "{name} из продавнице {shop}",
    about: "Тема: {name}",
    this_product: "Овај производ",
    order: "Поруџбина {code}",
    quick: "Брзи одговори",
    conversations: "Ваши разговори",
    sign_in: "Пријавите се",
    sign_in_help: "Погледајте своје разговоре и поруџбине",
    fresh: "Нови разговор",
    start: "Започни нови разговор",
    end: "Заврши разговор",
    ended: "Разговор је завршен: {day}",
    rate: "Како смо се показали?",
    rate_help: "{name} и тим виде вашу оцену.",
    rate_help_team: "Наш тим види вашу оцену.",
    thanks: "Хвала вам!",
    rate_1: "Лоше",
    rate_2: "Слабо",
    rate_3: "У реду",
    rate_4: "Добро",
    rate_5: "Одлично",
    where: "Где да вам одговоримо?",
    where_help: "Наш одговор стиже овде и имејлом.",
    name: "Ваше име",
    send_message: "Пошаљи поруку",
    sent_title: "Порука је послата",
    away: "Сада је затворено. Наш одговор стиже и имејлом.",
    away_until: "Сада је затворено, отварамо: {time}. Наш одговор стиже и имејлом.",
    sent: "Послато",
    not_sent: "Није послато",
    retry: "Покушај поново",
    copy_code: "Копирај код",
    off: "попуст",
    use_in_cart: "Искористи у корпи",
    used: "Примењен у вашој корпи",
    cart_empty: "Прво додајте производ у корпу, па искористите овај код.",
    from_price: "Од {price}",
    up_to: "До {price}",
    until: "до {date}",
    gift_card: "Поклон картица",
    gift_added: "Додата на ваш налог",
    gift_cards: "Моје поклон картице",
    in_cart: "У вашој корпи",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "Потврда о уплати",
      payment_success: "Плаћање је завршено.",
      buy_title: "Купи",
      pay_by_giftcards: "Ваша поруџбина је плаћена поклон картицом.",
      free_order: "Ваша поруџбина је бесплатна.",
      pay_by_cod: "Ваша поруџбина је додата као поузећем.",
      pay_by_dir:
        "Ваша поруџбина је успешно додата. Сада можете да платите директним трансфером новца, а затим да отпремите признаницу о уплати на страницу за наруџбу.",
      pay_title: "Плаћање",
      qr_code_payment: "Креирана адреса КР кода за плаћање.",
      connecting_to_online_gateway: "Повезивање на мрежни пролаз за плаћање.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "Остало до почетка",
    title_between_start_end: "Остало до краја",
    title_after_end: "Готов",
    title_no_start_end: "Без временског периода!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "Можете добити један поклон по поруџбини.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "Изабери купон",
    coupon_code: "Код купона",
    add_coupon: "Додај купон",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "Образац авокада није омогућен!",
    last_update: "Последње ажурирање:",
    step1:
      "1. Унесите назив и детаље производа који желите да наручите и кликните на дугме Додај.",
    title_plc: "Унесите назив производа.",
    description_plc: "Имате ли још описа производа?",
    link_plc: "Имате ли везу до производа?",
    image: "Слика производа",
    image_msg: "Можете послати слику производа ако је потребно.",
    add_item: "Додајте ставку",
    items_list: "Списак тражених производа",
    currency_msg: "Износ ове поруџбине морате платити овом валутом.",
    step2:
      "2. Након што додате све жељене ставке, кликните на дугме Захтев за преглед поруџбине. У овој фази ћемо прегледати поруџбину и обавестити вас о цени. Кликом на овај линк моћи ћете да видите цену и линк за плаћање.",
    order_action: "Регистрација налога",
    show_all: "Покажи све",
    show_accepted: "Прикажи потврђене ставке",
    last_orders: "Листа ваших недавних поруџбина",
    pending_status: "у разматрању",
    check_now: "Проверите редослед",
    add_new_order: "Направите нову наруџбу",
    pay_online: "Плаћајте онлајн",
    pricing_not_completed_message:
      "Ваша поруџбина је у току. Ваша поруџбина ће ускоро бити прегледана и одређена цена и моћи ћете да платите поруџбину.",

    select_address_message:
      "Унесите своју адресу, а затим можете послати поруџбину.",

    delete_item_dialog: {
      title: "Уклоните артикл из корпе",
      message: "Да ли желите да избришете овај артикал из корпе?",
      action: "Да, избриши",
    },

    notifications: {
      order_success: "Ваша поруџбина је успешно послата.",
      delete_success: "Ставка је избрисана.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "Креирање налога",
    message:
      "Направите листу производа које желите да купите скенирањем кода производа.",

    currency_msg: "Валута којом желите да платите.",
    order_action: "Плаћање",
    add_new_order: "Нови поредак",
    continue_order: "Наставите ред",

    delete_item_dialog: {
      title: "Уклоните артикл из корпе",
      message: "Да ли желите да избришете овај артикал из корпе?",
      action: "Да, избриши",
    },
    notifications: {
      order_success: "Ваша поруџбина је успешно послата.",
      delete_success: "Ставка је избрисана.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "Отпремите слику признанице о уплати.",
    upload_payment_receipt_done:
      "✔ Већ сте отпремили слику рачуна, сачекајте наше одобрење. Ако треба да промените, претходну слику можете заменити новом.",
    public_form_title: "Информације о рачуну за трансфер новца",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "Листа обавеза",
      message: "Наведите наслове посла који желите да урадите и обавестите купца докле је напредовао.",
    },
    booking: {
      title: "Резервација / Резервација",
      message: "Ова поруџбина ће бити обрађена у одређено време, купац је одабрао жељени период, ако желите да извршите било какве измене у изабраном периоду, обавестите купца.",

      selected_checkin: "Одабрано чекирање од стране клијента",
      selected_checkout: "Одабрано одјављивање од стране купца",
      change_days_question:
        "Да ли треба да промените током дана које је купац изабрао?",
      show_calendar: "Прикажи календар поруџбина",
    },
    pricing: {
      title: "Прицинг",
      message: "Колико наплаћујете ову услугу?",
    },
    subscription: {
      title: "Претплата",
      message:
        "Можете одабрати период претплате куповином ове услуге на дневној бази. Обавестите купца ако желите да промените подразумеване вредности које сте већ унели.",
      duration: "Период претплате",
    },
    charge: {
      title: "Напунити",
      message:
        "Навели сте накнаду за ову ставку. Можете променити износ накнаде за артикл који је купац купио.",
      charge: "Напунити",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "Чека се провера приступа...",
    no_access_message:
      "Нажалост, немате приступ нашој продавници.<br/> Молимо Вас да нас контактирате.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "Подели ред",
    title: "Поделите ову наруџбу са другима.",
    message:
      "То је сигурна веза, делите је само са онима које познајете. Свако са овом везом може дуплирати вашу поруџбину и видети изабрану адресу. Садржаће информације о вашој тренутној колици.",
    valid_period: "Ова веза ће истећи након 48 сати.",
    import_order_action: "Наруџба за увоз",
    retrieve_dialog_title: "Преузми спољни налог",
    address_included: "Делите ставке из корпе + Адреса",
    address_excluded: "Делите само ставке из корпе",
    shared_cart_title: "Ваша подељена корпа",
    shared_cart_help: "Прегледајте ове производе и додајте их у своју корпу када будете спремни.",
    shared_cart_quantity: "Количина: {count}",
    shared_cart_action: "Додај у моју корпу",
    shared_cart_added: "Артикли су додати у вашу корпу",
    shared_cart_add_failed: "Артикле није било могуће додати. Покушајте поново.",
    shared_cart_unavailable: "Овај линк до корпе није доступан. Затражите од продавнице нови линк.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "Цене",
    inventory: "Инвентар",
    discount: "Попуст",
  },

  rating: {
    product_rating_message:
      "Овај производ је добио оцену {rate} од 5 звездица и оценио га је {rate_count} људи.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "Истражите!",
      same_tags_subtitle: "Пронађите још изузетних сродних предмета.",
      same_category_subtitle: "Пронађите још изузетних предмета у овој категорији.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "Поручите {product} са",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "Погледајте продавницу {vendor}",
  },

  login: {
    welcome: "Добро дошли",
  },


};
