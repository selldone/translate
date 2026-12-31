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
    buy_in_store: "קנייה בחנות",
    buy_handoff: "המשך לחנות כדי להשלים את הרכישה.",
    open_image: "פתח את תמונת המוצר",
    select_media: "בחר מדיה {number}",
    previous_media: "המדיה הקודמת",
    next_media: "המדיה הבאה",
    price_unavailable: "המחיר אינו זמין",
    price_unavailable_help: "המחיר עבור בחירה זו אינו זמין. פתח את החנות כדי לבדוק את המחיר העדכני.",
  },
  /** @see SShopProductRatingView **/
  surveys: ["גרוע מאוד", "עני", "נוֹרמָלִי", "טוֹב", "מְעוּלֶה"],

  /** @see SFooterSection **/
  footer: {
    map: "מַפָּה",
    email: "אימייל",
    phone: "טלפון",
    address: "כתובת",

    copyright:
      "השימוש בתוכן רק למטרות לא מסחריות ובהתייחס למקור (קישור עם {shop_title}). כל הזכויות שמורות ל-{shop_title}.",
    powered_by: "מונע ע\"י",
    privacy: "מדיניות הפרטיות",
    term_of_use: "תנאי שימוש",
    shop_app_setting: "הגדרות חנות ו-GDPR",

    dialog_setting: {
      title: "הגדרת יישומי קניות",
      app_list: "רשימת יישומים",
    },
  },

  /** @see SShopProductCard **/
  product_card: {
    sold_out: "נמכר",
    review_unit: "סקירה",
    not_original: "לא מקורי",
  },

  /** @see ShopPage **/
  /** @see Shop **/
  shop: {
    products_filter: "לְסַנֵן",
    native: {
      title: "כניסה לאפליקציה",
      message:
        "אפליקציה זו דורשת גישה לפרטי חשבון החנות שלך. זה כולל גישה לשם, מספר איש קשר, כתובת, דואר אלקטרוני, היסטוריית הזמנות, הזמנות ופרסום הערות בחנות זו.",
      message_bold:
        "הקפד להשתמש באפליקציית החנות הרשמית כדי להיכנס לחנות זו.",
    },
  },

  /** @see SortView **/
  sort: {
    title: "מיין לפי",
    title_small: "מיין לפי..",
    nothing: "שום דבר",
    most_views: "רוב הצפיות",
    most_likes: "הכי פופולארי",
    most_recent: "החדש ביותר",
    most_sell: "רב מכר",
    cheapest: "הזול ביותר",
    most_expensive: "היקר ביותר",
    only_available: "זמין",
    view_mode: {
      normal: "נוֹרמָלִי",
      grid: "רֶשֶׁת",
      list: "רשימה",
      insta: "אינסטה",
    },
  },

  /** @see SProductOverview **/
  product_info: {
    fake: "מְזוּיָף",
    action: "מכירה פומבית",
    compare_limit: "הגבלת 10 פריטים",
    compare_add: "הוסף להשוואה",
    compare_be_in_list: "ברשימה השוואה",

    type: "סוּג",
    brand: "מותג",
    category: "קטגוריה",
    discount: "הנחה",
    track_price: "מחיר מסלול",
    waiting_for_auction: "מחכה למכירה הפומבית?",
    inform_auction: "ספר לי על מכירה פומבית",
    return_in_days: "החזרת אחריות של {days} ימים",
    support24h7: "תמיכה 24 שעות 7 ימים",
    support_normal: "תמיכה בשעות עבודה",
    original_guarantee: "אחריות מקורית",
    cod_payment: "תמיכת מזומן במשלוח",

    pros: "יתרונות",
    cons: "חסרונות",

    external_link: "קרא עוד",
    notifications: {
      congratulation: "מזל טוב",
      waiting_list_add_success:
        "אנו נודיע לך כאשר מוצר זה יימכר במכירה פומבית.",
      waiting_list_delete_success: "יצאת מרשימת ההמתנה למכירה הפומבית.",
    },

    offer_message: "קנה {min_quantity} קבל הנחה של {percent}% עבור פריטים אלה",
    up_to: "עד {per_order}x להזמנה",
    get_free: "לקבל ללא תשלום",
    get_off: "קבל {percent}% הנחה",
    select_a_vendor_message: "אנא בחר ספק.",
    product_description_header: "הכירו את {product}",
  },

  /** @see SShopBuyButton **/

  buy_button: {
    measured: "כמות לחיוב · {count} {unit}",
    estimated_total: "סכום משוער",
    enter_area: "הזן רוחב ואורך",
    enter_volume: "הזן רוחב, אורך וגובה",
    check_dimensions: "בדוק את המידות המסומנות",
    minimum_size: "מינימום לחיוב · {count} {unit}",
    invalid_dimension: "הזן {range} {unit}",
    min_dimension: "לפחות {min} {unit}",
    max_dimension: "לכל היותר {max} {unit}",
    size_unavailable: "מידה זו חורגת מהכמות הזמינה. בדוק את המידות.",
    update_size: "עדכן מידה בעגלה",
    waiting_for_availability: "מחכה לזמינות",
    inform_me_when_available: "מחכה לזה?",
    pay_buy: "שלם וקנה",
    quantity: "לספור",
    quantity_in_basket: "פריטים בעגלה",
    count_unit: "איקס",
    remove: "לְהַסִיר",
    add_to_basket: "הוסף לעגלה",
    buy: "לִקְנוֹת",
    subscribe_now: "הירשם עכשיו",
    unsubscribe: "בטל את הרישום",
    select_a_subscription_plan: "תחילה בחר תוכנית!",
    manage_subscriptions: "ניהול מנויים",
    notifications: {
      inform_add_success: "נודיע לך כשהיא תהיה זמינה.",
      inform_remove_success: "הוסרת מרשימת ההמתנה.",
    },
    zip_pin_input: "מיקוד / PIN",
    zip_pin_not_available_msg: "לא זמין במיקום זה!",
    zip_pin_placeholder: "בחרו קוד מיקוד/PIN...",
    sales_location: "מאיפה אתה קונה?",
    sales_location_country: "מדינה",
    sales_location_state: "מחוז או אזור",
    sales_location_postal: "מיקוד",
    sales_location_use: "השתמש במיקום זה",
    sales_location_saved: "המיקום נבחר",
  },

  /** @see StorefrontPageProduct **/

  product: {
    review: "סקירה",
    spec: "מפרט",
    comments: "הערות",
    price: "מחיר",
    rate: "ציון",
    comment: "תגובה",
    warranty: "אַחֲרָיוּת",
    return_policy: "מדיניות החזרה",
    guide: "להנחות",
    shipping: "משלוח",
    related_products_title: "מוצרים קשורים",
    related_categories_title: "גלה באוספים",
  },

  /** @see StorefrontLayout **/
  layout_shop: {
    shop_menu: {
      orders_history: "היסטוריית הזמנות",
      profile: "הפרופיל שלי",
      favorites: "פריטים אהובים",
      gift_cards: "כרטיסי ברכה",
      return_requests: "הזמנות שהוחזרו",
      basket: "עגלת קניות",
    },
    user_menu: {
      my_shops: "החנויות שלי",
      go_to_admin: "נהל את {shop_name}",
      exit_from: "התנתק {shop_name}",
      logout_failed: "לא ניתן היה להתנתק. נסה שוב.",
      chips: "{chips} אסימונים",
    },
    login_to_shop: "התחבר לחנות",
    login_to_shop_short: "התחברות",
    item_in_basket_message: "{count} פריט זה נמצא בעגלה שלך.",
    search_title: "חפש בחנות {shop_name}",
  },

  /** {@see BasketTopMenu} **/
  basket_top_menu: {
    basket: "עֲגָלָה",
    basket_is_empty: "העגלה שלך ריקה.",
    total_price: "סך הכל",
    view_basket: "העגלה שלך",
    more: "יותר ...",
    accept_and_pay: "לבדוק",
    items: "פריטים",
  },

  /** {@see StorefrontPageUserOrdersPhysical} **/
  history_orders_physical: {
    rejected: "נִדחֶה",
    table: {
      code: "קוד הזמנה",
      reserved: "תַאֲרִיך",
      delivery_state: "מצב משלוח",
      price: "מחיר סופי",
      status: "מצב תשלום",
    },
  },
  /** {@see SOrdersList} **/
  history_orders: {
    table: {
      code: "קוד הזמנה",
      items: "פריטים",
      reserved: "תַאֲרִיך",
      delivery_state: "מצב אחרון ביותר",
      price: "מחיר סופי",
      status: "מצב תשלום",
    },
  },

  /** {@see StorefrontPageUser} **/
  user_page: {
    menu: {
      gift_card: "כרטיס מתנה",
      comments: "הערות",
      favorites: "מועדפים",
      return_requests: "החזרות",
      addresses: "כתובות",
      profile: "פּרוֹפִיל",
      orders: "הזמנות",
      wallets: "ארנקים",
    },
  },
  /**
   * @see StorefrontPageUserWallets
   */
  user_wallets: {
    title: "הארנקים שלי",
    subtitle: "אם אתם זכאים ותוכנית החזר כספי פעילה, חלק מההזמנה שלכם יזוכה בארנק שלכם. תוכלו להשתמש בכספים האלה ברכישה הבאה."
  },
  /**
   * @see SWalletInput
   */
  wallet_input:{
    my_wallet_balance:'יתרת הארנק שלי',
  },


  /** {@see StorefrontPageBasketOrderPhysicalDashboard} **/
  order_page: {
    title: "להזמין",

    hero: {
      placed: "בוצעה ב-{date}",
      items: "{count} פריט | {count} פריטים",
      track: "מעקב אחר החבילה",
      cancel_countdown: "הזמן שנותר עד לביטול ההזמנה:",
      pay: { title: "השלם את התשלום", lead: "ההזמנה שלך נשמרה. שלם עכשיו ואנחנו נעביר אותה למוכר." },
      review: { title: "ההזמנה התקבלה", lead: "המוכר בודק את ההזמנה שלך ויאשר אותה בקרוב." },
      confirmed: { title: "ההזמנה אושרה", lead: "המוכר אישר את ההזמנה שלך ויתחיל להכין אותה." },
      preparing: { title: "ההזמנה שלך בהכנה", lead: "המוכר מכין את ההזמנה שלך." },
      sent: { title: "בדרך אליך", lead: "ההזמנה שלך נשלחה. עקוב אחריה באמצעות פרטי המעקב שלמטה." },
      pickup: { title: "מוכנה לאיסוף", lead: "ההזמנה שלך ממתינה לך בנקודת האיסוף." },
      pickup_action: "פרטי האיסוף",
      delivered: {
        title: "נמסרה",
        lead: "ההזמנה שלך הושלמה. תודה על הרכישה.",
        lead_dated: "ההזמנה שלך נמסרה ב-{date}.",
        lead_return: "ניתן להחזיר פריטים מתאימים עד {date}.",
      },
      cancelled: { title: "ההזמנה בוטלה", lead: "הזמנה זו בוטלה." },
    },

    credit_notes: {
      title: "הודעות זיכוי",
      invoice: "החשבונית המקורית",
      issued: "הונפקה ב-{date}",
      full: "החזר מלא",
      partial: "החזר חלקי",
      preview: "הצג PDF",
      preview_named: "הצג PDF של הודעת זיכוי {number}",
      download: "הורד PDF",
      download_named: "הורד PDF של הודעת זיכוי {number}",
      unavailable: "לא ניתן היה לטעון את הודעות הזיכוי.",
      denied: "הודעות הזיכוי אינן זמינות בגישה זו להזמנה.",
      pdf_unavailable: "לא ניתן היה לפתוח את קובץ ה-PDF. נסה שוב.",
      retry: "נסה שוב",
    },

    /** {@see SShopCustomerOrderPaymentWidget} **/
    payment: {
      title: "תַשְׁלוּם",
      payment_waiting: "מחכה לתשלום",
      payment_completed: "שולם",
      table: {
        title: "כותרת",
        amount: "כמות",
        description: "תיאור",
      },
      total_payment: "סכום ששולם",
      discount: "הנחה",
      discount_code: "קוד הנחה",
      delivery_fee: "מחיר משלוח",
      delivery_fee_after: "לא שולם משלוח",

      total_price: "מחיר סה\"כ פריטים",
      total_items_discount: "הנחה על פריטים",
      total_price_after_offers: "סך הכל לאחר החלת הצעות",
      total_order_price_before_tax: "מחיר כולל לפני מס",

      buyer_payment: "סכום תשלום הקונה",

      payment_is_in_require_capture_message:
        "קיבלנו את התשלום שלך, אך הוא עדיין לא נקלט סופית.",
      settle_the_earlier_bill_first: "יש להסדיר קודם את החשבון הקודם!",
      total: "סה״כ",
      invoice_pdf: "הורד חשבונית (PDF)",
      details: "פרטי התשלום",
      subscribed: "המנוי פעיל",
      unsubscribed: "המנוי בוטל",
      not_paid_yet: "טרם שולם",
      cash_review_pending: "התשלום במזומן בבדיקה",
      by_subscription: "באמצעות מנוי",
      portal: "ניהול המנוי",
      portal_note: "היסטוריית חיובים, תוכניות נוכחיות ואמצעי תשלום שמורים.",
    },
    billing: {
      title: "פרטי חיוב",
      tax_id: "מספר מזהה מס",
    },
    chat: {
      empty: "יש לך שאלות על ההזמנה? שלח כאן הודעה למוכר.",
      placeholder: "כתוב הודעה למוכר",
    },
    /** {@see SShopServiceTasks} **/
    service: {
      no_show: "הלקוח לא הגיע",
      your_timezone: "אזור הזמן שלך",
      provider_time: "השעה אצל נותן השירות",
      add_to_calendar: "הוספה ליומן",
      appointment_reminder: "שלחו לי אימייל שעה לפני התור",
      title: "התקדמות השירות",
    },
    /** {@see SOrderReturnRequests} **/
    returns: {
      title: "בקשות החזרה",
    },
    files: {
      scan_note: "סרוק קבצים שהורדת באנטי-וירוס לפני שתפתח אותם.",
      count: "{count} קובץ | {count} קבצים",
      contact: "יצירת קשר עם החנות",
      paused: "ההורדות מושהות.",
      paused_until: "ההורדות מושהות עד {date}.",
      paused_note: "הקובץ שלך שמור וההזמנה נשארת בחשבון שלך. אפשר לפנות לחנות.",
      paused_until_note: "מכסת ההורדות של החנות נוצלה לעת עתה. הקובץ שלך שמור וההזמנה נשארת בחשבון שלך. אם הקובץ דרוש לך מוקדם יותר, אפשר לפנות לחנות.",
      paused_list_note: "אם הקובץ דרוש לך מוקדם יותר, אפשר לפנות לחנות.",
      gone: "הקובץ הזה כבר לא זמין.",
      gone_note: "אפשר לפנות לחנות. ההזמנה והקבלה נשארות בחשבון שלך.",
    },
    /** {@see SShopCustomerOrderWithdraw} **/
    withdraw: {
      title: "ביטול עסקה",
      withdrawn: "בוצע ביטול עסקה להזמנה זו.",
      until: "ניתן לבטל את העסקה עד {date}.",
      expired: "תקופת ביטול העסקה להזמנה זו הסתיימה.",
      expired_on: "תקופת ביטול העסקה להזמנה זו הסתיימה ב-{date}.",
      no_auto_refund:
        "אמצעי תשלום זה אינו תומך בהחזר אוטומטי. פנה למוכר.",
      action: "בטל עסקה",
      confirm_title: "אישור ביטול עסקה",
      confirm_message:
        "פעולה זו מבקשת החזר אוטומטי מלא של הסכום ששולם. אם ההזמנה טרם נשלחה, היא תבוטל אוטומטית.",
      confirm_check:
        "אני מאשר שברצוני לבטל הזמנה זו ולבקש החזר מלא.",
      confirm_action: "אשר ביטול",
      submitted: "בקשת ביטול העסקה נשלחה.",
    },
    /** {@see SShopCustomerDeliveryInfoWidget} **/
    delivery: {
      title: "מְסִירָה",
      subtitle: "מידע על הקונה",
      confirm_received_action: "אשר את קבלת המוצר",
      confirm_received_info:
        "לחץ על כפתור האישור אם קיבלת את ההזמנה. במידת הצורך, תוכל להגיש הפניה אם תקבל אישור.",
      confirm_title: "קיבלת את ההזמנה?",
      confirm_pickup_title: "אספת את ההזמנה?",
      confirm_auto: "אחרת היא תושלם אוטומטית {when}.",
      Recipient: "מקבל",
      bill: "חשבונית",
      name: "שֵׁם",
      tel: "טלפון",
      email: "אימייל",
      country: "מדינה",
      state: "מדינה",
      city: "עִיר",
      address: "כתובת",
      building_no: "מספר בניין",
      unit_no: "מספר יחידה",
      postal_code: "מיקוד",
      description: "תיאור",
      order_delivered: "ההזמנה נמסרה.",
      delivery_time: "זמן משלוח",
      tracking_code: "קוד מעקב",
      tracking_url: "כתובת אתר למעקב",
      copy: "העתק",
      copied: "הועתק",
      track_carrier: "מעקב באתר חברת השילוח",
      delivered_on: "נמסרה ב-{date}.",
      picked_up_on: "נאספה ב-{date}.",
      cancelled_before_ship:
        "הזמנה זו בוטלה לפני שנשלחה. דבר לא יימסר.",
      /** {@see SOrderShipmentUpdates} **/
      updates: {
        title: "עדכוני משלוח",
        pickup_title: "עדכוני איסוף",
        carrier: "נשלח באמצעות",
        service: "שירות משלוחים",
        courier: "שליח החנות",
        store: "משלוח על ידי החנות",
        call_courier: "התקשר לשליח",
        waiting: "עדכוני המעקב יופיעו כאן לאחר שההזמנה תישלח.",
        waiting_pickup:
          "כאן תראה מתי ההזמנה שלך מוכנה לאיסוף.",
        placed: "ההזמנה בוצעה",
        scheduled: "נקבע איסוף על ידי חברת השילוח",
        sent_service: "נמסרה ל-{carrier}",
        sent_courier: "נמסרה לשליח",
        sent_store: "נשלחה על ידי {seller}",
        ready: "מוכנה לאיסוף",
        ready_note: "ההזמנה שלך ממתינה לך בנקודת האיסוף.",
        transit: "בדרך",
        transit_service:
          "{carrier} מוביל את החבילה שלך. סריקות חדשות של חברת השילוח יופיעו כאן.",
        transit_courier: "{carrier} בדרך אליך עם ההזמנה.",
        transit_store:
          "{seller} מוסר את ההזמנה בעצמו. לשיטה זו אין מעקב בזמן אמת.",
        scan: "עדכון מחברת השילוח",
        cod_paid: "התשלום נגבה במסירה",
        delivered: "נמסרה",
        delivered_note: "נמסרה לנמען",
        picked_up: "נאספה",
        picked_up_note: "נאספה בנקודת האיסוף",
        returned: "הוחזרה למוכר",
        returned_note: "החבילה הוחזרה ולא הגיעה אליך.",
        canceled: "המשלוח בוטל",
        canceled_note: "המוכר או חברת השילוח ביטלו את המשלוח.",
        next_delivery: "מסירה",
        next_pickup: "איסוף",
      },

      notifications: {
        confirm_delivery: "ההזמנה שלך מאושרת.",
      },
    },
    /** {@see SShopBasketItemsList} **/
    basket_items: {
      original_warranty: "הבטחה למקוריות הסחורה",
      return: "לַחֲזוֹר",
      return_item: "החזר פריט",
      customized: "מותאם אישית",
      waiting_confirm: "ממתין לאישור המוכר לפריט זה",
      returnable_until: "ניתן להחזרה עד {date}",
      return_requested: "התבקשה החזרה",
      view_request: "הצג בקשה",
      table: {
        product: "שם מוצר",
        count: "לספור",
        unit_price: "מחיר ליחידה",
        total_price: "מחיר סופי",
        discount: "הנחה",
        final_price: "מחיר אחרון",
        returned: "חזר",
      },
    },
  },

  /** {@see SShopBasketItemReturnForm} **/
  return_request: {
    title: "לַחֲזוֹר",
    count_input: "מספר הפריטים שהוחזרו",
    count_input_message: "כמה פריטים אתה מחזיר?",
    reason_input: "סיבה להחזרה",
    reason_input_message: "בחר את הסיבה להחזרת פריט זה.",
    note_input: "תיאור",
    note_input_hint: "תאר את סיבת ההחזרה..",
    note_input_message:
      "תאר את הסיבה להחזרת פריט זה במידת הצורך.",
    media_message:
      "אתה יכול להעלות תמונה, אודיו או וידאו של המוצר לכאן כדי לקבל תמיכה טובה יותר עבור מידע סטטוס המוצר. בחירת הקובץ תשלח ותאשר באופן אוטומטי.",
    video: "וִידֵאוֹ",
    voice: "קוֹל",
    add_action: "שלח בקשת החזרה",
    notifications: "בקשת ההחזרה שלך נרשמה בהצלחה.",
  },
  /** {@see StorefrontPageBasketOrderVirtualDashboard} **/
  virtual_order_page: {
    title: "להזמין",
    info: {
      title: "מוצר וירטואלי נרכש",
    },
  },

  /** {@see StorefrontPageUserProfile} **/
  user_profile: {
    title: "המידע האישי שלי",
    name: "שֵׁם",
    email: "אימייל",
    tel: "טל",
    identity: "אימות",
    success_kyc: "KYC מאומת",
    no_kyc: "ללא KYC",
    club: "רמת משתמש",
    subscription: "מנוי לחדשות",
    leave_shop: "עזוב את החנות הזו והסר את כל רמת הלקוחות",
    leave_shop_action: "עזוב את החנות",
    edit_personal_info: "ערוך מידע אישי",
    leave_dialog: {
      title: "עזוב את החנות",
      message:
        "ביטול ההרשמה לחנות זו לא ימחק את פרטי ההזמנה והרשומות שלך.",
      action: "לעזוב",
    },
    notifications: {
      leave_success: "עזוב את החנות",
    },
    club_table: {
      discount: "הנחה",
      limit: "לְהַגבִּיל",
      currency: "מַטְבֵּעַ",
      free_shipping: "משלוח חינם",
    },

    my_profile: {
      title: "הפרופיל שלי",
      subtitle: "זהו מידע פרופיל הלקוח שלי עבור החנות.",
      edit_action: "עריכת פרופיל"
    },
    subscribe_status: {
      subscribed: "נרשמתי לקבלת החדשות והמבצעים האחרונים בדוא״ל.",
      unsubscribed: "לא נרשמתי לקבלת חדשות או מבצעים בדוא״ל."
    },
    my_club: {
      subtitle: "רמת המועדון שלי וההטבות שלה."
    },
    kyc: {
      subtitle: "זהו מידע הזיהוי הגלובלי שלי."
    }

  },
  /** {@see StorefrontPageBasketCart} **/
  basket_page: {
    service_deposit: "מקדמה להזמנה",
    deposit_preview: {
      now: "מקדמה עכשיו",
      confirms: "אישור המוכר",
      manual: "ללא חיוב אוטומטי",
      later: "תשלום לאחר האישור",
      note: "המקדמה תקוזז מהסכום הכולל. את היתרה יש לשלם בעמוד ההזמנה.",
      refunds: "החזר המקדמה",
      rate: "{percent}% מהמקדמה שלך",
      kept: "נשאר אצל המוכר",
    },
    service_balance: "יתרה לאחר אישור המוכר",
    service_cancel_refund: "החזר במקרה של ביטול",
    service_no_show_refund: "החזר במקרה של אי־הגעה",
    service_other_refund: "כל שאר התשלומים יוחזרו במלואם.",
    service_deposit_separate: "יש להזמין בנפרד שירותים הדורשים מקדמה.",
    vendor_service_contact_notice: "המוכרים המטפלים בהזמנה זו יכולים לראות את כתובת הדוא״ל שלך ואת השם או מספר הטלפון שיוזנו כאן.",
    order_summary: "סיכום הזמנה",
    bill_unavailable: "לא הצלחנו לחשב את הסכום הכולל.",
    retry_bill: "נסה שוב",
    title: "עגלת קניות",
    total_price: "הכמות הכוללת",
    shipping: "מחיר משלוח",
    free_shipping: "משלוח חינם",
    shipping_not_pay: "לא כלול",
    total_discount: "הנחה כוללת",
    customer_club: "חבר מועדון לקוחות",
    customer_club_discount: "הנחה לחברים",
    final_price: "תשלום סופי",
    lead_time: "זמן הכנה",
    lead_time_unit: "שָׁעָה",
    receive_time: "זמן אספקה מועדף",
    select_time: "בחר זמן אספקה",
    no_select_time: "בְּהֶקְדֵם הַאֶפְשַׁרִי",
    transportation_type: "סוג משלוח",
    days_input: "ימי משלוח",
    days_input_label: "ימים",
    days_input_no_data: "בחר יום אחד לפחות",
    time_input: "זמן משלוח",
    time_input_label: "משלוח ב",
    time_input_label_no_data: "בחר מרווח זמן אחד לפחות",
    support_cod: "מזומן במשלוח",
    not_support_cod: "לא ניתן לשלם במקום!",
    final_confirm_action: "אישור הזמנה סופי",
    pay_and_complete_action: "שלם עכשיו",
    pre_confirm_service: "שלח בקשה",
    cross_selling_discount: "הנחת איסוף",

    errors: {
      no_address: "בחר את הכתובת שאליה תרצה שההזמנה שלך תישלח.",
      no_phone: "הזן מספר איש קשר כדי לתאם את קבלת הסחורה.",
      select_billing_country: "בחר את ארץ החיוב שלך",
      select_billing_state: "בחר את אזור המס שלך",
    },
    same_billing_address: "פרטי חיוב זהים לפרטי הנמען",
    invoice_recipient: "נמען החשבונית",
    same_billing_address_desc:
      "הכתובת לחיוב זהה לכתובת המשלוח.",
    custom_billing_info: "פרטי חיוב שונים",
    custom_billing_info_desc:
      "אתה יכול להזין את מספר המס שלך ולהגדיר כתובת אחרת לחיוב.",
    basket_empty: "הסל ריק",
    browse_products: "המשך בקניות",
    extra_shipping_count: "תקבל {count} חבילות.",
    select_location_error:
      "מצא את מקום קבלת המשלוח במפה ולחץ על המחוון באמצע המפה כדי לקבוע את כתובתו המדויקת של הנמען.",

    billing_business_desc: "זה חשבון עסקי עם מספר מס.",
    billing_personal_desc: "זה חשבון אישי.",
    business_vat: {
      enter_details: "הזן פרטי חיוב",
      street_address: "כתובת רחוב",
      number_hint: "לאימות מע״מ באיחוד האירופי, כלול את קידומת המדינה.",
      verification_details:
        "האימות שולח את מספר המע״מ ופרטי העסק שלך למערכת חילופי המידע על מע״מ של האיחוד האירופי (VIES).",
      verify: "אמת מספר מע״מ",
      complete_details: "הזן את השם הרשום של העסק ואת כתובת החיוב המלאה כדי לבצע אימות.",
      verified: "מספר המע״מ ופרטי העסק אומתו. על הזמנה זו חלים כללי המס הרגילים.",
      reverse_charge: "המע״מ אומת. מנגנון החיוב ההפוך חל על הפריטים הזכאים בהזמנה זו.",
      invalid: "לא ניתן היה לאמת את מספר המע״מ. בדוק את המספר ואת המדינה. חלים כללי המס הרגילים.",
      unavailable: "אימות מע״מ אינו זמין כרגע. חלים כללי המס הרגילים.",
      identity_unconfirmed: "מערכת VIES לא הצליחה לאשר את פרטי העסק. בדוק את השם והכתובת הרשומים. חלים כללי המס הרגילים.",
      not_eligible: "הזמנה זו אינה זכאית לאימות מע״מ באיחוד האירופי. חלים כללי המס הרגילים.",
      save_failed: "לא ניתן היה לשמור את השינויים בפרטי החיוב.",
      retry_save: "נסה לשמור שוב",
    },
    removed_items: {
      title: "לא כלול בהזמנה זו",
      hint: "אפשר עדיין לקנות את שאר הפריטים בעגלה. אם המיקום או הכתובת שלך שגויים, תקן אותם והפריט יחזור לעגלה.",
    },

    no_billing_title: "אין חיוב",
    no_billing_desc: "השאר את כתובת החיוב ריקה.",

    can_pay_cod_message:"ניתן לשלם עבור הזמנה זו במזומן בעת המסירה.",
  },
  /** {@see SShopBasketItems} **/
  basket_items: {
    items_unit: "איקס",
    lead_unit: "שָׁעָה",
    count_input: "לספור",
    edit_add_ons: "ערוך תוספות",

    price_changed: "המחיר השתנה. מחיר חדש:",
    offer: "קבל {count}x פריט ב-%{percent} הנחה",
    offer_free: "קבל {count}x בחינם",
  },

  /** {@see StorefrontUserAddresses} **/
  addresses_page: {
    title: "הכתובות שלי",
    subtitle:"צפו כאן בכתובות השמורות שלכם והוסיפו כתובת חדשה בקלות.",
    new_action: "כתובת חדשה",
    receiver: "נמען",
    address: "כתובת",
    building_no: "לוחית רישוי",
    building_unit: "יחידה",
    postcode: "מיקוד",
    tel: "טל",
    description: "פתק",

    map: {
      title: "הכתובות שלי",
      confirm: "רישום כתובת",
      address_type: "כתובת",
      receptor_type: "מקבל",
    },
    add_dialog: {
      title: "שם כתובת חדשה",
      message: "הזן כותרת לכתובת חדשה.",
      address_name_input: "כתובת (חובה)",
    },
  },
  /** {@see StorefrontPageUserReturns} **/
  return_requests: {
    title: "בקשות להחזרה",
    subtitle:"צפו כאן בבקשות ההחזרה שלכם. עבור פריטים עם מדיניות החזרה, ניתן לשלוח בקשת החזרה בדף ההזמנה.",
  },

  /** {@see StorefrontPageUserWishlist} **/
  user_favorites: {
    title: "רשימת משאלות",
  },
  /** {@see StorefrontPageUserComments} **/
  user_comments: {
    title: "התגובות שלי",
    first_post: "פוסט ראשון",
    last_edit: "עריכה אחרונה",
  },
  /** {@see StorefrontPageUserGiftcards} **/
  user_gift_cards: {
    title: "כרטיסי המתנה שלי",
    add_action: "הוסף כרטיס",
    add_card_dialog: {
      title: "הוסף כרטיס מתנה",
      message:
        "הזן את מספר הכרטיס וקוד האבטחה. כרטיס מתנה יתווסף לחשבון שלך.",
      card_number_input: "מספר כרטיס",
      info: "הערה: בקנייה מהחנות תוצג בפניך אפשרות תשלום בכרטיסי מתנה. על ידי בחירה באפשרות זו, סכום יתרת הטעינה שלך ינוכה מסכום ההזמנה.",
      add_action: "רישום כרטיס",
    },
  },

  /** {@see SComparisonButton} **/
  product_comparison: {
    title: "השווה מוצר",
    action_button: "לְהַשְׁווֹת",

    /** {@see SComparisonList} **/
    list: {
      no_data: "לא נוספו מוצרים לרשימת ההשוואה.",
      price: "מחיר",
      type: "סוּג",
      brand: "מותג",
      warranty: "אַחֲרָיוּת",
      variants_comparison: "השווה גרסאות של מוצרים",
      spec: "מפרט טכני",
      pros: "יתרונות",
      cons: "חסרונות",
      user_review: "הערות משתמש",
      rating: "דֵרוּג",
      rating_count: "מספר ביקורות",
      info: "אתה יכול לשתף את טבלת השוואת המוצרים הזו עם חבריך על ידי שליחת הקישור הבא, או לגשת אליו מאוחר יותר על ידי שמירת קישור זה.",
      copy_action: "העתק קישור להשוואה",
      check_list: ["כן", "יש ל"],
      cross_list: ["לא", "לא"],
    },
  },
  /** {@see SCategoryFilter} **/
  product_filter_menu: {
    only_original: "רק מקוריים",
    only_has_discount: "רק בהנחה",
    price_range: "טווח מחירים",
    brands: "מותג",
    main_shop_page: "העמוד הראשי של החנות",
    home: "בית",
  },

  /** {@see SShopProductRatingView} **/
  product_rating_view: {
    message:
      "{user} יקר/ה, רכשת את המוצר הזה. מה דעתך עליו?",
    notification: {
      title: "מזל טוב",
      message: "ההערה שלך הוקלטה.",
    },
  },

  /** @see StorefrontPageBlogsList **/
  blogs: {
    title: "בלוג",
    add_new_blog: "בלוג חדש",
    popular: "פופולרי",
    topics: "נושאים",
    suggestions: "הצעות",
  },

  /** @see StorefrontPageOfficial **/
  official_pages: {
    about_us: "עלינו",
    terms: "תנאי שימוש",
    privacy: "מדיניות הפרטיות",
    contact_us: "צור קשר",
  },

  /** @see StorefrontContactUsPage **/
  contact_us_form: {
    title: "טופס יצירת קשר",
    name: "שֵׁם",
    email: "אימייל",
    phone: "טלפון",
    message: "הוֹדָעָה",
    notifications: {
      success: "הודעתך נשלחה.",
    },
    submitted_title: "תודה שפנית אלינו!",
    submitted_message:
      "אנו מעריכים את הזמן שלך ליצור איתנו קשר. הודעתך התקבלה והצוות שלנו בוחן אותה כעת. אנו נגיב בהקדם האפשרי, ומודים לך על סבלנותך במהלך תקופה זו. העניין והמשוב שלך חשובים לנו, ואנו מחויבים לספק לך את התמיכה הטובה ביותר.",
  },
  store_chat: {
    title: "צ'אט",
    open_chat: "דברו איתנו",
    close: "סגירת הצ'אט",
    write: "כתבו הודעה",
    photo: "הוספת תמונה",
    photo_sign_in: "התחברו כדי להוסיף תמונה",
    photo_invalid: "בחרו תמונת PNG, JPEG או WebP עד 5 MB.",
    photo_label: "תמונה",
    remove_photo: "הסרת התמונה",
    emoji: "אימוג'י",
    hello: "היי {name},",
    hello_guest: "היי,",
    help: "איך אפשר לעזור?",
    open: "פתוח עכשיו",
    open_until: "פתוח עכשיו עד {time}",
    closed: "סגור עכשיו",
    closed_until: "סגור, נפתח {time}",
    back_at: "נחזור {time}",
    day_time: "{day} בשעה {time}",
    answer_minutes: "בדרך כלל עונים תוך כמה דקות",
    answer_hours: "בדרך כלל עונים תוך שעה | בדרך כלל עונים תוך {count} שעות",
    answer_days: "בדרך כלל עונים תוך יום | בדרך כלל עונים תוך {count} ימים",
    answer_morning: "נענה בבוקר",
    answer_open: "נענה כשנפתח שוב",
    team: "כאן עונים לך: {names} | כאן עונים לך: {names}",
    answered: "תשובה חדשה מאת {name}",
    typing: "בהקלדה…",
    from: "{name} מ-{shop}",
    about: "בנושא {name}",
    this_product: "המוצר הזה",
    order: "הזמנה {code}",
    quick: "תשובות מהירות",
    conversations: "השיחות שלך",
    sign_in: "התחברות",
    sign_in_help: "לצפייה בשיחות ובהזמנות שלך",
    fresh: "שיחה חדשה",
    start: "התחלת שיחה חדשה",
    end: "סיום השיחה",
    ended: "השיחה הסתיימה {day}",
    rate: "איך היה השירות?",
    rate_help: "הדירוג שלך יוצג אצל {name} והצוות.",
    rate_help_team: "הצוות שלנו רואה את הדירוג שלך.",
    thanks: "תודה!",
    rate_1: "גרוע",
    rate_2: "חלש",
    rate_3: "בסדר",
    rate_4: "טוב",
    rate_5: "מעולה",
    where: "לאן לשלוח את התשובה?",
    where_help: "התשובה שלנו תגיע לכאן ובאימייל.",
    name: "השם שלך",
    send_message: "שליחת הודעה",
    sent_title: "ההודעה נשלחה",
    away: "אנחנו סגורים כרגע. התשובה שלנו תגיע גם באימייל.",
    away_until: "אנחנו סגורים כרגע ונפתח {time}. התשובה שלנו תגיע גם באימייל.",
    sent: "נשלח",
    not_sent: "לא נשלח",
    retry: "לנסות שוב",
    copy_code: "העתקת הקוד",
    off: "הנחה",
    use_in_cart: "שימוש בעגלה",
    used: "הופעל בעגלה שלך",
    cart_empty: "קודם הוסיפו פריט לעגלה, ואז השתמשו בקוד.",
    from_price: "החל מ-{price}",
    up_to: "עד {price}",
    until: "עד {date}",
    gift_card: "כרטיס מתנה",
    gift_added: "נוסף לחשבון שלך",
    gift_cards: "לכרטיסי המתנה שלי",
    in_cart: "בעגלה שלך",
  },

  /** @see SStorefrontMasterPaymentDialog **/
  master_payment: {
    notifications: {
      payment_success_title: "אישור תשלום",
      payment_success: "תשלום בוצע.",
      buy_title: "לִקְנוֹת",
      pay_by_giftcards: "ההזמנה שלך שולמה באמצעות כרטיס מתנה.",
      free_order: "ההזמנה שלך בחינם.",
      pay_by_cod: "ההזמנה שלך נוספה כמזומן במשלוח.",
      pay_by_dir:
        "ההזמנה שלך נוספה בהצלחה. כעת ניתן לשלם בהעברה ישירה ולאחר מכן להעלות את הקבלה על התשלום בדף ההזמנה.",
      pay_title: "תַשְׁלוּם",
      qr_code_payment: "כתובת קוד QR לתשלום נוצרה.",
      connecting_to_online_gateway: "התחברות לשער התשלום המקוון.",
    },
  },

  /** {@see TimeProgressBar} **/
  time_progress_bar: {
    title_before_start: "נשאר להתחלה",
    title_between_start_end: "נשאר עד הסוף",
    title_after_end: "גָמוּר",
    title_no_start_end: "ללא פרק זמן!",
  },
  /** {@see SStorefrontLotteryPrizesList} **/
  lottery_prizes: {
    message: "ניתן לקבל מתנה אחת לכל הזמנה.",
  },

  /** {@see SStorefrontCouponsList} **/
  coupons: {
    choose_coupon: "בחר קופון",
    coupon_code: "קוד קופון",
    add_coupon: "הוסף קופון",
  },

  /** {@see SStorefrontAvocadoCustomerOrderForm} **/
  /** {@see SShopAvocadoCustomerOrderItems} **/
  /** {@see SStorefrontAvocadoCustomerOrderList} **/
  /** {@see StorefrontPageAvocado} **/
  /** {@see StorefrontPageAvocadoCart} **/

  avocado: {
    not_enable: "טופס האבוקדו אינו מופעל!",
    last_update: "העדכון אחרון:",
    step1:
      "1. הזינו את השם והפרטים של המוצר שברצונכם להזמין ולחצו על כפתור הוסף.",
    title_plc: "הזן את שם המוצר.",
    description_plc: "יש לך עוד תיאורי מוצרים?",
    link_plc: "יש לך קישור למוצר?",
    image: "תמונת מוצר",
    image_msg: "ניתן לשלוח את תמונת המוצר במידת הצורך.",
    add_item: "הוסף פריט",
    items_list: "רשימת המוצרים המבוקשים",
    currency_msg: "עליך לשלם את סכום ההזמנה במטבע זה.",
    step2:
      "2. לאחר הוספת כל הפריטים הרצויים, לחץ על כפתור בקשת סקירת ההזמנה. בשלב זה נבדוק את ההזמנה ונודיע לך על המחיר. בלחיצה על קישור זה, תוכל לראות את הקישור למחיר ולתשלום.",
    order_action: "הזמנת רישום",
    show_all: "תראה הכול",
    show_accepted: "הצג פריטים מאושרים",
    last_orders: "רשימת ההזמנות האחרונות שלך",
    pending_status: "בבדיקה",
    check_now: "בדוק סדר",
    add_new_order: "בצע סדר חדש",
    pay_online: "שלם באינטרנט",
    pricing_not_completed_message:
      "ההזמנה שלך נמצאת בבדיקה. ההזמנה שלך תיבדק ותומחר בקרוב ותוכל לשלם את ההזמנה.",

    select_address_message:
      "אנא הזן את כתובתך, ולאחר מכן תוכל להגיש את ההזמנה.",

    delete_item_dialog: {
      title: "הסר את הפריט לעגלת הקניות",
      message: "האם ברצונך למחוק פריט זה מהסל?",
      action: "כן, למחוק",
    },

    notifications: {
      order_success: "ההזמנה שלך בוצעה בהצלחה.",
      delete_success: "הפריט נמחק.",
    },
  },

  /** {@see SHyperCart} **/
  hyper: {
    title: "יצירת הזמנה",
    message:
      "צור את רשימת המוצרים שברצונך לקנות על ידי סריקת קוד המוצר.",

    currency_msg: "המטבע שבו אתה רוצה לשלם.",
    order_action: "תַשְׁלוּם",
    add_new_order: "הזמנה חדשה",
    continue_order: "המשך להזמין",

    delete_item_dialog: {
      title: "הסר את הפריט לעגלת הקניות",
      message: "האם ברצונך למחוק פריט זה מהסל?",
      action: "כן, למחוק",
    },
    notifications: {
      order_success: "ההזמנה שלך בוצעה בהצלחה.",
      delete_success: "הפריט נמחק.",
    },
  },

  /** {@see SShopRowCustomerPendingPayment} **/
  pending_payment: {
    upload_payment_receipt: "העלה תמונה של הקבלה על התשלום.",
    upload_payment_receipt_done:
      "✔ כבר העליתם את תמונת הקבלה, חכו לאישורנו. אם אתה צריך לשנות, אתה יכול להחליף את התמונה הקודמת בתמונה חדשה.",
    public_form_title: "פרטי חשבון להעברת כספים",
  },

  /** @see ServiceBillingItem **/
  service_bill: {
    task: {
      title: "רשימת מטלות",
      message: "ציין את הכותרות של העבודה שברצונך לעשות וליידע את הקונה עד כמה היא התקדמה.",
    },
    booking: {
      title: "הזמנה / הזמנה",
      message: "הזמנה זו תטופל במועד מוגדר, הלקוח בחר את התקופה הרצויה, אם ברצונך לבצע שינויים כלשהם בתקופה שנבחרה, יידע את הלקוח.",

      selected_checkin: "צ'ק-אין נבחר על ידי הלקוח",
      selected_checkout: "צ'ק-אאוט נבחר על ידי הלקוח",
      change_days_question:
        "האם עליך לשנות במהלך הימים שנבחרו על ידי הלקוח?",
      show_calendar: "הצג את לוח ההזמנות",
    },
    pricing: {
      title: "תמחור",
      message: "כמה אתם גובים עבור השירות הזה?",
    },
    subscription: {
      title: "מִנוּי",
      message:
        "אתה יכול לבחור את תקופת המנוי על ידי רכישת שירות זה על בסיס יומי. הודע לקונה אם ברצונך לשנות את ערכי ברירת המחדל שכבר הזנת.",
      duration: "תקופת מנוי",
    },
    charge: {
      title: "לחייב",
      message:
        "ציינת חיוב עבור פריט זה. ניתן לשנות את סכום החיוב עבור הפריט שרכש הלקוח.",
      charge: "לחייב",
    },
  },

  /** @see SAccessPrivateCheck **/
  check_access: {
    waiting_message: "ממתין לבדיקת גישה...",
    no_access_message:
      "למרבה הצער, אין לך גישה לחנות שלנו.<br/> אנא צרו קשר עמנו.",
  },

  /** @see SShopShareOrderButton **/
  share_order: {
    action: "שתף את ההזמנה",
    title: "שתף הזמנה זו עם אחרים.",
    message:
      "זה קישור מאובטח, שתף אותו רק עם מי שאתה מכיר. כל מי שיש לו קישור זה יכול לשכפל את ההזמנה שלך ולראות את הכתובת שנבחרה. הוא יכיל מידע על העגלה הנוכחית שלך.",
    valid_period: "קישור זה יפוג לאחר 48 שעות.",
    import_order_action: "הזמנת ייבוא",
    retrieve_dialog_title: "אחזר הזמנה חיצונית",
    address_included: "שתף פריטי סל + כתובת",
    address_excluded: "שתף רק פריטי סל",
    shared_cart_title: "העגלה ששותפה איתך",
    shared_cart_help: "עיין במוצרים אלה והוסף אותם לעגלה שלך כשתהיה מוכן.",
    shared_cart_quantity: "כמות: {count}",
    shared_cart_action: "הוסף לעגלה שלי",
    shared_cart_added: "הפריטים נוספו לעגלה שלך",
    shared_cart_add_failed: "לא ניתן היה להוסיף את הפריטים. נסה שוב.",
    shared_cart_unavailable: "קישור העגלה הזה אינו זמין. בקש מהחנות לשלוח לך קישור חדש.",
  },

  /** {@see ProductVariantsView} **/
  variants_view: {
    prices: "מחירים",
    inventory: "מְלַאי",
    discount: "הנחה",
  },

  rating: {
    product_rating_message:
      "מוצר זה קיבל דירוג של {rate} מתוך 5 כוכבים ודורג על ידי {rate_count} אנשים.",
  },

  /** {@see SProductRelatedProducts} **/
  related_products: {
    card: {
      title: "לַחקוֹר!",
      same_tags_subtitle: "מצא עוד פריטים קשורים מדהימים.",
      same_category_subtitle: "מצא פריטים מדהימים נוספים בקטגוריה זו.",
    },
  },

  /** {@see SProductCrossSells} **/
  cross_selling: {
    title: "הזמינו את {product} עם",
  },

  /** {@see SSmartSelectVendor} **/
  select_vendor: {
    item_title: "הצגת החנות של {vendor}",
  },

  login: {
    welcome: "ברוכים הבאים",
  },


};
